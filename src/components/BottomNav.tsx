import { Home, Image, Music, Video, Settings } from 'lucide-react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useAudio } from '@/contexts/AudioContext';

const BottomNav = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { playClickSound } = useAudio();

  const navItems = [
    { icon: Home, label: 'Home', path: '/home' },
    { icon: Image, label: 'Photos', path: '/album/photos' },
    { icon: Video, label: 'Videos', path: '/album/videos' },
    { icon: Music, label: 'Music', path: '/album/music' },
    { icon: Settings, label: 'Settings', path: '/settings' },
  ];

  const handleNavClick = (path: string) => {
    playClickSound();
    navigate(path);
  };

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-card border-t border-border shadow-lg">
      <div className="max-w-md mx-auto px-4 py-3 flex justify-around items-center">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = location.pathname === item.path;
          return (
            <button
              key={item.path}
              onClick={() => handleNavClick(item.path)}
              className={`flex flex-col items-center gap-1 transition-colors ${
                isActive ? 'text-primary' : 'text-muted-foreground'
              }`}
            >
              <Icon className={`w-6 h-6 nav-icon ${isActive ? 'fill-primary' : ''}`} />
              <span className="text-xs font-medium">{item.label}</span>
            </button>
          );
        })}
      </div>
    </nav>
  );
};

export default BottomNav;
