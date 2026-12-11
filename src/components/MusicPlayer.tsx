import React, { useState, useEffect } from 'react';
import { Volume2, VolumeX } from 'lucide-react';
import { weddingAudio } from '../utils/sound';

interface MusicPlayerProps {
  autoPlayTriggered?: boolean;
}

export const MusicPlayer: React.FC<MusicPlayerProps> = ({ autoPlayTriggered }) => {
  const [isPlaying, setIsPlaying] = useState<boolean>(() => weddingAudio.getStatus());
  const [isHovered, setIsHovered] = useState<boolean>(false);

  useEffect(() => {
    if (autoPlayTriggered && !weddingAudio.getStatus()) {
      weddingAudio.play();
    }
    setIsPlaying(weddingAudio.getStatus());
  }, [autoPlayTriggered]);

  const toggleMusic = () => {
    const newState = weddingAudio.toggle();
    setIsPlaying(newState);
  };

  return (
    <div className="fixed bottom-5 right-5 sm:bottom-6 sm:right-6 z-50 flex items-center gap-3">
      {/* Tooltip */}
      <div
        className={`pointer-events-none hidden sm:block rounded-full bg-white/95 px-3.5 py-1.5 text-xs font-medium tracking-wide text-maroon-800 shadow-md backdrop-blur-md transition-all duration-300 border border-gold-300 ${
          isHovered ? 'translate-x-0 opacity-100' : 'translate-x-2 opacity-0'
        }`}
      >
        {isPlaying ? 'Pause Melody' : 'Play Wedding Melody'}
      </div>

      <button
        type="button"
        onClick={toggleMusic}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        aria-label={isPlaying ? 'Pause wedding music' : 'Play wedding music'}
        className={`group relative flex h-12 w-12 sm:h-13 sm:w-13 items-center justify-center rounded-full border border-gold-400/80 bg-gradient-to-tr from-[#FAF4E8] via-[#FFFDF9] to-[#F5EFEB] p-3 text-maroon-700 shadow-lg shadow-maroon-900/15 transition-all duration-500 hover:scale-108 hover:border-gold-500 active:scale-95 cursor-pointer ${
          isPlaying ? 'ring-2 ring-gold-400/50 ring-offset-2 ring-offset-ivory-100' : ''
        }`}
      >
        {isPlaying && (
          <div className="absolute inset-1 rounded-full border border-dashed border-gold-500/50 animate-spin-slow pointer-events-none" />
        )}

        {isPlaying && (
          <span className="absolute -inset-1 rounded-full bg-gold-400/20 animate-ping opacity-60 pointer-events-none" />
        )}

        {isPlaying ? (
          <div className="relative flex items-center justify-center">
            <Volume2 className="h-5 w-5 text-maroon-700 transition-transform duration-300 group-hover:scale-110" />
            <span className="absolute -top-1 -right-1 flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-gold-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-gold-500" />
            </span>
          </div>
        ) : (
          <div className="flex items-center justify-center text-stone-500 group-hover:text-maroon-700 transition-colors">
            <VolumeX className="h-5 w-5" />
          </div>
        )}
      </button>
    </div>
  );
};

export const MusicControl = MusicPlayer;
