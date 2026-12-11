import React, { useRef } from "react";
import { motion, useScroll, useSpring, useTransform } from "framer-motion";
import { Heart, MapPin } from "lucide-react";
import { weddingConfig } from "../data/weddingConfig";
import { LocationCard } from "./LocationCard";
import { RoyalDivider } from "./OrnamentalMotifs";
import "./WeddingLocations.css";

export const WeddingLocations: React.FC = () => {
  const trailRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: trailRef,
    offset: ["start 65%", "end 65%"],
  });
  const progress = useSpring(scrollYProgress, { stiffness: 90, damping: 24 });
  const heartTop = useTransform(progress, (v) => `${v * 100}%`);

  return (
    <section
      id="locations"
      className="relative py-16 sm:py-24 px-4 sm:px-6 lg:px-8 bg-[#FFFDF9] overflow-hidden"
    >
      <div className="max-w-5xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-10 sm:mb-14"
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white border border-gold-300/80 text-[11px] uppercase tracking-[0.26em] text-maroon-700 font-semibold mb-3 shadow-sm">
            <MapPin className="w-3.5 h-3.5 text-gold-600" />
            <span>Wedding Destinations</span>
            <MapPin className="w-3.5 h-3.5 text-gold-600" />
          </div>
          <h2 className="font-serif text-3xl sm:text-5xl font-medium text-maroon-800 tracking-wide">
            Wedding Locations
          </h2>
          <p className="font-script text-2xl sm:text-3xl text-gold-600 mt-2">
            Follow the golden path to celebrate with us
          </p>
          <RoyalDivider className="mt-5" />
        </motion.div>

        {/* Vertical trail: the heart travels down it as you scroll */}
        <div ref={trailRef} className="wl-trail">
          <div className="wl-line" aria-hidden="true">
            <motion.span
              className="wl-line-fill"
              style={{ scaleY: progress }}
            />
            <motion.span className="wl-traveller" style={{ top: heartTop }}>
              <Heart className="w-4 h-4 fill-current" />
            </motion.span>
          </div>

          {weddingConfig.locations.map((location, index) => (
            <LocationCard key={location.id} location={location} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
};
