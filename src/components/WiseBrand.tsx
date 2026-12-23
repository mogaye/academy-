import React from 'react';

interface WiseLogoProps {
  color?: string;
  className?: string;
  title?: string;
}

/**
 * Exact Wise emblem (slanted flag chevron + bold geometric WISE wordmark)
 * matching the top navigation bar and full-bleed color-room logo sequence.
 */
export const WiseLogo: React.FC<WiseLogoProps> = ({
  color = '#3c463d',
  className = 'h-6 w-auto',
  title = 'Wise',
}) => {
  return (
    <svg
      viewBox="0 0 218 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      role="img"
      aria-label={title}
    >
      {/* Signature slanted Wise flag chevron */}
      <path
        d="M12.2 14.5L3.4 25.1L0.9 28.1H22.2L24.5 21.8H14.5L20.1 15.2L17.9 10.6H31.8L18.4 45.2H27.1L43.5 3H8.3L12.2 14.5Z"
        fill={color}
        style={{ transition: 'fill 580ms cubic-bezier(0.22, 1, 0.36, 1)' }}
      />
      {/* W */}
      <path
        d="M52.3 3H61.5L63.5 29.7L75.4 3H83.8L86.3 29.7L97.5 3H107.1L90.2 45H80.6L78.1 18.8L66.6 45H57L52.3 3Z"
        fill={color}
        style={{ transition: 'fill 580ms cubic-bezier(0.22, 1, 0.36, 1)' }}
      />
      {/* I */}
      <path
        d="M113.8 3H123.5L114.2 45H104.5L113.8 3Z"
        fill={color}
        style={{ transition: 'fill 580ms cubic-bezier(0.22, 1, 0.36, 1)' }}
      />
      {/* S */}
      <path
        d="M136.5 45.8C128.4 45.8 122.4 42.1 120.7 35.8L129.6 33C130.7 36.4 133.6 38.2 138.2 38.2C142.8 38.2 145.9 36.4 146.5 33.6C147 31.1 145.1 29.7 140.4 28.1L136.4 26.8C128.9 24.4 125.1 20.4 126.4 14.2C128 6.9 135 2.2 144.8 2.2C152.7 2.2 158.1 5.6 159.7 11.4L151.1 14.2C150.1 11.2 147.5 9.6 143.4 9.6C139.2 9.6 136.5 11.2 136 13.7C135.5 16.1 137.4 17.5 141.9 18.9L145.9 20.2C153.7 22.8 157.5 26.8 156.1 33.4C154.4 41.3 147.2 45.8 136.5 45.8Z"
        fill={color}
        style={{ transition: 'fill 580ms cubic-bezier(0.22, 1, 0.36, 1)' }}
      />
      {/* E (iconic lowercase-styled geometric rounded e in the modern Wise wordmark) */}
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M174.1 45.8C164.6 45.8 158.4 39.2 160.7 28.5L162 22.7C164.8 9.8 174.2 2.2 186.1 2.2C198.1 2.2 204.6 9.8 201.9 22.7L201.2 26.1H170L169.5 28.7C168.4 34.4 171.2 38.2 177.2 38.2C182.2 38.2 185.9 35.9 188.1 32.3L196.1 35.7C192.2 42.3 184.4 45.8 174.1 45.8ZM171.4 19.8H193.3C194.2 14.3 191.4 9.6 184.9 9.6C178.5 9.6 173.4 13.7 171.4 19.8Z"
        fill={color}
        style={{ transition: 'fill 580ms cubic-bezier(0.22, 1, 0.36, 1)' }}
      />
    </svg>
  );
};

interface GlyphDef {
  width: number;
  paths: Array<{ d: string; evenOdd?: boolean }>;
}

/**
 * Custom geometric display glyphs inspired by Wise Sans (weight 900, 0.85 line-height).
 * Cap height = 100 units, uniform stroke weight ~22-24 units, signature rounded-back E.
 */
