import { motion } from 'motion/react';
import { EASE_ENTRANCE } from '../constants';

export function Logo() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: EASE_ENTRANCE, delay: 0 }}
      className="fixed z-20 pointer-events-none top-4 left-4 w-[124px] sm:top-8 sm:left-8 sm:w-[266px] lg:w-[355px]"
      style={{ mixBlendMode: 'exclusion' }}
    >
      <svg viewBox="0 0 355 110" fill="none" xmlns="http://www.w3.org/2000/svg">
        <text
          x="0"
          y="82"
          fontFamily="'Inter Tight', sans-serif"
          fontWeight="500"
          fontSize="90"
          letterSpacing="-4"
          textLength="300"
          lengthAdjust="spacingAndGlyphs"
          fill="#ffffff"
        >
          prmpt
        </text>
        <circle cx="336" cy="20" r="15" stroke="#ffffff" strokeWidth="2" />
        <text
          x="336"
          y="25.5"
          textAnchor="middle"
          fontFamily="'Inter Tight', sans-serif"
          fontWeight="500"
          fontSize="16"
          fill="#ffffff"
        >
          R
        </text>
      </svg>
    </motion.div>
  );
}
