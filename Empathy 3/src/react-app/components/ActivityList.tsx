import { ArrowLeft, Bookmark, ExternalLink, Send, RefreshCw } from 'lucide-react';
import { useState, useEffect } from 'react';
import { activityData, ActivityItem } from '@/react-app/data/activityData';

interface ActivityListProps {
  category: string;
  moodScore: number;
  onBack: () => void;
  onActivitySave: (activity: string, subcategory: string) => void;
}

export default function ActivityList({ category, moodScore, onBack, onActivitySave }: ActivityListProps) {
  const [selectedSubcategory, setSelectedSubcategory] = useState<string | null>(null);
  const [savedActivities, setSavedActivities] = useState<Set<string>>(new Set());
  const [customActivity, setCustomActivity] = useState('');
  const [customSuggestions, setCustomSuggestions] = useState<string[]>([]);
  const [shuffledActivities, setShuffledActivities] = useState<ActivityItem[]>([]);

  const data = activityData[category];
  const isLowMood = moodScore <= 3;
  
  // Filter subcategories based on mood for Entertainment and Music
  let subcategories = data.subcategories;
  if (category === 'Entertainment' && isLowMood) {
    // Remove Drama, Thriller, Horror for low moods
    subcategories = subcategories.filter(sub => 
      !['Drama', 'Thriller', 'Horror'].includes(sub)
    );
  } else if (category === 'Music' && isLowMood) {
    // Show only uplifting music genres for low moods
    subcategories = subcategories.filter(sub => 
      ['Energetic', 'Pop', 'Jazz', 'Classical', 'Other'].includes(sub)
    );
  }
  // Shuffle activities when subcategory changes
  useEffect(() => {
    if (selectedSubcategory && selectedSubcategory !== 'Other') {
      shuffleActivities();
    }
  }, [selectedSubcategory]);

  const shuffleActivities = () => {
    const currentActivities = selectedSubcategory && selectedSubcategory !== 'Other'
      ? data.activities[selectedSubcategory] || []
      : [];
    
    // Fisher-Yates shuffle algorithm
    const shuffled = [...currentActivities];
    for (let i = shuffled.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    setShuffledActivities(shuffled);
  };

  const handleSaveActivity = async (activityTitle: string) => {
    if (savedActivities.has(activityTitle)) {
      setSavedActivities(prev => {
        const next = new Set(prev);
        next.delete(activityTitle);
        return next;
      });
    } else {
      setSavedActivities(prev => new Set(prev).add(activityTitle));
      onActivitySave(activityTitle, selectedSubcategory || '');
    }
  };

  const handleCustomActivitySubmit = () => {
    if (!customActivity.trim()) return;

    const suggestions = generateCustomSuggestions(category, customActivity);
    setCustomSuggestions(suggestions);
  };

  const generateCustomSuggestions = (cat: string, activity: string): string[] => {
    if (cat === 'Sports') {
      return [
        `Find ${activity} clubs near me`,
        `${activity} training and coaching`,
        `Equipment needed for ${activity}`,
        `Best places to practice ${activity} in London`
      ];
    } else if (cat === 'Music') {
      return [
        `${activity} playlists and recommendations`,
        `Best ${activity} artists to explore`,
        `Learn about ${activity} music history`,
        `${activity} music festivals and concerts`
      ];
    } else if (cat === 'Entertainment') {
      return [
        `Top ${activity} shows and films`,
        `Where to watch ${activity} content`,
        `${activity} recommendations based on your mood`,
        `Upcoming ${activity} releases`
      ];
    } else if (cat === 'Places to Eat') {
      return [
        `Best ${activity} restaurants in London`,
        `${activity} food delivery options`,
        `Traditional ${activity} dishes to try`,
        `${activity} cuisine cooking classes`
      ];
    } else if (cat === 'Meditation') {
      return [
        `${activity} for relaxation and calm`,
        `Guided ${activity} sessions`,
        `Benefits of ${activity} practice`,
        `${activity} resources and apps`
      ];
    }
    
    return [
      `Learn more about ${activity}`,
      `Getting started with ${activity}`,
      `${activity} recommendations for you`,
      `Find ${activity} resources nearby`
    ];
  };

  const renderActivityCard = (activity: ActivityItem, index: number) => {
    const isSaved = savedActivities.has(activity.title);

    return (
      <div
        key={index}
        className="bg-white/90 p-5 rounded-xl shadow-md hover:shadow-lg transition-all"
      >
        <div className="flex items-start justify-between gap-3 mb-2">
          <div className="flex-1">
            <h4 className="text-gray-900 font-bold text-lg">{activity.title}</h4>
            {activity.subtitle && (
              <p className="text-gray-600 text-sm font-normal mt-1">{activity.subtitle}</p>
            )}
          </div>
          <div className="flex gap-2 flex-shrink-0">
            <button
              onClick={() => handleSaveActivity(activity.title)}
              className={`p-2 rounded-lg transition-all ${
                isSaved
                  ? 'bg-[#FFA500] text-white'
                  : 'bg-gray-200 text-gray-600 hover:bg-gray-300'
              }`}
              title={isSaved ? 'Remove bookmark' : 'Bookmark this'}
            >
              <Bookmark className="w-5 h-5" fill={isSaved ? 'currentColor' : 'none'} />
            </button>
            {activity.url && (
              <a
                href={activity.url}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-lg bg-[#1E90FF] text-white hover:bg-[#1E90FF]/80 transition-all"
                title="Visit website"
              >
                <ExternalLink className="w-5 h-5" />
              </a>
            )}
          </div>
        </div>
        {activity.details && (
          <p className="text-gray-700 text-sm leading-relaxed mt-3 whitespace-pre-line">
            {activity.details}
          </p>
        )}
      </div>
    );
  };

  if (selectedSubcategory === 'Other') {
    return (
      <div className="bg-white/20 backdrop-blur-md rounded-3xl p-6 border border-white/30 shadow-xl">
        <button
          onClick={() => {
            setSelectedSubcategory(null);
            setCustomActivity('');
            setCustomSuggestions([]);
          }}
          className="flex items-center gap-2 text-white hover:text-white/80 mb-4 transition-colors"
        >
          <ArrowLeft className="w-5 h-5" />
          <span>Back to {category}</span>
        </button>
        <h3 className="text-white text-2xl font-semibold mb-4">Custom Activity</h3>
        
        <div className="bg-white/90 p-6 rounded-xl mb-4">
          <p className="text-gray-800 mb-4">
            What specific activity would you like to explore in {category}?
          </p>
          <div className="flex gap-2">
            <input
              type="text"
              value={customActivity}
              onChange={(e) => setCustomActivity(e.target.value)}
              onKeyPress={(e) => {
                if (e.key === 'Enter') {
                  handleCustomActivitySubmit();
                }
              }}
              placeholder="Type your activity..."
              className="flex-1 bg-white border-2 border-gray-300 text-gray-800 px-4 py-3 rounded-full focus:outline-none focus:border-[#1E90FF]"
            />
            <button
              onClick={handleCustomActivitySubmit}
              disabled={!customActivity.trim()}
              className="bg-gradient-to-r from-[#1E90FF] to-[#40E0D0] text-white p-3 rounded-full hover:shadow-lg hover:shadow-[#1E90FF]/50 transition-all active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <Send className="w-5 h-5" />
            </button>
          </div>
        </div>

        {customSuggestions.length > 0 && (
          <div className="space-y-3">
            <h4 className="text-white text-lg font-semibold">Suggestions for {customActivity}:</h4>
            {customSuggestions.map((suggestion, index) => (
              <div
                key={index}
                className="bg-white/90 p-4 rounded-xl shadow-md hover:shadow-lg transition-all flex items-center justify-between group"
              >
                <span className="text-gray-800 font-medium flex-1">{suggestion}</span>
                <button
                  onClick={() => handleSaveActivity(suggestion)}
                  className={`p-2 rounded-lg transition-all ${
                    savedActivities.has(suggestion)
                      ? 'bg-[#FFA500] text-white'
                      : 'bg-gray-200 text-gray-600 hover:bg-gray-300'
                  }`}
                >
                  <Bookmark className="w-5 h-5" fill={savedActivities.has(suggestion) ? 'currentColor' : 'none'} />
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    );
  }

  if (selectedSubcategory) {
    return (
      <div className="bg-white/20 backdrop-blur-md rounded-3xl p-6 border border-white/30 shadow-xl max-w-4xl mx-auto">
        <div className="flex items-center justify-between mb-4">
          <button
            onClick={() => setSelectedSubcategory(null)}
            className="flex items-center gap-2 text-white hover:text-white/80 transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
            <span>Back to {category}</span>
          </button>
          <button
            onClick={shuffleActivities}
            className="flex items-center gap-2 bg-gradient-to-r from-[#FFA500] to-[#9370DB] text-white px-4 py-2 rounded-full font-medium hover:shadow-lg hover:shadow-[#FFA500]/50 transition-all active:scale-95"
          >
            <RefreshCw className="w-5 h-5" />
            <span>Refresh</span>
          </button>
        </div>
        <h3 className="text-white text-2xl font-semibold mb-6">{selectedSubcategory}</h3>
        <div className="space-y-4">
          {shuffledActivities.map((activity, index) => renderActivityCard(activity, index))}
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white/20 backdrop-blur-md rounded-3xl p-6 border border-white/30 shadow-xl">
      <button
        onClick={onBack}
        className="flex items-center gap-2 text-white hover:text-white/80 mb-4 transition-colors"
      >
        <ArrowLeft className="w-5 h-5" />
        <span>Back to Categories</span>
      </button>
      <h3 className="text-white text-2xl font-semibold mb-6">{category}</h3>
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
        {subcategories.map((subcategory) => (
          <button
            key={subcategory}
            onClick={() => setSelectedSubcategory(subcategory)}
            className="bg-gradient-to-br from-white/80 to-white/60 text-gray-800 p-4 rounded-xl shadow-md hover:shadow-lg hover:scale-105 transition-all duration-200 active:scale-95 font-medium"
          >
            {subcategory}
          </button>
        ))}
      </div>
    </div>
  );
}
