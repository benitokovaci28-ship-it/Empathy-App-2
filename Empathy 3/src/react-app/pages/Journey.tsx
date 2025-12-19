import { useState, useEffect } from 'react';
import Layout from '@/react-app/components/Layout';
import MoodChart from '@/react-app/components/MoodChart';

interface MoodEntry {
  id: number;
  mood_score: number;
  emoji: string;
  notes: string;
  created_at: string;
}

export default function Journey() {
  const [moods, setMoods] = useState<MoodEntry[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    fetchMoodHistory();
  }, []);

  const fetchMoodHistory = async () => {
    try {
      const response = await fetch('/api/mood');
      const data = await response.json();
      setMoods(data.moods || []);
    } catch (error) {
      console.error('Error fetching mood history:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const getInsight = () => {
    if (moods.length < 7) {
      return "Keep tracking your mood for a week to see patterns emerge.";
    }

    const recentMoods = moods.slice(-14);
    const avgScore = recentMoods.reduce((sum, m) => sum + m.mood_score, 0) / recentMoods.length;
    const goodDays = recentMoods.filter(m => m.mood_score >= 4).length;

    if (avgScore >= 4) {
      return `You've had ${goodDays} good days in the past two weeks! Your journey is looking bright. 🌟`;
    } else if (avgScore >= 3) {
      return `You've had ${goodDays} good days recently. Remember, ups and downs are normal - you're doing great. 💙`;
    } else {
      return "I notice things have been tough lately. Remember, it's okay to reach out for support. I'm here for you. 💜";
    }
  };

  if (isLoading) {
    return (
      <Layout>
        <div className="max-w-4xl mx-auto p-4 flex items-center justify-center h-full">
          <div className="text-white text-lg">Loading your journey...</div>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="max-w-4xl mx-auto p-4 space-y-6">
        <div className="bg-white/20 backdrop-blur-md rounded-3xl p-6 border border-white/30 shadow-xl">
          <h2 className="text-white text-xl font-bold mb-2">Your Journey</h2>
          <p className="text-white/90 text-sm">
            {getInsight()}
          </p>
        </div>

        <MoodChart moods={moods} />

        {moods.length > 0 && (
          <div className="bg-white/20 backdrop-blur-md rounded-3xl p-6 border border-white/30 shadow-xl">
            <h3 className="text-white text-lg font-semibold mb-4">Recent Entries</h3>
            <div className="space-y-3 max-h-96 overflow-y-auto">
              {[...moods].reverse().slice(0, 10).map((mood) => (
                <div
                  key={mood.id}
                  className="bg-white/10 rounded-2xl p-4 border border-white/20"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <span className="text-3xl">{mood.emoji}</span>
                      <div>
                        <p className="text-white font-medium">
                          {new Date(mood.created_at).toLocaleDateString('en-GB', {
                            weekday: 'short',
                            day: 'numeric',
                            month: 'short'
                          })}
                        </p>
                        {mood.notes && (
                          <p className="text-white/70 text-sm mt-1">{mood.notes}</p>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </Layout>
  );
}
