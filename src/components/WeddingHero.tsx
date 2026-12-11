import React, { useRef, useState } from "react";
import {
  motion,
  AnimatePresence,
  MotionConfig,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  MotionStyle,
  Variants,
} from "framer-motion";
import { Heart, Sparkles, Calendar, MapPin, ChevronDown } from "lucide-react";
import { weddingConfig } from "../data/weddingConfig";
import { FloralCluster, GaneshaCrest, RoyalDivider } from "./OrnamentalMotifs";
import { HeroIntro } from "./HeroIntro";
import "./WeddingHero.css";

const EASE = [0.22, 1, 0.36, 1] as const;

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 26 },
  show: { opacity: 1, y: 0, transition: { duration: 0.9, ease: EASE } },
};

const page: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.14, delayChildren: 0.35 } },
};

const word: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.07 } },
};

const letter: Variants = {
  hidden: { opacity: 0, y: 40, rotateX: -95 },
  show: {
    opacity: 1,
    y: 0,
    rotateX: 0,
    transition: { type: "spring", stiffness: 110, damping: 13 },
  },
};

/** Name that flips in letter by letter, with letters that lift on hover */
const AnimatedName: React.FC<{ text: string }> = ({ text }) => (
  <motion.span
    variants={word}
    className="inline-flex whitespace-nowrap"
    aria-hidden="true"
  >
    {text.split("").map((char, i) => (
      <motion.span
        key={i}
        variants={letter}
        className="inline-block origin-bottom"
      >
        <span className="wh-letter">{char}</span>
      </motion.span>
    ))}
  </motion.span>
);

/** Beating heart. Tap it for a burst of little hearts. */
const LoveHeart: React.FC = () => {
  const [bursts, setBursts] = useState<number[]>([]);
  const next = useRef(0);

  return (
    <motion.button
      type="button"
      variants={fadeUp}
      whileHover={{ scale: 1.2 }}
      whileTap={{ scale: 0.85 }}
      onClick={() => setBursts((b) => [...b, next.current++])}
      aria-label="Send love"
      className="relative inline-flex items-center justify-center wh-heart rounded-full"
    >
      <span className="wh-ripple" />
      <span className="wh-ripple wh-ripple--late" />
      <span className="wh-beat">
        <Heart className="w-8 h-8 md:w-11 md:h-11 text-maroon-600 fill-maroon-600 drop-shadow-md" />
      </span>

      <AnimatePresence>
        {bursts.map((id) => (
          <span
            key={id}
            className="pointer-events-none absolute inset-0"
            aria-hidden="true"
          >
            {Array.from({ length: 10 }, (_, i) => {
              const angle = (i / 10) * Math.PI * 2;
              return (
                <motion.span
                  key={i}
                  className="absolute left-1/2 top-1/2 -ml-2 -mt-2"
                  initial={{ x: 0, y: 0, opacity: 1, scale: 0.4 }}
                  animate={{
                    x: Math.cos(angle) * 80,
                    y: Math.sin(angle) * 80,
                    opacity: 0,
                    scale: 1.1,
                  }}
                  transition={{ duration: 1, ease: "easeOut" }}
                  onAnimationComplete={() =>
                    i === 0 && setBursts((b) => b.filter((x) => x !== id))
                  }
                >
                  <Heart
                    className={`w-4 h-4 ${i % 2 ? "text-gold-500 fill-gold-500" : "text-maroon-500 fill-maroon-500"}`}
                  />
                </motion.span>
              );
            })}
          </span>
        ))}
      </AnimatePresence>
    </motion.button>
  );
};

/** Marigold toran, matching the invitation cover */
const Toran: React.FC = () => (
  <div className="wh-toran" aria-hidden="true">
    {Array.from({ length: 39 }, (_, i) => (
      <span
        key={i}
        className="wh-strand"
        style={{ animationDelay: `${(i % 7) * -0.6}s` }}
      >
        {Array.from({ length: i % 4 === 0 ? 3 : i % 2 ? 1 : 2 }, (_, j) => (
          <i
            key={j}
            className={`wh-flower ${(i + j) % 2 ? "wh-flower--deep" : ""}`}
          />
        ))}
        <i className="wh-leaf" />
      </span>
    ))}
  </div>
);

