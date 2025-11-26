import { ArrowLeft, Volume2, Bell, Moon, Sun, Info } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { Switch } from '@/components/ui/switch';
import { useAudio } from '@/contexts/AudioContext';
import BottomNav from '@/components/BottomNav';
import { useState } from 'react';

const Settings = () => {
  const navigate = useNavigate();
  const { isMusicEnabled, isSoundEnabled, toggleMusic, toggleSound, playClickSound } = useAudio();
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [notificationsEnabled, setNotificationsEnabled] = useState(true);

  const handleBack = () => {
    playClickSound();
    navigate(-1);
  };

  const handleToggleDarkMode = () => {
    playClickSound();
    setIsDarkMode(!isDarkMode);
  };

  const handleToggleNotifications = () => {
    playClickSound();
    setNotificationsEnabled(!notificationsEnabled);
  };

  const settingsSections = [
    {
      title: 'Audio',
      items: [
        {
          icon: Volume2,
          label: 'Background Music',
          description: 'Play ambient music in the app',
          enabled: isMusicEnabled,
          onToggle: () => {
            playClickSound();
            toggleMusic();
          },
        },
        {
          icon: Volume2,
          label: 'Sound Effects',
          description: 'Play feedback sounds for interactions',
          enabled: isSoundEnabled,
          onToggle: () => {
            playClickSound();
            toggleSound();
          },
        },
      ],
    },
    {
      title: 'Appearance',
      items: [
        {
          icon: isDarkMode ? Moon : Sun,
          label: 'Dark Mode',
          description: 'Switch between light and dark themes',
          enabled: isDarkMode,
          onToggle: handleToggleDarkMode,
        },
      ],
    },
    {
      title: 'Notifications',
      items: [
        {
          icon: Bell,
          label: 'Push Notifications',
          description: 'Receive updates about your media',
          enabled: notificationsEnabled,
          onToggle: handleToggleNotifications,
        },
      ],
    },
  ];

  return (
    <div className="min-h-screen bg-background pb-24">
      {/* Header */}
      <div className="bg-gradient-to-br from-primary/10 to-secondary/10 px-4 pt-8 pb-6 sticky top-0 z-10 backdrop-blur-sm">
        <div className="max-w-md mx-auto">
          <div className="flex items-center gap-3">
            <button
              onClick={handleBack}
              className="p-2 rounded-full hover:bg-card/50 transition-colors"
              aria-label="Go back"
            >
              <ArrowLeft className="w-6 h-6" />
            </button>
            <h1 className="text-2xl font-bold text-foreground">Settings</h1>
          </div>
        </div>
      </div>

      {/* Settings Content */}
      <div className="max-w-md mx-auto px-4 pt-6 space-y-6">
        {settingsSections.map((section) => (
          <div key={section.title} className="space-y-3">
            <h2 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider px-1">
              {section.title}
            </h2>
            <div className="gallery-card divide-y divide-border">
              {section.items.map((item, index) => {
                const Icon = item.icon;
                return (
                  <div key={index} className="flex items-center gap-4 p-4">
                    <div className="p-2 rounded-xl bg-primary/10">
                      <Icon className="w-5 h-5 text-primary" />
                    </div>
                    <div className="flex-1">
                      <h3 className="font-semibold text-foreground">{item.label}</h3>
                      <p className="text-sm text-muted-foreground">{item.description}</p>
                    </div>
                    <Switch checked={item.enabled} onCheckedChange={item.onToggle} />
                  </div>
                );
              })}
            </div>
          </div>
        ))}

        {/* About Section */}
        <div className="gallery-card p-6 text-center space-y-3">
          <div className="w-16 h-16 mx-auto bg-gradient-to-br from-primary to-secondary rounded-2xl flex items-center justify-center shadow-lg">
            <Info className="w-8 h-8 text-white" />
          </div>
          <div>
            <h3 className="font-bold text-lg">MediaFlow</h3>
            <p className="text-sm text-muted-foreground">Version 1.0.0</p>
          </div>
          <p className="text-xs text-muted-foreground leading-relaxed">
            A beautiful multimedia gallery app designed for seamless browsing and organization of
            your photos, videos, and music.
          </p>
        </div>

        {/* Audio Status Indicator */}
        {(isMusicEnabled || isSoundEnabled) && (
          <div className="gallery-card p-4 flex items-center gap-3">
            <div className="flex gap-1 items-end">
              <div className="w-1 h-3 bg-primary rounded-full animate-pulse"></div>
              <div className="w-1 h-5 bg-primary rounded-full animate-pulse delay-75"></div>
              <div className="w-1 h-4 bg-primary rounded-full animate-pulse delay-150"></div>
            </div>
            <div className="text-sm">
              <span className="font-medium text-foreground">Audio Features Active</span>
              <p className="text-xs text-muted-foreground">
                {isMusicEnabled && isSoundEnabled
                  ? 'Music and sounds enabled'
                  : isMusicEnabled
                  ? 'Music enabled'
                  : 'Sounds enabled'}
              </p>
            </div>
          </div>
        )}
      </div>

      <BottomNav />
    </div>
  );
};

export default Settings;
