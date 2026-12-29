import React from 'react';
import { ChevronRight } from 'lucide-react';

export interface SlantedButtonProps {
  label: string;
  icon: React.ReactNode;
  onClick?: (e: React.MouseEvent<HTMLButtonElement | HTMLAnchorElement>) => void;
  href?: string;
  target?: string;
  rel?: string;
  type?: 'button' | 'submit' | 'reset';
  size?: 'sm' | 'md' | 'lg';
  active?: boolean;
  showChevron?: boolean;
  disabled?: boolean;
  className?: string;
  ariaLabel?: string;
}

/**
 * 2027 Spatial Interlocking Hex Medallion + Arrowhead Blade Wing button.
 * Combines a floating hexagonal gold-framed icon crest, a luminous magnetic link bar,
 * and a notched arrowhead blade wing with a liquid royal-blue fill sweep on hover.
 */
export const SlantedButton: React.FC<SlantedButtonProps> = ({
  label,
  icon,
  onClick,
  href,
  target,
  rel,
  type = 'button',
  size = 'md',
  active = false,
  showChevron = false,
  disabled = false,
  className = '',
  ariaLabel,
}) => {
  const sizeClass =
    size === 'sm' ? 'btn-razor-sm' : size === 'lg' ? 'btn-razor-lg' : 'btn-razor-md';
  const activeClass = active ? 'btn-razor-active' : '';
  const disabledClass = disabled ? 'opacity-50 pointer-events-none' : '';
  const fullClass = `btn-razor ${sizeClass} ${activeClass} ${disabledClass} ${className}`;

  const innerContent = (
    <>
      <span className="btn-razor-crest" aria-hidden="true">
        <span className="btn-razor-crest-core">
          <span className="btn-razor-icon-inner">{icon}</span>
        </span>
      </span>
      <span className="btn-razor-link" aria-hidden="true" />
      <span className="btn-razor-wing">
        <span className="btn-razor-wing-inner">
          {active && <span className="btn-razor-pip" aria-hidden="true" />}
          <span className="btn-razor-label-text">
            <span>{label}</span>
            {showChevron && (
              <ChevronRight className="w-3.5 h-3.5 text-[#F5C928] shrink-0" aria-hidden="true" />
            )}
          </span>
        </span>
      </span>
    </>
  );

  if (href) {
    return (
      <a
        href={href}
        target={target}
        rel={rel ?? (target === '_blank' ? 'noopener noreferrer' : undefined)}
        onClick={onClick}
        className={fullClass}
        aria-label={ariaLabel || label}
      >
        {innerContent}
      </a>
    );
  }

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={fullClass}
      aria-label={ariaLabel || label}
      aria-current={active ? 'page' : undefined}
    >
      {innerContent}
    </button>
  );
};
