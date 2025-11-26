import React, { createContext, useContext, useState, useRef, useEffect } from 'react';
import { toast } from 'sonner';

interface AudioContextType {
  isMusicEnabled: boolean;
  isSoundEnabled: boolean;
  toggleMusic: () => void;
  toggleSound: () => void;
  playClickSound: () => void;
  playSwipeSound: () => void;
  playSuccessSound: () => void;
  playErrorSound: () => void;
  playNotificationSound: () => void;
}

const AudioContext = createContext<AudioContextType | undefined>(undefined);

export const AudioProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [isMusicEnabled, setIsMusicEnabled] = useState(true);
  const [isSoundEnabled, setIsSoundEnabled] = useState(true);
  const audioContextRef = useRef<AudioContext | null>(null);
  const backgroundOscillatorRef = useRef<OscillatorNode | null>(null);
  const backgroundGainRef = useRef<GainNode | null>(null);

  useEffect(() => {
    // Initialize Web Audio API context
    audioContextRef.current = new (window.AudioContext || (window as any).webkitAudioContext)();
    
    return () => {
      if (backgroundOscillatorRef.current) {
        backgroundOscillatorRef.current.stop();
      }
      if (audioContextRef.current) {
        audioContextRef.current.close();
      }
    };
  }, []);

  useEffect(() => {
    if (!audioContextRef.current) return;

    // Clean up any existing oscillator
    if (backgroundOscillatorRef.current) {
      try {
        backgroundOscillatorRef.current.stop();
      } catch (e) {
        // Oscillator already stopped
      }
      backgroundOscillatorRef.current = null;
    }

    if (isMusicEnabled) {
      // Start background music
      const oscillator = audioContextRef.current.createOscillator();
      const gainNode = audioContextRef.current.createGain();
      
      oscillator.type = 'sine';
      oscillator.frequency.setValueAtTime(220, audioContextRef.current.currentTime); // A3 note
      gainNode.gain.setValueAtTime(0.05, audioContextRef.current.currentTime); // Very subtle
      
      oscillator.connect(gainNode);
      gainNode.connect(audioContextRef.current.destination);
      
      oscillator.start();
      
      backgroundOscillatorRef.current = oscillator;
      backgroundGainRef.current = gainNode;
    }
  }, [isMusicEnabled]);

  const toggleMusic = () => {
    setIsMusicEnabled(!isMusicEnabled);
  };

  const toggleSound = () => {
    setIsSoundEnabled(!isSoundEnabled);
  };

  const playTone = (frequency: number, duration: number, type: OscillatorType = 'sine') => {
    if (!isSoundEnabled || !audioContextRef.current) return;

    const oscillator = audioContextRef.current.createOscillator();
    const gainNode = audioContextRef.current.createGain();
    
    oscillator.type = type;
    oscillator.frequency.setValueAtTime(frequency, audioContextRef.current.currentTime);
    
    gainNode.gain.setValueAtTime(0.3, audioContextRef.current.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.01, audioContextRef.current.currentTime + duration);
    
    oscillator.connect(gainNode);
    gainNode.connect(audioContextRef.current.destination);
    
    oscillator.start();
    oscillator.stop(audioContextRef.current.currentTime + duration);
  };

  const playClickSound = () => {
    playTone(800, 0.1, 'sine'); // Short, sharp click
  };

  const playSwipeSound = () => {
    if (!audioContextRef.current) return;
    
    // Ascending swoosh sound
    const oscillator = audioContextRef.current.createOscillator();
    const gainNode = audioContextRef.current.createGain();
    
    oscillator.type = 'sine';
    oscillator.frequency.setValueAtTime(200, audioContextRef.current.currentTime);
    oscillator.frequency.exponentialRampToValueAtTime(600, audioContextRef.current.currentTime + 0.2);
    
    gainNode.gain.setValueAtTime(0.2, audioContextRef.current.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.01, audioContextRef.current.currentTime + 0.2);
    
    oscillator.connect(gainNode);
    gainNode.connect(audioContextRef.current.destination);
    
    oscillator.start();
    oscillator.stop(audioContextRef.current.currentTime + 0.2);
  };

  const playSuccessSound = () => {
    if (!audioContextRef.current) return;
    
    // Pleasant two-note chime
    playTone(523.25, 0.15); // C5
    setTimeout(() => playTone(659.25, 0.2), 100); // E5
    
    toast.success('Success', {
      duration: 1000,
    });
  };

  const playErrorSound = () => {
    if (!audioContextRef.current) return;
    
    // Descending error tone
    const oscillator = audioContextRef.current.createOscillator();
    const gainNode = audioContextRef.current.createGain();
    
    oscillator.type = 'sawtooth';
    oscillator.frequency.setValueAtTime(400, audioContextRef.current.currentTime);
    oscillator.frequency.exponentialRampToValueAtTime(200, audioContextRef.current.currentTime + 0.3);
    
    gainNode.gain.setValueAtTime(0.2, audioContextRef.current.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.01, audioContextRef.current.currentTime + 0.3);
    
    oscillator.connect(gainNode);
    gainNode.connect(audioContextRef.current.destination);
    
    oscillator.start();
    oscillator.stop(audioContextRef.current.currentTime + 0.3);
    
    toast.error('Error', {
      duration: 1000,
    });
  };

  const playNotificationSound = () => {
    if (!audioContextRef.current) return;
    
    // Three-note notification
    playTone(659.25, 0.1); // E5
    setTimeout(() => playTone(783.99, 0.1), 80); // G5
    setTimeout(() => playTone(659.25, 0.15), 160); // E5
    
    toast('🔔 Notification', {
      description: 'New activity detected',
      duration: 1500,
    });
  };

  return (
    <AudioContext.Provider
      value={{
        isMusicEnabled,
        isSoundEnabled,
        toggleMusic,
        toggleSound,
        playClickSound,
        playSwipeSound,
        playSuccessSound,
        playErrorSound,
        playNotificationSound,
      }}
    >
      {children}
    </AudioContext.Provider>
  );
};

export const useAudio = () => {
  const context = useContext(AudioContext);
  if (context === undefined) {
    throw new Error('useAudio must be used within an AudioProvider');
  }
  return context;
};
