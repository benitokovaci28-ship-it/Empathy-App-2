import { useState, useEffect } from 'react';
import { Bookmark, X, ChevronUp, ChevronDown } from 'lucide-react';

interface Activity {
  id: number;
  activity_name: string;
  subcategory: string;
  category: string;
  created_at: string;
}

export default function SavedActivities() {
  const [isExpanded, setIsExpanded] = useState(false);
  const [activities, setActivities] = useState<Activity[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchActivities = async () => {
    try {
      const response = await fetch('/api/activities');
      const data = await response.json();
      setActivities(data.activities || []);
    } catch (error) {
      console.error('Error fetching activities:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchActivities();
    
    // Listen for activity saved events
    const handleActivitySaved = () => {
      fetchActivities();
    };
    
    window.addEventListener('activitySaved', handleActivitySaved);
    
    return () => {
      window.removeEventListener('activitySaved', handleActivitySaved);
    };
  }, []);

  const handleRemoveActivity = async (id: number) => {
    try {
      await fetch(`/api/activities/${id}`, {
        method: 'DELETE'
      });
      setActivities(prev => prev.filter(a => a.id !== id));
    } catch (error) {
      console.error('Error removing activity:', error);
    }
  };

  return (
    <div className="fixed bottom-4 right-4 z-50">
      {isExpanded && (
        <div className="bg-white/95 backdrop-blur-md rounded-2xl p-4 shadow-2xl mb-2 w-80 max-h-96 overflow-y-auto border border-white/30">
          <h3 className="text-gray-800 font-semibold mb-3 flex items-center gap-2">
            <Bookmark className="w-5 h-5 text-[#FFA500]" />
            Saved Activities
          </h3>
          {loading ? (
            <p className="text-gray-600 text-sm">Loading...</p>
          ) : activities.length === 0 ? (
            <p className="text-gray-600 text-sm">No saved activities yet. Start exploring!</p>
          ) : (
            <div className="space-y-2">
              {activities.map((activity) => (
                <div
                  key={activity.id}
                  className="bg-gradient-to-r from-[#40E0D0]/20 to-[#1E90FF]/20 p-3 rounded-lg flex items-start justify-between group"
                >
                  <div className="flex-1">
                    <p className="text-gray-800 font-medium text-sm">{activity.activity_name}</p>
                    <p className="text-gray-600 text-xs mt-1">
                      {activity.category} › {activity.subcategory}
                    </p>
                  </div>
                  <button
                    onClick={() => handleRemoveActivity(activity.id)}
                    className="p-1 rounded-lg hover:bg-red-500 hover:text-white transition-all opacity-0 group-hover:opacity-100"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
      <button
        onClick={() => setIsExpanded(!isExpanded)}
        className="bg-gradient-to-r from-[#FFA500] to-[#9370DB] text-white p-4 rounded-full shadow-xl hover:shadow-2xl transition-all active:scale-95 flex items-center gap-2"
      >
        <Bookmark className="w-6 h-6" fill="currentColor" />
        {activities.length > 0 && (
          <span className="bg-white text-[#FFA500] font-bold text-xs rounded-full w-6 h-6 flex items-center justify-center">
            {activities.length}
          </span>
        )}
        {isExpanded ? <ChevronDown className="w-4 h-4" /> : <ChevronUp className="w-4 h-4" />}
      </button>
    </div>
  );
}
