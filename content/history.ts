/**
 * Company history milestones mapped onto the growth-ring cross-section on Home ("Counted in rings").
 * Ordered from innermost (oldest) to outermost (most recent).
 * Frequent owner edit: add a new ring each year with a unique ascending year no later than the current year.
 */
export interface HistoryRing {
  /** Calendar year (unique, ascending, <= current year). */
  year: number;
  /** Short milestone heading. */
  title: string;
  /** Brief story for the ring legend. */
  text: string;
}

export const history: readonly HistoryRing[] = [
  {
    year: 2009,
    title: 'One saw, one truck',
    text: 'Maren starts Tall Timber out of a rented St. Johns garage with a climbing kit, two chainsaws and a secondhand flatbed.',
  },
  {
    year: 2012,
    title: 'First crane removal',
    text: 'A 110-foot storm-cracked Douglas fir wedged between two Nob Hill bungalows becomes our first crane-assisted pick.',
  },
  {
    year: 2015,
    title: 'Rosa joins and the risk reports begin',
    text: 'Consulting arborist Rosa Quintero brings TRAQ inspections to the crew, helping homeowners save healthy mature oaks.',
  },
  {
    year: 2018,
    title: 'Chip-to-mulch: every load goes to community gardens',
    text: 'We stop dumping clean woodchips at transfer stations and start delivering fresh arborist mulch across North Portland.',
  },
  {
    year: 2021,
    title: 'The February ice storm: 140 call-outs in 9 days',
    text: 'Working dawn to dusk in freezing rain, the crew clears roofs, driveways and split maples from Linnton to Kenton.',
  },
  {
    year: 2024,
    title: 'Second grinder, and Callum on the crew',
    text: 'We add a narrow-gate stump grinder and welcome Callum full time, cutting wait times on backyard removals and stumps.',
  },
];
