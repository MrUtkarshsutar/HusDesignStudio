import { useEffect, useRef, useState } from 'react';

import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { FLAT_FRAMES } from '../../data/flatWalkthrough';
import { publicUrl } from '../../utils/publicUrl';

const VIDEO_SRC = '/flat/walkthrough.mp4';
export const VIDEO_DURATION = 10;

export const VIDEO_CHAPTERS = [
  {
    name: 'Living',
    start: 0,
    kicker: 'Phase 01  ·  Living',
    headline: 'We design the space',
    body: 'The living room opens the flat: TV wall, mandir niche, and dining held in one calm volume.',
  },
  {
    name: 'Kitchen',
    start: 2.9,
    kicker: 'Phase 02  ·  Kitchen',
    headline: 'We build the joinery',
    body: 'Sage cabinetry, oak housing, and a compact work triangle keep the kitchen quiet and usable.',
  },
  {
    name: 'Master Bedroom',
    start: 4.75,
    kicker: 'Phase 03  ·  Master bedroom',
    headline: 'We shape the atmosphere',
    body: 'Blush wardrobe panels, an arched mirror, and a quiet desk wall finish the master suite.',
  },
  {
    name: 'Kids Room',
    start: 6.55,
    kicker: 'Phase 04  ·  Kids room',
    headline: 'We finish the room',
    body: 'Two beds, a shared study, and full-height storage make the kids room work for daily life.',
  },
] as const;

interface FlatWalkthroughProps {
  progress: number;
  reducedMotion: boolean;
  revealed: boolean;
  onRevealDone: () => void;
  onJumpChapter: (index: number) => void;
  onSkip: () => void;
}

function chapterIndexForTime(time: number): number {
  let index = 0;
  for (let i = 0; i < VIDEO_CHAPTERS.length; i += 1) {
    if (time >= VIDEO_CHAPTERS[i].start) index = i;
  }
  return index;
}

