import React from 'react';

export interface InstrumentConfig {
  id: string;
  label: string;
  /** Desktop percentage offset relative to logo sanctuary center */
  desktopX: number;
  desktopY: number;
  /** Mobile percentage offset */
  mobileX: number;
  mobileY: number;
  rotate: number;
  delay: number;
  renderSvg: () => React.ReactNode;
}

const STROKE_GOLD = '#F5C928';
const STROKE_WHITE = '#FFFFFF';
const FILL_ROYAL = '#0B3B91';

export const SALON_INSTRUMENTS: InstrumentConfig[] = [
  {
    id: 'shears',
    label: 'Precision Shears',
    desktopX: -410,
    desktopY: -120,
    mobileX: -145,
    mobileY: -118,
    rotate: -24,
    delay: 0.0,
    renderSvg: () => (
      <svg viewBox="0 0 80 80" fill="none" className="w-full h-full">
        <circle cx="24" cy="56" r="10" stroke={STROKE_GOLD} strokeWidth="2.4" />
        <circle cx="24" cy="56" r="6.5" fill={FILL_ROYAL} fillOpacity="0.45" />
        <circle cx="44" cy="62" r="8.5" stroke={STROKE_GOLD} strokeWidth="2.4" />
        <path d="M31 48L62 12" stroke={STROKE_WHITE} strokeWidth="2.6" strokeLinecap="round" />
        <path d="M40 54L60 15" stroke={STROKE_GOLD} strokeWidth="2.2" strokeLinecap="round" />
        <circle cx="45" cy="36" r="2.6" fill={STROKE_GOLD} stroke={STROKE_WHITE} strokeWidth="1" />
        <path d="M16 62L11 67" stroke={STROKE_GOLD} strokeWidth="2" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    id: 'razor',
    label: 'Straight Razor',
    desktopX: -310,
    desktopY: -225,
    mobileX: -76,
    mobileY: -158,
    rotate: 16,
    delay: 0.03,
    renderSvg: () => (
      <svg viewBox="0 0 80 80" fill="none" className="w-full h-full">
        <path
          d="M14 58L42 36L47 41L19 64C16 66 12 62 14 58Z"
          fill={FILL_ROYAL}
          fillOpacity="0.55"
          stroke={STROKE_GOLD}
          strokeWidth="2.2"
        />
        <path
          d="M44 38L66 16C69 13 73 17 70 20L48 42"
          stroke={STROKE_WHITE}
          strokeWidth="2.2"
          strokeLinejoin="round"
        />
        <path d="M46 40L64 22" stroke={STROKE_GOLD} strokeWidth="1.6" />
        <circle cx="44.5" cy="38.5" r="2.6" fill={STROKE_GOLD} />
      </svg>
    ),
  },
  {
    id: 'clipper',
    label: 'Fade Clipper',
    desktopX: 300,
    desktopY: -220,
    mobileX: 78,
    mobileY: -158,
    rotate: -18,
    delay: 0.05,
    renderSvg: () => (
      <svg viewBox="0 0 80 80" fill="none" className="w-full h-full">
        <rect
          x="26"
          y="22"
          width="28"
          height="46"
          rx="10"
          fill={FILL_ROYAL}
          fillOpacity="0.5"
          stroke={STROKE_GOLD}
          strokeWidth="2.2"
        />
        <path d="M24 22H56V13H24V22Z" stroke={STROKE_WHITE} strokeWidth="2.2" strokeLinejoin="round" />
        <path d="M28 13V8M34 13V8M40 13V8M46 13V8M52 13V8" stroke={STROKE_GOLD} strokeWidth="2" strokeLinecap="round" />
        <rect x="35" y="34" width="10" height="16" rx="3" stroke={STROKE_WHITE} strokeWidth="1.8" />
        <circle cx="40" cy="59" r="2.5" fill={STROKE_GOLD} />
      </svg>
    ),
  },
  {
    id: 'dryer',
    label: 'Blow Dryer',
    desktopX: 415,
    desktopY: -110,
    mobileX: 145,
    mobileY: -116,
    rotate: 22,
    delay: 0.07,
    renderSvg: () => (
      <svg viewBox="0 0 80 80" fill="none" className="w-full h-full">
        <path
          d="M16 24C16 17 22 14 32 14L60 19V38L32 42C22 42 16 37 16 30V24Z"
          fill={FILL_ROYAL}
          fillOpacity="0.5"
          stroke={STROKE_GOLD}
          strokeWidth="2.2"
        />
        <path d="M60 19L68 16V41L60 38" stroke={STROKE_WHITE} strokeWidth="2.2" strokeLinejoin="round" />
        <path
          d="M27 42L23 64C22.5 67 25 69 28 69H33C35.5 69 37 67 37.5 64L40 41"
          stroke={STROKE_GOLD}
          strokeWidth="2.2"
        />
        <circle cx="29" cy="28" r="6" stroke={STROKE_WHITE} strokeWidth="1.8" />
        <path d="M46 24H53M46 31H53" stroke={STROKE_GOLD} strokeWidth="1.8" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    id: 'comb',
    label: 'Styling Comb',
    desktopX: -430,
    desktopY: 22,
    mobileX: -152,
    mobileY: 16,
    rotate: -12,
    delay: 0.09,
    renderSvg: () => (
      <svg viewBox="0 0 80 80" fill="none" className="w-full h-full">
        <path
          d="M12 31C12 27 15 24 19 24H61C65 24 68 27 68 31V35H12V31Z"
          fill={FILL_ROYAL}
          fillOpacity="0.55"
          stroke={STROKE_GOLD}
          strokeWidth="2.2"
        />
        {[18, 24, 30, 36, 42, 48, 54, 60].map((x) => (
          <line
            key={x}
            x1={x}
            y1="35"
            x2={x}
            y2={x >= 48 ? '53' : '56'}
            stroke={STROKE_WHITE}
            strokeWidth="2"
            strokeLinecap="round"
          />
        ))}
      </svg>
    ),
  },
  {
    id: 'brush',
    label: 'Shaving Brush',
    desktopX: 435,
    desktopY: 26,
    mobileX: 150,
    mobileY: 18,
    rotate: 14,
    delay: 0.11,
    renderSvg: () => (
      <svg viewBox="0 0 80 80" fill="none" className="w-full h-full">
        <path
          d="M23 36C18 24 25 12 40 12C55 12 62 24 57 36H23Z"
          fill={STROKE_WHITE}
          fillOpacity="0.16"
          stroke={STROKE_WHITE}
          strokeWidth="2.2"
        />
        <rect x="26" y="36" width="28" height="9" rx="2" fill={STROKE_GOLD} />
        <path
          d="M29 45C29 52 25 58 25 65C25 68 32 70 40 70C48 70 55 68 55 65C55 58 51 52 51 45H29Z"
          fill={FILL_ROYAL}
          fillOpacity="0.55"
          stroke={STROKE_GOLD}
          strokeWidth="2.2"
        />
        <path d="M33 17V30M40 15V30M47 17V30" stroke={STROKE_GOLD} strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    id: 'spray',
    label: 'Mist Spray Bottle',
    desktopX: -355,
    desktopY: 138,
    mobileX: -124,
    mobileY: 120,
    rotate: -15,
    delay: 0.13,
    renderSvg: () => (
      <svg viewBox="0 0 80 80" fill="none" className="w-full h-full">
        <path
          d="M29 36C29 32 33 28 40 28C47 28 51 32 51 36L55 62C55 66 51 69 47 69H33C29 69 25 66 25 62L29 36Z"
          fill={FILL_ROYAL}
          fillOpacity="0.52"
          stroke={STROKE_GOLD}
          strokeWidth="2.2"
        />
        <rect x="35" y="18" width="10" height="10" stroke={STROKE_WHITE} strokeWidth="2" />
        <path d="M31 18H53L56 14H31V18Z" stroke={STROKE_GOLD} strokeWidth="2" strokeLinejoin="round" />
        <path d="M51 20L58 27" stroke={STROKE_WHITE} strokeWidth="2" strokeLinecap="round" />
        <circle cx="62" cy="14" r="1.4" fill={STROKE_GOLD} />
        <circle cx="67" cy="11" r="1.4" fill={STROKE_WHITE} />
        <circle cx="66" cy="18" r="1.4" fill={STROKE_GOLD} />
      </svg>
    ),
  },
  {
    id: 'round-brush',
    label: 'Round Brush',
    desktopX: -155,
    desktopY: -260,
    mobileX: 0,
    mobileY: -178,
    rotate: 28,
    delay: 0.15,
    renderSvg: () => (
      <svg viewBox="0 0 80 80" fill="none" className="w-full h-full">
        <rect
          x="33"
          y="14"
          width="14"
          height="32"
          rx="4"
          fill={FILL_ROYAL}
          fillOpacity="0.55"
          stroke={STROKE_GOLD}
          strokeWidth="2.2"
        />
        <path
          d="M25 20H33M25 26H33M25 32H33M25 38H33M47 20H55M47 26H55M47 32H55M47 38H55"
          stroke={STROKE_WHITE}
          strokeWidth="1.9"
          strokeLinecap="round"
        />
        <path d="M36 46V68C36 70 44 70 44 68V46" stroke={STROKE_GOLD} strokeWidth="2.2" />
      </svg>
    ),
  },
  {
    id: 'elixir',
    label: 'Grooming Elixir Dropper',
    desktopX: 355,
    desktopY: 138,
    mobileX: 124,
    mobileY: 120,
    rotate: 16,
    delay: 0.17,
    renderSvg: () => (
      <svg viewBox="0 0 80 80" fill="none" className="w-full h-full">
        <path d="M35 12H45V21H35V12Z" fill={STROKE_GOLD} />
        <rect x="31" y="21" width="18" height="7" rx="2" stroke={STROKE_WHITE} strokeWidth="2" />
        <path
          d="M26 36C26 31 30 28 34 28H46C50 28 54 31 54 36V62C54 66 51 69 47 69H33C29 69 26 66 26 62V36Z"
          fill={FILL_ROYAL}
          fillOpacity="0.5"
          stroke={STROKE_GOLD}
          strokeWidth="2.2"
        />
        <path d="M32 45H48V56H32V45Z" stroke={STROKE_WHITE} strokeWidth="1.6" />
        <circle cx="40" cy="50.5" r="2.2" fill={STROKE_GOLD} />
      </svg>
    ),
  },
  {
    id: 'iron',
    label: 'Styling Iron',
    desktopX: 165,
    desktopY: -255,
    mobileX: -36,
    mobileY: 148,
    rotate: -28,
    delay: 0.19,
    renderSvg: () => (
      <svg viewBox="0 0 80 80" fill="none" className="w-full h-full">
        <path
          d="M16 58L58 18C61 15 66 19 63 22L24 62"
          fill={FILL_ROYAL}
          fillOpacity="0.45"
          stroke={STROKE_GOLD}
          strokeWidth="2.3"
          strokeLinecap="round"
        />
        <path
          d="M22 64L66 28C69 25 65 20 62 23L20 58"
          stroke={STROKE_WHITE}
          strokeWidth="2.3"
          strokeLinecap="round"
        />
        <circle cx="19" cy="61" r="4" fill={STROKE_GOLD} />
      </svg>
    ),
  },
];
