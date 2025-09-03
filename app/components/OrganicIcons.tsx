import React from 'react';

interface IconProps {
  className?: string;
  size?: number;
}

export const TreeIcon = ({ className = "", size = 24 }: IconProps) => (
  <svg 
    width={size} 
    height={size} 
    viewBox="0 0 100 100" 
    className={className}
    fill="none" 
    stroke="currentColor"
  >
    {/* Hand-drawn tree trunk */}
    <path 
      d="M45 85 C46 75, 45 65, 47 55 C48 45, 46 35, 45 25" 
      strokeWidth="4" 
      strokeLinecap="round"
      fill="none"
    />
    
    {/* Organic foliage layers */}
    <path 
      d="M30 45 C25 40, 20 35, 25 30 C30 25, 35 30, 40 25 C45 20, 50 25, 55 20 C60 25, 65 30, 70 25 C75 30, 70 35, 65 40 C60 45, 55 40, 50 45 C45 40, 40 45, 35 40 C32 42, 30 45, 30 45 Z" 
      fill="currentColor" 
      opacity="0.7"
    />
    
    <path 
      d="M32 35 C28 32, 24 28, 28 24 C32 20, 36 24, 40 20 C44 16, 48 20, 52 16 C56 20, 60 24, 64 20 C68 24, 64 28, 60 32 C56 36, 52 32, 48 36 C44 32, 40 36, 36 32 C34 33, 32 35, 32 35 Z" 
      fill="currentColor" 
      opacity="0.5"
    />
    
    {/* Small branches */}
    <path d="M35 40 Q32 38, 28 42" strokeWidth="2" strokeLinecap="round" />
    <path d="M55 35 Q58 33, 62 37" strokeWidth="2" strokeLinecap="round" />
  </svg>
);

export const LakeIcon = ({ className = "", size = 24 }: IconProps) => (
  <svg 
    width={size} 
    height={size} 
    viewBox="0 0 100 100" 
    className={className}
    fill="none" 
    stroke="currentColor"
  >
    {/* Organic lake shape */}
    <path 
      d="M20 60 C15 55, 12 45, 20 40 C30 35, 40 45, 50 40 C60 35, 70 45, 80 40 C88 45, 85 55, 80 60 C70 65, 60 55, 50 60 C40 65, 30 55, 20 60 Z" 
      fill="currentColor" 
      opacity="0.3"
    />
    
    {/* Water ripples */}
    <path d="M25 50 Q35 48, 45 50" strokeWidth="1.5" strokeLinecap="round" opacity="0.6" />
    <path d="M55 52 Q65 50, 75 52" strokeWidth="1.5" strokeLinecap="round" opacity="0.6" />
    <path d="M30 56 Q40 54, 50 56" strokeWidth="1" strokeLinecap="round" opacity="0.4" />
    
    {/* Shoreline details */}
    <path d="M18 58 Q22 56, 25 58" strokeWidth="2" strokeLinecap="round" />
    <path d="M75 58 Q78 56, 82 58" strokeWidth="2" strokeLinecap="round" />
  </svg>
);

export const MountainIcon = ({ className = "", size = 24 }: IconProps) => (
  <svg 
    width={size} 
    height={size} 
    viewBox="0 0 100 100" 
    className={className}
    fill="none" 
    stroke="currentColor"
  >
    {/* Hand-drawn mountain peaks */}
    <path 
      d="M10 75 L25 45 C28 40, 32 38, 35 40 L45 25 C48 20, 52 20, 55 25 L75 50 C78 45, 82 47, 85 50 L90 75" 
      fill="currentColor" 
      opacity="0.4"
      strokeWidth="2"
      strokeLinejoin="round"
    />
    
    {/* Mountain texture lines */}
    <path d="M20 65 Q25 60, 30 65" strokeWidth="1" strokeLinecap="round" opacity="0.6" />
    <path d="M40 55 Q45 50, 50 55" strokeWidth="1" strokeLinecap="round" opacity="0.6" />
    <path d="M60 60 Q65 55, 70 60" strokeWidth="1" strokeLinecap="round" opacity="0.6" />
    
    {/* Snow caps */}
    <path d="M43 25 Q48 22, 53 25 Q50 30, 48 27" fill="currentColor" opacity="0.2" />
  </svg>
);

export const CabinIcon = ({ className = "", size = 24 }: IconProps) => (
  <svg 
    width={size} 
    height={size} 
    viewBox="0 0 100 100" 
    className={className}
    fill="none" 
    stroke="currentColor"
  >
    {/* Cabin foundation */}
    <rect 
      x="25" y="50" width="50" height="30" 
      fill="currentColor" 
      opacity="0.6"
      rx="2"
    />
    
    {/* Roof */}
    <path 
      d="M20 50 L45 30 C48 27, 52 27, 55 30 L80 50" 
      fill="currentColor" 
      opacity="0.4"
      strokeWidth="2"
      strokeLinejoin="round"
    />
    
    {/* Door */}
    <rect x="40" y="60" width="8" height="12" fill="none" strokeWidth="2" />
    <circle cx="46" cy="66" r="1" fill="currentColor" />
    
    {/* Window */}
    <rect x="55" y="58" width="8" height="6" fill="none" strokeWidth="1.5" />
    <path d="M55 61 L63 61" strokeWidth="1" />
    <path d="M59 58 L59 64" strokeWidth="1" />
    
    {/* Chimney */}
    <rect x="60" y="35" width="6" height="15" fill="currentColor" opacity="0.5" />
    
    {/* Smoke - organic curves */}
    <path d="M63 35 Q65 32, 62 30 Q60 28, 63 26" strokeWidth="2" strokeLinecap="round" opacity="0.3" />
  </svg>
);

