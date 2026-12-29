import React, { useEffect, useState } from 'react';
import {
  CalendarCheck,
  Home,
  Info,
  MapPin,
  Scissors,
  Star,
} from 'lucide-react';
import { NAV_ITEMS, PageRoute, SALON_INFO } from '../data/salonData';
import { SlantedButton } from './SlantedButton';
import { TransparentLogo } from './TransparentLogo';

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
  const [isScrolled, setIsScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setIsScrolled(y > 24);
      const docHeight =
        document.documentElement.scrollHeight - document.documentElement.clientHeight;
      setScrollProgress(docHeight > 0 ? Math.min(100, Math.max(0, (y / docHeight) * 100)) : 0);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header className="sticky top-0 z-50 px-2 sm:px-4 pt-2 sm:pt-3 pointer-events-none">
      {/* Floating 2027 White + Royal Blue Command Rail */}
      <div
        className={`pointer-events-auto relative max-w-[1440px] mx-auto border-[1.5px] border-[#F5C928] transition-all duration-300 tech-chamfer-sm overflow-hidden ${
          isScrolled
            ? 'shadow-[0_20px_50px_rgba(0,0,0,0.78),0_0_28px_rgba(11,59,145,0.4)]'
            : 'shadow-[0_14px_38px_rgba(0,0,0,0.58),0_0_20px_rgba(11,59,145,0.28)]'
        }`}
      >
        {/* Top gold-royal accent seam */}
        <div
          className="h-[3px] w-full"
          style={{
            background: 'linear-gradient(90deg, #0B3B91 0%, #F5C928 50%, #0B3B91 100%)',
          }}
        />

        {/* Main White + Royal Blue Split Architecture */}
        <div className="flex flex-col xl:flex-row items-stretch">
          {/* Pure White Logo Sanctuary Bay — gives maximum clarity to dark beard/hair & gold text */}
          <div className="relative bg-white flex items-center justify-center xl:justify-start px-5 sm:px-7 py-2.5 xl:py-2 xl:pr-12 shrink-0 border-b-2 xl:border-b-0 border-[#F5C928]">
            <button
              type="button"
              onClick={() => onNavigate('home')}
              className="flex items-center focus-visible:outline-2 focus-visible:outline-[#0B3B91] focus-visible:outline-offset-4 cursor-pointer shrink-0 transition-transform duration-200 hover:scale-[1.03] bg-[#000000] border-[1.5px] border-[#F5C928] rounded-[4px] px-2.5 py-1 shadow-[0_6px_18px_rgba(5,7,11,0.28)]"
              aria-label={`${SALON_INFO.name} — Go to Home`}
            >
              <TransparentLogo
                preserveBlackBg
                imgClassName="h-12 sm:h-14 xl:h-[58px] w-auto object-contain"
                shadowClassName=""
                alt={`${SALON_INFO.name} Logo`}
              />
            </button>

            {/* Desktop diagonal gold slash divider seamlessly merging White bay into Royal Blue deck */}
            <div
              className="hidden xl:block pointer-events-none absolute top-0 -right-7 h-full w-14 z-10"
              aria-hidden="true"
              style={{
                background:
                  'linear-gradient(112deg, #FFFFFF 0%, #FFFFFF 42%, #F5C928 42%, #F5C928 49%, #0B3B91 49%, #0B3B91 100%)',
              }}
            />
          </div>

          {/* Royal Blue Navigation Deck */}
          <div
            className="relative flex-1 flex items-center justify-center xl:justify-end px-3 sm:px-5 xl:pl-11 xl:pr-6 py-2.5 xl:py-3"
            style={{
              background:
                'linear-gradient(125deg, #0B3B91 0%, #072255 62%, #05070B 100%)',
            }}
          >
            {/* Desktop / Tablet horizontal nav (centered below xl, right-aligned on xl, zero clipping) */}
            <nav
              aria-label="Primary Navigation"
              className="hidden md:flex flex-wrap xl:flex-nowrap items-center justify-center xl:justify-end gap-2 xl:gap-2"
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

            {/* Mobile (< 768px): direct horizontal scrollable nav strip — NO hamburger toggle */}
            <nav
              aria-label="Mobile Navigation"
              className="md:hidden w-full flex items-center gap-2.5 overflow-x-auto no-scrollbar px-1"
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
        </div>

        {/* Bottom laser scroll-progress beam */}
        <div className="relative h-[3px] w-full bg-[#05070B]">
          <div
            className="absolute top-0 left-0 h-full transition-[width] duration-75 ease-out"
            style={{
              width: `${scrollProgress}%`,
              background: 'linear-gradient(90deg, #F5C928 0%, #FFFFFF 55%, #0B3B91 100%)',
              boxShadow: '0 0 14px rgba(245, 201, 40, 0.78)',
            }}
          />
        </div>
      </div>
    </header>
  );
};
