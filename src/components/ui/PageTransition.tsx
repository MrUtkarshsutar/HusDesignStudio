import { useEffect, useRef } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { useReducedMotion } from '../../hooks/useMediaPreferences';

interface PageTransitionProps {
  children: React.ReactNode;
  enableSmoothScroll?: boolean;
  transitionKey?: string;
}

export function PageTransition({
  children,
  enableSmoothScroll = true,
  transitionKey,
}: PageTransitionProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    window.scrollTo(0, 0);

    if (reducedMotion || !containerRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        containerRef.current,
        { opacity: 0, y: 12 },
        { opacity: 1, y: 0, duration: 0.65, ease: 'power2.out', clearProps: 'transform' },
      );
    });

    return () => ctx.revert();
  }, [transitionKey, reducedMotion]);

  useEffect(() => {
    if (!enableSmoothScroll || reducedMotion) return;

    const lenis = new Lenis({
      duration: 1.1,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });

    let rafId = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
    };
  }, [enableSmoothScroll, reducedMotion]);

  return (
    <div ref={containerRef} className="min-h-screen w-full">
      {children}
    </div>
  );
}