const WISE_SANS_GLYPHS: Record<string, GlyphDef> = {
  W: {
    width: 112,
    paths: [
      {
        d: 'M0 0H24.5L34.2 66.5L46.4 0H65.6L77.8 66.5L87.5 0H112L91.4 100H68.8L56 38L43.2 100H20.6L0 0Z',
      },
    ],
  },
  I: {
    width: 24,
    paths: [{ d: 'M0 0H24V100H0V0Z' }],
  },
  S: {
    width: 78,
    paths: [
      {
        d: 'M38.8 102C18.6 102 4.8 91.6 1.5 74.6L23.5 68.4C25.5 76.2 30.8 80.5 39.2 80.5C47.7 80.5 52.8 77.2 52.8 72.1C52.8 66.8 48.2 64.2 38.2 61.5L31.4 59.7C13.6 54.9 4.2 45.2 4.2 30.5C4.2 11.4 19 -2 40.4 -2C59.8 -2 72.7 7.9 75.8 23.6L54.1 29.7C52.4 22.8 47.4 19.2 40.1 19.2C32.5 19.2 27.6 22.4 27.6 27.3C27.6 32.1 31.8 34.4 40.7 36.8L48.1 38.8C67.4 44.1 76.5 53.7 76.5 69.2C76.5 89.2 61.4 102 38.8 102Z',
      },
    ],
  },
  // Signature Wise Sans rounded-bowl E seen in the hero WISE DESIGN frame
  E: {
    width: 78,
    paths: [
      {
        d: 'M75.5 1.8V23.2H47.6C33.4 23.2 25.1 29.5 23.8 39.2H68.8V60.8H23.8C25.2 70.6 33.4 76.8 47.6 76.8H75.5V98.2C66.8 100.8 57.4 102 47.4 102C18.2 102 0 81.4 0 50C0 18.6 18.2 -2 47.4 -2C57.4 -2 66.8 -0.8 75.5 1.8Z',
      },
    ],
  },
  D: {
    width: 84,
    paths: [
      {
        evenOdd: true,
        d: 'M0 0H34.5C64.2 0 84 20.6 84 50C84 79.4 64.2 100 34.5 100H0V0ZM24 22.5V77.5H34.5C50.4 77.5 60 66.8 60 50C60 33.2 50.4 22.5 34.5 22.5H24Z',
      },
    ],
  },
  G: {
    width: 88,
    paths: [
      {
        d: 'M49.5 102C19.6 102 0 80.8 0 50C0 19.2 19.8 -2 50.4 -2C62.2 -2 72.2 0.7 80.4 5.8L69.5 25.4C63.6 21.8 57.4 20 50.5 20C34.3 20 23.9 32.1 23.9 50C23.9 68.1 34 80.2 49.8 80.2C56.6 80.2 61.9 78.6 65.8 75.5V62.4H45.4V42.4H87.8V86.8C77.9 96.8 64.9 102 49.5 102Z',
      },
    ],
  },
  N: {
    width: 84,
    paths: [
      {
        d: 'M0 0H23.5L60.2 57.8V0H84V100H60.8L23.8 41.6V100H0V0Z',
      },
    ],
  },
  R: {
    width: 78,
    paths: [
      {
        evenOdd: true,
        d: 'M0 0H42.5C63.4 0 75.6 11.4 75.6 31.2C75.6 45.8 68.8 56.2 56.4 60.5L78 100H51.8L33.2 63.4H24V100H0V0ZM24 21.2V43H39.8C47.7 43 52 38.8 52 32.1C52 25.4 47.7 21.2 39.8 21.2H24Z',
      },
    ],
  },
  A: {
    width: 88,
    paths: [
      {
        evenOdd: true,
        d: 'M30.2 0H57.8L88 100H62.8L57.2 79.4H30.8L25.2 100H0L30.2 0ZM36.2 58.6H51.8L44 28.4L36.2 58.6Z',
      },
    ],
  },
  L: {
    width: 60,
    paths: [{ d: 'M0 0H24V77.2H60V100H0V0Z' }],
  },
  T: {
    width: 68,
    paths: [{ d: 'M0 0H68V22.5H46V100H22V22.5H0V0Z' }],
  },
  O: {
    width: 90,
    paths: [
      {
        evenOdd: true,
        d: 'M45 -2C71.2 -2 90 19.6 90 50C90 80.4 71.2 102 45 102C18.8 102 0 80.4 0 50C0 19.6 18.8 -2 45 -2ZM45 20.6C32.2 20.6 24 32.5 24 50C24 67.5 32.2 79.4 45 79.4C57.8 79.4 66 67.5 66 50C66 32.5 57.8 20.6 45 20.6Z',
      },
    ],
  },
  F: {
    width: 62,
    paths: [{ d: 'M0 0H62V22.5H24V40.8H55.5V62.5H24V100H0V0Z' }],
  },
};

