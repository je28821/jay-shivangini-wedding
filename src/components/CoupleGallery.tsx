import React, { useCallback, useEffect, useRef, useState } from "react";
import {
  animate,
  AnimatePresence,
  motion,
  MotionValue,
  useInView,
  useMotionTemplate,
  useMotionValue,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import {
  Camera,
  ChevronLeft,
  ChevronRight,
  Heart,
  Pause,
  Play,
  X,
  ZoomIn,
} from "lucide-react";
import { weddingConfig } from "../data/weddingConfig";
import { RoyalDivider } from "./OrnamentalMotifs";
import "./CoupleGallery.css";

const CATEGORIES = [
  { label: "All Photographs", value: "all" },
  { label: "Portraits", value: "portraits" },
  { label: "Ceremony", value: "ceremony" },
  { label: "Moments", value: "moments" },
  { label: "Decor", value: "decor" },
];

type Photo = (typeof weddingConfig.gallery)[number];

/** Time each photo stays in front during play, in milliseconds. Smaller = faster. */
const AUTOPLAY_MS = 1000;

const mod = (n: number, m: number) => ((n % m) + m) % m;

/* ------------------------------------------------------------------ */
/* One photograph standing on the ring                                 */
/* ------------------------------------------------------------------ */
const RingPhoto: React.FC<{
  photo: Photo;
  angle: number;
  radius: number;
  rotation: MotionValue<number>;
  spread: MotionValue<number>;
  front: boolean;
  onSelect: () => void;
}> = ({ photo, angle, radius, rotation, spread, front, onSelect }) => {
  const turn = useTransform(rotation, (r) => r + angle);
  const depth = useTransform(spread, (s) => s * radius);
  const transform = useMotionTemplate`rotateY(${turn}deg) translateZ(${depth}px)`;
  // photos further from the viewer are shaded
  const shade = useTransform(
    turn,
    (t) => ((1 - Math.cos((t * Math.PI) / 180)) / 2) * 0.8,
  );

  return (
    <motion.div className="cg-item" style={{ transform }}>
      <button
        type="button"
        className={`cg-card ${front ? "cg-card--front" : ""}`}
        onClick={onSelect}
        tabIndex={front ? 0 : -1}
        aria-label={
          front
            ? `View ${photo.title} full screen`
            : `Bring ${photo.title} to the front`
        }
      >
        <span className="cg-face">
          <span className="cg-photo">
            <img
              src={photo.url}
              alt={photo.title}
              draggable={false}
              decoding="async"
            />
            <motion.span className="cg-shade" style={{ opacity: shade }} />
            <span className="cg-sheen" />
            <span className="cg-zoom">
              <ZoomIn className="w-4 h-4" />
            </span>
          </span>
        </span>
        <span className="cg-face cg-face--back" aria-hidden="true">
          <span className="cg-monogram">J &amp; S</span>
        </span>
      </button>
    </motion.div>
  );
};

/* ------------------------------------------------------------------ */
/* The 3D ring                                                         */
/* ------------------------------------------------------------------ */
const MemoryRing: React.FC<{
  photos: Photo[];
  paused: boolean;
  onOpen: (index: number) => void;
}> = ({ photos, paused, onOpen }) => {
  const count = photos.length;
  const step = 360 / count;
  const reduced = !!useReducedMotion();

  const stageRef = useRef<HTMLDivElement>(null);
  const sizerRef = useRef<HTMLDivElement>(null);
  const [width, setWidth] = useState(260);
  const [front, setFront] = useState(0);
  const [playing, setPlaying] = useState(!reduced);
  const [hovering, setHovering] = useState(false);

  const rotation = useMotionValue(0);
  const spread = useMotionValue(reduced ? 1 : 0);
  const inView = useInView(stageRef, { amount: 0.4 });

  // wide enough that neighbouring photos never overlap
  const radius =
    count === 1
      ? 0
      : Math.max(
          width * 0.95,
          (width * 1.14) / 2 / Math.tan(Math.PI / Math.max(count, 3)),
        );

  useEffect(() => {
    const el = sizerRef.current;
    if (!el) return;
    const observer = new ResizeObserver(() => setWidth(el.offsetWidth));
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // photos fly out from the centre when the ring first appears
  useEffect(() => {
    if (!inView || reduced) return;
    const a = animate(spread, 1, { duration: 1.5, ease: [0.22, 1, 0.36, 1] });
    return () => a.stop();
  }, [inView, reduced, spread]);

  useMotionValueEvent(rotation, "change", (r) =>
    setFront(mod(Math.round(-r / step), count)),
  );

  const spinTo = useCallback(
    (target: number) => {
      animate(
        rotation,
        target,
        reduced
          ? { duration: 0 }
          : { type: "spring", stiffness: 110, damping: 20 },
      );
    },
    [reduced, rotation],
  );

  const move = (dir: number) =>
    spinTo((Math.round(rotation.get() / step) - dir) * step);

  const bringToFront = (index: number) => {
    const base = -index * step;
    spinTo(base + 360 * Math.round((rotation.get() - base) / 360));
  };

  // gentle auto-rotate
  useEffect(() => {
    if (!playing || paused || hovering || !inView || count < 2) return;
    const timer = window.setInterval(
      () => spinTo((Math.round(rotation.get() / step) - 1) * step),
      AUTOPLAY_MS,
    );
    return () => window.clearInterval(timer);
  }, [playing, paused, hovering, inView, count, step, rotation, spinTo]);

  /* ---------- swipe / drag to spin ---------- */
  const drag = useRef({
    active: false,
    moved: false,
    x: 0,
    start: 0,
    lastX: 0,
    lastT: 0,
    speed: 0,
  });

  const down = (e: React.PointerEvent) => {
    rotation.stop();
    drag.current = {
      active: true,
      moved: false,
      x: e.clientX,
      start: rotation.get(),
      lastX: e.clientX,
      lastT: e.timeStamp,
      speed: 0,
    };
  };

  const tiltX = useSpring(0, { stiffness: 90, damping: 18 });

  const pointerMove = (e: React.PointerEvent) => {
    const d = drag.current;
    if (!d.active) {
      if (reduced || e.pointerType !== "mouse") return;
      const rect = e.currentTarget.getBoundingClientRect();
      tiltX.set((0.5 - (e.clientY - rect.top) / rect.height) * 10);
      return;
    }
    const dx = e.clientX - d.x;
    if (!d.moved && Math.abs(dx) < 6) return;
    if (!d.moved) {
      d.moved = true;
      e.currentTarget.setPointerCapture(e.pointerId);
    }
    d.speed = (e.clientX - d.lastX) / Math.max(1, e.timeStamp - d.lastT);
    d.lastX = e.clientX;
    d.lastT = e.timeStamp;
    rotation.set(d.start + dx * (step / width) * 1.1);
  };

  const up = () => {
    const d = drag.current;
    if (!d.active) return;
    d.active = false;
    const fling = d.moved ? Math.max(-2, Math.min(2, d.speed)) * step * 0.7 : 0;
    spinTo(Math.round((rotation.get() + fling) / step) * step);
  };

  /* ---------- scrolling tips the ring in 3D ---------- */
  const { scrollYProgress } = useScroll({
    target: stageRef,
    offset: ["start end", "end start"],
  });
  const scrollTilt = useTransform(
    scrollYProgress,
    [0, 0.5, 1],
    reduced ? [-8, -8, -8] : [-28, -8, 12],
  );
  const tilt = useTransform([scrollTilt, tiltX], ([a, b]: number[]) => a + b);
  const world = useMotionTemplate`translateZ(${-radius}px) rotateX(${tilt}deg)`;

  const current = photos[front] ?? photos[0];

  return (
    <div>
      <div
        ref={stageRef}
        className="cg-stage"
        tabIndex={0}
        aria-label="Photo ring. Swipe or use the left and right arrow keys to turn it."
        onPointerDown={down}
        onPointerMove={pointerMove}
        onPointerUp={up}
        onPointerCancel={up}
        onPointerEnter={(e) => e.pointerType === "mouse" && setHovering(true)}
        onPointerLeave={() => {
          setHovering(false);
          tiltX.set(0);
          up();
        }}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") move(1);
          if (e.key === "ArrowLeft") move(-1);
        }}
      >
        <div ref={sizerRef} className="cg-sizer">
          <motion.div className="cg-world" style={{ transform: world }}>
            {/* rangoli floor turns with the ring */}
            <div
              className="cg-floor"
              style={{ width: radius * 2 + width, height: radius * 2 + width }}
            >
              <motion.span style={{ rotate: rotation }} />
            </div>
            {photos.map((photo, i) => (
              <RingPhoto
                key={photo.id}
                photo={photo}
                angle={i * step}
                radius={radius}
                rotation={rotation}
                spread={spread}
                front={i === front}
                onSelect={() => {
                  if (drag.current.moved) return;
                  if (i === front) onOpen(i);
                  else bringToFront(i);
                }}
              />
            ))}
          </motion.div>
        </div>
      </div>

      {/* Caption of the front photo */}
      <div className="cg-caption">
        <AnimatePresence mode="wait">
          <motion.div
            key={current.id}
            initial={{ opacity: 0, rotateX: -90 }}
            animate={{ opacity: 1, rotateX: 0 }}
            exit={{ opacity: 0, rotateX: 90 }}
            transition={{ duration: 0.25 }}
          >
            <p className="font-serif text-xl sm:text-2xl text-maroon-800 tracking-wide">
              {current.title}
            </p>
            {current.caption && (
              <p className="text-xs sm:text-sm text-[#6B6159] mt-1 line-clamp-2">
                {current.caption}
              </p>
            )}
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="flex items-center justify-center gap-4 mt-3">
        <button
          type="button"
          className="cg-btn"
          onClick={() => move(-1)}
          aria-label="Previous photo"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>
        <span className="min-w-[64px] text-center text-sm font-semibold tracking-widest text-maroon-700">
          {front + 1} / {count}
        </span>
        <button
          type="button"
          className="cg-btn"
          onClick={() => move(1)}
          aria-label="Next photo"
        >
          <ChevronRight className="w-5 h-5" />
        </button>
        <button
          type="button"
          className="cg-btn cg-btn--light"
          onClick={() => {
            if (!playing) move(1); // move at once when Play is pressed
            setPlaying(!playing);
          }}
          aria-label={playing ? "Pause rotation" : "Play rotation"}
        >
          {playing ? (
            <Pause className="w-4 h-4" />
          ) : (
            <Play className="w-4 h-4" />
          )}
        </button>
      </div>
    </div>
  );
};

/* ------------------------------------------------------------------ */
/* Full screen viewer with a 3D page turn                              */
/* ------------------------------------------------------------------ */
const turnPage = {
  enter: (dir: number) => ({
    opacity: 0,
    rotateY: dir * 75,
    x: dir * 120,
    scale: 0.85,
  }),
  center: { opacity: 1, rotateY: 0, x: 0, scale: 1 },
  exit: (dir: number) => ({
    opacity: 0,
    rotateY: dir * -75,
    x: dir * -120,
    scale: 0.85,
  }),
};

const Lightbox: React.FC<{
  photos: Photo[];
  start: number;
  onClose: () => void;
}> = ({ photos, start, onClose }) => {
  const [[index, dir], setPage] = useState<[number, number]>([start, 0]);
  const closeRef = useRef<HTMLButtonElement>(null);
  const photo = photos[index];

  const go = useCallback(
    (d: number) => setPage(([i]) => [mod(i + d, photos.length), d]),
    [photos.length],
  );

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") go(1);
      if (e.key === "ArrowLeft") go(-1);
    };
    const overflow = document.body.style.overflow;
    const opener = document.activeElement as HTMLElement | null;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = overflow;
      window.removeEventListener("keydown", onKey);
      opener?.focus({ preventScroll: true });
    };
  }, [go, onClose]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="cg-lightbox"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={photo.title}
    >
      <button
        ref={closeRef}
        type="button"
        className="cg-lb-btn top-4 right-4"
        onClick={onClose}
        aria-label="Close"
      >
        <X className="w-5 h-5" />
      </button>

      <AnimatePresence mode="popLayout" custom={dir} initial={false}>
        <motion.figure
          key={photo.id}
          custom={dir}
          variants={turnPage}
          initial="enter"
          animate="center"
          exit="exit"
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          drag="x"
          dragConstraints={{ left: 0, right: 0 }}
          onDragEnd={(_, info) => {
            if (info.offset.x < -60) go(1);
            if (info.offset.x > 60) go(-1);
          }}
          style={{ transformPerspective: 1200 }}
          className="cg-figure"
          onClick={(e) => e.stopPropagation()}
        >
          <img src={photo.url} alt={photo.title} draggable={false} />
          <figcaption>
            <p className="font-serif text-xl sm:text-2xl text-gold-200">
              {photo.title}
            </p>
            {photo.caption && (
              <p className="text-xs sm:text-sm text-white/85 mt-1">
                {photo.caption}
              </p>
            )}
          </figcaption>
        </motion.figure>
      </AnimatePresence>

      <div className="cg-lb-bar" onClick={(e) => e.stopPropagation()}>
        <button
          type="button"
          className="cg-lb-btn static"
          onClick={() => go(-1)}
          aria-label="Previous image"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>
        <span className="text-xs tracking-widest text-gold-200">
          {index + 1} / {photos.length}
        </span>
        <button
          type="button"
          className="cg-lb-btn static"
          onClick={() => go(1)}
          aria-label="Next image"
        >
          <ChevronRight className="w-5 h-5" />
        </button>
      </div>
    </motion.div>
  );
};

