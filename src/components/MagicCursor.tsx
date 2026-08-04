import React, { useEffect, useRef, useState } from 'react';

interface TrailParticle {
  id: number;
  x: number;
  y: number;
  size: number;
  opacity: number;
}

interface ClickRipple {
  id: number;
  x: number;
  y: number;
}

export const MagicCursor: React.FC = () => {
  const [position, setPosition] = useState({ x: -100, y: -100 });
  const [isPointer, setIsPointer] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const [trails, setTrails] = useState<TrailParticle[]>([]);
  const [ripples, setRipples] = useState<ClickRipple[]>([]);

  const particleCounter = useRef(0);
  const rippleCounter = useRef(0);

  useEffect(() => {
    // Check if device supports fine mouse pointer
    const mediaQuery = window.matchMedia('(pointer: coarse)');
    if (mediaQuery.matches) {
      setIsMobile(true);
      return;
    }

    const handleMouseMove = (e: MouseEvent) => {
      setPosition({ x: e.clientX, y: e.clientY });
      if (!isVisible) setIsVisible(true);

      // Check if hovering interactive element
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === 'BUTTON' ||
          target.tagName === 'A' ||
          target.tagName === 'INPUT' ||
          target.tagName === 'SELECT' ||
          target.closest('button') ||
          target.closest('a') ||
          target.getAttribute('role') === 'button')
      ) {
        setIsPointer(true);
      } else {
        setIsPointer(false);
      }

      // Add trail particle periodically
      if (Math.random() < 0.4) {
        particleCounter.current += 1;
        const newParticle: TrailParticle = {
          id: particleCounter.current,
          x: e.clientX,
          y: e.clientY,
          size: Math.random() * 8 + 4,
          opacity: 0.6,
        };

        setTrails((prev) => [...prev.slice(-12), newParticle]);
      }
    };

    const handleMouseLeave = () => setIsVisible(false);
    const handleMouseEnter = () => setIsVisible(true);

    const handleClick = (e: MouseEvent) => {
      rippleCounter.current += 1;
      const rippleId = rippleCounter.current;
      setRipples((prev) => [...prev.slice(-4), { id: rippleId, x: e.clientX, y: e.clientY }]);
      setTimeout(() => {
        setRipples((prev) => prev.filter((r) => r.id !== rippleId));
      }, 700);
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseleave', handleMouseLeave);
    window.addEventListener('mouseenter', handleMouseEnter);
    window.addEventListener('click', handleClick);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseleave', handleMouseLeave);
      window.removeEventListener('mouseenter', handleMouseEnter);
      window.removeEventListener('click', handleClick);
    };
  }, [isVisible]);

  // Fade out trails over time
  useEffect(() => {
    if (trails.length === 0) return;
    const interval = setInterval(() => {
      setTrails((prev) =>
        prev
          .map((p) => ({ ...p, opacity: p.opacity - 0.08, size: Math.max(0, p.size - 0.5) }))
          .filter((p) => p.opacity > 0)
      );
    }, 40);

    return () => clearInterval(interval);
  }, [trails]);

  if (isMobile || !isVisible) return null;

  return (
    <div className="pointer-events-none fixed inset-0 z-50 overflow-hidden">
      {/* Click Ripples */}
      {ripples.map((r) => (
        <div
          key={r.id}
          className="absolute -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-emerald-400/80 animate-ping"
          style={{
            left: `${r.x}px`,
            top: `${r.y}px`,
            width: '60px',
            height: '60px',
          }}
        />
      ))}

      {/* Particle Trails */}
      {trails.map((t) => (
        <div
          key={t.id}
          className="absolute -translate-x-1/2 -translate-y-1/2 rounded-full bg-gradient-to-r from-emerald-400 to-teal-300 transition-all duration-75"
          style={{
            left: `${t.x}px`,
            top: `${t.y}px`,
            width: `${t.size}px`,
            height: `${t.size}px`,
            opacity: t.opacity,
            boxShadow: '0 0 10px rgba(52, 211, 153, 0.6)',
          }}
        />
      ))}

      {/* Primary Glow Cursor */}
      <div
        className={`absolute -translate-x-1/2 -translate-y-1/2 rounded-full transition-transform duration-100 ease-out ${
          isPointer
            ? 'w-14 h-14 bg-emerald-500/25 border-2 border-emerald-400 scale-110 shadow-[0_0_20px_rgba(16,185,129,0.5)]'
            : 'w-8 h-8 bg-emerald-400/20 border border-emerald-400/60 shadow-[0_0_12px_rgba(52,211,153,0.4)]'
        }`}
        style={{
          left: `${position.x}px`,
          top: `${position.y}px`,
        }}
      >
        {/* Inner center dot */}
        <div className="absolute inset-0 m-auto w-2 h-2 bg-emerald-500 rounded-full shadow-[0_0_8px_#10b981]" />
      </div>
    </div>
  );
};
