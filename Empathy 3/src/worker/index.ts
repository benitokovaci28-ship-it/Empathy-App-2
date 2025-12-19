import { Hono } from "hono";
import { zValidator } from "@hono/zod-validator";
import { z } from "zod";

const app = new Hono<{ Bindings: Env }>();

// Save mood entry
app.post("/api/mood", zValidator("json", z.object({
  moodScore: z.number().min(1).max(5),
  emoji: z.string(),
  notes: z.string().optional()
})), async (c) => {
  const { moodScore, emoji, notes = "" } = c.req.valid("json");
  
  try {
    await c.env.DB.prepare(
      "INSERT INTO mood_entries (mood_score, emoji, notes) VALUES (?, ?, ?)"
    ).bind(moodScore, emoji, notes).run();

    return c.json({ success: true });
  } catch (error) {
    console.error("Database error:", error);
    return c.json({ error: "Failed to save mood entry" }, 500);
  }
});

// Get mood history
app.get("/api/mood", async (c) => {
  try {
    const result = await c.env.DB.prepare(
      "SELECT id, mood_score, emoji, notes, created_at FROM mood_entries ORDER BY created_at ASC"
    ).all();

    return c.json({ moods: result.results || [] });
  } catch (error) {
    console.error("Database error:", error);
    return c.json({ error: "Failed to fetch mood history" }, 500);
  }
});

// Save activity
app.post("/api/activities", zValidator("json", z.object({
  category: z.string(),
  subcategory: z.string(),
  activityName: z.string(),
  moodScore: z.number().optional()
})), async (c) => {
  const { category, subcategory, activityName, moodScore } = c.req.valid("json");
  
  try {
    await c.env.DB.prepare(
      "INSERT INTO activities (category, subcategory, activity_name, mood_score, is_favorited) VALUES (?, ?, ?, ?, 1)"
    ).bind(category, subcategory, activityName, moodScore || null).run();

    return c.json({ success: true });
  } catch (error) {
    console.error("Database error:", error);
    return c.json({ error: "Failed to save activity" }, 500);
  }
});

// Get saved activities
app.get("/api/activities", async (c) => {
  try {
    const result = await c.env.DB.prepare(
      "SELECT id, category, subcategory, activity_name, created_at FROM activities WHERE is_favorited = 1 ORDER BY created_at DESC"
    ).all();

    return c.json({ activities: result.results || [] });
  } catch (error) {
    console.error("Database error:", error);
    return c.json({ error: "Failed to fetch activities" }, 500);
  }
});

// Delete activity
app.delete("/api/activities/:id", async (c) => {
  const id = c.req.param("id");
  
  try {
    await c.env.DB.prepare(
      "DELETE FROM activities WHERE id = ?"
    ).bind(id).run();

    return c.json({ success: true });
  } catch (error) {
    console.error("Database error:", error);
    return c.json({ error: "Failed to delete activity" }, 500);
  }
});

// Get user preferences
app.get("/api/preferences", async (c) => {
  try {
    const result = await c.env.DB.prepare(
      "SELECT * FROM user_preferences WHERE id = 1"
    ).first();

    return c.json({ preferences: result || {} });
  } catch (error) {
    console.error("Database error:", error);
    return c.json({ error: "Failed to fetch preferences" }, 500);
  }
});

// Update user preferences
app.post("/api/preferences", zValidator("json", z.object({
  userName: z.string().optional(),
  dailyPulseTime: z.string().optional(),
  notificationsEnabled: z.boolean().optional()
})), async (c) => {
  const { userName, dailyPulseTime, notificationsEnabled } = c.req.valid("json");
  
  try {
    const updates = [];
    const values = [];
    
    if (userName !== undefined) {
      updates.push("user_name = ?");
      values.push(userName);
    }
    if (dailyPulseTime !== undefined) {
      updates.push("daily_pulse_time = ?");
      values.push(dailyPulseTime);
    }
    if (notificationsEnabled !== undefined) {
      updates.push("notifications_enabled = ?");
      values.push(notificationsEnabled ? 1 : 0);
    }
    
    if (updates.length > 0) {
      values.push(1);
      await c.env.DB.prepare(
        `UPDATE user_preferences SET ${updates.join(", ")}, updated_at = CURRENT_TIMESTAMP WHERE id = ?`
      ).bind(...values).run();
    }

    return c.json({ success: true });
  } catch (error) {
    console.error("Database error:", error);
    return c.json({ error: "Failed to update preferences" }, 500);
  }
});

export default app;
