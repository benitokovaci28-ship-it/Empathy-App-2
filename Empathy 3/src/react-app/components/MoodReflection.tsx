import { useState } from 'react';
import { Send, Clock } from 'lucide-react';

interface MoodReflectionProps {
  moodScore: number;
  moodEmoji: string;
  onComplete: () => void;
}

export default function MoodReflection({ moodScore, moodEmoji, onComplete }: MoodReflectionProps) {
  const [reflection, setReflection] = useState('');
  const [relaxationStarted, setRelaxationStarted] = useState(false);
  const [timeRemaining, setTimeRemaining] = useState(300); // 5 minutes in seconds

  const isLowMood = moodScore <= 3;

  const startRelaxation = () => {
    setRelaxationStarted(true);
    const interval = setInterval(() => {
      setTimeRemaining((prev) => {
        if (prev <= 1) {
          clearInterval(interval);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
  };

  const skipRelaxation = () => {
    onComplete();
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  if (relaxationStarted && timeRemaining > 0) {
    return (
      <div className="max-w-2xl mx-auto">
        <div className="bg-white/20 backdrop-blur-md rounded-3xl p-8 border border-white/30 shadow-xl">
          <div className="text-center">
            <Clock className="w-16 h-16 text-white mx-auto mb-4 animate-pulse" />
            <h3 className="text-white text-2xl font-semibold mb-3">
              Take a moment to breathe
            </h3>
            <p className="text-white/90 mb-6">
              Close your eyes, take deep breaths, and let your thoughts settle.
            </p>
            <div className="text-6xl font-bold text-white mb-6">
              {formatTime(timeRemaining)}
            </div>
            <p className="text-white/80 text-sm mb-4">
              Focus on your breathing. In through your nose, out through your mouth.
            </p>
            <button
              onClick={onComplete}
              className="bg-gradient-to-r from-[#1E90FF] to-[#40E0D0] text-white px-6 py-3 rounded-full font-medium hover:shadow-lg hover:shadow-[#1E90FF]/50 transition-all"
            >
              I'm feeling better, continue
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (relaxationStarted && timeRemaining === 0) {
    return (
      <div className="max-w-2xl mx-auto">
        <div className="bg-white/20 backdrop-blur-md rounded-3xl p-8 border border-white/30 shadow-xl text-center">
          <span className="text-6xl mb-4 block">✨</span>
          <h3 className="text-white text-2xl font-semibold mb-3">
            Well done
          </h3>
          <p className="text-white/90 mb-6">
            You've taken an important moment for yourself. Let's explore some activities that might help.
          </p>
          <button
            onClick={onComplete}
            className="bg-gradient-to-r from-[#1E90FF] to-[#40E0D0] text-white px-8 py-3 rounded-full font-medium hover:shadow-lg hover:shadow-[#1E90FF]/50 transition-all active:scale-95"
          >
            Continue
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto">
      <div className="bg-white/20 backdrop-blur-md rounded-3xl p-8 border border-white/30 shadow-xl">
        <div className="text-center mb-6">
          <span className="text-6xl mb-3 block">{moodEmoji}</span>
          {isLowMood ? (
            <>
              <h3 className="text-white text-2xl font-semibold mb-3">
                I hear you, and it's okay to feel this way
              </h3>
              <p className="text-white/90 mb-4">
                Want to share what's weighing on you? Writing it down can help.
              </p>
            </>
          ) : (
            <>
              <h3 className="text-white text-2xl font-semibold mb-3">
                That's wonderful to hear!
              </h3>
              <p className="text-white/90 mb-4">
                What's bringing you joy today? Let's celebrate the good moments.
              </p>
            </>
          )}
        </div>

        <div className="bg-white/90 p-6 rounded-xl mb-6">
          <textarea
            value={reflection}
            onChange={(e) => setReflection(e.target.value)}
            placeholder={isLowMood ? "I'm feeling this way because..." : "Today went well because..."}
            className="w-full bg-white border-2 border-gray-300 text-gray-800 px-4 py-3 rounded-xl focus:outline-none focus:border-[#1E90FF] min-h-[120px] resize-none"
          />
        </div>

        {isLowMood ? (
          <div className="space-y-3">
            <p className="text-white text-center mb-4">
              Before we continue, would you like to take 5 minutes to relax and center yourself?
            </p>
            <div className="flex gap-3">
              <button
                onClick={startRelaxation}
                className="flex-1 bg-gradient-to-r from-[#9370DB] to-[#1E90FF] text-white px-6 py-3 rounded-full font-medium hover:shadow-lg hover:shadow-[#9370DB]/50 transition-all active:scale-95"
              >
                Yes, let's take a moment
              </button>
              <button
                onClick={skipRelaxation}
                className="flex-1 bg-white/20 text-white px-6 py-3 rounded-full font-medium hover:bg-white/30 transition-all active:scale-95 border border-white/30"
              >
                No, continue to activities
              </button>
            </div>
          </div>
        ) : (
          <button
            onClick={onComplete}
            className="w-full bg-gradient-to-r from-[#1E90FF] to-[#40E0D0] text-white px-6 py-3 rounded-full font-medium hover:shadow-lg hover:shadow-[#1E90FF]/50 transition-all active:scale-95 flex items-center justify-center gap-2"
          >
            <span>Continue to activities</span>
            <Send className="w-5 h-5" />
          </button>
        )}
      </div>
    </div>
  );
}
