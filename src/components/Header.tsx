import React, { useEffect, useState } from 'react';
import {
  Home,
  Info,
  Scissors,
  Star,
  CalendarCheck,
  MapPin,
} from 'lucide-react';
import { NAV_ITEMS, PageRoute, SALON_INFO } from '../data/salonData';
import { TransparentLogo } from './TransparentLogo';
import { SlantedButton } from './SlantedButton';

interface HeaderProps {
  activeRoute: PageRoute;
  onNavigate: (route: PageRoute) => void;
}

const NAV_ICON_MAP: Record<PageRoute, React.ReactNode> = {
  home: <Home className="w-3.5 h-3.5" strokeWidth={2.2} />,
  about: <Info className="w-3.5 h-3.5" strokeWidth={2.2} />,
  services: <Scissors className="w-3.5 h-3.5" strokeWidth={2.2} />,
  reviews: <Star className="w-3.5 h-3.5" strokeWidth={2.2} />,
  booking: <CalendarCheck className="w-3.5 h-3.5" strokeWidth={2.2} />,
  contact: <MapPin className="w-3.5 h-3.5" strokeWidth={2.2} />,
};

export const Header: React.FC<HeaderProps> = ({ activeRoute, onNavigate }) => {
  const [scrollProgress, setScrollProgress] = useState(0);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const updateScroll = () => {
      const scrollTop = window.scrollY || document.documentElement.scrollTop;
      const docHeight =
        document.documentElement.scrollHeight - document.documentElement.clientHeight;
      const pct = docHeight > 0 ? Math.min(100, Math.max(0, (scrollTop / docHeight) * 100)) : 0;
      setScrollProgress(pct);
      setIsScrolled(scrollTop > 24);
    };
    updateScroll();
    window.addEventListener('scroll', updateScroll, { passive: true });
    window.addEventListener('resize', updateScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', updateScroll);
      window.removeEventListener('resize', updateScroll);
    };
  }, [activeRoute]);

  return (
    <header
      className={`sticky top-0 z-50 transition-colors duration-300 ${
        isScrolled
          ? 'bg-[#05070B]/95 backdrop-blur-md shadow-[0_10px_32px_rgba(0,0,0,0.55)]'
          : 'bg-[#05070B]/88 backdrop-blur-sm'
      }`}
    >
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main row: Logo left, Desktop slanted nav right */}
        <div className="flex items-center justify-between gap-4 py-2.5 lg:py-3">
          <button
            type="button"
            onClick={() => onNavigate('home')}
            className="flex items-center focus-visible:outline-2 focus-visible:outline-[#F5C928] focus-visible:outline-offset-4 rounded cursor-pointer shrink-0"
            aria-label={`${SALON_INFO.name} — Go to Home`}
          >
            <TransparentLogo
              imgClassName="h-11 sm:h-12 lg:h-[52px] w-auto object-contain"
              alt={`${SALON_INFO.name} Logo`}
            />
          </button>

          {/* Desktop slanted buttons (>= 1024px) */}
          <nav
            aria-label="Primary Navigation"
            className="hidden lg:flex items-center gap-2.5 xl:gap-3"
          >
            {NAV_ITEMS.map((item) => (
              <SlantedButton
                key={item.id}
                label={item.label}
                icon={NAV_ICON_MAP[item.id]}
                size="sm"
                active={activeRoute === item.id}
                onClick={() => onNavigate(item.id)}
              />
            ))}
          </nav>
        </div>

        {/* Mobile / tablet (< 1024px): direct horizontal scrollable nav strip — NO hamburger toggle */}
        <nav
          aria-label="Mobile Navigation"
          className="lg:hidden flex items-center gap-2.5 overflow-x-auto no-scrollbar pb-2.5 pt-0.5 px-1.5 -mx-1.5"
        >
          {NAV_ITEMS.map((item) => (
            <SlantedButton
              key={item.id}
              label={item.label}
              icon={NAV_ICON_MAP[item.id]}
              size="sm"
              active={activeRoute === item.id}
              onClick={() => onNavigate(item.id)}
            />
          ))}
        </nav>
      </div>

      {/* Subtle bottom hairline + scroll-progress gradient beam (#0B3B91 -> #F5C928 -> #FFFFFF) */}
      <div className="relative h-[2.5px] w-full bg-[#F5C928]/18">
        <div
          className="absolute top-0 left-0 h-full transition-[width] duration-75 ease-out"
          style={{
            width: `${scrollProgress}%`,
            background: 'linear-gradient(90deg, #0B3B91 0%, #F5C928 62%, #FFFFFF 100%)',
            boxShadow: '0 0 10px rgba(245, 201, 40, 0.55)',
          }}
        />
      </div>
    </header>
  );
};