interface WiseSansWordProps {
  word: string;
  color: string;
  tracking?: number;
  className?: string;
}

export const WiseSansWord: React.FC<WiseSansWordProps> = ({
  word,
  color,
  tracking = 7,
  className = 'h-auto w-full',
}) => {
  const letters = word.toUpperCase().split('');
  let cursorX = 0;

  const positioned = letters.map((char, index) => {
    const def = WISE_SANS_GLYPHS[char] ?? WISE_SANS_GLYPHS.I;
    const x = cursorX;
    cursorX += def.width + (index < letters.length - 1 ? tracking : 0);
    return { char, def, x, key: `${char}-${index}` };
  });

  const totalWidth = Math.max(cursorX, 1);

  return (
    <svg
      viewBox={`0 -4 ${totalWidth} 108`}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {positioned.map(({ def, x, key }) => (
        <g key={key} transform={`translate(${x}, 0)`}>
          {def.paths.map((p, i) => (
            <path
              key={i}
              d={p.d}
              fill={color}
              fillRule={p.evenOdd ? 'evenodd' : undefined}
              clipRule={p.evenOdd ? 'evenodd' : undefined}
            />
          ))}
        </g>
      ))}
    </svg>
  );
};

interface WiseDebitCardProps {
  className?: string;
}

/**
 * Faithful Wise debit card in Powder Sky (#99CDD8) with signature curved thumb notch
 * on the right edge, metallic EMV chip, NFC contactless wave, and Wise wordmark.
 */