export function FlatWalkthrough({
  progress,
  reducedMotion,
  revealed,
  onRevealDone,
  onJumpChapter,
  onSkip,
}: FlatWalkthroughProps) {
  const stageRef = useRef<HTMLDivElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);
  const markRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const targetTimeRef = useRef(0);
  const onRevealDoneRef = useRef(onRevealDone);
  const [ready, setReady] = useState(false);
  const [time, setTime] = useState(0);
  const [duration, setDuration] = useState(VIDEO_DURATION);

  onRevealDoneRef.current = onRevealDone;

  const chapterIndex = chapterIndexForTime(time);
  const copy = VIDEO_CHAPTERS[chapterIndex];
  const heroOpacity = Math.max(0, 1 - progress / 0.08);
  const cardOpacity = revealed ? Math.min(1, Math.max(0, (progress - 0.02) / 0.05)) : 0;
  const atEnd = progress > 0.97;

  targetTimeRef.current = reducedMotion ? 0 : progress * Math.max(duration - 0.04, 0);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    video.muted = true;
    video.defaultMuted = true;
    video.volume = 0;
    video.pause();
    if (video.readyState >= 1) {
      setDuration(video.duration || VIDEO_DURATION);
      setReady(true);
    }
  }, []);

  useEffect(() => {
    if (!ready) return;
    if (reducedMotion) {
      onRevealDoneRef.current();
      return;
    }

    const stage = stageRef.current;
    const line = lineRef.current;
    const mark = markRef.current;
    if (!stage || !line || !mark) return;

    const ctx = gsap.context(() => {
      gsap.set(stage, { clipPath: 'inset(50% 0% 50% 0%)' });
      gsap.set(line, { scaleX: 0, opacity: 1 });
      gsap.set(mark, { opacity: 0 });

      const timeline = gsap.timeline({
        defaults: { ease: 'power3.inOut' },
        onComplete: () => onRevealDoneRef.current(),
      });

      timeline
        .to(line, { scaleX: 1, duration: 0.85, ease: 'power2.out' })
        .to(mark, { opacity: 1, duration: 0.55 }, '-=0.25')
        .to(stage, { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.45 }, '+=0.2')
        .to(line, { opacity: 0, duration: 0.35 }, '-=1.2')
        .to(mark, { opacity: 0, duration: 0.4 }, '-=1.15');
    });

    return () => ctx.revert();
  }, [ready, reducedMotion]);

  useEffect(() => {
    const video = videoRef.current;
    if (!video || !ready) return;
    video.muted = true;
    video.volume = 0;
    video.pause();

    const unlock = video.play();
    if (unlock) {
      unlock
        .then(() => {
          video.pause();
          video.currentTime = targetTimeRef.current;
        })
        .catch(() => undefined);
    }

    let rafId = 0;
    const tick = () => {
      const target = targetTimeRef.current;
      const current = video.currentTime;
      const delta = target - current;
      if (Math.abs(delta) > 0.01) {
        video.currentTime = current + delta * 0.28;
        setTime(video.currentTime);
      } else if (Math.abs(delta) > 0.001) {
        video.currentTime = target;
        setTime(target);
      }
      rafId = requestAnimationFrame(tick);
    };
    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [ready, reducedMotion]);

  return (
    <div className="sticky top-0 h-screen w-full overflow-hidden bg-[#070706]">
      <div
        ref={stageRef}
        className="absolute inset-0"
        style={reducedMotion || revealed ? undefined : { clipPath: 'inset(50% 0% 50% 0%)' }}
      >
        <video
          ref={videoRef}
          className="absolute inset-0 h-full w-full object-contain md:object-cover"
          src={publicUrl(VIDEO_SRC)}
          poster={publicUrl(FLAT_FRAMES[0].src)}
          muted
          playsInline
          preload="auto"
          controls={false}
          disablePictureInPicture
          onLoadedMetadata={(event) => {
            const video = event.currentTarget;
            video.muted = true;
            video.volume = 0;
            video.pause();
            setDuration(video.duration || VIDEO_DURATION);
            setReady(true);
          }}
          onError={() => {
            setReady(true);
            onRevealDoneRef.current();
          }}
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-black/45 via-transparent to-black/20" />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-black/25" />
      </div>

      {!revealed && !reducedMotion && (
        <div className="pointer-events-none absolute inset-0 z-20 flex items-center justify-center">
          <div
            ref={lineRef}
            className="absolute left-0 right-0 top-1/2 h-px origin-center bg-[#F4EFE6]"
          />
          <div ref={markRef} className="relative text-center">
            <p className="ui-label tracking-[0.42em] text-ivory/80">HUS Design Studio</p>
          </div>
        </div>
      )}

      <div
        className="pointer-events-none absolute left-6 top-1/2 z-10 max-w-xl -translate-y-1/2 md:left-12"
        style={{ opacity: revealed ? heroOpacity : 0 }}
      >
        <p className="ui-label text-gold">Interior  ·  Exterior  ·  Moshi</p>
        <h1 className="mt-4 font-display text-5xl leading-[0.95] text-ivory md:text-7xl">
          Spaces shaped
          <span className="mt-1 block italic text-gold">for living</span>
        </h1>
        <p className="mt-5 max-w-md text-sm leading-relaxed text-sand md:text-base">
          Scroll to walk through the flat, from the living room to the kids room.
        </p>
      </div>

      <div
        className="absolute bottom-28 left-4 z-10 w-[min(92vw,380px)] border border-white/10 bg-black/35 p-4 backdrop-blur-md md:bottom-10 md:left-12 md:p-5"
        style={{ opacity: cardOpacity }}
      >
        <p className="ui-label text-gold">{copy.kicker}</p>
        <h2 className="mt-3 font-display text-3xl leading-tight text-ivory md:text-4xl">{copy.headline}</h2>
        <p className="mt-3 text-sm leading-relaxed text-sand">{copy.body}</p>
        <p className="mt-4 ui-label text-sand/80">
          {String(chapterIndex + 1).padStart(2, '0')} / {String(VIDEO_CHAPTERS.length).padStart(2, '0')}
        </p>
      </div>

      <div
        className="absolute right-6 top-1/2 z-10 hidden -translate-y-1/2 md:right-10 md:block"
        style={{ opacity: revealed ? 1 : 0 }}
      >
        <div className="border border-white/10 bg-black/30 px-4 py-4 backdrop-blur-md">
          <p className="ui-label text-sand">Walkthrough</p>
          <div className="mt-3 flex flex-col gap-2">
            {VIDEO_CHAPTERS.map((item, index) => (
              <button
                key={item.name}
                type="button"
                onClick={() => onJumpChapter(index)}
                className={`ui-label text-left transition-colors ${
                  index === chapterIndex ? 'text-gold' : 'text-sand hover:text-ivory'
                }`}
              >
                {String(index + 1).padStart(2, '0')}  {item.name}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div
        className="absolute inset-x-0 bottom-0 z-10 flex items-center justify-between px-6 py-4 md:px-12"
        style={{ opacity: revealed ? 1 : 0 }}
      >
        <div className="mr-6 h-px flex-1 bg-white/15">
          <div className="h-px bg-gold" style={{ width: `${Math.round(progress * 100)}%` }} />
        </div>
        <button type="button" onClick={onSkip} className="ui-label text-sand hover:text-ivory">
          Skip
        </button>
        <Link to="/project/flat" className="ui-label ml-5 text-gold hover:text-ivory">
          View flat
        </Link>
      </div>

      <div className="absolute inset-x-0 bottom-12 z-10 flex flex-wrap gap-2 px-4 md:hidden" style={{ opacity: revealed ? 1 : 0 }}>
        {VIDEO_CHAPTERS.map((item, index) => (
          <button
            key={item.name}
            type="button"
            onClick={() => onJumpChapter(index)}
            className={`ui-label border px-2.5 py-1.5 ${
              index === chapterIndex ? 'border-gold text-gold' : 'border-white/15 text-sand'
            }`}
          >
            {item.name}
          </button>
        ))}
      </div>

      {atEnd && revealed && (
        <p className="pointer-events-none absolute bottom-20 left-1/2 z-10 -translate-x-1/2 ui-label text-sand md:bottom-16">
          Scroll to projects
        </p>
      )}
    </div>
  );
}
