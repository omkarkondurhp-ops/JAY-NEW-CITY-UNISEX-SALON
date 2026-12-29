import React, { useRef, useState } from 'react';

interface TiltFrameProps {
  children: React.ReactNode;
  className?: string;
  maxTilt?: number;
}

/**
 * Interactive 2027 spatial 3D perspective tilt container.
 * Uses pure GPU compositor transform on mouse hover for smooth tactile depth.
 */
export const TiltFrame: React.FC<TiltFrameProps> = ({
  children,
  className = '',
  maxTilt = 7,
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, hovering: false });

  const handleMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== 'mouse' || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({
      rx: Number((-py * maxTilt * 2).toFixed(2)),
      ry: Number((px * maxTilt * 2).toFixed(2)),
      hovering: true,
    });
  };

  const handleLeave = () => {
    setTilt({ rx: 0, ry: 0, hovering: false });
  };

  return (
    <div
      ref={ref}
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
      className={className}
      style={{
        perspective: '1100px',
      }}
    >
      <div
        style={{
          transform: `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg) translateZ(0)`,
          transition: tilt.hovering
            ? 'transform 90ms ease-out'
            : 'transform 450ms cubic-bezier(0.16, 1, 0.3, 1)',
          transformStyle: 'preserve-3d',
        }}
      >
        {children}
      </div>
    </div>
  );
};
