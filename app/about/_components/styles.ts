import type { CSSProperties } from 'react';

export const cardMotion =
  'transition-all duration-200 ease-out hover:-translate-y-0.5 hover:shadow-[0_14px_28px_-12px_rgba(15,41,66,0.1)]';

export const focusRing =
  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#047857] focus-visible:ring-offset-2';

export const focusRingOnDark =
  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#065F46]';

interface DotPatternOptions {
  color: string;
  mask: string;
  size?: number;
}

export function dotPattern({ color, mask, size = 22 }: DotPatternOptions): CSSProperties {
  return {
    backgroundImage: `radial-gradient(${color} 1px, transparent 1px)`,
    backgroundSize: `${size}px ${size}px`,
    maskImage: mask,
    WebkitMaskImage: mask,
  };
}

export const riseDelay = (ms: number): CSSProperties => ({ animationDelay: `${ms}ms` });
