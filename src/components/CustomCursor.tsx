import { useEffect, useRef } from 'react';

export function CustomCursor() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const onMove = (e: MouseEvent) => {
      el.style.left = `${e.clientX}px`;
      el.style.top = `${e.clientY}px`;
    };

    window.addEventListener('mousemove', onMove);
    return () => window.removeEventListener('mousemove', onMove);
  }, []);

  return (
    <div
      ref={ref}
      className="fixed z-50 hidden pointer-events-none lg:block"
      style={{
        left: -100,
        top: -100,
        transform: 'translate(-50%, -50%)',
        mixBlendMode: 'exclusion',
      }}
    >
      <svg width="48" height="48" viewBox="0 0 48 48" fill="none">
        <circle cx="24" cy="24" r="22.75" stroke="#ffffff" strokeWidth="2.5" />
        <path
          d="M24 11 L27.2 20.8 L37 24 L27.2 27.2 L24 37 L20.8 27.2 L11 24 L20.8 20.8 Z"
          fill="#ffffff"
        />
      </svg>
    </div>
  );
}
