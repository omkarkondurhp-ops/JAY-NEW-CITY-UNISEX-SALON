import React, { useEffect, useState } from 'react';

/**
 * Subtle global pointer-tracking spotlight that glides a deep royal-blue & faint gold
 * illumination bloom under the cursor on desktop devices for tactile 2027 spatial depth.
 */
export const MouseSpotlight: React.FC = () => {
  const [pos, setPos] = useState<{ x: number; y: number; active: boolean }>({
    x: 50,
    y: 25,
    active: false,
  });

  useEffect(() => {
    const handleMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      setPos({
        x: e.clientX,
        y: e.clientY,
        active: true,
      });
    };
    const handleLeave = () => setPos((p) => ({ ...p, active: false }));

    window.addEventListener('pointermove', handleMove, { passive: true });
    document.addEventListener('pointerleave', handleLeave);
    return () => {
      window.removeEventListener('pointermove', handleMove);
      document.removeEventListener('pointerleave', handleLeave);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 transition-opacity duration-500 hidden md:block"
      style={{
        opacity: pos.active ? 1 : 0,
        background: `radial-gradient(460px circle at ${pos.x}px ${pos.y}px, rgba(11,59,145,0.22), rgba(245,201,40,0.06) 38%, transparent 72%)`,
      }}
    />
  );
};