/** Large golden rangoli that turns as the page scrolls */
const Rangoli: React.FC = () => (
  <svg
    viewBox="0 0 600 600"
    fill="none"
    className="w-full h-full text-gold-500"
  >
    <g stroke="currentColor">
      {[290, 262, 180].map((r, i) => (
        <motion.circle
          key={r}
          cx="300"
          cy="300"
          r={r}
          strokeWidth="1"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{
            duration: 2.4,
            delay: 0.4 + i * 0.3,
            ease: "easeInOut",
          }}
        />
      ))}
      {Array.from({ length: 24 }, (_, i) => (
        <path
          key={i}
          d="M300 38C326 70 326 98 300 120C274 98 274 70 300 38Z"
          transform={`rotate(${i * 15} 300 300)`}
        />
      ))}
    </g>
  </svg>
);

/** Card that tilts in 3D towards the mouse */
const Tilt: React.FC<{
  children: React.ReactNode;
  className?: string;
  max?: number;
  style?: MotionStyle;
}> = ({ children, className = "", max = 18, style }) => {
  const reduced = !!useReducedMotion();
  const rotateX = useSpring(0, { stiffness: 180, damping: 16 });
  const rotateY = useSpring(0, { stiffness: 180, damping: 16 });

  const move = (e: React.PointerEvent<HTMLDivElement>) => {
    if (reduced || e.pointerType !== "mouse") return;
    const rect = e.currentTarget.getBoundingClientRect();
    rotateY.set(((e.clientX - rect.left) / rect.width - 0.5) * max * 2);
    rotateX.set((0.5 - (e.clientY - rect.top) / rect.height) * max * 2);
  };
  const reset = () => {
    rotateX.set(0);
    rotateY.set(0);
  };

  return (
    <motion.div
      onPointerMove={move}
      onPointerLeave={reset}
      whileHover={{ scale: 1.07 }}
      whileTap={{ scale: 0.97 }}
      style={{ ...style, rotateX, rotateY, transformPerspective: 700 }}
      className={`[transform-style:preserve-3d] ${className}`}
    >
      {children}
    </motion.div>
  );
};

