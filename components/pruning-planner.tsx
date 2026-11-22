'use client';

import { useEffect, useId, useRef, useState, type KeyboardEvent } from 'react';
import type { PruningCut } from '../content/pruning-cuts';
import { formatServicePrice, type TreeService } from '../content/services';
import { PruningTreeArt } from './art/pruning-tree';
import { SiteLink } from './site-link';

export interface ResolvedPruningCut extends PruningCut {
  service: TreeService;
}

/**
 * Interactive Pruning Cut Planner on /services/#pruning.
 * - Without JS (SSR initial HTML): renders all four cuts in a static list with every branch group labelled on the tree.
 * - With JS: upgrades to an accessible ARIA tablist with arrow-key navigation highlighting one cut's branches in --moss.
 */
export function PruningCutPlanner({ cuts }: { cuts: readonly ResolvedPruningCut[] }) {
  const [hydrated, setHydrated] = useState(false);
  const [selectedIndex, setSelectedIndex] = useState(0);
  const uid = useId();
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  useEffect(() => {
    setHydrated(true);
  }, []);

  const activeCut = cuts[selectedIndex] ?? cuts[0];
  const descriptionId = `${uid}-cut-description`;

  function handleKeyDown(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    let next: number | null = null;
    if (event.key === 'ArrowRight' || event.key === 'ArrowDown') {
      next = (index + 1) % cuts.length;
    } else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') {
      next = (index - 1 + cuts.length) % cuts.length;
    } else if (event.key === 'Home') {
      next = 0;
    } else if (event.key === 'End') {
      next = cuts.length - 1;
    }
    if (next !== null) {
      event.preventDefault();
      setSelectedIndex(next);
      tabRefs.current[next]?.focus();
    }
  }

  return (
    <div className="mt-8 grid items-start gap-8 lg:grid-cols-12">
      {/* Left: Bigleaf maple + Portland bungalow roofline diagram */}
      <div className="rounded-ui border-2 border-bark bg-surface-raised p-4 shadow-xs sm:p-5 lg:col-span-6">
        <div className="mb-2 flex items-center justify-between border-b border-line pb-2 font-mono-stamp text-[0.7rem] font-bold uppercase tracking-wider text-muted">
          <span>ANSI A300 Canopy Diagram</span>
          <span>Bigleaf maple · Portland lot</span>
        </div>
        <PruningTreeArt
          activeGroups={hydrated ? activeCut.branches : ['inner', 'lower', 'upper-ends', 'dead']}
          showAllLabels={!hydrated}
          describedById={hydrated ? descriptionId : undefined}
        />
        <p id={descriptionId} className="mt-3 rounded-ui border border-line bg-surface px-3 py-2 font-mono-stamp text-xs text-ink">
          {hydrated
            ? `Highlighted: ${activeCut.branchZoneLabel}.`
            : 'All four pruning zones shown: upper outer tips, inner canopy, lower clearance limbs and deadwood.'}
        </p>
      </div>

      {/* Right: Accessible tablist when hydrated, or all four cuts static list without JS */}
      <div className="lg:col-span-6">
        {hydrated ? (
          <div>
            <div
              role="tablist"
              aria-label="Pruning cut types"
              className="grid grid-cols-2 gap-2 sm:grid-cols-4"
            >
              {cuts.map((cut, idx) => {
                const selected = idx === selectedIndex;
                return (
                  <button
                    key={cut.id}
                    ref={el => {
                      tabRefs.current[idx] = el;
                    }}
                    id={`${uid}-tab-${cut.id}`}
                    role="tab"
                    type="button"
                    aria-selected={selected}
                    aria-controls={`${uid}-panel-${cut.id}`}
                    aria-describedby={descriptionId}
                    tabIndex={selected ? 0 : -1}
                    onClick={() => setSelectedIndex(idx)}
                    onKeyDown={event => handleKeyDown(event, idx)}
                    className={`min-h-11 rounded-ui border-2 px-3 py-2 font-display text-base font-bold transition-colors ${
                      selected
                        ? 'border-bark-deep bg-primary text-on-primary shadow-xs'
                        : 'border-bark/50 bg-surface-raised text-ink hover:border-bark'
                    }`}
                  >
                    {cut.label}
                  </button>
                );
              })}
            </div>

            {cuts.map((cut, idx) => {
              const selected = idx === selectedIndex;
              return (
                <div
                  key={cut.id}
                  id={`${uid}-panel-${cut.id}`}
                  role="tabpanel"
                  aria-labelledby={`${uid}-tab-${cut.id}`}
                  hidden={!selected}
                  className="mt-4 rounded-ui border-2 border-bark bg-surface-raised p-6 shadow-xs"
                >
                  <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-line pb-3">
                    <h3 className="font-display text-2xl font-bold text-ink">{cut.service.name}</h3>
                    <span className="tree-tag px-3 py-1 font-mono-stamp text-sm font-bold">
                      {formatServicePrice(cut.service)}
                    </span>
                  </div>
                  <dl className="mt-4 space-y-3 text-base">
                    <div>
                      <dt className="font-mono-stamp text-xs font-bold uppercase tracking-wider text-muted">
                        What we cut
                      </dt>
                      <dd className="mt-1 text-ink">{cut.what}</dd>
                    </div>
                    <div>
                      <dt className="font-mono-stamp text-xs font-bold uppercase tracking-wider text-muted">
                        Why homeowners ask for it
                      </dt>
                      <dd className="mt-1 text-muted">{cut.why}</dd>
                    </div>
                  </dl>
                  <div className="mt-5 pt-2">
                    <SiteLink href="/contact/" className="button text-sm">
                      Ask for a pruning quote
                    </SiteLink>
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <ul className="space-y-4">
            {cuts.map(cut => (
              <li key={cut.id} className="rounded-ui border-2 border-bark bg-surface-raised p-5">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="font-display text-xl font-bold text-ink">
                    {cut.label} — {cut.service.name}
                  </h3>
                  <span className="tree-tag px-2.5 py-0.5 font-mono-stamp text-xs font-bold">
                    {formatServicePrice(cut.service)}
                  </span>
                </div>
                <p className="mt-2 text-sm text-ink">{cut.what}</p>
                <p className="mt-1 text-sm text-muted">{cut.why}</p>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
