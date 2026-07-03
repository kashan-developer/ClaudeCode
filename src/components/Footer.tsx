import { forwardRef } from 'react';

export const Footer = forwardRef<HTMLDivElement>(function Footer(_props, ref) {
  return (
    <div
      id="outro-footer"
      ref={ref}
      className="fixed pointer-events-none z-20 flex left-4 bottom-6 right-4 justify-between lg:right-auto lg:bottom-8 lg:gap-20"
      style={{ mixBlendMode: 'exclusion', opacity: 0 }}
    >
      <span
        style={{
          fontFamily: "'Inter Tight', sans-serif",
          fontWeight: 500,
          letterSpacing: '-0.02em',
          textTransform: 'uppercase',
          color: '#ffffff',
        }}
        className="text-[11px] lg:text-[13px]"
      >
        PRMPT (R) 2026
      </span>
      <span
        style={{
          fontFamily: "'Inter Tight', sans-serif",
          fontWeight: 500,
          letterSpacing: '-0.02em',
          textTransform: 'uppercase',
          color: '#ffffff',
        }}
        className="text-[11px] lg:text-[13px]"
      >
        PRIVACY POLICY
      </span>
    </div>
  );
});
