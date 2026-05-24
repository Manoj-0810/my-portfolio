import { useEffect, useRef, useCallback } from 'react';

interface MagneticOptions {
  radius?: number;
  strength?: number;
}

export function useMagneticEffect(options: MagneticOptions = {}) {
  const { radius = 80, strength = 0.3 } = options;
  const ref = useRef<HTMLButtonElement>(null);
  const animationRef = useRef<number>(0);
  const targetX = useRef(0);
  const targetY = useRef(0);
  const currentX = useRef(0);
  const currentY = useRef(0);

  const handleMouseMove = useCallback(
    (e: MouseEvent) => {
      const el = ref.current;
      if (!el) return;

      const rect = el.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;

      const dx = e.clientX - centerX;
      const dy = e.clientY - centerY;
      const distance = Math.sqrt(dx * dx + dy * dy);

      if (distance < radius) {
        const pull = (1 - distance / radius) * strength;
        targetX.current = dx * pull;
        targetY.current = dy * pull;
      } else {
        targetX.current = 0;
        targetY.current = 0;
      }
    },
    [radius, strength]
  );

  const handleMouseLeave = useCallback(() => {
    targetX.current = 0;
    targetY.current = 0;
  }, []);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    if (prefersReducedMotion) return;

    const el = ref.current;
    if (!el) return;

    const animate = () => {
      currentX.current += (targetX.current - currentX.current) * 0.15;
      currentY.current += (targetY.current - currentY.current) * 0.15;

      if (el) {
        el.style.transform = `translate(${currentX.current}px, ${currentY.current}px)`;
      }

      animationRef.current = requestAnimationFrame(animate);
    };

    document.addEventListener('mousemove', handleMouseMove);
    el.addEventListener('mouseleave', handleMouseLeave);
    animationRef.current = requestAnimationFrame(animate);

    return () => {
      document.removeEventListener('mousemove', handleMouseMove);
      el.removeEventListener('mouseleave', handleMouseLeave);
      cancelAnimationFrame(animationRef.current);
    };
  }, [handleMouseMove, handleMouseLeave]);

  return ref;
}
