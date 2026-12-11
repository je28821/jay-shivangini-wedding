import React, { useState, useCallback } from 'react';
import { motion } from 'framer-motion';
import { FloatingPetals } from './components/FloatingPetals';
import { MusicControl } from './components/MusicPlayer';
import { WeddingCover } from './components/WeddingCover';
import { WeddingHero } from './components/WeddingHero';
import { WeddingEvents } from './components/WeddingEvents';
import { WeddingLocations } from './components/WeddingLocations';
import { CoupleGallery } from './components/CoupleGallery';
import { weddingAudio } from './utils/sound';

export const App: React.FC = () => {
  const [isCoverMounted, setIsCoverMounted] = useState(true);
  const [isOpeningSequence, setIsOpeningSequence] = useState(false);
  const [isMainVisible, setIsMainVisible] = useState(false);
  const [autoPlayMusic, setAutoPlayMusic] = useState(false);

  const handleStartOpening = useCallback(() => {
    setIsOpeningSequence(true);
    setAutoPlayMusic(true);
    // Start ambient wedding melody inside user interaction gesture
    weddingAudio.play();
  }, []);

  const handleRevealMain = useCallback(() => {
    setIsMainVisible(true);
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  const handleCoverComplete = useCallback(() => {
    setIsCoverMounted(false);
    setIsOpeningSequence(false);
  }, []);

  return (
    <div className="relative min-h-screen bg-[#FAF6F0] text-[#3D3A37] selection:bg-maroon-700/15 selection:text-maroon-800 font-sans overflow-x-hidden">
      {/* Global Floating Petals & Golden Particles */}
      <FloatingPetals excited={isOpeningSequence} />

      {/* 3D Royal Wedding Invitation Cover & Multi-Stage Opening Sequence */}
      {isCoverMounted && (
        <WeddingCover
          onStartOpening={handleStartOpening}
          onRevealMain={handleRevealMain}
          onComplete={handleCoverComplete}
        />
      )}

      {/* Main Wedding Invitation (Unlocked after opening sequence) */}
      {isMainVisible && (
        <motion.div
          initial={{ opacity: 0, scale: 0.97 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
        >
          <main>
            <WeddingHero />
            <WeddingEvents />
            <WeddingLocations />
            <CoupleGallery />
          </main>

          {/* Existing Floating Background Music Control */}
          <MusicControl autoPlayTriggered={autoPlayMusic} />
        </motion.div>
      )}
    </div>
  );
};

export default App;