/* ------------------------------------------------------------------ */
/* Section                                                             */
/* ------------------------------------------------------------------ */
export const CoupleGallery: React.FC = () => {
  const [category, setCategory] = useState("all");
  const [open, setOpen] = useState<number | null>(null);
  const close = useCallback(() => setOpen(null), []);

  const photos =
    category === "all"
      ? weddingConfig.gallery
      : weddingConfig.gallery.filter((p) => p.category === category);

  return (
    <section id="gallery" className="cg-section">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="relative z-10 text-center px-4"
      >
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/85 border border-gold-300/80 text-[11px] uppercase tracking-[0.26em] text-maroon-700 font-semibold mb-3 shadow-sm">
          <Camera className="w-3.5 h-3.5 text-gold-600" />
          <span>Cherished Moments</span>
          <Camera className="w-3.5 h-3.5 text-gold-600" />
        </div>
        <h2 className="font-serif text-3xl sm:text-5xl font-medium text-maroon-800 tracking-wide">
          Moments Frozen in Time
        </h2>
        <p className="font-script text-2xl sm:text-3xl text-gold-600 mt-2">
          A glimpse into our happiest memories and heartfelt celebrations
        </p>
        <RoyalDivider className="mt-4 mb-5" />

        <div className="flex flex-wrap items-center justify-center gap-2">
          {CATEGORIES.map((cat) => (
            <button
              key={cat.value}
              type="button"
              onClick={() => setCategory(cat.value)}
              aria-pressed={category === cat.value}
              className="cg-filter"
            >
              {cat.label}
            </button>
          ))}
        </div>
      </motion.div>

      {photos.length ? (
        // key: each filter builds a fresh ring that flies out again
        <MemoryRing
          key={category}
          photos={photos}
          paused={open !== null}
          onOpen={setOpen}
        />
      ) : (
        <p className="py-24 text-center text-maroon-700">
          <Heart className="w-6 h-6 mx-auto mb-2" />
          Photographs coming soon
        </p>
      )}

      <AnimatePresence>
        {open !== null && photos[open] && (
          <Lightbox photos={photos} start={open} onClose={close} />
        )}
      </AnimatePresence>
    </section>
  );
};
