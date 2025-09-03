'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';

interface HeroMediaProps {
  type: 'image' | 'video';
  imageSrc?: string;
  videoSrc?: string;
  altText?: string;
}

const HeroMedia = ({ 
  type = 'image', 
  imageSrc = '/images/hero/hero-main.jpg',
  videoSrc = '/videos/hero-background.mp4',
  altText = 'The Tao Life Lodge on Teal Lake, Wisconsin'
}: HeroMediaProps) => {
  const [mediaLoaded, setMediaLoaded] = useState(false);
  const [hasError, setHasError] = useState(false);

  // Fallback to placeholder if media fails to load
  const fallbackBackground = `
    linear-gradient(45deg, 
      rgba(139, 115, 85, 0.8) 0%, 
      rgba(156, 175, 136, 0.6) 30%,
      rgba(212, 175, 55, 0.4) 60%,
      rgba(47, 47, 47, 0.8) 100%
    ),
    url('data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><rect width="100" height="100" fill="%23f5f1e8"/><circle cx="20" cy="20" r="2" fill="%238b7355" opacity="0.1"/><circle cx="80" cy="40" r="1.5" fill="%239caf88" opacity="0.15"/><circle cx="60" cy="80" r="1" fill="%23d4af37" opacity="0.2"/></svg>')
  `;

  if (type === 'video') {
    return (
      <>
        {!hasError ? (
          <video
            autoPlay
            muted
            loop
            playsInline
            className="absolute inset-0 w-full h-full object-cover z-0"
            onLoadedData={() => setMediaLoaded(true)}
            onError={() => setHasError(true)}
          >
            <source src={videoSrc} type="video/mp4" />
            <source src={videoSrc.replace('.mp4', '.webm')} type="video/webm" />
          </video>
        ) : (
          <div 
            className="absolute inset-0 w-full h-full z-0"
            style={{ background: fallbackBackground }}
          />
        )}
      </>
    );
  }

  return (
    <>
      {!hasError ? (
        <Image
          src={imageSrc}
          alt={altText}
          fill
          className="object-cover z-0"
          priority={true}
          quality={90}
          sizes="100vw"
          onLoad={() => setMediaLoaded(true)}
          onError={() => setHasError(true)}
        />
      ) : (
        <div 
          className="absolute inset-0 w-full h-full z-0"
          style={{ background: fallbackBackground }}
        />
      )}
    </>
  );
};

export default HeroMedia;