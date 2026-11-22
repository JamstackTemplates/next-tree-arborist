'use client';

import { useState } from 'react';
import type { HistoryRing } from '../content/history';
import { SawnRound } from './art/sawn-round';

/**
 * Signature interactive "Counted in rings" dendrochronology history widget for Home.
 * Each year is a focusable button; hover, focus or clicking directly on a ring highlights
 * its growth ring and year callout on the sawn Douglas fir cross-section.
 * Without JavaScript, the legend displays every year and its full text beside the complete round.
 */
export function HistoryRings({
  rings,
  yearsBadge = '15+',
  yearsCaption = 'years in the canopy',
}: {
  rings: readonly HistoryRing[];
  yearsBadge?: string;
  yearsCaption?: string;
}) {
  const [activeIndex, setActiveIndex] = useState<number>(rings.length - 1);
  const currentRing = rings[activeIndex] ?? rings[rings.length - 1];

  return (
    <div className="mt-9 grid items-center gap-10 lg:grid-cols-12">
      {/* Left: oversized organic sawn round with stamped canopy-years plaque */}
      <div className="relative mx-auto w-full max-w-md lg:col-span-5">
        <div className="rounded-ui border-2 border-line bg-surface/65 p-5 sm:p-7">
          <p className="mb-2 text-center font-mono-stamp text-[0.7rem] font-bold uppercase tracking-[0.16em] text-muted">
            Douglas fir cross-section · Ring 0{activeIndex + 1} of 0{rings.length}
          </p>
          <SawnRound
            ringCount={rings.length}
            highlightedRing={activeIndex}
            highlightedYear={currentRing?.year ?? null}
            onSelectRing={setActiveIndex}
            label={`Growth-ring cross-section showing ${rings.length} milestones from ${rings[0]?.year} to ${rings[rings.length - 1]?.year}`}
          />
        </div>
        <div className="pointer-events-none absolute -bottom-4 -right-2 rounded-ui border-2 border-bark-deep bg-primary px-4 py-3 text-on-primary shadow-md sm:-right-4">
          <p className="font-display text-4xl font-bold leading-none sm:text-5xl">{yearsBadge}</p>
          <p className="mt-1 font-mono-stamp text-xs font-bold uppercase tracking-wider text-ring-light">
            {yearsCaption}
          </p>
        </div>
      </div>

      {/* Right: dendrochronology field log — every year + full story always readable */}
      <ol className="space-y-3 lg:col-span-7">
        {rings.map((ring, idx) => {
          const isCurrent = activeIndex === idx;
          return (
            <li key={ring.year}>
              <button
                type="button"
                aria-pressed={isCurrent}
                onMouseEnter={() => setActiveIndex(idx)}
                onFocus={() => setActiveIndex(idx)}
                onClick={() => setActiveIndex(idx)}
                className={`group flex w-full items-start gap-4 rounded-ui border-2 p-4 text-left transition-colors ${
                  isCurrent
                    ? 'border-primary bg-surface-raised shadow-xs'
                    : 'border-line bg-bg/70 hover:border-bark'
                }`}
              >
                <span className="flex shrink-0 flex-col items-center gap-1">
                  <span
                    className={`inline-flex items-center justify-center rounded-ui border-2 px-2.5 py-1 font-mono-stamp text-sm font-bold ${
                      isCurrent
                        ? 'border-art-stroke bg-ring-light text-on-tag'
                        : 'border-bark/40 bg-surface text-muted group-hover:text-ink'
                    }`}
                  >
                    {ring.year}
                  </span>
                  <span className="font-mono-stamp text-[0.65rem] font-bold uppercase tracking-wider text-muted">
                    Ring 0{idx + 1}
                  </span>
                </span>
                <span className="block">
                  <span className="block font-display text-lg font-bold text-ink">
                    {ring.title}
                  </span>
                  <span className="mt-1 block text-sm leading-relaxed text-muted sm:text-base">
                    {ring.text}
                  </span>
                </span>
              </button>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
