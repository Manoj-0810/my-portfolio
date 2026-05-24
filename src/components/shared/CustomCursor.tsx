import { useEffect, useRef, useState, useCallback } from 'react';
import { CURSOR } from '../../utils/animation-configs';

export default function CustomCursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const mousePos = useRef({ x: -100, y: -100 });
  const dotPos = useRef({ x: -100, y: -100 });
  const ringPos = useRef({ x: -100, y: -100 });
  const [isHovering, setIsHovering] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const animRef = useRef<number>(0);

  const handleMouseMove = useCallback((e: MouseEvent) => {
    mousePos.current = { x: e.clientX, y: e.clientY };
    if (!isVisible) setIsVisible(true);
  }, [isVisible]);

  const handleMouseEnter = useCallback(() => setIsVisible(true), []);
  const handleMouseLeave = useCallback(() => setIsVisible(false), []);

  useEffect(() => {
    // Check if touch device or prefers-reduced-motion
    const isTouchDevice = 'ontouchstart' in window;
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (isTouchDevice || prefersReducedMotion) return;

    // Track hoverable elements
    const updateHoverState = () => {
      const hoverables = document.querySelectorAll('a, button, [role="button"], [data-cursor-hover]');
      hoverables.forEach((el) => {
        el.addEventListener('mouseenter', () => setIsHovering(true));
        el.addEventListener('mouseleave', () => setIsHovering(false));
      });
    };

    updateHoverState();
    // Re-observe for dynamic elements
    const observer = new MutationObserver(updateHoverState);
    observer.observe(document.body, { childList: true, subtree: true });

    document.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mouseenter', handleMouseEnter);
    document.addEventListener('mouseleave', handleMouseLeave);

    const animate = () => {
      // Dot follows with faster lag
      dotPos.current.x += (mousePos.current.x - dotPos.current.x) * CURSOR.dotLag;
      dotPos.current.y += (mousePos.current.y - dotPos.current.y) * CURSOR.dotLag;

      // Ring follows with slower lag
      ringPos.current.x += (mousePos.current.x - ringPos.current.x) * CURSOR.ringLag;
      ringPos.current.y += (mousePos.current.y - ringPos.current.y) * CURSOR.ringLag;

      if (dotRef.current) {
        dotRef.current.style.transform = `translate(${dotPos.current.x - CURSOR.dotSize / 2}px, ${dotPos.current.y - CURSOR.dotSize / 2}px)`;
      }

      if (ringRef.current) {
        const size = isHovering ? CURSOR.ringExpandedSize : CURSOR.ringSize;
        ringRef.current.style.transform = `translate(${ringPos.current.x - size / 2}px, ${ringPos.current.y - size / 2}px)`;
        ringRef.current.style.width = `${size}px`;
        ringRef.current.style.height = `${size}px`;
      }

      animRef.current = requestAnimationFrame(animate);
    };

    animRef.current = requestAnimationFrame(animate);

    return () => {
      document.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseenter', handleMouseEnter);
      document.removeEventListener('mouseleave', handleMouseLeave);
      cancelAnimationFrame(animRef.current);
      observer.disconnect();
    };
  }, [handleMouseMove, handleMouseEnter, handleMouseLeave, isHovering]);

  // Don't render on touch devices
  if (typeof window !== 'undefined' && 'ontouchstart' in window) return null;

  return (
    <>
      {/* Inner dot */}
      <div
        ref={dotRef}
        aria-hidden="true"
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          width: CURSOR.dotSize,
          height: CURSOR.dotSize,
          borderRadius: '50%',
          backgroundColor: isHovering ? 'transparent' : 'var(--cyan)',
          pointerEvents: 'none',
          zIndex: 'var(--z-cursor)' as unknown as number,
          opacity: isVisible ? 1 : 0,
          transition: 'background-color 0.2s ease, opacity 0.3s ease',
          willChange: 'transform',
          mixBlendMode: 'difference',
        }}
      />
      {/* Outer ring */}
      <div
        ref={ringRef}
        aria-hidden="true"
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          width: CURSOR.ringSize,
          height: CURSOR.ringSize,
          borderRadius: '50%',
          border: isHovering ? 'none' : '1.5px solid var(--cyan)',
          backgroundColor: isHovering ? 'var(--cyan)' : 'transparent',
          opacity: isVisible ? (isHovering ? 0.3 : 0.5) : 0,
          pointerEvents: 'none',
          zIndex: 'var(--z-cursor)' as unknown as number,
          transition: 'width 0.3s ease, height 0.3s ease, background-color 0.2s ease, border 0.2s ease, opacity 0.3s ease',
          willChange: 'transform, width, height',
          mixBlendMode: 'difference',
        }}
      />
    </>
  );
}
