import { forwardRef } from 'react';

export const ViewButton = forwardRef<HTMLDivElement>(function ViewButton(_props, ref) {
  return (
    <div
      id="outro-buy"
      ref={ref}
      className="fixed z-20 flex items-center justify-center pointer-events-none left-4 right-4 bottom-[60px] h-[100px] rounded-[1335px] bg-white lg:left-auto lg:right-8 lg:bottom-8 lg:w-[330px] lg:h-[174px]"
      style={{ transformOrigin: 'right bottom', transform: 'scale(0)' }}
    >
      <span
        style={{
          fontFamily: "'Inter Tight', sans-serif",
          fontWeight: 500,
          letterSpacing: '-0.04em',
          color: '#ffffff',
          mixBlendMode: 'exclusion',
        }}
        className="text-[72px] lg:text-[110px]"
      >
        view
      </span>
    </div>
  );
});
