import { motion } from 'motion/react';
import { EASE_ENTRANCE } from '../constants';

export function HeaderNav() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: EASE_ENTRANCE, delay: 0.15 }}
      className="fixed z-20 flex items-center justify-between pointer-events-none top-4 right-4 w-auto h-[30px] lg:top-8 lg:right-8 lg:w-[330px]"
      style={{ mixBlendMode: 'exclusion' }}
    >
      <span
        className="hidden lg:inline"
        style={{
          fontFamily: "'Inter Tight', sans-serif",
          fontWeight: 500,
          fontSize: 15,
          textTransform: 'uppercase',
          color: '#ffffff',
        }}
      >
        ABOUT
      </span>

      <div className="flex items-center gap-5 lg:gap-[50px]">
        <svg
          viewBox="0 0 40 40"
          fill="none"
          className="w-6 h-6 lg:w-[30px] lg:h-[30px]"
        >
          <path d="M0 14H40" stroke="#ffffff" strokeWidth="2.5" />
          <path d="M0 26H40" stroke="#ffffff" strokeWidth="2.5" />
        </svg>
        <span
          style={{
            fontFamily: "'Inter Tight', sans-serif",
            fontWeight: 500,
            fontSize: 13,
            color: '#ffffff',
          }}
          className="lg:!text-[15px]"
        >
          [ CART ]
        </span>
      </div>
    </motion.div>
  );
}
