import React from 'react';
import { motion } from 'framer-motion';
import { EventIconType } from '../types/wedding';

interface MotifProps {
  className?: string;
}

/** Ornate Indian paisley & lotus corner filigree */
export const CornerMandala: React.FC<MotifProps> = ({ className = 'w-14 h-14 text-gold-500' }) => (
  <svg viewBox="0 0 120 120" fill="none" className={className} aria-hidden="true">
    <path
      d="M8 8H54C54 33.4 33.4 54 8 54V8Z"
      stroke="currentColor"
      strokeWidth="1.5"
      fill="currentColor"
      fillOpacity="0.08"
    />
    <path
      d="M14 14C34 14 48 28 48 48"
      stroke="currentColor"
      strokeWidth="1.2"
      strokeDasharray="3 3"
    />
    <path
      d="M12 72C12 42 42 12 72 12"
      stroke="currentColor"
      strokeWidth="1"
      strokeOpacity="0.65"
    />
    <circle cx="18" cy="18" r="4.5" fill="currentColor" fillOpacity="0.85" />
    <circle cx="34" cy="20" r="2.2" fill="currentColor" fillOpacity="0.6" />
    <circle cx="20" cy="34" r="2.2" fill="currentColor" fillOpacity="0.6" />
    <path
      d="M26 26C32 22 39 25 38 32C37 38 30 39 26 34C22 30 23 28 26 26Z"
      stroke="currentColor"
      strokeWidth="1.2"
      fill="currentColor"
      fillOpacity="0.16"
    />
  </svg>
);

/** Symmetrical golden lotus divider */
export const RoyalDivider: React.FC<MotifProps> = ({ className = '' }) => (
  <div className={`flex items-center justify-center gap-3 ${className}`} aria-hidden="true">
    <span className="h-px w-12 sm:w-20 bg-gradient-to-r from-transparent via-gold-400 to-gold-500" />
    <svg className="w-7 h-7 text-gold-600 shrink-0" viewBox="0 0 48 48" fill="none">
      <path
        d="M24 8C27 15 31 19 36 22C31 25 27 29 24 36C21 29 17 25 12 22C17 19 21 15 24 8Z"
        fill="currentColor"
        fillOpacity="0.18"
        stroke="currentColor"
        strokeWidth="1.4"
      />
      <path
        d="M24 14C25.5 18 28 20.5 31 22C28 23.5 25.5 26 24 30C22.5 26 20 23.5 17 22C20 20.5 22.5 18 24 14Z"
        fill="#7D1E34"
        fillOpacity="0.85"
      />
      <circle cx="8" cy="22" r="2" fill="currentColor" />
      <circle cx="40" cy="22" r="2" fill="currentColor" />
    </svg>
    <span className="h-px w-12 sm:w-20 bg-gradient-to-l from-transparent via-gold-400 to-gold-500" />
  </div>
);

/** Auspicious Ganesha-inspired golden crest */
export const GaneshaCrest: React.FC<MotifProps> = ({ className = 'w-9 h-9' }) => (
  <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
    <circle cx="32" cy="32" r="28" stroke="currentColor" strokeWidth="1.2" strokeOpacity="0.4" strokeDasharray="3 3" />
    <path
      d="M32 11C36 14 38 17 32 20C26 17 28 14 32 11Z"
      fill="currentColor"
      fillOpacity="0.9"
    />
    <path
      d="M21 24C17 23 14 26 15 31C16 35 19 37 22 36"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
    />
    <path
      d="M43 24C47 23 50 26 49 31C48 35 45 37 42 36"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
    />
    <path
      d="M24 24C24 19.5 27.5 17 32 17C36.5 17 40 19.5 40 24C40 28.5 36.5 31 33.5 33.5C31.5 35.2 31 38 33.5 40.5C36 43 39.5 42.5 40 40"
      stroke="currentColor"
      strokeWidth="2.3"
      strokeLinecap="round"
    />
    <circle cx="28" cy="25" r="1.4" fill="currentColor" />
    <circle cx="36" cy="25" r="1.4" fill="currentColor" />
    <path d="M26 47H38" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    <path d="M29 51H35" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
  </svg>
);

/** Decorative floral cluster for hero photo corners & opening reveal */
export const FloralCluster: React.FC<MotifProps> = ({ className = 'w-16 h-16' }) => (
  <svg viewBox="0 0 80 80" fill="none" className={className} aria-hidden="true">
    <path d="M18 52C12 40 16 24 28 18C26 30 30 42 42 46C32 52 24 54 18 52Z" fill="#7B8C6E" fillOpacity="0.32" />
    <path d="M46 22C56 18 66 24 68 34C58 34 50 30 46 22Z" fill="#7B8C6E" fillOpacity="0.28" />
    <circle cx="34" cy="34" r="11" fill="#D4AF37" fillOpacity="0.24" stroke="#B89225" strokeWidth="1.2" />
    <circle cx="34" cy="34" r="5" fill="#7D1E34" fillOpacity="0.88" />
    <circle cx="52" cy="28" r="6" fill="#E88FA6" fillOpacity="0.5" stroke="#B89225" strokeWidth="1" />
    <circle cx="52" cy="28" r="2.2" fill="#D4AF37" />
    <circle cx="25" cy="50" r="5.5" fill="#F3E5C8" stroke="#B89225" strokeWidth="1" />
    <circle cx="25" cy="50" r="2" fill="#7D1E34" fillOpacity="0.8" />
  </svg>
);

