/**
 * Interactive Pruning Cut Planner data used on /services/#pruning.
 * Each cut resolves to a pruning service in content/services.ts and highlights named SVG branch groups.
 */
export type BranchGroupId = 'inner' | 'lower' | 'upper-ends' | 'dead';

export interface PruningCut {
  /** Stable URL-safe unique identifier. */
  id: string;
  /** Short tab button label. */
  label: string;
  /** One-sentence description of what the cut removes. */
  what: string;
  /** Why a homeowner or arborist chooses this cut. */
  why: string;
  /** Matching service ID in content/services.ts (validated in tests). */
  serviceId: string;
  /** Named branch group IDs highlighted in the deciduous tree SVG. */
  branches: readonly BranchGroupId[];
  /** Accessible description of the highlighted zone on the tree illustration. */
  branchZoneLabel: string;
}

export const pruningCuts: readonly PruningCut[] = [
  {
    id: 'crown-thin',
    label: 'Thin',
    what: 'Selectively removes 10–20% of smaller interior branches evenly through the upper and middle canopy.',
    why: 'Lets morning light reach the yard below and eases wind load during gorge gusts without shrinking the tree’s natural form.',
    serviceId: 'crown-thin',
    branches: ['inner'],
    branchZoneLabel: 'Interior canopy branches highlighted across the middle of the crown',
  },
  {
    id: 'crown-lift',
    label: 'Lift',
    what: 'Prunes back the lowest scaffold limbs to open clean vertical space above roofs, driveways and sidewalks.',
    why: 'Stops branches scraping shingles, clogging gutters or blocking street sightlines while keeping the trunk’s balance.',
    serviceId: 'crown-lift',
    branches: ['lower'],
    branchZoneLabel: 'Lower limbs above the house roofline and driveway highlighted',
  },
  {
    id: 'crown-reduction',
    label: 'Reduce',
    what: 'Shortens tall or wide outer tips back to healthy lateral branches at least a third the diameter of the cut.',
    why: 'Brings an overgrown maple or oak back from a house or property line without ever resorting to harmful topping.',
    serviceId: 'crown-reduction',
    branches: ['upper-ends'],
    branchZoneLabel: 'Outer upper and side branch tips highlighted around the crown edge',
  },
  {
    id: 'deadwood',
    label: 'Deadwood',
    what: 'Clears dead, fractured and rubbing limbs over 2 inches across from inside and beneath the canopy.',
    why: 'Eliminates brittle widow-makers before wet snow or autumn wind drops them onto roofs, patios or footpaths.',
    serviceId: 'deadwood',
    branches: ['dead'],
    branchZoneLabel: 'Broken and dead interior limbs highlighted for removal',
  },
];
