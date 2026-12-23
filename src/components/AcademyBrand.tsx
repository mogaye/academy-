import React from 'react';

interface LogoProps {
  compact?: boolean;
  color?: string;
  className?: string;
}

/**
 * Official typographic brand system for ACADEMY ELEVATE.
 * Full version: ACADEMY ELEVATE.
 * Compact version: AE.
 */
export const AcademyLogo: React.FC<LogoProps> = ({
  compact = false,
  color = 'currentColor',
  className = '',
}) => {
  const hasDisplayClass = /\b(hidden|inline-flex|flex|block|inline-block)\b/.test(className);
  return (
    <span
      className={`font-display ${hasDisplayClass ? '' : 'inline-flex'} items-baseline whitespace-nowrap font-extrabold leading-none tracking-[-0.03em] transition-colors duration-300 ${className}`}
      style={{ color }}
    >
      {compact ? (
        <>
          <span>AE</span>
          <span className="opacity-65">.</span>
        </>
      ) : (
        <>
          <span>ACADEMY ELEVATE</span>
          <span className="opacity-65">.</span>
        </>
      )}
    </span>
  );
};
