import React from "react";
import { motion, useReducedMotion, useSpring } from "framer-motion";
import { Calendar, Clock, MapPin, Navigation, Users } from "lucide-react";
import { EventDetail } from "../types/wedding";
import { CornerMandala, EventTraditionalIcon } from "./OrnamentalMotifs";

interface EventCardProps {
  event: EventDetail;
  /** true when this card is in the centre of the carousel */
  active: boolean;
  onSelect: () => void;
}

export const EventCard: React.FC<EventCardProps> = ({
  event,
  active,
  onSelect,
}) => {
  const reduced = !!useReducedMotion();
  const rotateX = useSpring(0, { stiffness: 160, damping: 18 });
  const rotateY = useSpring(0, { stiffness: 160, damping: 18 });

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (reduced || e.pointerType !== "mouse") return;
    const rect = e.currentTarget.getBoundingClientRect();
    rotateY.set(((e.clientX - rect.left) / rect.width - 0.5) * 14);
    rotateX.set((0.5 - (e.clientY - rect.top) / rect.height) * 10);
  };

  const resetTilt = () => {
    rotateX.set(0);
    rotateY.set(0);
  };

  // Replays each time the card arrives in the centre
  const reveal = (order: number) => ({
    initial: false as const,
    animate:
      active && !reduced
        ? { rotateX: [-80, 0], y: [18, 0], opacity: [0, 1] }
        : { rotateX: 0, y: 0, opacity: 1 },
    transition: {
      duration: 0.65,
      delay: active ? order * 0.09 : 0,
      ease: [0.22, 1, 0.36, 1] as const,
    },
    style: { transformPerspective: 700 },
  });

  return (
    <motion.div
      onPointerMove={handlePointerMove}
      onPointerLeave={resetTilt}
      onClick={onSelect}
      style={{ rotateX, rotateY, transformPerspective: 1000 }}
      className={`h-full preserve-3d ${active ? "" : "cursor-pointer"}`}
    >
      <div
        className={`group relative h-full flex flex-col justify-between rounded-3xl bg-gradient-to-br ${event.accentGradient} border transition-[box-shadow,border-color] duration-500 p-6 sm:p-8 preserve-3d ${
          active
            ? "border-gold-500 shadow-[0_16px_26px_rgba(100,21,39,0.16)]"
            : "border-gold-300/80 shadow-[0_8px_20px_rgba(78,15,30,0.07)]"
        }`}
      >
        {/* Subtle Gold Foil Sweep on Hover */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-gradient-to-tr from-gold-200/15 via-transparent to-maroon-100/15"
        />

        {/* Delicate Corner Ornament */}
        <CornerMandala className="w-11 h-11 text-gold-400/55 absolute top-2 right-2 -scale-x-100 pointer-events-none transition-transform duration-500 group-hover:scale-105 group-hover:-scale-x-105" />

        {/* Top Section: Day Tag & Animated Traditional Icon */}
        <div className="preserve-3d">
          <div className="flex items-start justify-between gap-4 mb-5">
            <span
              className={`inline-flex items-center px-3.5 py-1 rounded-full text-[11px] font-semibold tracking-wider uppercase border shadow-sm ${event.badgeStyle}`}
            >
              {event.dayTag}
            </span>

            <motion.div
              initial={false}
              animate={{
                rotateY: active && !reduced ? 360 : 0,
                z: active ? 40 : 0,
              }}
              transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
              className="relative w-14 h-14 rounded-2xl bg-white/95 border border-gold-300/90 shadow-md flex items-center justify-center shrink-0 group-hover:border-gold-400"
            >
              <div className="absolute inset-1 rounded-xl border border-dashed border-gold-300/55 pointer-events-none" />
              <EventTraditionalIcon type={event.iconType} className="w-8 h-8" />
            </motion.div>
          </div>

          {/* Event Title & Subtitle */}
          <motion.div {...reveal(1)}>
            <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-maroon-800 tracking-wide leading-snug group-hover:text-maroon-700 transition-colors">
              {event.title}
            </h3>
            <p className="font-script text-xl sm:text-2xl text-gold-600 mt-1 mb-5">
              {event.subtitle}
            </p>
          </motion.div>

          {/* Date, Time & Location Details */}
          <motion.div
            {...reveal(2)}
            className="space-y-2.5 py-4 border-y border-gold-200/80 text-xs sm:text-sm text-[#4A423C]"
          >
            <div className="flex items-center gap-3">
              <span className="w-7 h-7 rounded-full bg-gold-100/80 border border-gold-200 flex items-center justify-center shrink-0">
                <Calendar className="w-3.5 h-3.5 text-maroon-700" />
              </span>
              <span>
                <strong className="font-semibold text-maroon-900">Date:</strong>{" "}
                {event.date}
              </span>
            </div>

            <div className="flex items-center gap-3">
              <span className="w-7 h-7 rounded-full bg-gold-100/80 border border-gold-200 flex items-center justify-center shrink-0">
                <Clock className="w-3.5 h-3.5 text-maroon-700" />
              </span>
              <span>
                <strong className="font-semibold text-maroon-900">Time:</strong>{" "}
                {event.time}
              </span>
            </div>

            {event.location && (
              <div className="flex items-start gap-3">
                <span className="w-7 h-7 rounded-full bg-gold-100/80 border border-gold-200 flex items-center justify-center shrink-0 mt-0.5">
                  <MapPin className="w-3.5 h-3.5 text-maroon-700" />
                </span>
                <div>
                  <p>
                    <strong className="font-semibold text-maroon-900">
                      Location:
                    </strong>{" "}
                    {event.location}
                  </p>
                  {event.address && (
                    <p className="text-xs text-[#6B6159] mt-0.5">
                      <strong className="font-medium text-maroon-800">
                        Address:
                      </strong>{" "}
                      {event.address}
                    </p>
                  )}
                </div>
              </div>
            )}

            {(event.startingLocation || event.destination) && (
              <div className="flex items-start gap-3">
                <span className="w-7 h-7 rounded-full bg-gold-100/80 border border-gold-200 flex items-center justify-center shrink-0 mt-0.5">
                  <Navigation className="w-3.5 h-3.5 text-maroon-700" />
                </span>
                <div className="space-y-0.5">
                  {event.startingLocation && (
                    <p>
                      <strong className="font-semibold text-maroon-900">
                        Starting Location:
                      </strong>{" "}
                      {event.startingLocation}
                    </p>
                  )}
                  {event.destination && (
                    <p>
                      <strong className="font-semibold text-maroon-900">
                        Destination:
                      </strong>{" "}
                      {event.destination}
                    </p>
                  )}
                </div>
              </div>
            )}
          </motion.div>
        </div>

        {/* Hosted By Section */}
        <motion.div {...reveal(3)} className="mt-5 pt-1 relative z-10">
          <div className="flex items-center gap-2 text-[11px] uppercase tracking-[0.2em] text-gold-700 font-semibold mb-2.5">
            <Users className="w-3.5 h-3.5 text-maroon-600" />
            <span>Hosted By</span>
          </div>
          <ul className="flex flex-wrap gap-2">
            {event.hosts.map((host) => (
              <li
                key={host}
                className="px-3 py-1 rounded-full bg-white/90 border border-gold-200/90 text-xs font-medium text-maroon-800 shadow-sm"
              >
                {host}
              </li>
            ))}
          </ul>
        </motion.div>
      </div>
    </motion.div>
  );
};
