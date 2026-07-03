import { useEffect, useRef } from 'react';
import { CIRCLE_SYMBOLS } from '../constants';

interface ScrollEngineRefs {
  spacerRef: React.RefObject<HTMLDivElement | null>;
  panelRef: React.RefObject<HTMLDivElement | null>;
  wrapperRef: React.RefObject<HTMLDivElement | null>;
  cardRefs: React.RefObject<(HTMLDivElement | null)[]>;
  videoContainerRef: React.RefObject<HTMLDivElement | null>;
  overlayRef: React.RefObject<HTMLDivElement | null>;
  footerRef: React.RefObject<HTMLDivElement | null>;
  productInfoRef: React.RefObject<HTMLDivElement | null>;
  viewButtonRef: React.RefObject<HTMLDivElement | null>;
  circleSymbolRef: React.RefObject<HTMLSpanElement | null>;
}

export function useScrollEngine(refs: ScrollEngineRefs) {
  const maxScrollRef = useRef(0);

  useEffect(() => {
    const {
      spacerRef,
      panelRef,
      wrapperRef,
      cardRefs,
      videoContainerRef,
      overlayRef,
      footerRef,
      productInfoRef,
      viewButtonRef,
      circleSymbolRef,
    } = refs;

    let rafId = 0;
    let resizeRafId = 0;
    let lastScrollY = window.scrollY;
    let lastSymbolAt = performance.now();

    const updateSpacerHeight = () => {
      const wrapper = wrapperRef.current;
      const spacer = spacerRef.current;
      if (!wrapper || !spacer) return;
      const vh = window.innerHeight;
      const maxScroll = Math.max(0, wrapper.scrollHeight - vh);
      maxScrollRef.current = maxScroll;
      spacer.style.height = `${vh + maxScroll + 2 * vh}px`;
    };

    const tick = () => {
      const vh = window.innerHeight;
      const scrollY = window.scrollY;
      const maxScroll = maxScrollRef.current;

      let panelOffset: number;
      let wrapperOffset: number;
      let offset: number;
      const videosHidden = scrollY > vh;

      if (scrollY <= vh) {
        panelOffset = vh - scrollY;
        wrapperOffset = 0;
        offset = panelOffset;
      } else {
        panelOffset = 0;
        wrapperOffset = -Math.min(scrollY - vh, maxScroll);
        offset = wrapperOffset;
      }

      if (panelRef.current) {
        panelRef.current.style.transform = `translateY(${panelOffset}px)`;
      }
      if (wrapperRef.current) {
        wrapperRef.current.style.transform = `translateY(${wrapperOffset}px)`;
      }
      if (videoContainerRef.current) {
        videoContainerRef.current.style.visibility = videosHidden ? 'hidden' : 'visible';
      }

      for (const card of cardRefs.current ?? []) {
        if (!card) continue;
        const top = card.offsetTop + offset;
        const bottom = top + card.offsetHeight;

        if (bottom <= 0 || top >= vh) {
          card.style.transform = 'scale(0)';
          continue;
        }

        const enter = Math.min(1, (vh - top) / (vh * 0.6));
        const exit = Math.min(1, bottom / (vh * 0.4));
        const scale = Math.max(0, Math.min(enter, exit));
        card.style.transform = `scale(${scale})`;
      }

      const outroStart = vh + maxScroll;
      const outroRange = Math.max(1, vh - 100);
      const outroProgress = Math.max(0, Math.min(1, (scrollY - outroStart) / outroRange));

      if (overlayRef.current) overlayRef.current.style.opacity = String(outroProgress);
      if (footerRef.current) footerRef.current.style.opacity = String(outroProgress);
      if (viewButtonRef.current) {
        viewButtonRef.current.style.transform = `scale(${outroProgress})`;
      }
      if (productInfoRef.current) {
        const outroOffset = parseFloat(productInfoRef.current.dataset.outroOffset ?? '0');
        productInfoRef.current.style.transform = `translateY(${-outroProgress * outroOffset}px)`;
      }

      if (scrollY !== lastScrollY) {
        lastScrollY = scrollY;
        const now = performance.now();
        if (now - lastSymbolAt >= 80) {
          lastSymbolAt = now;
          if (circleSymbolRef.current) {
            const symbol =
              CIRCLE_SYMBOLS[Math.floor(Math.random() * CIRCLE_SYMBOLS.length)];
            circleSymbolRef.current.textContent = symbol;
          }
        }
      }

      rafId = requestAnimationFrame(tick);
    };

    const onResize = () => {
      cancelAnimationFrame(resizeRafId);
      resizeRafId = requestAnimationFrame(updateSpacerHeight);
    };

    updateSpacerHeight();
    rafId = requestAnimationFrame(tick);
    window.addEventListener('resize', onResize);

    let resizeObserver: ResizeObserver | undefined;
    if (wrapperRef.current && typeof ResizeObserver !== 'undefined') {
      resizeObserver = new ResizeObserver(() => updateSpacerHeight());
      resizeObserver.observe(wrapperRef.current);
    }

    return () => {
      cancelAnimationFrame(rafId);
      cancelAnimationFrame(resizeRafId);
      window.removeEventListener('resize', onResize);
      resizeObserver?.disconnect();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
}
