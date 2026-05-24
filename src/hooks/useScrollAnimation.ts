import { useEffect, useRef, useCallback } from 'react';

interface ScrollAnimationOptions {
  threshold?: number;
  rootMargin?: string;
  once?: boolean;
}

export function useScrollAnimation(
  options: ScrollAnimationOptions = {}
) {
  const { threshold = 0.2, rootMargin = '0px', once = true } = options;
  const ref = useRef<HTMLDivElement>(null);
  const hasAnimated = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    // Check prefers-reduced-motion
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) {
      el.style.opacity = '1';
      el.style.transform = 'none';
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            if (once && hasAnimated.current) return;
            hasAnimated.current = true;
            el.classList.add('animate-in');
            if (once) observer.unobserve(el);
          } else if (!once) {
            el.classList.remove('animate-in');
          }
        });
      },
      { threshold, rootMargin }
    );

    observer.observe(el);

    return () => observer.disconnect();
  }, [threshold, rootMargin, once]);

  return ref;
}

/**
 * Observe multiple children with staggered animation delays
 */
export function useStaggerAnimation(
  parentRef: React.RefObject<HTMLElement | null>,
  options: ScrollAnimationOptions & { staggerMs?: number } = {}
) {
  const { threshold = 0.2, staggerMs = 80 } = options;
  const hasAnimated = useRef(false);

  useEffect(() => {
    const parent = parentRef.current;
    if (!parent) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !hasAnimated.current) {
            hasAnimated.current = true;
            const children = parent.querySelectorAll('[data-stagger]');
            children.forEach((child, index) => {
              const el = child as HTMLElement;
              if (prefersReducedMotion) {
                el.style.opacity = '1';
                el.style.transform = 'none';
              } else {
                el.style.transitionDelay = `${index * staggerMs}ms`;
                el.classList.add('animate-in');
              }
            });
            observer.unobserve(parent);
          }
        });
      },
      { threshold }
    );

    observer.observe(parent);
    return () => observer.disconnect();
  }, [parentRef, threshold, staggerMs]);
}

/**
 * Wrapper for creating Intersection Observer ref with callback
 */
export function useInView(
  callback: (isInView: boolean) => void,
  options: { threshold?: number; once?: boolean } = {}
) {
  const { threshold = 0.2, once = true } = options;
  const ref = useRef<HTMLDivElement>(null);
  const triggered = useRef(false);

  const stableCallback = useCallback(callback, [callback]);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            if (once && triggered.current) return;
            triggered.current = true;
            stableCallback(true);
            if (once) observer.unobserve(el);
          } else if (!once) {
            stableCallback(false);
          }
        });
      },
      { threshold }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [threshold, once, stableCallback]);

  return ref;
}
