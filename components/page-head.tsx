import type { ReactNode } from 'react';
import { LightningIcon, SawIcon } from './art/icons';
import { SawnRound } from './art/sawn-round';
import { StormSceneArt } from './art/scenes';

export type PageHeadArt = 'saw' | 'lightning' | 'round' | 'tag' | 'storm-scene';

function RightEndArt({ art }: { art: PageHeadArt }) {
  switch (art) {
    case 'saw':
      return (
        <div className="flex h-22 w-22 items-center justify-center rounded-ui border-2 border-ring/50 bg-bark-deep/65 text-ring-light shadow-inner">
          <SawIcon size={46} />
        </div>
      );
    case 'lightning':
      return (
        <div className="flex h-22 w-22 items-center justify-center rounded-ui border-2 border-hivis/75 bg-bark-deep/70 text-hivis shadow-inner">
          <LightningIcon size={46} />
        </div>
      );
    case 'round':
      return (
        <div className="w-24 sm:w-28">
          <SawnRound ringCount={6} detailed />
        </div>
      );
    case 'tag':
      return (
        <div className="tree-tag flex flex-col items-center justify-center px-5 py-3.5 font-mono-stamp text-xs font-bold uppercase">
          <span aria-hidden="true" className="mb-1.5 h-3 w-3 rounded-full border-2 border-art-stroke bg-bark" />
          <span>TAG #09</span>
          <span className="text-[0.65rem]">QUOTE</span>
        </div>
      );
    case 'storm-scene':
      return (
        <div className="w-full max-w-xs rounded-ui border-2 border-ring/45 bg-bg p-2 text-ink shadow-sm">
          <StormSceneArt />
        </div>
      );
  }
}

/**
 * Full-width routed cedar Forest-Service plank sign suspended from forged iron chains
 * beneath a subtle Pacific Northwest fir silhouette edge.
 */
export function PageHead({
  eyebrow,
  title,
  children,
  id,
  art = 'saw',
  badge,
}: {
  eyebrow: string;
  title: ReactNode;
  children?: ReactNode;
  id?: string;
  art?: PageHeadArt;
  badge?: ReactNode;
}) {
  return (
    <header className="relative overflow-hidden border-b-2 border-line bg-surface/75 pb-8 pt-3 sm:pb-10 sm:pt-4">
      {/* Subtle misty conifer treeline along the top edge behind the chains */}
      <svg
        viewBox="0 0 1200 64"
        preserveAspectRatio="none"
        className="print-hide pointer-events-none absolute inset-x-0 top-0 h-16 w-full opacity-20"
        aria-hidden="true"
        focusable="false"
      >
        <path
          d="M0 0 H1200 V46 L1164 26 L1132 48 L1096 18 L1056 50 L1018 24 L982 48 L944 16 L904 46 L868 24 L832 48 L790 18 L752 46 L712 22 L674 48 L634 16 L596 46 L556 24 L518 50 L478 18 L438 48 L398 22 L358 46 L318 16 L278 48 L238 22 L198 48 L158 18 L118 46 L78 24 L38 48 L0 28 Z"
          fill="var(--primary)"
        />
      </svg>

      <div className="wrap relative">
        {/* Two forged chain links and eye-bolts suspending the plank */}
        <div className="print-hide mx-6 flex justify-between sm:mx-16" aria-hidden="true">
          {[0, 1].map(i => (
            <div key={i} className="flex flex-col items-center">
              <svg viewBox="0 0 16 32" className="h-7 w-4 text-art-stroke">
                <rect x="4" y="1" width="8" height="12" rx="3.5" fill="var(--tag)" stroke="currentColor" strokeWidth="1.7" />
                <rect x="5.5" y="11" width="5" height="12" rx="2.5" fill="var(--ring-light)" stroke="currentColor" strokeWidth="1.6" />
                <circle cx="8" cy="26" r="4.5" fill="var(--ring-light)" stroke="currentColor" strokeWidth="1.8" />
              </svg>
            </div>
          ))}
        </div>

        {/* Routed cedar plank sign */}
        <div className="routed-plank -mt-1.5 px-6 py-7 sm:px-10 sm:py-9">
          <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
            <div className="max-w-2xl">
              <p className="font-mono-stamp text-xs font-bold uppercase tracking-[0.18em] text-ring-light">
                {eyebrow}
              </p>
              <h1
                id={id}
                className="routed-heading mt-2 text-[clamp(2rem,5vw,3.35rem)] leading-[1.06]"
              >
                {title}
              </h1>
              {children ? (
                <div className="mt-4 max-w-xl text-base leading-relaxed text-on-bark/92 sm:text-lg">
                  {children}
                </div>
              ) : null}
              {badge ? <div className="mt-5">{badge}</div> : null}
            </div>

            <div className="print-hide shrink-0 self-start md:self-center">
              <RightEndArt art={art} />
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
