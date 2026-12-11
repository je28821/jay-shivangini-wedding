import React, { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { motion } from "framer-motion";
import { Heart } from "lucide-react";
import "./HeroIntro.css";

type Phase = "loading" | "arrive" | "meet" | "unite" | "land";

interface HeroIntroProps {
  groom: string;
  bride: string;
  couple: string;
  /** the round avatar in the hero, where the couple picture lands */
  targetRef: React.RefObject<HTMLDivElement | null>;
  /** hero text can start appearing */
  onLand: () => void;
  /** intro has finished and can be removed */
  onDone: () => void;
}

const EASE = [0.22, 1, 0.36, 1] as const;

/** An avatar in a layered 3D frame */
const Portrait: React.FC<{ src: string; name: string; role: string }> = ({
  src,
  name,
  role,
}) => (
  <div className="hi-portrait">
    <span className="hi-back" />
    <span className="hi-picture">
      <img src={src} alt={`${name}, the ${role.toLowerCase()}`} />
      <span className="hi-shine" />
    </span>
    <span className="hi-frame" />
    <span className="hi-plate">
      <strong>{name}</strong>
      <small>The {role}</small>
    </span>
  </div>
);

export const HeroIntro: React.FC<HeroIntroProps> = ({
  groom,
  bride,
  couple,
  targetRef,
  onLand,
  onDone,
}) => {
  const [phase, setPhase] = useState<Phase>("loading");
  const [flight, setFlight] = useState({ x: 0, y: 0, scale: 1 });
  const coupleRef = useRef<HTMLDivElement>(null);
  const callbacks = useRef({ onLand, onDone });
  callbacks.current = { onLand, onDone };

  useEffect(() => {
    const root = document.documentElement;
    const previous = root.style.overflow;
    window.scrollTo(0, 0);
    root.style.overflow = "hidden";

    const timers: number[] = [];
    const later = (ms: number, fn: () => void) =>
      timers.push(window.setTimeout(fn, ms));
    let started = false;
    let cancelled = false;

    const start = () => {
      if (started || cancelled) return;
      started = true;
      // the short delay lets the invitation cover finish fading away
      later(600, () => setPhase("arrive"));
      later(2500, () => setPhase("meet"));
      later(3300, () => setPhase("unite"));
      later(5400, () => {
        const from = coupleRef.current;
        const to = targetRef.current;
        if (from && to) {
          const box = from.getBoundingClientRect();
          const goal = to.getBoundingClientRect();
          // aim the top square of the picture at the round avatar
          setFlight({
            x: goal.left + goal.width / 2 - (box.left + box.width / 2),
            y: goal.top + goal.height / 2 - (box.top + box.width / 2),
            scale: goal.width / box.width,
          });
        }
        setPhase("land");
        callbacks.current.onLand();
      });
      later(6600, () => callbacks.current.onDone());
    };

    // begin once the pictures are ready, or after 2.5s on a slow network
    Promise.all(
      [groom, bride, couple].map(
        (src) =>
          new Promise<void>((resolve) => {
            const img = new Image();
            img.onload = img.onerror = () => resolve();
            img.src = src;
          }),
      ),
    ).then(start);
    later(2500, start);

    return () => {
      cancelled = true;
      timers.forEach((id) => window.clearTimeout(id));
      root.style.overflow = previous;
    };
  }, [groom, bride, couple, targetRef]);

  const together = phase === "unite" || phase === "land";

  const person = (side: -1 | 1) => ({
    initial: { x: `${side * 130}%`, rotateY: side * -110, z: -500, opacity: 0 },
    animate:
      phase === "arrive"
        ? { x: `${side * 4}%`, rotateY: side * -18, z: 0, opacity: 1 }
        : phase === "meet"
          ? { x: `${side * -36}%`, rotateY: side * -42, z: 90, opacity: 1 }
          : together
            ? { x: `${side * -52}%`, rotateY: side * 90, z: 0, opacity: 0 }
            : undefined,
    transition: {
      duration: phase === "arrive" ? 1.4 : phase === "meet" ? 0.9 : 0.4,
      ease: EASE,
    },
  });

  return createPortal(
    <div
      className={`hi-root ${phase === "meet" || together ? "hi-root--close" : ""}`}
    >
      <motion.div
        className="hi-backdrop"
        animate={{ opacity: phase === "land" ? 0 : 1 }}
        transition={{ duration: 0.9, delay: phase === "land" ? 0.15 : 0 }}
      >
        {Array.from({ length: 28 }, (_, i) => (
          <i
            key={i}
            className="hi-light"
            style={{
              left: `${(i * 37) % 100}%`,
              top: `${(i * 53) % 92}%`,
              animationDelay: `${(i % 9) * -0.35}s`,
            }}
          />
        ))}
      </motion.div>

      <div className="hi-stage">
        {/* rotating golden floor */}
        <motion.div
          className="hi-floor"
          animate={{ opacity: phase === "loading" || phase === "land" ? 0 : 1 }}
        >
          <span />
        </motion.div>

        <motion.div className="hi-person hi-person--left" {...person(-1)}>
          <Portrait src={groom} name="Jay" role="Groom" />
        </motion.div>
        <motion.div className="hi-person hi-person--right" {...person(1)}>
          <Portrait src={bride} name="Shivangini" role="Bride" />
        </motion.div>

        {/* the two become one */}
        <div className="hi-center">
          <motion.div
            ref={coupleRef}
            className="hi-couple"
            initial={{
              rotateY: -270,
              scale: 0.4,
              opacity: 0,
              clipPath: "inset(0% 0% 0% 0% round 7%)",
            }}
            animate={
              phase === "unite"
                ? { rotateY: 0, scale: 1, opacity: 1 }
                : phase === "land"
                  ? {
                      ...flight,
                      rotateY: 360,
                      opacity: 1,
                      clipPath: "inset(0% 0% 25% 0% round 50%)",
                    }
                  : undefined
            }
            transition={{ duration: phase === "land" ? 1.15 : 1.1, ease: EASE }}
          >
            <img src={couple} alt="Jay and Shivangini dancing" />
            <span className="hi-shine" />
          </motion.div>
        </div>

        {together && (
          <div className="hi-burst" aria-hidden="true">
            {Array.from({ length: 26 }, (_, i) => {
              const angle = (i / 26) * Math.PI * 2;
              const reach = 38 + (i % 3) * 9;
              return (
                <motion.span
                  key={i}
                  initial={{ x: 0, y: 0, z: 0, scale: 0, opacity: 1 }}
                  animate={{
                    x: `${Math.cos(angle) * reach}vmin`,
                    y: `${Math.sin(angle) * reach}vmin`,
                    z: (i % 5) * 70 - 100,
                    scale: 1.2,
                    opacity: 0,
                    rotateY: 360,
                  }}
                  transition={{ duration: 1.6, ease: "easeOut" }}
                >
                  <Heart className={i % 2 ? "hi-gold" : "hi-maroon"} />
                </motion.span>
              );
            })}
          </div>
        )}

        <motion.p
          className="hi-title"
          initial={{ opacity: 0, rotateX: -90 }}
          animate={
            phase === "unite"
              ? { opacity: 1, rotateX: 0 }
              : { opacity: 0, rotateX: -90 }
          }
          transition={{ duration: 0.7, delay: phase === "unite" ? 0.6 : 0 }}
        >
          Two hearts, one celebration
        </motion.p>
      </div>

      {phase !== "land" && (
        <button
          type="button"
          className="hi-skip"
          onClick={() => callbacks.current.onDone()}
        >
          Skip
        </button>
      )}
    </div>,
    document.body,
  );
};
