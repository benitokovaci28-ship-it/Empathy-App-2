import { useState } from 'react';
import { Lightbulb, X, Send } from 'lucide-react';
import { activityData } from '@/react-app/data/activityData';

interface AdviceWidgetProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function AdviceWidget({ isOpen, onClose }: AdviceWidgetProps) {
  const [problem, setProblem] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');
  const [recommendation, setRecommendation] = useState<{
    title: string;
    subtitle?: string;
    details?: string;
    url?: string;
  } | null>(null);

  const categories = ['Sports', 'Music', 'Entertainment', 'Places to Eat', 'Meditation'];

  const getRecommendation = () => {
    if (!selectedCategory || !problem.trim()) return;

    const categoryData = activityData[selectedCategory];
    const subcategories = categoryData.subcategories.filter(sub => sub !== 'Other');
    
    // Pick a random subcategory
    const randomSubcategory = subcategories[Math.floor(Math.random() * subcategories.length)];
    const activities = categoryData.activities[randomSubcategory];
    
    // Pick a random activity
    if (activities && activities.length > 0) {
      const randomActivity = activities[Math.floor(Math.random() * activities.length)];
      setRecommendation(randomActivity);
    }
  };

  const handleClose = () => {
    onClose();
    setProblem('');
    setSelectedCategory('');
    setRecommendation(null);
  };

  const handleGetAdvice = () => {
    getRecommendation();
  };

  return (
    <>
      {/* Modal Overlay */}
      {isOpen && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white/95 backdrop-blur-md rounded-3xl p-6 max-w-lg w-full shadow-2xl relative">
            {/* Close Button */}
            <button
              onClick={handleClose}
              className="absolute top-4 right-4 text-gray-500 hover:text-gray-700 transition-colors"
            >
              <X className="w-6 h-6" />
            </button>

            {!recommendation ? (
              <>
                {/* Input Section */}
                <div className="mb-6">
                  <div className="flex items-center gap-2 mb-4">
                    <Lightbulb className="w-8 h-8 text-[#FFA500]" />
                    <h3 className="text-2xl font-bold text-gray-800">Need Some Advice?</h3>
                  </div>
                  <p className="text-gray-600 mb-4">
                    Tell us what's on your mind, and we'll suggest something to help you feel better.
                  </p>
                </div>

                <div className="space-y-4">
                  <div>
                    <label className="block text-gray-700 font-medium mb-2">
                      What's weighing on you?
                    </label>
                    <textarea
                      value={problem}
                      onChange={(e) => setProblem(e.target.value)}
                      placeholder="I'm stressed about..."
                      className="w-full bg-white border-2 border-gray-300 text-gray-800 px-4 py-3 rounded-xl focus:outline-none focus:border-[#1E90FF] min-h-[100px] resize-none"
                    />
                  </div>

                  <div>
                    <label className="block text-gray-700 font-medium mb-2">
                      What kind of activity might help?
                    </label>
                    <div className="grid grid-cols-2 gap-2">
                      {categories.map((cat) => (
                        <button
                          key={cat}
                          onClick={() => setSelectedCategory(cat)}
                          className={`p-3 rounded-xl font-medium transition-all ${
                            selectedCategory === cat
                              ? 'bg-gradient-to-r from-[#1E90FF] to-[#40E0D0] text-white shadow-lg'
                              : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                          }`}
                        >
                          {cat}
                        </button>
                      ))}
                    </div>
                  </div>

                  <button
                    onClick={handleGetAdvice}
                    disabled={!problem.trim() || !selectedCategory}
                    className="w-full bg-gradient-to-r from-[#FFA500] to-[#9370DB] text-white px-6 py-3 rounded-full font-medium hover:shadow-lg hover:shadow-[#FFA500]/50 transition-all active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                  >
                    <span>Get Advice</span>
                    <Send className="w-5 h-5" />
                  </button>
                </div>
              </>
            ) : (
              <>
                {/* Recommendation Section */}
                <div className="mb-6">
                  <div className="flex items-center gap-2 mb-4">
                    <Lightbulb className="w-8 h-8 text-[#FFA500]" />
                    <h3 className="text-2xl font-bold text-gray-800">Here's our advice</h3>
                  </div>
                  <p className="text-gray-600 mb-4">
                    Based on your situation, we think this might help you feel better:
                  </p>
                </div>

                <div className="bg-gradient-to-br from-[#40E0D0]/10 to-[#1E90FF]/10 p-5 rounded-xl mb-4 border-2 border-[#1E90FF]/20">
                  <h4 className="text-gray-900 font-bold text-xl mb-2">{recommendation.title}</h4>
                  {recommendation.subtitle && (
                    <p className="text-gray-600 text-sm font-medium mb-2">{recommendation.subtitle}</p>
                  )}
                  {recommendation.details && (
                    <p className="text-gray-700 text-sm leading-relaxed whitespace-pre-line">
                      {recommendation.details}
                    </p>
                  )}
                  {recommendation.url && (
                    <a
                      href={recommendation.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 mt-4 text-[#1E90FF] font-medium hover:text-[#1E90FF]/80 transition-colors"
                    >
                      <span>Learn more</span>
                      <Send className="w-4 h-4" />
                    </a>
                  )}
                </div>

                <div className="flex gap-3">
                  <button
                    onClick={() => {
                      setRecommendation(null);
                      setProblem('');
                      setSelectedCategory('');
                    }}
                    className="flex-1 bg-gray-200 text-gray-700 px-6 py-3 rounded-full font-medium hover:bg-gray-300 transition-all"
                  >
                    Try Again
                  </button>
                  <button
                    onClick={handleClose}
                    className="flex-1 bg-gradient-to-r from-[#1E90FF] to-[#40E0D0] text-white px-6 py-3 rounded-full font-medium hover:shadow-lg hover:shadow-[#1E90FF]/50 transition-all"
                  >
                    Thanks!
                  </button>
                </div>
              </>
            )}
          </div>
        </div>
      )}
    </>
  );
}
