import { useEffect, useRef } from 'react';

export function useVideoStage(isTouch: boolean) {
  const leftVideoRef = useRef<HTMLVideoElement>(null);
  const rightVideoRef = useRef<HTMLVideoElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  // Fade the stage in once both videos have data to show.
  useEffect(() => {
    const left = leftVideoRef.current;
    const right = rightVideoRef.current;
    const container = containerRef.current;
    if (!left || !right || !container) return;

    let leftLoaded = left.readyState >= 2;
    let rightLoaded = right.readyState >= 2;

    const reveal = () => {
      if (leftLoaded && rightLoaded) container.style.opacity = '1';
    };
    const onLeftLoaded = () => {
      leftLoaded = true;
      reveal();
    };
    const onRightLoaded = () => {
      rightLoaded = true;
      reveal();
    };

    left.addEventListener('loadeddata', onLeftLoaded);
    right.addEventListener('loadeddata', onRightLoaded);
    reveal();

    return () => {
      left.removeEventListener('loadeddata', onLeftLoaded);
      right.removeEventListener('loadeddata', onRightLoaded);
    };
  }, []);

  // Desktop: scrub both videos based on cursor X position.
  useEffect(() => {
    if (isTouch) return;
    const left = leftVideoRef.current;
    const right = rightVideoRef.current;
    if (!left || !right) return;

    let mouseX = window.innerWidth / 2;
    let activeSide: 'left' | 'right' = 'right';
    let rafId = 0;

    const onMove = (e: MouseEvent) => {
      mouseX = e.clientX;
    };
    window.addEventListener('mousemove', onMove);

    const tick = () => {
      const width = window.innerWidth;
      const center = width / 2;
      const deadZone = Math.max(30, width * 0.05);
      const inDeadZone = Math.abs(mouseX - center) <= deadZone;

      let progress = 0;

      if (!inDeadZone) {
        if (mouseX < center - deadZone) {
          activeSide = 'right';
          const available = center - deadZone;
          const distance = Math.min(available, Math.max(0, available - mouseX));
          progress = available > 0 ? distance / available : 0;
        } else {
          activeSide = 'left';
          const edgeStart = center + deadZone;
          const available = width - edgeStart;
          const distance = Math.min(available, Math.max(0, mouseX - edgeStart));
          progress = available > 0 ? distance / available : 0;
        }
      }

      left.style.display = activeSide === 'left' ? 'block' : 'none';
      right.style.display = activeSide === 'right' ? 'block' : 'none';

      if (inDeadZone) {
        if (!left.seeking && left.duration) left.currentTime = 0;
        if (!right.seeking && right.duration) right.currentTime = 0;
      } else {
        const activeVideo = activeSide === 'left' ? left : right;
        if (!activeVideo.seeking && activeVideo.duration) {
          activeVideo.currentTime = progress * activeVideo.duration;
        }
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('mousemove', onMove);
    };
  }, [isTouch]);

  // Touch: autoplay alternately, left first, swapping on `ended`.
  useEffect(() => {
    if (!isTouch) return;
    const left = leftVideoRef.current;
    const right = rightVideoRef.current;
    if (!left || !right) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    left.style.display = 'block';
    right.style.display = 'none';

    if (reducedMotion) {
      left.pause();
      right.pause();
      return;
    }

    const playLeft = () => {
      left.style.display = 'block';
      right.style.display = 'none';
      left.currentTime = 0;
      left.play().catch(() => {});
    };
    const playRight = () => {
      right.style.display = 'block';
      left.style.display = 'none';
      right.currentTime = 0;
      right.play().catch(() => {});
    };

    const onLeftEnded = () => playRight();
    const onRightEnded = () => playLeft();

    left.addEventListener('ended', onLeftEnded);
    right.addEventListener('ended', onRightEnded);

    playLeft();

    return () => {
      left.removeEventListener('ended', onLeftEnded);
      right.removeEventListener('ended', onRightEnded);
    };
  }, [isTouch]);

  return { leftVideoRef, rightVideoRef, containerRef };
}
