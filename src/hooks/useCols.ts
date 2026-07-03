import { useEffect, useState } from 'react';

function computeCols(): number {
  if (typeof window === 'undefined') return 4;
  const width = window.innerWidth;
  if (width >= 1024) return 4;
  if (width >= 640) return 3;
  return 2;
}

export function useCols(): number {
  const [cols, setCols] = useState(computeCols);

  useEffect(() => {
    const mqTablet = window.matchMedia('(min-width: 640px)');
    const mqDesktop = window.matchMedia('(min-width: 1024px)');
    const update = () => setCols(mqDesktop.matches ? 4 : mqTablet.matches ? 3 : 2);
    update();
    mqTablet.addEventListener('change', update);
    mqDesktop.addEventListener('change', update);
    return () => {
      mqTablet.removeEventListener('change', update);
      mqDesktop.removeEventListener('change', update);
    };
  }, []);

  return cols;
}
