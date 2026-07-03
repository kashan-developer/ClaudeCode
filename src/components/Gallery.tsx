import { useMemo } from 'react';
import { GALLERY_IMAGES } from '../constants';
import { buildLayout } from '../galleryLayout';
import { useCols } from '../hooks/useCols';

interface GalleryProps {
  panelRef: React.RefObject<HTMLDivElement | null>;
  wrapperRef: React.RefObject<HTMLDivElement | null>;
  registerCard: (index: number, el: HTMLDivElement | null) => void;
}

export function Gallery({ panelRef, wrapperRef, registerCard }: GalleryProps) {
  const cols = useCols();
  const rows = useMemo(() => buildLayout(GALLERY_IMAGES.length, cols), [cols]);

  return (
    <div
      ref={panelRef}
      className="fixed inset-0 z-10 bg-black"
      style={{ transform: 'translateY(100vh)' }}
    >
      <div
        ref={wrapperRef}
        className="relative w-full"
        style={{ paddingTop: 'min(400px, 40vh)' }}
      >
        {rows.map((row, ri) => (
          <div
            key={ri}
            className="grid"
            style={{ gridTemplateColumns: `repeat(${cols}, 1fr)` }}
          >
            {row.cells.map((imgIdx, ci) =>
              imgIdx === -1 ? (
                <div key={ci} style={{ aspectRatio: '2 / 3' }} />
              ) : (
                <div key={ci} className="p-1.5" style={{ aspectRatio: '2 / 3' }}>
                  <div
                    ref={(el) => registerCard(imgIdx, el)}
                    className="bp-card w-full h-full bg-center bg-cover"
                    style={{
                      backgroundImage: `url(${GALLERY_IMAGES[imgIdx]})`,
                      transform: 'scale(0)',
                      transformOrigin: ci < cols / 2 ? 'right bottom' : 'left bottom',
                    }}
                  />
                </div>
              ),
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
