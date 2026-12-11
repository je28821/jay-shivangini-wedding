import React, { useCallback, useEffect, useRef, useState } from "react";
import {
  motion,
  MotionValue,
  useMotionValue,
  useReducedMotion,
  useTransform,
} from "framer-motion";
import { ChevronLeft, ChevronRight, Sparkles } from "lucide-react";
import { weddingConfig } from "../data/weddingConfig";
import { EventCard } from "./EventCard";
import { RoyalDivider } from "./OrnamentalMotifs";
import "./WeddingEvents.css";

const clamp = (v: number) => Math.max(-1.6, Math.min(1.6, v));

/** One slide. Its 3D pose follows how far it is from the centre of the track. */
const Slide: React.FC<{
  scrollX: MotionValue<number>;
  layout: MotionValue<number>;
  active: boolean;
  label: string;
  children: React.ReactNode;
}> = ({ scrollX, layout, active, label, children }) => {
  const ref = useRef<HTMLLIElement>(null);
  const reduced = !!useReducedMotion();

  // 0 = centred, 1 = one card to the right, -1 = one card to the left
  const offset = useTransform([scrollX, layout], () => {
    const slide = ref.current;
    const track = slide?.parentElement;
    if (!slide || !track || reduced) return 0;
    const centre = slide.offsetLeft + slide.offsetWidth / 2;
    return clamp(
      (centre - track.scrollLeft - track.clientWidth / 2) / slide.offsetWidth,
    );
  });

  const rotateY = useTransform(offset, (o) => o * -38);
  const z = useTransform(offset, (o) => Math.abs(o) * -170);
  // Phones: pull the side cards in further and fade them less, so they stay visible
  const isPhone = () => window.innerWidth < 640;
  const x = useTransform(offset, (o) => `${o * (isPhone() ? -18 : -12)}%`);
  const opacity = useTransform(
    offset,
    (o) => 1 - Math.min(Math.abs(o), 1) * (isPhone() ? 0.25 : 0.45),
  );

  return (
    <li
      ref={ref}
      className="we-slide"
      style={{ zIndex: active ? 2 : 1 }}
      aria-label={label}
      aria-current={active ? "true" : undefined}
    >
      {/* The inner element is transformed, so scroll snapping stays accurate */}
      <motion.div
        className="h-full"
        style={{ rotateY, z, x, opacity, transformPerspective: 1200 }}
      >
        {children}
      </motion.div>
    </li>
  );
};