/** Custom traditional Gujarati ceremony icons */
export const EventTraditionalIcon: React.FC<{ type: EventIconType; className?: string }> = ({
  type,
  className = 'w-7 h-7',
}) => {
  return (
    <motion.div
      animate={{ y: [0, -2.5, 0] }}
      transition={{ duration: 3.4, repeat: Infinity, ease: 'easeInOut' }}
      className="flex items-center justify-center"
    >
      {type === 'ganesha' && <GaneshaCrest className={`${className} text-maroon-700`} />}

      {type === 'geet' && (
        <svg viewBox="0 0 48 48" fill="none" className={`${className} text-maroon-700`} aria-hidden="true">
          {/* Traditional Sitar / Music motif */}
          <ellipse cx="17" cy="32" rx="8" ry="9" transform="rotate(-35 17 32)" fill="#D4AF37" fillOpacity="0.2" stroke="currentColor" strokeWidth="1.8" />
          <path d="M22 27L37 12" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
          <circle cx="38" cy="11" r="2.2" fill="#B89225" />
          <path d="M31 15L34 18M28 18L31 21" stroke="#B89225" strokeWidth="1.5" strokeLinecap="round" />
          <path d="M33 24C36 22 39 23 39 26C39 28 36 29 34 28" stroke="#B89225" strokeWidth="1.5" strokeLinecap="round" />
          <circle cx="17" cy="32" r="2.4" fill="#B89225" />
        </svg>
      )}

      {type === 'kalash' && (
        <svg viewBox="0 0 48 48" fill="none" className={`${className} text-maroon-700`} aria-hidden="true">
          {/* Auspicious Kalash with coconut & mango leaves */}
          <path d="M18 17C14 13 11 14 10 17C14 18 16 19 18 17Z" fill="#7B8C6E" stroke="#5B6E4E" strokeWidth="1.2" />
          <path d="M30 17C34 13 37 14 38 17C34 18 32 19 30 17Z" fill="#7B8C6E" stroke="#5B6E4E" strokeWidth="1.2" />
          <circle cx="24" cy="14" r="5" fill="#B89225" fillOpacity="0.35" stroke="currentColor" strokeWidth="1.6" />
          <path d="M18 20H30L28 24H20L18 20Z" fill="#D4AF37" fillOpacity="0.35" stroke="currentColor" strokeWidth="1.5" />
          <path
            d="M20 24C14 27 14 37 20 40H28C34 37 34 27 28 24H20Z"
            fill="#D4AF37"
            fillOpacity="0.22"
            stroke="currentColor"
            strokeWidth="1.8"
          />
          <path d="M21 32H27M24 29V35" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      )}

      {type === 'thali' && (
        <svg viewBox="0 0 48 48" fill="none" className={`${className} text-maroon-700`} aria-hidden="true">
          {/* Royal Indian Thali with katoris */}
          <circle cx="24" cy="25" r="16" fill="#D4AF37" fillOpacity="0.16" stroke="currentColor" strokeWidth="1.8" />
          <circle cx="24" cy="25" r="12.5" stroke="#B89225" strokeWidth="1" strokeDasharray="2 2" />
          <circle cx="19" cy="20" r="3" fill="#FFFDF9" stroke="currentColor" strokeWidth="1.4" />
          <circle cx="29" cy="20" r="3" fill="#FFFDF9" stroke="currentColor" strokeWidth="1.4" />
          <circle cx="24" cy="29" r="3.8" fill="#D4AF37" fillOpacity="0.35" stroke="currentColor" strokeWidth="1.4" />
          <path d="M16 28C16 32 19 34 21 34" stroke="#B89225" strokeWidth="1.4" strokeLinecap="round" />
          <path d="M24 6V9M19 7L20.5 9.5M29 7L27.5 9.5" stroke="#B89225" strokeWidth="1.4" strokeLinecap="round" />
        </svg>
      )}

      {type === 'dandiya' && (
        <svg viewBox="0 0 48 48" fill="none" className={`${className} text-maroon-700`} aria-hidden="true">
          {/* Crossed Dandiya Sticks */}
          <path d="M12 36L35 13" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
          <path d="M36 36L13 13" stroke="#B89225" strokeWidth="3" strokeLinecap="round" />
          <path d="M15 33L18 30M21 27L24 24M27 21L30 18" stroke="#FAF4E8" strokeWidth="1.4" strokeLinecap="round" />
          <path d="M33 33L30 30M27 27L24 24M21 21L18 18" stroke="#FAF4E8" strokeWidth="1.4" strokeLinecap="round" />
          <circle cx="36" cy="12" r="2.2" fill="#D4AF37" />
          <circle cx="12" cy="12" r="2.2" fill="currentColor" />
          <circle cx="24" cy="9" r="1.5" fill="#D4AF37" />
        </svg>
      )}

      {type === 'procession' && (
        <svg viewBox="0 0 48 48" fill="none" className={`${className} text-maroon-700`} aria-hidden="true">
          {/* Royal Wedding Palkhi / Baraat Chariot Arch */}
          <path d="M8 29H40" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          <path
            d="M14 29V20C14 14.5 18.5 11 24 11C29.5 11 34 14.5 34 20V29"
            fill="#D4AF37"
            fillOpacity="0.2"
            stroke="currentColor"
            strokeWidth="1.8"
          />
          <path d="M19 16C21 19 27 19 29 16" stroke="#B89225" strokeWidth="1.5" strokeLinecap="round" />
          <circle cx="24" cy="8.5" r="2" fill="#B89225" />
          <circle cx="17" cy="35" r="4" stroke="currentColor" strokeWidth="1.8" fill="#FFFDF9" />
          <circle cx="31" cy="35" r="4" stroke="currentColor" strokeWidth="1.8" fill="#FFFDF9" />
          <circle cx="17" cy="35" r="1.2" fill="#B89225" />
          <circle cx="31" cy="35" r="1.2" fill="#B89225" />
        </svg>
      )}
    </motion.div>
  );
};
