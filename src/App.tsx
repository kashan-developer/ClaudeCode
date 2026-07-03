import { useRef } from 'react';
import { CustomCursor } from './components/CustomCursor';
import { Logo } from './components/Logo';
import { Caption } from './components/Caption';
import { HeaderNav } from './components/HeaderNav';
import { ProductInfo } from './components/ProductInfo';
import { ViewButton } from './components/ViewButton';
import { VideoStage } from './components/VideoStage';
import { WhiteOverlay } from './components/WhiteOverlay';
import { Footer } from './components/Footer';
import { Gallery } from './components/Gallery';
import { useIsTouchDevice } from './hooks/useIsTouchDevice';
import { useMatchMedia } from './hooks/useMatchMedia';
import { useVideoStage } from './hooks/useVideoStage';
import { useScrollEngine } from './hooks/useScrollEngine';

function App() {
  const isTouch = useIsTouchDevice();
  const isDesktopPointer = useMatchMedia(
    '(hover: hover) and (pointer: fine) and (min-width: 1024px)',
  );
  const isDesktopWidth = useMatchMedia('(min-width: 1024px)');

  const spacerRef = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const wrapperRef = useRef<HTMLDivElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);
  const footerRef = useRef<HTMLDivElement>(null);
  const productInfoRef = useRef<HTMLDivElement>(null);
  const viewButtonRef = useRef<HTMLDivElement>(null);
  const circleSymbolRef = useRef<HTMLSpanElement>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);

  const { leftVideoRef, rightVideoRef, containerRef: videoContainerRef } =
    useVideoStage(isTouch);

  const registerCard = (index: number, el: HTMLDivElement | null) => {
    cardRefs.current[index] = el;
  };

  useScrollEngine({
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
  });

  return (
    <div
      id="scroll-spacer"
      ref={spacerRef}
      className="relative select-none bg-white"
      style={{ height: '500vh', cursor: isDesktopPointer ? 'none' : 'default' }}
    >
      {isDesktopWidth && <CustomCursor />}

      <Logo />
      <Caption />
      <HeaderNav />
      <ProductInfo
        ref={productInfoRef}
        isDesktop={isDesktopWidth}
        circleSymbolRef={circleSymbolRef}
      />
      <ViewButton ref={viewButtonRef} />
      <VideoStage
        ref={videoContainerRef}
        leftVideoRef={leftVideoRef}
        rightVideoRef={rightVideoRef}
      />
      <WhiteOverlay ref={overlayRef} />
      <Footer ref={footerRef} />

      <Gallery panelRef={panelRef} wrapperRef={wrapperRef} registerCard={registerCard} />
    </div>
  );
}

export default App;
