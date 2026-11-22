import { stormLine, stormLineMessage, type StormLineState } from '../content/storm.ts';

/**
 * Pure presentation state derived from content/storm.ts.
 * Used by SiteHeader, Hero, StormLineBand, StormPage and ContactStormNotice so every surface
 * responds identically when the owner switches `stormLine.active` and rebuilds.
 */
export interface StormView {
  active: boolean;
  showHeaderPill: boolean;
  showHomeHeroButton: boolean;
  statusLabel: string;
  message: string;
  tapeClass: 'hazard-tape' | 'hazard-tape-resting';
}

export function getStormView(state: StormLineState = stormLine): StormView {
  return {
    active: state.active,
    showHeaderPill: state.active,
    showHomeHeroButton: state.active,
    statusLabel: state.active ? 'Storm call-out line · Active' : 'Storm call-out line · Resting',
    message: stormLineMessage(state),
    tapeClass: state.active ? 'hazard-tape' : 'hazard-tape-resting',
  };
}
