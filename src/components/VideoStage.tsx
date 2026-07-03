import { forwardRef } from 'react';
import { LEFT_VIDEO_URL, RIGHT_VIDEO_URL } from '../constants';

interface VideoStageProps {
  leftVideoRef: React.RefObject<HTMLVideoElement | null>;
  rightVideoRef: React.RefObject<HTMLVideoElement | null>;
}

export const VideoStage = forwardRef<HTMLDivElement, VideoStageProps>(function VideoStage(
  { leftVideoRef, rightVideoRef },
  ref,
) {
  return (
    <div
      id="main-canvas"
      ref={ref}
      className="fixed pointer-events-none overflow-hidden z-0 top-[220px] left-0 right-0 bottom-0 lg:inset-0"
      style={{ opacity: 0, transition: 'opacity 0.3s ease' }}
    >
      <video
        ref={leftVideoRef}
        muted
        playsInline
        preload="auto"
        src={LEFT_VIDEO_URL}
        className="absolute inset-0 w-full h-full object-cover"
        style={{ display: 'none' }}
      />
      <video
        ref={rightVideoRef}
        muted
        playsInline
        preload="auto"
        src={RIGHT_VIDEO_URL}
        className="absolute inset-0 w-full h-full object-cover"
        style={{ display: 'block' }}
      />
    </div>
  );
});
