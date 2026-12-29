import React, { useState } from 'react';
import { Scissors } from 'lucide-react';
import { FOUNDER_PORTRAIT_SRC, SALON_INFO } from '../data/salonData';

interface FounderPortraitProps {
  /** Founder portrait photo source. Defaults to the edited Shrinivas Kondur portrait with the salon logo background. */
  src?: string;
  className?: string;
  variant?: 'light-context' | 'dark-context';
}

/**
 * Founder portrait frame for Shrinivas Kondur.
 * Renders the portrait completely uncropped (`w-full h-auto block`) with no duplicate overlay captions.
 * Keeps a dignified SK monogram medallion fallback if the image ever fails to load.
 */
export const FounderPortrait: React.FC<FounderPortraitProps> = ({
  src = FOUNDER_PORTRAIT_SRC,
  className = '',
  variant = 'light-context',
}) => {
  const [imgFailed, setImgFailed] = useState(false);

  if (src && !imgFailed) {
    return (
      <div
        className={`relative overflow-hidden rounded-[2px] border-[1.5px] border-[#F5C928] bg-[#05070B] shadow-[0_24px_55px_rgba(5,7,11,0.28)] ${className}`}
      >
        <img
          src={src}
          alt={`${SALON_INFO.founder}, Founder of ${SALON_INFO.name}`}
          className="w-full h-auto block"
          referrerPolicy="no-referrer"
          onError={() => setImgFailed(true)}
        />
      </div>
    );
  }

  const isLight = variant === 'light-context';

  return (
    <div
      className={`relative w-full aspect-[4/5] rounded-xl overflow-hidden border-[1.5px] border-[#F5C928] flex flex-col items-center justify-center p-8 text-center ${
        isLight
          ? 'bg-[#05070B] shadow-[0_28px_60px_rgba(5,7,11,0.28)]'
          : 'bg-[#05070B] shadow-[0_28px_70px_rgba(0,0,0,0.65)]'
      } ${className}`}
      role="img"
      aria-label={`${SALON_INFO.founder} — Founder of ${SALON_INFO.name}`}
    >
      {/* Subtle royal blue & gold ambient studio illumination */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 50% 35%, rgba(11,59,145,0.42) 0%, rgba(5,7,11,0.92) 68%), radial-gradient(circle at 80% 85%, rgba(245,201,40,0.16) 0%, transparent 50%)',
        }}
      />

      {/* Inner hairline architectural frame */}
      <div className="pointer-events-none absolute inset-4 rounded-lg border border-[#F5C928]/30" />

      {/* Quiet corner ornament marks */}
      <span className="pointer-events-none absolute top-6 left-6 w-4 h-4 border-t border-l border-[#F5C928]" />
      <span className="pointer-events-none absolute top-6 right-6 w-4 h-4 border-t border-r border-[#F5C928]" />
      <span className="pointer-events-none absolute bottom-6 left-6 w-4 h-4 border-b border-l border-[#F5C928]" />
      <span className="pointer-events-none absolute bottom-6 right-6 w-4 h-4 border-b border-r border-[#F5C928]" />

      <div className="relative z-10 flex flex-col items-center">
        <Scissors className="w-6 h-6 text-[#F5C928]/85 mb-6" strokeWidth={1.5} aria-hidden="true" />

        <div className="font-heading text-7xl sm:text-8xl font-semibold tracking-[0.06em] text-gold-foil leading-none select-none mb-5">
          {SALON_INFO.founderInitials}
        </div>

        <div className="w-16 h-px bg-[#F5C928]/60 mb-5" />

        <p className="font-mono-index text-[11px] tracking-[0.26em] uppercase text-[#F5C928] mb-2">
          Est. {SALON_INFO.establishedDate}
        </p>

        <p className="font-editorial italic text-base text-white/80 max-w-[220px] leading-relaxed">
          {SALON_INFO.name}
        </p>
      </div>
    </div>
  );
};
