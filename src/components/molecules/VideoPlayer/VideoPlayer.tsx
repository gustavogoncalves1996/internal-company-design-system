import React, { useRef, useState } from 'react';
import styles from './VideoPlayer.module.css';
import { cn } from '../../../utils/cn';

export interface VideoPlayerProps {
  src: string;
  poster?: string;
  width?: string | number;
  aspectRatio?: '16/9' | '4/3' | '1/1';
  autoPlay?: boolean;
  muted?: boolean;
  loop?: boolean;
  controls?: boolean;
  className?: string;
  onPlay?: () => void;
  onPause?: () => void;
  onEnded?: () => void;
}

export const VideoPlayer: React.FC<VideoPlayerProps> = ({
  src,
  poster,
  width = '100%',
  aspectRatio = '16/9',
  autoPlay = false,
  muted = false,
  loop = false,
  controls = true,
  className,
  onPlay,
  onPause,
  onEnded,
}) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(autoPlay);
  const [showOverlay, setShowOverlay] = useState(!autoPlay);

  const handlePlayPause = () => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      video.play();
      setIsPlaying(true);
      setShowOverlay(false);
    } else {
      video.pause();
      setIsPlaying(false);
      setShowOverlay(true);
    }
  };

  return (
    <div
      className={cn(styles.wrapper, className)}
      style={{ width, aspectRatio: aspectRatio.replace('/', ' / ') }}
    >
      <video
        ref={videoRef}
        src={src}
        poster={poster}
        autoPlay={autoPlay}
        muted={muted}
        loop={loop}
        controls={controls}
        playsInline
        className={styles.video}
        onPlay={() => { setIsPlaying(true); setShowOverlay(false); onPlay?.(); }}
        onPause={() => { setIsPlaying(false); setShowOverlay(true); onPause?.(); }}
        onEnded={() => { setIsPlaying(false); setShowOverlay(true); onEnded?.(); }}
      />
      {showOverlay && !controls && (
        <button
          type="button"
          onClick={handlePlayPause}
          className={styles.overlay}
          aria-label={isPlaying ? 'Pausar' : 'Reproduzir'}
        >
          <svg viewBox="0 0 48 48" fill="currentColor" className={styles.playIcon}>
            <path d="M16 10v28l22-14z" />
          </svg>
        </button>
      )}
    </div>
  );
};
