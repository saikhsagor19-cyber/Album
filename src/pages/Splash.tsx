import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Volume2, VolumeX } from 'lucide-react';
import { useAudio } from '@/contexts/AudioContext';

const Splash = () => {
  const navigate = useNavigate();
  const { isMusicEnabled, toggleMusic } = useAudio();

  useEffect(() => {
    const timer = setTimeout(() => {
      navigate('/home');
    }, 3000);

    return () => clearTimeout(timer);
  }, [navigate]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary/10 via-background to-secondary/10 flex flex-col items-center justify-center px-4 relative overflow-hidden">
      {/* Background decorative elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-1/2 -right-1/2 w-96 h-96 bg-primary/5 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute -bottom-1/2 -left-1/2 w-96 h-96 bg-secondary/5 rounded-full blur-3xl animate-pulse delay-75"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 text-center space-y-6 animate-fade-in">
        <div className="w-24 h-24 mx-auto bg-gradient-to-br from-primary to-secondary rounded-3xl shadow-2xl flex items-center justify-center transform hover:scale-110 transition-transform duration-300">
          <div className="text-4xl">📸</div>
        </div>
        
        <div>
          <h1 className="text-5xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent mb-2">
            MediaFlow
          </h1>
          <p className="text-muted-foreground text-lg">
            Your multimedia gallery
          </p>
        </div>

        <div className="flex gap-2 items-center justify-center pt-4">
          <div className="w-2 h-2 bg-primary rounded-full animate-bounce"></div>
          <div className="w-2 h-2 bg-primary rounded-full animate-bounce delay-75"></div>
          <div className="w-2 h-2 bg-primary rounded-full animate-bounce delay-150"></div>
        </div>
      </div>

      {/* Audio toggle */}
      <button
        onClick={toggleMusic}
        className="absolute top-8 right-8 p-3 rounded-full bg-card/80 backdrop-blur-sm shadow-md hover:shadow-lg transition-all"
        aria-label={isMusicEnabled ? 'Mute music' : 'Unmute music'}
      >
        {isMusicEnabled ? (
          <Volume2 className="w-5 h-5 text-primary" />
        ) : (
          <VolumeX className="w-5 h-5 text-muted-foreground" />
        )}
      </button>

      {/* Music indicator */}
      {isMusicEnabled && (
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex items-center gap-2 px-4 py-2 bg-card/80 backdrop-blur-sm rounded-full shadow-md">
          <div className="flex gap-1 items-end">
            <div className="w-1 h-3 bg-primary rounded-full animate-pulse"></div>
            <div className="w-1 h-5 bg-primary rounded-full animate-pulse delay-75"></div>
            <div className="w-1 h-4 bg-primary rounded-full animate-pulse delay-150"></div>
          </div>
          <span className="text-xs text-muted-foreground">Background music playing</span>
        </div>
      )}
    </div>
  );
};

export default Splash;
