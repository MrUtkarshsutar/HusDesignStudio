import { useCallback, useEffect, useRef, useState } from 'react';
import { useLocation } from 'react-router-dom';
import Lenis from 'lenis';
import studioData from '../data/studio.json';
import type { StudioConfig } from '../types/portfolio';
import { useDocumentTitle, useReducedMotion } from '../hooks/useMediaPreferences';
import { FlatWalkthrough, VIDEO_CHAPTERS, VIDEO_DURATION } from '../components/walkthrough/FlatWalkthrough';
import { ProjectsSection } from '../components/site/ProjectsSection';
import { ServicesSection } from '../components/site/ServicesSection';
import { ContactBand } from '../components/site/ContactBand';
import { SiteFooter } from '../components/site/SiteFooter';

const studio = studioData as StudioConfig;

export function Home() {
  useDocumentTitle(`${studio.name} — ${studio.founderName}`);

  const reducedMotion = useReducedMotion();
  const location = useLocation();
  const trackRef = useRef<HTMLElement>(null);
  const lenisRef = useRef<Lenis | null>(null);
  const [progress, setProgress] = useState(0);
  const [revealed, setRevealed] = useState(false);

  useEffect(() => {
    if (reducedMotion) {
      setRevealed(true);
      return;
    }
    if (!revealed) return;

    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });
    lenisRef.current = lenis;

    let rafId = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, [reducedMotion, revealed]);

  useEffect(() => {
    if (revealed) {
      document.documentElement.style.overflow = '';
      return;
    }
    window.scrollTo(0, 0);
    document.documentElement.style.overflow = 'hidden';
    return () => {
      document.documentElement.style.overflow = '';
    };
  }, [revealed]);

  useEffect(() => {
    const onScroll = () => {
      const track = trackRef.current;
      if (!track) return;
      const max = track.offsetHeight - window.innerHeight;
      const next = max <= 0 ? 1 : Math.min(1, Math.max(0, -track.getBoundingClientRect().top / max));
      setProgress(next);
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    const lenis = lenisRef.current;
    lenis?.on('scroll', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      lenis?.off('scroll', onScroll);
    };
  }, [reducedMotion, revealed]);

  const scrollToY = useCallback(
    (top: number) => {
      if (lenisRef.current) lenisRef.current.scrollTo(top, { duration: 1.2 });
      else window.scrollTo({ top, behavior: reducedMotion ? 'auto' : 'smooth' });
    },
    [reducedMotion],
  );

  const jumpChapter = (index: number) => {
    const track = trackRef.current;
    const chapter = VIDEO_CHAPTERS[index];
    if (!track || !chapter) return;
    const max = track.offsetHeight - window.innerHeight;
    const chapterTime = Math.min(VIDEO_DURATION - 0.05, chapter.start + (index === 0 ? 0 : 0.12));
    const target = track.offsetTop + (chapterTime / VIDEO_DURATION) * max;
    scrollToY(target);
  };

  const skipToProjects = () => {
    const el = document.getElementById('projects');
    if (el) scrollToY(el.offsetTop);
  };

  const handleRevealDone = useCallback(() => setRevealed(true), []);

  useEffect(() => {
    const hash = location.hash.replace('#', '');
    if (!hash) return;
    const el = document.getElementById(hash);
    if (el) window.setTimeout(() => scrollToY(el.offsetTop - 24), 80);
  }, [location.hash, scrollToY]);

  return (
    <div className="bg-void text-ivory">
      <section
        ref={trackRef}
        className={reducedMotion ? 'relative h-screen' : 'relative h-[420vh] md:h-[520vh]'}
        aria-label="Flat walkthrough"
      >
        <FlatWalkthrough
          progress={reducedMotion ? 0 : progress}
          reducedMotion={reducedMotion}
          revealed={revealed}
          onRevealDone={handleRevealDone}
          onJumpChapter={jumpChapter}
          onSkip={skipToProjects}
        />
      </section>

      <ProjectsSection />
      <ServicesSection />
      <ContactBand />
      <SiteFooter />
    </div>
  );
}
