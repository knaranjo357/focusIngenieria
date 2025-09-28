import React, { useState } from 'react';
import { Play, Pause } from 'lucide-react';
import { cn } from '../../lib/utils';

interface VideoHeroProps {
  videoSrc: string;
  posterSrc: string;
  title: string;
  subtitle?: string;
  className?: string;
  children?: React.ReactNode;
}

export const VideoHero: React.FC<VideoHeroProps> = ({
  videoSrc,
  posterSrc,
  title,
  subtitle,
  className,
  children
}) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [videoRef, setVideoRef] = useState<HTMLVideoElement | null>(null);

  const togglePlay = () => {
    if (videoRef) {
      if (isPlaying) {
        videoRef.pause();
      } else {
        videoRef.play();
      }
      setIsPlaying(!isPlaying);
    }
  };

  return (
    <div className={cn("relative min-h-screen flex items-center justify-center overflow-hidden", className)}>
      {/* Video Background */}
      <div className="absolute inset-0 z-0">
        <video
          ref={setVideoRef}
          className="w-full h-full object-cover"
          poster={posterSrc}
          muted
          loop
          playsInline
        >
          <source src={videoSrc} type="video/mp4" />
        </video>
        
        {/* Overlay */}
        <div className="absolute inset-0 bg-slate-900/60 dark:bg-slate-900/70"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 text-center text-white px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <h1 className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold mb-6 leading-tight">
          {title}
        </h1>
        {subtitle && (
          <p className="text-xl lg:text-2xl mb-8 max-w-4xl mx-auto leading-relaxed opacity-90">
            {subtitle}
          </p>
        )}
        {children}
      </div>

      {/* Play/Pause Button */}
      <button
        onClick={togglePlay}
        className="absolute bottom-8 right-8 z-20 p-4 bg-white/20 hover:bg-white/30 backdrop-blur-sm rounded-full transition-all duration-300 hover:scale-110"
        aria-label={isPlaying ? 'Pausar video' : 'Reproducir video'}
      >
        {isPlaying ? (
          <Pause className="h-6 w-6 text-white" />
        ) : (
          <Play className="h-6 w-6 text-white ml-1" />
        )}
      </button>
    </div>
  );
};