export const HeartIcon = ({ className = "", size = 24 }: IconProps) => (
  <svg 
    width={size} 
    height={size} 
    viewBox="0 0 100 100" 
    className={className}
    fill="none" 
    stroke="currentColor"
  >
    {/* Hand-drawn heart shape */}
    <path 
      d="M50 75 C45 70, 25 50, 25 35 C25 25, 35 20, 45 25 C47 27, 50 30, 50 30 C50 30, 53 27, 55 25 C65 20, 75 25, 75 35 C75 50, 55 70, 50 75 Z" 
      fill="currentColor" 
      opacity="0.6"
      strokeWidth="2"
      strokeLinejoin="round"
    />
    
    {/* Heart texture */}
    <path d="M40 40 Q45 37, 50 40" strokeWidth="1" strokeLinecap="round" opacity="0.3" />
    <path d="M45 50 Q50 47, 55 50" strokeWidth="1" strokeLinecap="round" opacity="0.3" />
  </svg>
);

export const LeafIcon = ({ className = "", size = 24 }: IconProps) => (
  <svg 
    width={size} 
    height={size} 
    viewBox="0 0 100 100" 
    className={className}
    fill="none" 
    stroke="currentColor"
  >
    {/* Organic leaf shape */}
    <path 
      d="M20 70 Q15 50, 25 35 Q35 20, 50 25 Q65 30, 70 45 Q75 60, 65 70 Q55 75, 45 70 Q35 75, 20 70 Z" 
      fill="currentColor" 
      opacity="0.4"
      strokeWidth="2"
    />
    
    {/* Leaf vein */}
    <path d="M25 65 Q40 45, 55 35" strokeWidth="1.5" strokeLinecap="round" opacity="0.6" />
    
    {/* Side veins */}
    <path d="M35 55 Q30 50, 32 45" strokeWidth="1" strokeLinecap="round" opacity="0.4" />
    <path d="M45 45 Q50 40, 55 42" strokeWidth="1" strokeLinecap="round" opacity="0.4" />
    <path d="M55 55 Q60 50, 62 52" strokeWidth="1" strokeLinecap="round" opacity="0.4" />
  </svg>
);

export const FireIcon = ({ className = "", size = 24 }: IconProps) => (
  <svg 
    width={size} 
    height={size} 
    viewBox="0 0 100 100" 
    className={className}
    fill="none" 
    stroke="currentColor"
  >
    {/* Flame layers - organic and flowing */}
    <path 
      d="M50 80 Q40 75, 35 65 Q30 55, 35 45 Q40 35, 45 40 Q50 45, 45 35 Q40 25, 50 20 Q60 25, 55 35 Q50 45, 55 40 Q60 35, 65 45 Q70 55, 65 65 Q60 75, 50 80 Z" 
      fill="currentColor" 
      opacity="0.6"
      strokeWidth="2"
    />
    
    {/* Inner flame */}
    <path 
      d="M50 70 Q45 67, 42 60 Q40 52, 44 47 Q48 42, 50 47 Q52 52, 48 47 Q46 42, 50 38 Q54 42, 52 47 Q50 52, 52 47 Q56 42, 58 47 Q60 52, 56 60 Q53 67, 50 70 Z" 
      fill="currentColor" 
      opacity="0.3"
      strokeWidth="1"
    />
    
    {/* Flame flicker lines */}
    <path d="M47 55 Q45 50, 47 45" strokeWidth="1" strokeLinecap="round" opacity="0.5" />
    <path d="M53 55 Q55 50, 53 45" strokeWidth="1" strokeLinecap="round" opacity="0.5" />
  </svg>
);

export const WaveIcon = ({ className = "", size = 24 }: IconProps) => (
  <svg 
    width={size} 
    height={size} 
    viewBox="0 0 100 100" 
    className={className}
    fill="none" 
    stroke="currentColor"
  >
    {/* Flowing water waves */}
    <path 
      d="M10 60 Q25 45, 40 60 Q55 75, 70 60 Q85 45, 90 60" 
      strokeWidth="3" 
      strokeLinecap="round"
      fill="none"
      opacity="0.7"
    />
    <path 
      d="M10 50 Q25 35, 40 50 Q55 65, 70 50 Q85 35, 90 50" 
      strokeWidth="2" 
      strokeLinecap="round"
      fill="none"
      opacity="0.5"
    />
    <path 
      d="M10 40 Q25 25, 40 40 Q55 55, 70 40 Q85 25, 90 40" 
      strokeWidth="1.5" 
      strokeLinecap="round"
      fill="none"
      opacity="0.3"
    />
  </svg>
);

// Export all icons as a collection
export const OrganicIcons = {
  Tree: TreeIcon,
  Lake: LakeIcon,
  Mountain: MountainIcon,
  Cabin: CabinIcon,
  Heart: HeartIcon,
  Leaf: LeafIcon,
  Fire: FireIcon,
  Wave: WaveIcon,
};