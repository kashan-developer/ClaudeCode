import { forwardRef } from 'react';
import { motion } from 'motion/react';
import { EASE_ENTRANCE } from '../constants';

interface ProductInfoProps {
  isDesktop: boolean;
  circleSymbolRef: React.RefObject<HTMLSpanElement | null>;
}

export const ProductInfo = forwardRef<HTMLDivElement, ProductInfoProps>(function ProductInfo(
  { isDesktop, circleSymbolRef },
  ref,
) {
  return (
    <motion.div
      ref={ref}
      id="outro-info"
      data-outro-offset={isDesktop ? 166 : 132}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.6, ease: EASE_ENTRANCE, delay: 0.45 }}
      className="fixed z-20 flex flex-col items-center pointer-events-none left-0 right-0 bottom-12 lg:left-auto lg:right-8 lg:bottom-20 lg:w-[330px]"
      style={{ mixBlendMode: 'exclusion' }}
    >
      <div className="flex flex-col items-start w-[252px] mb-3 lg:w-full lg:mb-8">
        <div className="relative w-5 h-5 mb-2 lg:w-[30px] lg:h-[30px]">
          <svg viewBox="0 0 40 40" className="absolute inset-0 w-full h-full" fill="none">
            <circle
              cx="20"
              cy="20"
              r="18.75"
              stroke="#ffffff"
              strokeWidth="2"
              className="lg:[stroke-width:2.5]"
            />
          </svg>
          <span
            id="circle-symbol"
            ref={circleSymbolRef}
            className="absolute inset-0 flex items-center justify-center text-[10px] lg:text-[15px]"
            style={{
              fontFamily: "'Inter Tight', sans-serif",
              fontWeight: 500,
              letterSpacing: '-0.04em',
              textTransform: 'uppercase',
              color: '#ffffff',
            }}
          >
            8
          </span>
        </div>
        <p
          className="w-full text-[20px] lg:text-[30px]"
          style={{
            fontFamily: "'Inter Tight', sans-serif",
            fontWeight: 500,
            lineHeight: '100%',
            textAlign: 'center',
            letterSpacing: '-0.04em',
            textTransform: 'uppercase',
            color: '#ffffff',
            margin: 0,
          }}
        >
          ARCHIVE COLLECTION
          <br />
          &quot;PROMPT&quot;
        </p>
      </div>

      <p
        className="text-[60px] lg:text-[80px]"
        style={{
          fontFamily: "'Inter Tight', sans-serif",
          fontWeight: 500,
          lineHeight: '100%',
          textAlign: 'center',
          letterSpacing: '-0.04em',
          color: '#ffffff',
          margin: 0,
        }}
      >
        $97,33
      </p>
    </motion.div>
  );
});
