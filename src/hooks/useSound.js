import { useState, useEffect, useCallback } from 'react';

// Custom hook for sound management
const useSound = () => {
  const [isMuted, setIsMuted] = useState(() => {
    const saved = localStorage.getItem('projectpulse-sound-muted');
    return saved ? JSON.parse(saved) : true; // Default muted
  });

  useEffect(() => {
    localStorage.setItem('projectpulse-sound-muted', JSON.stringify(isMuted));
  }, [isMuted]);

  const playSound = useCallback((type = 'click') => {
    if (isMuted) return;

    // Create audio context for programmatic sound generation
    const audioContext = new (window.AudioContext || window.webkitAudioContext)();
    const oscillator = audioContext?.createOscillator();
    const gainNode = audioContext?.createGain();

    oscillator?.connect(gainNode);
    gainNode?.connect(audioContext?.destination);

    // Sound configurations
    const sounds = {
      click: { frequency: 800, duration: 0.1, volume: 0.1 },
      success: { frequency: 600, duration: 0.2, volume: 0.15 },
      notification: { frequency: 400, duration: 0.3, volume: 0.1 },
      move: { frequency: 500, duration: 0.15, volume: 0.08 }
    };

    const sound = sounds?.[type] || sounds?.click;

    oscillator?.frequency?.setValueAtTime(sound?.frequency, audioContext?.currentTime);
    oscillator.type = 'sine';

    gainNode?.gain?.setValueAtTime(0, audioContext?.currentTime);
    gainNode?.gain?.linearRampToValueAtTime(sound?.volume, audioContext?.currentTime + 0.01);
    gainNode?.gain?.exponentialRampToValueAtTime(0.001, audioContext?.currentTime + sound?.duration);

    oscillator?.start(audioContext?.currentTime);
    oscillator?.stop(audioContext?.currentTime + sound?.duration);
  }, [isMuted]);

  const toggleMute = useCallback(() => {
    setIsMuted(prev => !prev);
  }, []);

  return { playSound, isMuted, toggleMute };
};

export default useSound;