export const WiseDebitCard: React.FC<WiseDebitCardProps> = ({ className = '' }) => {
  return (
    <svg
      viewBox="0 0 430 272"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      role="img"
      aria-label="Wise Powder Sky debit card"
    >
      <defs>
        <clipPath id="wise-card-shape">
          <path d="M24 0H406C419.255 0 430 10.7452 430 24V112C418.402 112 409 122.745 409 136C409 149.255 418.402 160 430 160V248C430 261.255 419.255 272 406 272H24C10.7452 272 0 261.255 0 248V24C0 10.7452 10.7452 0 24 0Z" />
        </clipPath>
        <linearGradient id="wise-card-chip" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#f5f7f3" />
          <stop offset="50%" stopColor="#e2e8e0" />
          <stop offset="100%" stopColor="#cfd6c4" />
        </linearGradient>
        <linearGradient id="wise-card-surface" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#acd6df" />
          <stop offset="58%" stopColor="#99CDD8" />
          <stop offset="100%" stopColor="#86c0cc" />
        </linearGradient>
      </defs>

      <g clipPath="url(#wise-card-shape)">
        <rect width="430" height="272" fill="url(#wise-card-surface)" />
        {/* Very subtle surface sheen matching card material */}
        <path
          d="M0 0H430V272H0V0Z"
          fill="url(#wise-card-surface)"
          fillOpacity="0.4"
        />

        {/* Subtle perimeter edge */}
        <path
          d="M24 1H406C418.703 1 429 11.2975 429 24V111.1C417.07 111.6 408 122.6 408 136C408 149.4 417.07 160.4 429 160.9V248C429 260.703 418.703 271 406 271H24C11.2975 271 1 260.703 1 248V24C1 11.2975 11.2975 1 24 1Z"
          stroke="#657166"
          strokeOpacity="0.18"
          strokeWidth="1.5"
        />

        {/* Metallic EMV chip */}
        <g transform="translate(38, 108)">
          <rect
            width="46"
            height="35"
            rx="6"
            fill="url(#wise-card-chip)"
            stroke="#657166"
            strokeWidth="1"
          />
          <line x1="15" y1="0" x2="15" y2="35" stroke="#657166" strokeWidth="0.9" />
          <line x1="31" y1="0" x2="31" y2="35" stroke="#657166" strokeWidth="0.9" />
          <line x1="0" y1="12" x2="15" y2="12" stroke="#657166" strokeWidth="0.9" />
          <line x1="0" y1="23" x2="15" y2="23" stroke="#657166" strokeWidth="0.9" />
          <line x1="31" y1="12" x2="46" y2="12" stroke="#657166" strokeWidth="0.9" />
          <line x1="31" y1="23" x2="46" y2="23" stroke="#657166" strokeWidth="0.9" />
          <rect
            x="15"
            y="8.5"
            width="16"
            height="18"
            rx="3.5"
            fill="none"
            stroke="#657166"
            strokeWidth="0.9"
          />
        </g>

        {/* Contactless NFC symbol */}
        <g transform="translate(99, 114)" stroke="#3c463d" strokeWidth="2.1" strokeLinecap="round" fill="none">
          <path d="M1.5 19.5C4.5 16.5 4.5 8.5 1.5 5.5" strokeOpacity="0.88" />
          <path d="M6.8 22.5C11.2 18 11.2 7 6.8 2.5" strokeOpacity="0.88" />
          <path d="M12.2 25.5C18 19.5 18 5.5 12.2 -0.5" strokeOpacity="0.88" />
        </g>

        {/* Wise wordmark top-right */}
        <g transform="translate(260, 32) scale(0.68)">
          <path
            d="M12.2 14.5L3.4 25.1L0.9 28.1H22.2L24.5 21.8H14.5L20.1 15.2L17.9 10.6H31.8L18.4 45.2H27.1L43.5 3H8.3L12.2 14.5Z"
            fill="#3c463d"
          />
          <path
            d="M52.3 3H61.5L63.5 29.7L75.4 3H83.8L86.3 29.7L97.5 3H107.1L90.2 45H80.6L78.1 18.8L66.6 45H57L52.3 3Z"
            fill="#3c463d"
          />
          <path d="M113.8 3H123.5L114.2 45H104.5L113.8 3Z" fill="#3c463d" />
          <path
            d="M136.5 45.8C128.4 45.8 122.4 42.1 120.7 35.8L129.6 33C130.7 36.4 133.6 38.2 138.2 38.2C142.8 38.2 145.9 36.4 146.5 33.6C147 31.1 145.1 29.7 140.4 28.1L136.4 26.8C128.9 24.4 125.1 20.4 126.4 14.2C128 6.9 135 2.2 144.8 2.2C152.7 2.2 158.1 5.6 159.7 11.4L151.1 14.2C150.1 11.2 147.5 9.6 143.4 9.6C139.2 9.6 136.5 11.2 136 13.7C135.5 16.1 137.4 17.5 141.9 18.9L145.9 20.2C153.7 22.8 157.5 26.8 156.1 33.4C154.4 41.3 147.2 45.8 136.5 45.8Z"
            fill="#3c463d"
          />
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M174.1 45.8C164.6 45.8 158.4 39.2 160.7 28.5L162 22.7C164.8 9.8 174.2 2.2 186.1 2.2C198.1 2.2 204.6 9.8 201.9 22.7L201.2 26.1H170L169.5 28.7C168.4 34.4 171.2 38.2 177.2 38.2C182.2 38.2 185.9 35.9 188.1 32.3L196.1 35.7C192.2 42.3 184.4 45.8 174.1 45.8ZM171.4 19.8H193.3C194.2 14.3 191.4 9.6 184.9 9.6C178.5 9.6 173.4 13.7 171.4 19.8Z"
            fill="#3c463d"
          />
        </g>
      </g>
    </svg>
  );
};
