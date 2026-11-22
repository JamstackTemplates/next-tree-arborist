'use client';

import { useEffect, useRef, useState, type ReactNode } from 'react';
import { CarabinerIcon } from './art/icons';
import { RopeDivider } from './art/scenes';

/**
 * Left-gutter climbing rope running down Home content sections at desktop widths (z-10,
 * sitting cleanly behind full-bleed bands like Hero, StormLineBand and CrewPegRail).
 * Progressively draws down as sections enter view via IntersectionObserver,
 * while remaining fully drawn without JavaScript or under prefers-reduced-motion.
 */
export function GutterClimbingLine() {
  const ref = useRef<SVGSVGElement>(null);
  const [reveal, setReveal] = useState<'idle' | 'pending' | 'drawn'>('idle');

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced || typeof IntersectionObserver === 'undefined') {
      setReveal('drawn');
      return;
    }
    const el = ref.current;
    if (!el) return;
    setReveal('pending');
    const observer = new IntersectionObserver(
      entries => {
        if (entries.some(entry => entry.isIntersecting)) {
          setReveal('drawn');
          observer.disconnect();
        }
      },
      { threshold: 0.05 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const revealAttr = reveal === 'idle' ? undefined : reveal;

  return (
    <div
      aria-hidden="true"
      className="climbing-rope-gutter pointer-events-none absolute inset-y-0 left-6 z-10 hidden w-8 xl:block"
    >
      <svg
        ref={ref}
        viewBox="0 0 32 1800"
        preserveAspectRatio="none"
        className="h-full w-8 text-art-stroke"
      >
        <path
          d="M16 0 C12 220, 20 440, 15 660 C11 900, 21 1140, 16 1400 C13 1580, 18 1700, 16 1800"
          fill="none"
          stroke="var(--ring)"
          strokeWidth="7"
          strokeLinecap="round"
          className="climbing-rope-stroke"
          data-reveal={revealAttr}
        />
        <path
          d="M16 0 C12 220, 20 440, 15 660 C11 900, 21 1140, 16 1400 C13 1580, 18 1700, 16 1800"
          fill="none"
          stroke="var(--primary)"
          strokeWidth="4.5"
          strokeDasharray="8 10"
          strokeLinecap="round"
          className="climbing-rope-stroke"
          data-reveal={revealAttr}
        />
        <path
          d="M16 0 C12 220, 20 440, 15 660 C11 900, 21 1140, 16 1400 C13 1580, 18 1700, 16 1800"
          fill="none"
          stroke="var(--bark)"
          strokeWidth="2.2"
          strokeDasharray="3 15"
          strokeLinecap="round"
          opacity="0.7"
          className="climbing-rope-stroke"
          data-reveal={revealAttr}
        />
      </svg>
    </div>
  );
}

/**
 * Section heading clipped to the left-gutter climbing rope via a locking carabiner on desktop,
 * and topped by a short horizontal rope rule on smaller screens.
 */
export function RopeClippedHeading({
  eyebrow,
  children,
  id,
}: {
  eyebrow: string;
  children: ReactNode;
  id?: string;
}) {
  return (
    <div className="relative">
      <div className="mb-3 xl:hidden">
        <RopeDivider />
      </div>
      <div className="flex items-start gap-3.5">
        <span
          aria-hidden="true"
          className="print-hide mt-1 hidden h-10 w-10 shrink-0 items-center justify-center rounded-full border-2 border-art-stroke bg-surface-raised text-ink shadow-2xs xl:inline-flex"
        >
          <CarabinerIcon size={20} />
        </span>
        <div>
          <p className="eyebrow">{eyebrow}</p>
          <h2 id={id} className="mt-1 text-[clamp(1.85rem,3.6vw,2.8rem)] font-bold text-ink">
            {children}
          </h2>
        </div>
      </div>
    </div>
  );
}
