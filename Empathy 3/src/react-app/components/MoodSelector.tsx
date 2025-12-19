interface MoodSelectorProps {
  onMoodSelect: (score: number, emoji: string) => void;
  disabled?: boolean;
}

const moods = [
  { score: 1, emoji: '😢', label: 'Very Sad' },
  { score: 2, emoji: '😕', label: 'Meh' },
  { score: 3, emoji: '😐', label: 'Okay' },
  { score: 4, emoji: '🙂', label: 'Good' },
  { score: 5, emoji: '😁', label: 'Awesome!' }
];

export default function MoodSelector({ onMoodSelect, disabled = false }: MoodSelectorProps) {
  return (
    <div className="bg-white/20 backdrop-blur-md rounded-3xl p-6 border border-white/30 shadow-xl">
      <h3 className="text-white text-lg font-semibold mb-4 text-center">
        How's your heart today?
      </h3>
      <div className="flex justify-between gap-2">
        {moods.map((mood) => (
          <button
            key={mood.score}
            onClick={() => onMoodSelect(mood.score, mood.emoji)}
            disabled={disabled}
            className="flex flex-col items-center gap-2 p-3 rounded-2xl bg-white/10 hover:bg-white/20 border border-white/20 transition-all hover:scale-105 active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <span className="text-4xl">{mood.emoji}</span>
            <span className="text-white text-xs font-medium">{mood.label}</span>
          </button>
        ))}
      </div>
    </div>
  );
}
