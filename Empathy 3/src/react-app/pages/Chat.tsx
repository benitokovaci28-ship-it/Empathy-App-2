import { useState, useEffect } from 'react';
import Layout from '@/react-app/components/Layout';
import MoodSelector from '@/react-app/components/MoodSelector';
import MoodReflection from '@/react-app/components/MoodReflection';
import ActivitySelector from '@/react-app/components/ActivitySelector';
import ActivityList from '@/react-app/components/ActivityList';
import SavedActivities from '@/react-app/components/SavedActivities';
import AdviceWidget from '@/react-app/components/AdviceWidget';

type ViewState = 'mood' | 'reflection' | 'categories' | 'activities';

export default function Chat() {
  const [viewState, setViewState] = useState<ViewState>('mood');
  const [currentMoodScore, setCurrentMoodScore] = useState<number>(3);
  const [currentMoodEmoji, setCurrentMoodEmoji] = useState<string>('😐');
  const [selectedCategory, setSelectedCategory] = useState<string>('');
  const [pulseCompleted, setPulseCompleted] = useState(false);
  const [showAdviceWidget, setShowAdviceWidget] = useState(false);

  useEffect(() => {
    // Check if daily pulse was completed today
    const lastPulse = localStorage.getItem('lastDailyPulse');
    const today = new Date().toDateString();
    if (lastPulse === today) {
      setPulseCompleted(true);
      setViewState('categories');
    }
  }, []);

  const handleMoodSelect = async (score: number, emoji: string) => {
    setCurrentMoodScore(score);
    setCurrentMoodEmoji(emoji);
    setViewState('reflection');
  };

  const handleReflectionComplete = async () => {
    try {
      // Save mood to database
      await fetch('/api/mood', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ moodScore: currentMoodScore, emoji: currentMoodEmoji })
      });

      // Mark pulse as completed
      localStorage.setItem('lastDailyPulse', new Date().toDateString());
      setPulseCompleted(true);
      setViewState('categories');
    } catch (error) {
      console.error('Error handling mood selection:', error);
    }
  };

  const handleCategorySelect = (category: string) => {
    setSelectedCategory(category);
    setViewState('activities');
  };

  const handleBackToCategories = () => {
    setViewState('categories');
    setSelectedCategory('');
  };

  const handleResetMood = () => {
    setViewState('mood');
    setPulseCompleted(false);
  };

  const handleActivitySave = async (activityName: string, subcategory: string) => {
    try {
      await fetch('/api/activities', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          category: selectedCategory,
          subcategory,
          activityName,
          moodScore: currentMoodScore
        })
      });
      // Trigger a re-render of SavedActivities by dispatching a custom event
      window.dispatchEvent(new CustomEvent('activitySaved'));
    } catch (error) {
      console.error('Error saving activity:', error);
    }
  };

  return (
    <Layout 
      showResetMood={pulseCompleted} 
      onResetMood={handleResetMood}
    >
      <div className="max-w-6xl mx-auto p-4">
        {viewState === 'mood' && (
          <div className="max-w-2xl mx-auto">
            <MoodSelector onMoodSelect={handleMoodSelect} disabled={false} />
          </div>
        )}

        {viewState === 'reflection' && (
          <MoodReflection
            moodScore={currentMoodScore}
            moodEmoji={currentMoodEmoji}
            onComplete={handleReflectionComplete}
          />
        )}

        {viewState === 'categories' && (
          <ActivitySelector 
            onCategorySelect={handleCategorySelect}
            moodScore={currentMoodScore}
            onAdviceClick={() => setShowAdviceWidget(true)}
          />
        )}

        {viewState === 'activities' && (
          <ActivityList
            category={selectedCategory}
            moodScore={currentMoodScore}
            onBack={handleBackToCategories}
            onActivitySave={handleActivitySave}
          />
        )}

        <SavedActivities />
        <AdviceWidget 
          isOpen={showAdviceWidget}
          onClose={() => setShowAdviceWidget(false)}
        />
      </div>
    </Layout>
  );
}