export const WeddingEvents: React.FC = () => {
  const events = weddingConfig.events;
  const reduced = !!useReducedMotion();
  const trackRef = useRef<HTMLUListElement>(null);
  const scrollX = useMotionValue(0);
  const layout = useMotionValue(0);
  const [active, setActive] = useState(0);
  const activeRef = useRef(0);

  const sync = useCallback(() => {
    const track = trackRef.current;
    if (!track) return;
    const middle = track.scrollLeft + track.clientWidth / 2;
    let nearest = 0;
    let best = Infinity;
    Array.from(track.children).forEach((child, i) => {
      const el = child as HTMLElement;
      const distance = Math.abs(el.offsetLeft + el.offsetWidth / 2 - middle);
      if (distance < best) {
        best = distance;
        nearest = i;
      }
    });
    scrollX.set(track.scrollLeft);
    activeRef.current = nearest;
    setActive(nearest);
  }, [scrollX]);

  const goTo = useCallback(
    (index: number) => {
      const track = trackRef.current;
      const slide = track?.children[
        Math.max(0, Math.min(events.length - 1, index))
      ] as HTMLElement | undefined;
      if (!track || !slide) return;
      track.scrollTo({
        left: slide.offsetLeft + slide.offsetWidth / 2 - track.clientWidth / 2,
        behavior: reduced ? "auto" : "smooth",
      });
    },
    [events.length, reduced],
  );

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    const observer = new ResizeObserver(() => {
      layout.set(layout.get() + 1);
      sync();
    });
    observer.observe(track);

    // Mouse wheel moves one card at a time; at either end the page scrolls normally
    let lockedUntil = 0;
    const onWheel = (e: WheelEvent) => {
      if (e.ctrlKey || Math.abs(e.deltaX) > Math.abs(e.deltaY)) return;
      const rect = track.getBoundingClientRect();
      // only take over when the whole row of cards is on screen
      if (rect.top < -60 || rect.bottom > window.innerHeight + 60) return;

      const now = performance.now();
      if (now < lockedUntil) {
        e.preventDefault();
        return;
      }
      const next = activeRef.current + Math.sign(e.deltaY);
      if (next < 0 || next >= events.length || Math.abs(e.deltaY) < 8) return;
      e.preventDefault();
      lockedUntil = now + 650;
      goTo(next);
    };
    track.addEventListener("wheel", onWheel, { passive: false });

    return () => {
      observer.disconnect();
      track.removeEventListener("wheel", onWheel);
    };
  }, [events.length, goTo, layout, sync]);

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
    e.preventDefault();
    goTo(active + (e.key === "ArrowRight" ? 1 : -1));
  };

  return (
    <section
      id="events"
      className="relative py-16 sm:py-20 bg-[#FAF6F0] overflow-hidden"
    >
      {/* Ambient Background Glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-20 left-0 w-72 h-72 bg-gold-200/25 rounded-full blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-20 right-0 w-80 h-80 bg-maroon-100/25 rounded-full blur-3xl"
      />

      {/* Section Header */}
      <motion.div
        initial={{ opacity: 0, rotateX: reduced ? 0 : -50, y: 30 }}
        whileInView={{ opacity: 1, rotateX: 0, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        style={{ transformPerspective: 900 }}
        className="relative z-10 text-center px-4 mb-4 sm:mb-6"
      >
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/85 border border-gold-300/75 text-[11px] uppercase tracking-[0.26em] text-maroon-700 font-semibold mb-3 shadow-sm">
          <Sparkles className="w-3.5 h-3.5 text-gold-600" />
          <span>Auspicious Ceremonies</span>
          <Sparkles className="w-3.5 h-3.5 text-gold-600" />
        </div>
        <h2 className="font-serif text-3xl sm:text-5xl font-medium text-maroon-800 tracking-wide">
          Wedding Events &amp; Rituals
        </h2>
        <p className="font-script text-2xl sm:text-3xl text-gold-600 mt-2">
          Three days of sacred Gujarati traditions, music, and celebration
        </p>
        <RoyalDivider className="mt-4" />
      </motion.div>

      {/* Horizontal 3D carousel */}
      <ul
        ref={trackRef}
        className="we-track relative z-10"
        onScroll={sync}
        onKeyDown={onKeyDown}
        tabIndex={0}
        aria-label="Wedding events. Use left and right arrow keys to browse."
      >
        {events.map((event, index) => (
          <Slide
            key={event.id}
            scrollX={scrollX}
            layout={layout}
            active={index === active}
            label={`${index + 1} of ${events.length}: ${event.title}`}
          >
            <EventCard
              event={event}
              active={index === active}
              onSelect={() => index !== active && goTo(index)}
            />
          </Slide>
        ))}
      </ul>

      {/* Controls */}
      <div className="relative z-10 mt-2 flex items-center justify-center gap-4 sm:gap-6 px-4">
        <motion.button
          type="button"
          onClick={() => goTo(active - 1)}
          disabled={active === 0}
          whileHover={{ scale: 1.12, rotateY: -20 }}
          whileTap={{ scale: 0.9 }}
          aria-label="Previous event"
          className="we-arrow"
        >
          <ChevronLeft className="w-5 h-5" />
        </motion.button>

        <div className="flex items-center">
          {events.map((event, index) => (
            <button
              key={event.id}
              type="button"
              onClick={() => goTo(index)}
              aria-label={`Show ${event.title}`}
              aria-current={index === active ? "true" : undefined}
              className="we-dot"
            />
          ))}
        </div>

        <motion.button
          type="button"
          onClick={() => goTo(active + 1)}
          disabled={active === events.length - 1}
          whileHover={{ scale: 1.12, rotateY: 20 }}
          whileTap={{ scale: 0.9 }}
          aria-label="Next event"
          className="we-arrow"
        >
          <ChevronRight className="w-5 h-5" />
        </motion.button>
      </div>
    </section>
  );
};
