import React, { useState, useEffect, useRef, useCallback } from "react";
import { motion, useReducedMotion } from "framer-motion";
import confetti from "canvas-confetti";
import {
  InvitationOpeningAnimation,
  OpeningStage,
} from "./InvitationOpeningAnimation";
import "./WeddingCover.css";

interface WeddingCoverProps {
  onStartOpening: () => void;
  onRevealMain: () => void;
  onComplete: () => void;
}

export const WeddingCover: React.FC<WeddingCoverProps> = ({
  onStartOpening,
  onRevealMain,
  onComplete,
}) => {
  const [stage, setStage] = useState<OpeningStage>("idle");
  const reduced = !!useReducedMotion();
  const startedRef = useRef(false);
  const timersRef = useRef<number[]>([]);

  useEffect(
    () => () => timersRef.current.forEach((id) => window.clearTimeout(id)),
    [],
  );

  const handleOpen = useCallback(() => {
    if (startedRef.current) return;
    startedRef.current = true;

    // Called directly on the tap so the browser allows audio to start
    onStartOpening();
    setStage("opening");

    const later = (ms: number, fn: () => void) =>
      timersRef.current.push(window.setTimeout(fn, ms));

    if (!reduced) {
      later(1500, () =>
        confetti({
          particleCount: window.innerWidth < 640 ? 36 : 70,
          spread: 80,
          startVelocity: 34,
          gravity: 0.8,
          scalar: 0.9,
          origin: { y: 0.55 },
          zIndex: 50,
          colors: ["#D4AF37", "#F3E5C8", "#7D1E34", "#F08A1D"],
        }),
      );
    }

    const leaveAt = reduced ? 1600 : 4300;
    // Mount the main page first, then fade, so mounting never stutters the animation
    later(leaveAt, onRevealMain);
    later(leaveAt + 150, () => setStage("leaving"));
    later(leaveAt + 1150, onComplete);
  }, [reduced, onStartOpening, onRevealMain, onComplete]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (!startedRef.current && (e.key === "Enter" || e.key === " ")) {
        e.preventDefault();
        handleOpen();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [handleOpen]);

  return (
    <motion.div
      className="wc-root royal-paper-texture"
      animate={{ opacity: stage === "leaving" ? 0 : 1 }}
      transition={{ duration: 0.95, ease: [0.4, 0, 0.2, 1] }}
      style={{ pointerEvents: stage === "leaving" ? "none" : "auto" }}
    >
      <InvitationOpeningAnimation
        stage={stage}
        reduced={reduced}
        onOpen={handleOpen}
      />
    </motion.div>
  );
};
