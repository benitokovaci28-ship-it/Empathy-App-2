import { useState, useEffect } from 'react';
import { User, Clock, Bell, Shield } from 'lucide-react';
import Layout from '@/react-app/components/Layout';

interface Preferences {
  user_name: string | null;
  daily_pulse_time: string;
  notifications_enabled: boolean;
}

export default function Settings() {
  const [preferences, setPreferences] = useState<Preferences>({
    user_name: null,
    daily_pulse_time: '09:00',
    notifications_enabled: true
  });
  const [isEditing, setIsEditing] = useState(false);
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    fetchPreferences();
  }, []);

  const fetchPreferences = async () => {
    try {
      const response = await fetch('/api/preferences');
      const data = await response.json();
      if (data.preferences) {
        setPreferences({
          user_name: data.preferences.user_name,
          daily_pulse_time: data.preferences.daily_pulse_time || '09:00',
          notifications_enabled: Boolean(data.preferences.notifications_enabled)
        });
      }
    } catch (error) {
      console.error('Error fetching preferences:', error);
    }
  };

  const handleSave = async () => {
    setIsSaving(true);
    try {
      await fetch('/api/preferences', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          userName: preferences.user_name,
          dailyPulseTime: preferences.daily_pulse_time,
          notificationsEnabled: preferences.notifications_enabled
        })
      });
      setIsEditing(false);
    } catch (error) {
      console.error('Error saving preferences:', error);
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <Layout>
      <div className="max-w-4xl mx-auto p-4 space-y-6">
        <div className="bg-white/20 backdrop-blur-md rounded-3xl p-6 border border-white/30 shadow-xl">
          <h2 className="text-white text-xl font-bold mb-6">Settings</h2>

          <div className="space-y-6">
            {/* Name Setting */}
            <div className="flex items-start gap-4">
              <div className="bg-white/10 p-3 rounded-full">
                <User className="w-5 h-5 text-white" />
              </div>
              <div className="flex-1">
                <label className="text-white font-medium block mb-2">Your Name (Optional)</label>
                <input
                  type="text"
                  value={preferences.user_name || ''}
                  onChange={(e) => {
                    setPreferences(prev => ({ ...prev, user_name: e.target.value }));
                    setIsEditing(true);
                  }}
                  placeholder="What should I call you?"
                  className="w-full bg-white/80 text-gray-800 px-4 py-2 rounded-full border-none focus:outline-none focus:ring-2 focus:ring-[#1E90FF]"
                />
              </div>
            </div>

            {/* Daily Pulse Time */}
            <div className="flex items-start gap-4">
              <div className="bg-white/10 p-3 rounded-full">
                <Clock className="w-5 h-5 text-white" />
              </div>
              <div className="flex-1">
                <label className="text-white font-medium block mb-2">Daily Pulse Reminder</label>
                <input
                  type="time"
                  value={preferences.daily_pulse_time}
                  onChange={(e) => {
                    setPreferences(prev => ({ ...prev, daily_pulse_time: e.target.value }));
                    setIsEditing(true);
                  }}
                  className="bg-white/80 text-gray-800 px-4 py-2 rounded-full border-none focus:outline-none focus:ring-2 focus:ring-[#1E90FF]"
                />
              </div>
            </div>

            {/* Notifications Toggle */}
            <div className="flex items-start gap-4">
              <div className="bg-white/10 p-3 rounded-full">
                <Bell className="w-5 h-5 text-white" />
              </div>
              <div className="flex-1">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-white font-medium">Notifications</p>
                    <p className="text-white/70 text-sm">Get gentle reminders and insights</p>
                  </div>
                  <button
                    onClick={() => {
                      setPreferences(prev => ({
                        ...prev,
                        notifications_enabled: !prev.notifications_enabled
                      }));
                      setIsEditing(true);
                    }}
                    className={`relative w-14 h-8 rounded-full transition-colors ${
                      preferences.notifications_enabled ? 'bg-[#1E90FF]' : 'bg-white/30'
                    }`}
                  >
                    <div
                      className={`absolute top-1 left-1 w-6 h-6 bg-white rounded-full transition-transform ${
                        preferences.notifications_enabled ? 'translate-x-6' : 'translate-x-0'
                      }`}
                    />
                  </button>
                </div>
              </div>
            </div>

            {/* Save Button */}
            {isEditing && (
              <button
                onClick={handleSave}
                disabled={isSaving}
                className="w-full bg-gradient-to-r from-[#1E90FF] to-[#40E0D0] text-white font-semibold py-3 px-6 rounded-full hover:shadow-lg hover:shadow-[#1E90FF]/50 transition-all active:scale-95 disabled:opacity-50"
              >
                {isSaving ? 'Saving...' : 'Save Changes'}
              </button>
            )}
          </div>
        </div>

        {/* Privacy Promise */}
        <div className="bg-white/20 backdrop-blur-md rounded-3xl p-6 border border-white/30 shadow-xl">
          <div className="flex items-start gap-4">
            <div className="bg-white/10 p-3 rounded-full">
              <Shield className="w-5 h-5 text-white" />
            </div>
            <div>
              <h3 className="text-white font-semibold mb-2">Your Privacy Promise</h3>
              <p className="text-white/90 text-sm mb-3">
                This is your private space. We never share your data, chats, or mood history with anyone.
              </p>
              <ul className="space-y-1 text-white/80 text-xs">
                <li>✓ All data is encrypted and secure</li>
                <li>✓ No surveillance, just support</li>
                <li>✓ You control your journey</li>
              </ul>
            </div>
          </div>
        </div>

        {/* App Info */}
        <div className="text-center text-white/60 text-sm">
          <p>Empathy v1.0</p>
          <p className="mt-1">Made with 💜 for your wellbeing</p>
        </div>
      </div>
    </Layout>
  );
}