export const WeddingHero: React.FC = () => {
  const reduced = !!useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);

  /* ---------- opening: "The Royal Meeting" ---------- */
  const avatarRef = useRef<HTMLDivElement>(null);
  const [intro, setIntro] = useState<"playing" | "landing" | "done">(
    reduced ? "done" : "playing",
  );

  /* ---------- 3D scroll effects ---------- */
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });
  const scroll = useSpring(scrollYProgress, { stiffness: 100, damping: 26 });
  const sceneRotateX = useTransform(scroll, [0, 1], [0, 38]);
  const sceneZ = useTransform(scroll, [0, 1], [0, -320]);
  const sceneY = useTransform(scroll, [0, 1], [0, 120]);
  const sceneOpacity = useTransform(scroll, [0, 0.45, 1], [1, 1, 0.15]);
  const haloRotate = useTransform(scroll, [0, 1], [0, 140]);
  const haloTilt = useTransform(scroll, [0, 1], [0, 62]);
  const haloY = useTransform(scroll, [0, 1], [0, 220]);
  const glowLeftY = useTransform(scroll, [0, 1], [0, -180]);
  const glowRightY = useTransform(scroll, [0, 1], [0, 180]);

  /* ---------- 3D mouse effects (no re-renders, so they stay smooth) ---------- */
  const lookX = useSpring(0, { stiffness: 70, damping: 18 });
  const lookY = useSpring(0, { stiffness: 70, damping: 18 });
  const spotX = useMotionValue(-900);
  const spotY = useMotionValue(-900);
  const spotlight = useMotionTemplate`radial-gradient(520px circle at ${spotX}px ${spotY}px, rgba(255,200,0,0.50), rgba(255,215,60,0.22) 40%, transparent 70%)`;
  const handlePointerMove = (e: React.PointerEvent<HTMLElement>) => {
    if (reduced || e.pointerType !== "mouse") return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    spotX.set(x);
    spotY.set(y);
    lookY.set((x / rect.width - 0.5) * 12);
    lookX.set((0.5 - y / rect.height) * 9);
  };

  const handlePointerLeave = () => {
    lookX.set(0);
    lookY.set(0);
    spotX.set(-900);
    spotY.set(-900);
  };

  return (
    <MotionConfig reducedMotion="user">
      <section
        id="hero"
        ref={sectionRef}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        className="wh-hero relative flex flex-col items-center justify-center px-4 sm:px-6 overflow-hidden bg-gradient-to-b from-[#FFFEFA] via-[#FAF6F0] to-[#F5EFEB]"
      >
        <Toran />

        {intro !== "done" && (
          <HeroIntro
            groom={weddingConfig.couple.groom.avatar}
            bride={weddingConfig.couple.bride.avatar}
            couple={weddingConfig.couple.dancingCoupleAvatar}
            targetRef={avatarRef}
            onLand={() => setIntro("landing")}
            onDone={() => setIntro("done")}
          />
        )}

        {/* Background layers */}
        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{ background: spotlight }}
        />
        <motion.div
          aria-hidden="true"
          style={{ y: reduced ? 0 : glowLeftY }}
          className="pointer-events-none absolute top-1/4 -left-24 w-80 h-80 bg-maroon-100/50 rounded-full blur-3xl"
        />
        <motion.div
          aria-hidden="true"
          style={{ y: reduced ? 0 : glowRightY }}
          className="pointer-events-none absolute top-1/3 -right-24 w-80 h-80 bg-gold-200/40 rounded-full blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 flex items-center justify-center [perspective:1000px]"
        >
          <motion.div
            style={
              reduced
                ? undefined
                : { rotate: haloRotate, rotateX: haloTilt, y: haloY }
            }
            className="wh-halo shrink-0 opacity-[0.17]"
          >
            <Rangoli />
          </motion.div>
        </div>

        {/* 3D scene: tips back on scroll, turns towards the mouse */}
        <motion.div
          style={{ opacity: reduced ? 1 : sceneOpacity }}
          className="relative z-10 w-full max-w-5xl mx-auto [perspective:1100px]"
        >
          <motion.div
            style={
              reduced
                ? undefined
                : { rotateX: sceneRotateX, z: sceneZ, y: sceneY }
            }
            className="[transform-style:preserve-3d]"
          >
            <motion.div
              variants={page}
              initial="hidden"
              animate={intro === "playing" ? "hidden" : "show"}
              style={{ rotateX: lookX, rotateY: lookY }}
              className="flex flex-col items-center text-center [transform-style:preserve-3d]"
            >
              {/* Crest */}
              <motion.div variants={fadeUp} style={{ z: 30 }}>
                <Tilt max={35} className="relative wh-gap-sm">
                  <span className="wh-glow" aria-hidden="true" />
                  <GaneshaCrest className="wh-crest relative text-maroon-700" />
                </Tilt>
              </motion.div>

              {/* Eyebrow */}
              <motion.div variants={fadeUp} style={{ z: 15 }}>
                <Tilt
                  max={14}
                  className="wh-gap-sm inline-flex items-center gap-2.5 px-4 sm:px-6 py-2 rounded-full bg-white/85 border border-gold-300/80 shadow-sm"
                >
                  <Sparkles className="wh-twinkle w-3.5 h-3.5 text-gold-600" />
                  <span className="text-[10px] sm:text-xs font-sans font-semibold tracking-[0.26em] uppercase text-maroon-700">
                    A Celebration of Love
                  </span>
                  <Sparkles className="wh-twinkle w-3.5 h-3.5 text-gold-600" />
                </Tilt>
              </motion.div>

              {/* Names */}
              <motion.h1
                variants={page}
                style={{ z: 36 }}
                aria-label="Jay and Shivangini"
                className="wh-names font-serif font-medium uppercase text-maroon-800 flex flex-col md:flex-row items-center justify-center md:gap-5"
              >
                <AnimatedName text="JAY" />
                <LoveHeart />
                <AnimatedName text="SHIVANGINI" />
              </motion.h1>

              {/* Invitation lines */}
              <motion.p
                variants={fadeUp}
                style={{ z: 22 }}
                className="wh-script font-script"
              >
                Together With Their Families
              </motion.p>
              <motion.p
                variants={fadeUp}
                style={{ z: 12 }}
                className="max-w-xl font-serif italic text-base sm:text-xl text-[#4E453E] tracking-wide"
              >
                Cordially Invite You To Celebrate Their Wedding
              </motion.p>

              <motion.div variants={fadeUp} style={{ z: 8 }}>
                <RoyalDivider className="wh-divider" />
              </motion.div>

              {/* Date & place */}
              <motion.div
                variants={fadeUp}
                style={{ z: 28 }}
                className="flex flex-col sm:flex-row items-center justify-center gap-2 sm:gap-5 [transform-style:preserve-3d]"
              >
                <Tilt className="wh-shine inline-flex items-center gap-2.5 px-5 py-2 sm:py-2.5 rounded-full bg-white/90 border border-gold-300/80 shadow-md hover:shadow-2xl transition-shadow text-[11px] sm:text-sm font-semibold tracking-[0.16em] sm:tracking-[0.2em] text-maroon-800 uppercase">
                  <Calendar className="w-4 h-4 text-gold-600 shrink-0" />
                  <time dateTime="2027-01-29">Friday, 29 January 2027</time>
                </Tilt>
                <Tilt className="wh-shine inline-flex items-center gap-2.5 px-5 py-2 sm:py-2.5 rounded-full bg-maroon-700 text-gold-100 border border-gold-400/70 shadow-md hover:shadow-2xl transition-shadow text-[11px] sm:text-sm font-semibold tracking-[0.16em] sm:tracking-[0.2em] uppercase">
                  <MapPin className="w-4 h-4 text-gold-300 shrink-0" />
                  <span>Kadodara, Gujarat</span>
                </Tilt>
              </motion.div>

              {/* Dancing couple medallion: the intro's picture lands here */}
              <motion.div
                initial={false}
                animate={{ opacity: intro === "done" ? 1 : 0 }}
                transition={{ duration: 0.15 }}
                style={{ z: 18 }}
                className="wh-gap-lg [transform-style:preserve-3d]"
              >
                <Tilt max={24} className="relative flex flex-col items-center">
                  <div className="relative [transform-style:preserve-3d]">
                    <span className="wh-orbit" aria-hidden="true" />
                    <div className="wh-frame rounded-full p-[3px] shadow-xl">
                      <div className="rounded-full bg-[#FFFDF8] p-1.5">
                        <div
                          ref={avatarRef}
                          className="wh-avatar rounded-full overflow-hidden"
                        >
                          <div className="w-full h-full animate-dance-sway">
                            <img
                              src={weddingConfig.couple.dancingCoupleAvatar}
                              alt="Jay and Shivangini dancing"
                              className="w-full h-full object-cover object-top"
                            />
                          </div>
                        </div>
                      </div>
                    </div>
                    <motion.div
                      aria-hidden="true"
                      style={{ z: 28 }}
                      animate={{ y: [-4, 5, -4], rotate: [0, 12, 0] }}
                      transition={{
                        duration: 5,
                        repeat: Infinity,
                        ease: "easeInOut",
                      }}
                      className="pointer-events-none absolute -top-3 -left-6"
                    >
                      <FloralCluster className="w-14 h-14 sm:w-16 sm:h-16 drop-shadow-md" />
                    </motion.div>
                    <motion.div
                      aria-hidden="true"
                      style={{ z: 28 }}
                      animate={{ y: [5, -4, 5], rotate: [180, 168, 180] }}
                      transition={{
                        duration: 6,
                        repeat: Infinity,
                        ease: "easeInOut",
                      }}
                      className="pointer-events-none absolute -bottom-3 -right-6"
                    >
                      <FloralCluster className="w-14 h-14 sm:w-16 sm:h-16 drop-shadow-md" />
                    </motion.div>
                  </div>
                  <motion.span
                    style={{ z: 22 }}
                    className="mt-1 font-script text-xl leading-tight sm:text-2xl text-maroon-700"
                  >
                    Jay &amp; Shivangini
                  </motion.span>
                </Tilt>
              </motion.div>
            </motion.div>
          </motion.div>
        </motion.div>

        {/* Scroll cue */}
        <motion.a
          href="#events"
          initial={{ opacity: 0 }}
          animate={{ opacity: intro === "playing" ? 0 : 1 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          whileHover={{ scale: 1.08 }}
          aria-label="Scroll to Wedding Events"
          className="wh-gap-lg relative z-10 inline-flex flex-col items-center gap-1.5 text-maroon-700/80 hover:text-maroon-800 transition-colors group"
        >
          <span className="text-[10px] sm:text-xs uppercase tracking-[0.28em] font-semibold">
            Wedding Celebrations
          </span>
          <motion.span
            animate={{ y: [0, 6, 0] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
            className="p-1.5 rounded-full border border-gold-400/80 bg-white/80 shadow-sm group-hover:bg-maroon-700 group-hover:text-gold-100 transition-colors"
          >
            <ChevronDown className="w-4 h-4" />
          </motion.span>
        </motion.a>
      </section>
    </MotionConfig>
  );
};
