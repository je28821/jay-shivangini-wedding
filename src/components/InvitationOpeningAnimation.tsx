import React from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

export type OpeningStage = "idle" | "opening" | "leaving";

interface Props {
  stage: OpeningStage;
  reduced: boolean;
  onOpen: () => void;
}

const EASE = [0.22, 1, 0.36, 1] as const;

/* Marigold & mango-leaf toran across the top */
const Toran = () => (
  <div className="wc-toran" aria-hidden="true">
    {Array.from({ length: 41 }, (_, i) => {
      const long = i % 4 === 0;
      return (
        <span
          key={i}
          className="wc-strand"
          style={{ animationDelay: `${(i % 7) * -0.6}s` }}
        >
          {Array.from({ length: long ? 4 : i % 2 ? 1 : 2 }, (_, j) => (
            <i
              key={j}
              className={`wc-flower ${(i + j) % 2 ? "wc-flower--deep" : ""}`}
            />
          ))}
          <i className="wc-leaf" />
        </span>
      );
    })}
  </div>
);

/* Arch + rangoli artwork. Spans both doors; each door shows its own half. */
const DoorArt = () => (
  <svg
    className="wc-art"
    viewBox="0 0 400 600"
    preserveAspectRatio="none"
    aria-hidden="true"
  >
    <g fill="none" stroke="#DFBE76">
      <rect x="12" y="12" width="376" height="576" rx="6" strokeWidth="1.5" />
      <rect x="20" y="20" width="360" height="560" rx="4" strokeWidth="0.6" />
      <path
        d="M44 560V220C44 150 90 140 112 112C140 78 178 80 200 46C222 80 260 78 288 112C310 140 356 150 356 220V560Z"
        strokeWidth="1.4"
      />
      <path
        d="M56 548V224C56 164 100 150 121 122C147 90 180 94 200 66C220 94 253 90 279 122C300 150 344 164 344 224V548Z"
        strokeWidth="0.6"
      />
      {Array.from({ length: 16 }, (_, i) => (
        <ellipse
          key={i}
          cx="200"
          cy="222"
          rx="9"
          ry="34"
          strokeWidth="0.8"
          opacity="0.75"
          transform={`rotate(${i * 22.5} 200 300) translate(0 0)`}
        />
      ))}
      <circle
        cx="200"
        cy="300"
        r="118"
        strokeWidth="0.6"
        strokeDasharray="2 6"
      />
      <circle cx="200" cy="300" r="78" strokeWidth="1" />
    </g>
  </svg>
);

const Door = ({
  side,
  open,
  reduced,
}: {
  side: "left" | "right";
  open: boolean;
  reduced: boolean;
}) => {
  const dir = side === "left" ? -1 : 1;
  return (
    <motion.div
      className={`wc-door wc-door--${side} preserve-3d`}
      initial={false}
      animate={
        open
          ? reduced
            ? { opacity: 0 }
            : { rotateY: dir * 158, opacity: [1, 1, 0] }
          : { rotateY: 0, opacity: 1 }
      }
      transition={{
        rotateY: { duration: 2, delay: 0.4, ease: [0.65, 0, 0.25, 1] },
        opacity: reduced
          ? { duration: 0.4 }
          : { duration: 2.3, delay: 0.4, times: [0, 0.65, 1] },
      }}
    >
      <div className="wc-face wc-face--front backface-hidden">
        <DoorArt />
        <span className="wc-top">॥ Wedding Invitation ॥</span>
        <span className="wc-seal">
          <span className="wc-seal-j">J</span>
          <span className="wc-seal-s">S</span>
        </span>
        <span className="wc-hint">Tap on JS to open</span>
        <span className="wc-sheen" />
      </div>
      <div className="wc-face wc-face--back backface-hidden" />
    </motion.div>
  );
};

export const InvitationOpeningAnimation: React.FC<Props> = ({
  stage,
  reduced,
  onOpen,
}) => {
  const open = stage !== "idle";

  // Gentle 3D tilt that follows the mouse or finger
  const rx = useMotionValue(0);
  const ry = useMotionValue(0);
  const rotateX = useSpring(rx, { stiffness: 80, damping: 18 });
  const rotateY = useSpring(ry, { stiffness: 80, damping: 18 });

  const tilt = (e: React.PointerEvent) => {
    if (open || reduced) return;
    rx.set((0.5 - e.clientY / window.innerHeight) * 10);
    ry.set((e.clientX / window.innerWidth - 0.5) * 14);
  };
  const flat = () => {
    rx.set(0);
    ry.set(0);
  };

  const line = (delay: number) => ({
    initial: { opacity: 0, y: reduced ? 0 : 18 },
    animate: open ? { opacity: 1, y: 0 } : { opacity: 0, y: reduced ? 0 : 18 },
    transition: {
      duration: reduced ? 0.4 : 0.9,
      delay: reduced ? 0 : delay,
      ease: EASE,
    },
  });

  return (
    <div className="wc-stage" onPointerMove={tilt} onPointerLeave={flat}>
      <Toran />

      {open && !reduced && (
        <div className="wc-petals" aria-hidden="true">
          {Array.from({ length: 22 }, (_, i) => (
            <i
              key={i}
              style={{
                left: `${(i * 43) % 100}%`,
                animationDelay: `${0.8 + (i % 11) * 0.22}s`,
                animationDuration: `${3.4 + (i % 5) * 0.5}s`,
              }}
            />
          ))}
        </div>
      )}

      {/* Camera push-in as the cover leaves */}
      <motion.div
        className="wc-scene"
        animate={
          stage === "leaving" && !reduced ? { scale: 1.22 } : { scale: 1 }
        }
        transition={{ duration: 1.1, ease: [0.5, 0, 0.2, 1] }}
      >
        <motion.div
          className="wc-card preserve-3d"
          style={{ rotateX, rotateY }}
          animate={open && !reduced ? { scale: [1, 0.965, 1] } : { scale: 1 }}
          transition={{ duration: 1.4, times: [0, 0.22, 1], ease: "easeInOut" }}
        >
          {/* Inside of the invitation */}
          <div className="wc-inner" aria-hidden={!open}>
            <motion.p className="wc-guj" {...line(1.15)}>
              ॥ Wedding Invitation ॥
            </motion.p>
            <motion.p className="wc-eyebrow" {...line(1.35)}>
              Together Forever
            </motion.p>
            <motion.h1 className="wc-names" {...line(1.6)}>
              Jay
            </motion.h1>
            <motion.span className="wc-amp gold-foil-text" {...line(1.8)}>
              &amp;
            </motion.span>
            <motion.h1 className="wc-names" {...line(2)}>
              Shivangini
            </motion.h1>
            <motion.div className="wc-rule" {...line(2.25)} />
            <motion.p className="wc-date" {...line(2.4)}>
              29 January 2027
            </motion.p>
            <motion.p className="wc-place" {...line(2.55)}>
              Kadodara • Gujarat
            </motion.p>
          </div>

          <Door side="left" open={open} reduced={reduced} />
          <Door side="right" open={open} reduced={reduced} />

          {!open && (
            <button
              type="button"
              className="wc-button"
              onClick={() => {
                flat();
                onOpen();
              }}
              aria-label="Open the wedding invitation of Jay and Shivangini"
            />
          )}
        </motion.div>
      </motion.div>
    </div>
  );
};
