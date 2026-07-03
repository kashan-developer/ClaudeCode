import { forwardRef } from 'react';

export const WhiteOverlay = forwardRef<HTMLDivElement>(function WhiteOverlay(_props, ref) {
  return (
    <div
      id="outro-overlay"
      ref={ref}
      className="fixed inset-0 z-[12] pointer-events-none bg-white"
      style={{ opacity: 0 }}
    />
  );
});
