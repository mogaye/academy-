import type React from 'react';
import type { MotionStyle, PatternStyle, RadiusStyle, ThemeTokens } from './types';

export function getRadiusValue(radius: RadiusStyle): string {
  switch (radius) {
    case 'sharp':
      return '0px';
    case 'soft':
      return '14px';
    case 'editorial':
    default:
      return '4px';
  }
}

export function getMotionClass(motion: MotionStyle): string {
  switch (motion) {
    case 'precision-slide':
      return 'chap-slide-left';
    case 'curtain-scale':
      return 'chap-scale-curtain';
    case 'crisp-snap':
      return 'anim-room-pop';
    case 'calm-rise':
    default:
      return 'chap-mask-rise';
  }
}

export function getPatternStyle(
  pattern: PatternStyle,
  ink: string,
  accent: string
): React.CSSProperties {
  const faintInk = `${ink}12`;
  const faintAccent = `${accent}24`;

  switch (pattern) {
    case 'grid':
      return {
        backgroundImage: `linear-gradient(${faintInk} 1px, transparent 1px), linear-gradient(90deg, ${faintInk} 1px, transparent 1px)`,
        backgroundSize: '44px 44px',
      };
    case 'dots':
      return {
        backgroundImage: `radial-gradient(${ink}1E 1.25px, transparent 1.25px)`,
        backgroundSize: '26px 26px',
      };
    case 'lines':
      return {
        backgroundImage: `repeating-linear-gradient(180deg, transparent, transparent 35px, ${faintInk} 35px, ${faintInk} 36px)`,
      };
    case 'radial':
      return {
        backgroundImage: `radial-gradient(circle at 82% 18%, ${faintAccent} 0%, transparent 48%), radial-gradient(circle at 12% 85%, ${faintInk} 0%, transparent 42%)`,
      };
    case 'none':
    default:
      return {};
  }
}

export function themeVars(theme: ThemeTokens): React.CSSProperties {
  return {
    ['--ms-bg' as string]: theme.bg,
    ['--ms-surface' as string]: theme.surface,
    ['--ms-ink' as string]: theme.ink,
    ['--ms-accent' as string]: theme.accent,
    ['--ms-secondary' as string]: theme.secondary,
    ['--ms-display' as string]: theme.displayFont,
    ['--ms-body' as string]: theme.bodyFont,
    ['--ms-radius' as string]: getRadiusValue(theme.radius),
    backgroundColor: theme.bg,
    color: theme.ink,
    fontFamily: theme.bodyFont,
  };
}
