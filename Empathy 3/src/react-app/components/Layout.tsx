import { ReactNode } from 'react';
import { Link, useLocation } from 'react-router';
import { MessageCircle, TrendingUp, Settings, RotateCcw, Heart } from 'lucide-react';

interface LayoutProps {
  children: ReactNode;
  showResetMood?: boolean;
  onResetMood?: () => void;
}

export default function Layout({ children, showResetMood = false, onResetMood }: LayoutProps) {
  const location = useLocation();

  const tabs = [
    { path: '/', icon: MessageCircle, label: 'Home' },
    { path: '/journey', icon: TrendingUp, label: 'My Journey' },
    { path: '/settings', icon: Settings, label: 'Settings' }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#40E0D0] via-[#40E0D0] to-[#1E90FF] flex flex-col">
      {/* Header */}
      <header className="bg-white/10 backdrop-blur-md border-b border-white/20">
        <div className="max-w-4xl mx-auto px-4 py-4">
          <div className="flex items-center gap-4">
            <div className="relative w-20 h-20 flex items-center justify-center">
              <Heart className="absolute w-[72px] h-[72px] text-[#9370DB] fill-[#9370DB] drop-shadow-lg" style={{ transform: 'scale(1.0)' }} />
              <Heart className="absolute w-14 h-14 text-[#1E90FF] fill-[#1E90FF] drop-shadow-md" style={{ transform: 'scale(0.78)' }} />
              <Heart className="absolute w-10 h-10 text-[#40E0D0] fill-[#40E0D0] drop-shadow-sm" style={{ transform: 'scale(0.56)' }} />
              <Heart className="absolute w-6 h-6 text-[#FFA500] fill-[#FFA500]" style={{ transform: 'scale(0.33)' }} />
            </div>
            <h1 className="text-3xl font-bold text-white drop-shadow-md">Empathy</h1>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto">
        {children}
      </main>

      {/* Bottom Navigation */}
      <nav className="bg-white/10 backdrop-blur-md border-t border-white/20">
        <div className="max-w-4xl mx-auto px-4">
          <div className="flex justify-around py-2">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              const isActive = location.pathname === tab.path;
              
              return (
                <Link
                  key={tab.path}
                  to={tab.path}
                  className={`flex flex-col items-center gap-1 py-2 px-4 rounded-2xl transition-all ${
                    isActive
                      ? 'bg-[#1E90FF] text-white shadow-lg shadow-[#1E90FF]/50'
                      : 'text-white/70 hover:text-white hover:bg-white/10'
                  }`}
                >
                  <Icon className="w-5 h-5" />
                  <span className="text-xs font-medium">{tab.label}</span>
                </Link>
              );
            })}
            
            {showResetMood && onResetMood && location.pathname === '/' && (
              <button
                onClick={onResetMood}
                className="flex flex-col items-center gap-1 py-2 px-4 rounded-2xl transition-all text-white/70 hover:text-white hover:bg-white/10"
              >
                <RotateCcw className="w-5 h-5" />
                <span className="text-xs font-medium">Reset Mood</span>
              </button>
            )}
          </div>
        </div>
      </nav>
    </div>
  );
}
