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
 * Signature slanted parallelogram button shared across navbar and every action on the site.
 * Left wing: Luxury Gold (#F5C928) with Obsidian Black icon.
 * Divider: crisp 1px white vertical line.
 * Right wing: Obsidian Black (#05070B) (or Royal Blue #0B3B91 when active/hovered)
 * containing bold white Playfair Display text un-skewed upright.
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
    size === 'sm' ? 'btn-slant-sm' : size === 'lg' ? 'btn-slant-lg' : 'btn-slant-md';
  const activeClass = active ? 'btn-slant-active' : '';
  const disabledClass = disabled ? 'opacity-50 pointer-events-none' : '';
  const fullClass = `btn-slant ${sizeClass} ${activeClass} ${disabledClass} ${className}`;

  const innerContent = (
    <>
      <span className="btn-slant-icon-wing" aria-hidden="true">
        <span className="btn-slant-unskew">{icon}</span>
      </span>
      <span className="btn-slant-label-wing">
        <span className="btn-slant-unskew">
          <span>{label}</span>
          {showChevron && <ChevronRight className="w-3.5 h-3.5 text-[#F5C928]" aria-hidden="true" />}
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
