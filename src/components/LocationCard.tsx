import React, { useRef } from "react";
import {
  motion,
  useMotionTemplate,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { MapPin, Navigation, ExternalLink } from "lucide-react";
import { LocationDetail } from "../types/wedding";
import { CornerMandala } from "./OrnamentalMotifs";

interface LocationCardProps {
  location: LocationDetail;
  index: number;
}

/** Decorative map drawing. It is an illustration, not real geography. */
const MapArt: React.FC<{ residence: boolean }> = ({ residence }) => (
  <svg viewBox="0 0 400 400" className="wl-map" aria-hidden="true">
    <rect width="400" height="400" rx="26" fill="#F8EFDC" />
    {/* gardens and water */}
    <g fill="#C9D6AE">
      <rect x="28" y="30" width="96" height="78" rx="18" />
      <rect x="272" y="256" width="100" height="108" rx="22" />
      <circle cx="330" cy="72" r="38" />
    </g>
    <path
      d="M-10 318C70 280 112 372 196 340S300 372 410 420"
      stroke="#A9D2D6"
      strokeWidth="26"
      fill="none"
    />
    {/* city blocks */}
    <g fill="#EBD9B4">
      {[
        [150, 36, 52, 40],
        [212, 36, 40, 62],
        [34, 138, 60, 48],
        [106, 130, 42, 66],
        [292, 140, 76, 44],
        [296, 196, 44, 38],
        [40, 224, 80, 42],
        [132, 262, 54, 36],
      ].map(([x, y, w, h]) => (
        <rect key={`${x}-${y}`} x={x} y={y} width={w} height={h} rx="7" />
      ))}
    </g>
    {/* roads */}
    <g stroke="#FFFDF8" fill="none" strokeLinecap="round">
      <path
        d={
          residence
            ? "M-10 112H410M270 -10V410"
            : "M-10 120C120 90 250 140 410 104M130 -10V410"
        }
        strokeWidth="20"
      />
      <path
        d="M-10 205C130 225 240 190 410 244M138 -10C122 130 215 260 200 410"
        strokeWidth="12"
      />
    </g>
    {/* trees */}
    <g fill="#7B8C6E">
      {[
        [52, 56],
        [78, 82],
        [104, 52],
        [318, 62],
        [346, 86],
        [296, 300],
        [338, 330],
        [350, 284],
      ].map(([x, y]) => (
        <circle key={`${x}-${y}`} cx={x} cy={y} r="9" />
      ))}
    </g>
    {/* route to the venue */}
    <motion.path
      d={
        residence
          ? "M30 380C60 300 150 330 160 270S130 190 200 200"
          : "M376 372C340 300 250 330 252 262S300 196 200 200"
      }
      stroke="#7D1E34"
      strokeWidth="6"
      strokeLinecap="round"
      fill="none"
      initial={{ pathLength: 0 }}
      whileInView={{ pathLength: 1 }}
      viewport={{ once: true, amount: 0.8 }}
      transition={{ duration: 1.8, delay: 0.3, ease: "easeInOut" }}
    />
    <circle cx="200" cy="200" r="34" fill="#D4AF37" fillOpacity="0.28" />
    <rect
      x="9"
      y="9"
      width="382"
      height="382"
      rx="19"
      fill="none"
      stroke="#B89225"
      strokeWidth="2"
    />
  </svg>
);

/** The little building that stands up on the map */
const Landmark: React.FC<{ residence: boolean }> = ({ residence }) => (
  <svg viewBox="0 0 120 110" className="w-full h-auto" aria-hidden="true">
    {residence ? (
      <g stroke="#5A1126" strokeWidth="2" strokeLinejoin="round">
        <path d="M18 106V52H102V106Z" fill="#FFF4DE" />
        <path d="M10 54L60 18L110 54Z" fill="#8C2440" />
        <path d="M49 106V82C49 68 71 68 71 82V106Z" fill="#7D1E34" />
        <path d="M27 66H41V82H27ZM79 66H93V82H79Z" fill="#E3C87E" />
        <path d="M60 18V3L76 8L60 13" fill="#F5A21D" />
      </g>
    ) : (
      <g stroke="#5A1126" strokeWidth="2" strokeLinejoin="round">
        <path d="M14 106H106V96H14Z" fill="#E3C87E" />
        <path
          d="M22 96V48H31V96ZM89 96V48H98V96ZM46 96V54H53V96ZM67 96V54H74V96Z"
          fill="#FFF4DE"
        />
        <path d="M10 50H110L96 36H24Z" fill="#7D1E34" />
        <path d="M30 36C34 16 50 22 60 8C70 22 86 16 90 36Z" fill="#8C2440" />
        <circle cx="60" cy="7" r="4" fill="#D4AF37" />
        <path
          d="M14 50Q27 66 38 50Q49 66 60 50Q71 66 82 50Q93 66 106 50"
          fill="none"
          stroke="#F5A21D"
          strokeWidth="4"
        />
      </g>
    )}
  </svg>
);

export const LocationCard: React.FC<LocationCardProps> = ({
  location,
  index,
}) => {
  const residence = location.iconType === "residence";
  const flip = index % 2 === 1;
  const reduced = !!useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);

  // Scroll swings the map from nearly flat into a 3D angle
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "center center"],
  });
  const progress = useSpring(scrollYProgress, { stiffness: 80, damping: 22 });
  const baseX = useTransform(progress, [0, 1], reduced ? [46, 46] : [74, 46]);
  const baseZ = useTransform(
    progress,
    [0, 1],
    reduced ? [0, 0] : flip ? [48, 14] : [-48, -14],
  );
  const scale = useTransform(progress, [0, 1], reduced ? [1, 1] : [0.7, 1]);

  // Mouse adds a little extra turn
  const mouseX = useSpring(0, { stiffness: 120, damping: 18 });
  const mouseZ = useSpring(0, { stiffness: 120, damping: 18 });
  const rotateX = useTransform([baseX, mouseX], ([a, b]: number[]) => a + b);
  const rotateZ = useTransform([baseZ, mouseZ], ([a, b]: number[]) => a + b);

  const plane = useMotionTemplate`scale(${scale}) rotateX(${rotateX}deg) rotateZ(${rotateZ}deg)`;
  // Exact reverse of the plane's rotation, so the pin and building stand upright
  const upX = useTransform(rotateX, (v) => -v);
  const upZ = useTransform(rotateZ, (v) => -v);
  const upright = useMotionTemplate`translate(-50%, -100%) rotateZ(${upZ}deg) rotateX(${upX}deg)`;

  const move = (e: React.PointerEvent<HTMLElement>) => {
    if (reduced || e.pointerType !== "mouse") return;
    const rect = e.currentTarget.getBoundingClientRect();
    mouseZ.set(((e.clientX - rect.left) / rect.width - 0.5) * 26);
    mouseX.set((0.5 - (e.clientY - rect.top) / rect.height) * 16);
  };
  const reset = () => {
    mouseX.set(0);
    mouseZ.set(0);
  };

  return (
    <div ref={ref} className={`wl-stop ${flip ? "wl-stop--flip" : ""}`}>
      {/* 3D map: tap to open Google Maps */}
      <a
        href={location.googleMapsUrl}
        target="_blank"
        rel="noopener noreferrer"
        onPointerMove={move}
        onPointerLeave={reset}
        aria-label={`Open ${location.name} in Google Maps`}
        className="wl-scene"
      >
        <motion.div className="wl-plane" style={{ transform: plane }}>
          <div className="wl-slab wl-slab--deep" />
          <div className="wl-slab" />
          <MapArt residence={residence} />

          <motion.div
            className="wl-stand"
            style={{ left: "28%", top: "40%", transform: upright }}
          >
            <div className="wl-landmark">
              <Landmark residence={residence} />
            </div>
          </motion.div>

          <motion.div
            className="wl-stand"
            style={{ left: "50%", top: "50%", transform: upright }}
          >
            <div className="wl-bounce">
              <MapPin className="wl-pin" strokeWidth={1.4} />
            </div>
          </motion.div>
          <span className="wl-pulse" style={{ left: "50%", top: "50%" }} />
        </motion.div>
        <span className="wl-note">Illustrated map · tap for directions</span>
      </a>

      {/* Milestone on the trail */}
      <motion.span
        className="wl-milestone"
        initial={{ scale: 0, rotateY: -180 }}
        whileInView={{ scale: 1, rotateY: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        aria-hidden="true"
      >
        {String(index + 1).padStart(2, "0")}
      </motion.span>

      {/* Details */}
      <motion.div
        initial={{ opacity: 0, rotateY: reduced ? 0 : flip ? -40 : 40, y: 40 }}
        whileInView={{ opacity: 1, rotateY: 0, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        style={{ transformPerspective: 1000 }}
        className="wl-info royal-paper-texture"
      >
        <CornerMandala className="w-12 h-12 text-gold-400/60 absolute top-2 right-2 -scale-x-100 pointer-events-none" />

        <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-gold-700 mb-2 pr-10">
          {location.tag}
        </p>
        <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-maroon-800 tracking-wide mb-3">
          {location.name}
        </h3>
        <p className="text-sm text-[#574F49] leading-relaxed mb-4">
          {location.shortDescription}
        </p>
        <p className="flex items-start gap-2 text-xs sm:text-sm font-medium text-maroon-700 border-t border-dashed border-gold-400/70 pt-4 mb-5">
          <MapPin className="w-4 h-4 text-gold-600 shrink-0" />
          <span>{location.details}</span>
        </p>

        <a
          href={location.googleMapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="wl-button"
        >
          <Navigation className="w-4 h-4 shrink-0" />
          <span>Open in Google Maps</span>
          <ExternalLink className="w-3.5 h-3.5 shrink-0" />
        </a>
      </motion.div>
    </div>
  );
};
