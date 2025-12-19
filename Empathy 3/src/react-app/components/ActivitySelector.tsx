import { Activity, Music, Film, UtensilsCrossed, Heart, Lightbulb } from 'lucide-react';

interface ActivitySelectorProps {
  onCategorySelect: (category: string) => void;
  moodScore: number;
  onAdviceClick: () => void;
}

const categories = [
  { 
    name: 'Sports', 
    icon: Activity, 
    color: 'from-[#1E90FF] to-[#40E0D0]',
    description: 'Physical activities and exercise'
  },
  { 
    name: 'Music', 
    icon: Music, 
    color: 'from-[#9370DB] to-[#1E90FF]',
    description: 'Songs and playlists'
  },
  { 
    name: 'Entertainment', 
    icon: Film, 
    color: 'from-[#FFA500] to-[#9370DB]',
    description: 'Movies and shows'
  },
  { 
    name: 'Places to Eat', 
    icon: UtensilsCrossed, 
    color: 'from-[#40E0D0] to-[#FFA500]',
    description: 'Restaurants in London'
  },
  { 
    name: 'Meditation', 
    icon: Heart, 
    color: 'from-[#9370DB] to-[#40E0D0]',
    description: 'Relaxation and mindfulness'
  }
];

export default function ActivitySelector({ onCategorySelect, moodScore, onAdviceClick }: ActivitySelectorProps) {
  const getMoodMessage = () => {
    if (moodScore >= 4) {
      return "Awesome! Let's keep that positive energy flowing. Pick an activity:";
    } else if (moodScore === 3) {
      return "Sometimes we all need a little boost. Choose something to lift your spirits:";
    } else {
      return "It's okay to have tough days. Here are some activities that might help:";
    }
  };

  return (
    <div className="bg-white/20 backdrop-blur-md rounded-3xl p-6 border border-white/30 shadow-xl">
      <h3 className="text-white text-xl font-semibold mb-3 text-center">
        {getMoodMessage()}
      </h3>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mt-6">
        {categories.map((category) => {
          const Icon = category.icon;
          return (
            <button
              key={category.name}
              onClick={() => onCategorySelect(category.name)}
              className={`bg-gradient-to-br ${category.color} text-white p-6 rounded-2xl shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-200 active:scale-95`}
            >
              <Icon className="w-12 h-12 mb-3 mx-auto" />
              <h4 className="font-semibold text-lg mb-1">{category.name}</h4>
              <p className="text-sm text-white/90">{category.description}</p>
            </button>
          );
        })}
        {/* Advice Button */}
        <button
          onClick={onAdviceClick}
          className="bg-gradient-to-br from-[#FFA500] to-[#9370DB] text-white p-6 rounded-2xl shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-200 active:scale-95 ring-4 ring-white/30 animate-pulse"
        >
          <Lightbulb className="w-12 h-12 mb-3 mx-auto" />
          <h4 className="font-semibold text-lg mb-1">Get Advice</h4>
          <p className="text-sm text-white/90">Need help with something?</p>
        </button>
      </div>
    </div>
  );
}
