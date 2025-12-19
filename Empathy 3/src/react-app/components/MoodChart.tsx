import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

interface MoodEntry {
  id: number;
  mood_score: number;
  emoji: string;
  created_at: string;
}

interface MoodChartProps {
  moods: MoodEntry[];
}

export default function MoodChart({ moods }: MoodChartProps) {
  const chartData = moods.map(mood => {
    const date = new Date(mood.created_at);
    return {
      date: date.toLocaleDateString('en-GB', { day: 'numeric', month: 'short' }),
      score: mood.mood_score,
      emoji: mood.emoji,
      fullDate: date.toLocaleDateString('en-GB')
    };
  });

  if (chartData.length === 0) {
    return (
      <div className="bg-white/20 backdrop-blur-md rounded-3xl p-8 border border-white/30 shadow-xl">
        <p className="text-white text-center">
          Start tracking your mood to see your journey unfold here.
        </p>
      </div>
    );
  }

  return (
    <div className="bg-white/20 backdrop-blur-md rounded-3xl p-6 border border-white/30 shadow-xl">
      <h3 className="text-white text-lg font-semibold mb-4">Your Mood Journey</h3>
      <ResponsiveContainer width="100%" height={300}>
        <LineChart data={chartData}>
          <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.2)" />
          <XAxis 
            dataKey="date" 
            stroke="white"
            style={{ fontSize: '12px' }}
          />
          <YAxis 
            domain={[0, 6]}
            ticks={[1, 2, 3, 4, 5]}
            stroke="white"
            style={{ fontSize: '12px' }}
          />
          <Tooltip
            contentStyle={{
              backgroundColor: 'rgba(255,255,255,0.9)',
              border: 'none',
              borderRadius: '12px',
              padding: '8px 12px'
            }}
            formatter={(value: number | undefined, _name: string | undefined, props: any) => [
              `${props.payload.emoji} ${value ?? 0}`,
              'Mood'
            ]}
            labelFormatter={(label: string) => chartData.find(d => d.date === label)?.fullDate || label}
          />
          <Line
            type="monotone"
            dataKey="score"
            stroke="#1E90FF"
            strokeWidth={3}
            dot={{ fill: '#FFA500', r: 5 }}
            activeDot={{ r: 7 }}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
