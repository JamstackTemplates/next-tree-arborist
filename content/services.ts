/**
 * Core services and guide prices for Tall Timber Tree Care.
 * Most frequent owner edit: adjust `fromPrice` (whole USD, 50–10000) or set to `null` with `quoteOnly: true`.
 * Changes here automatically update Home's Three Trades planks, Services price lists, the Pruning Cut Planner and JSON-LD.
 */
export type ServiceTrade = 'removal' | 'pruning' | 'stump' | 'assessment' | 'storm';
export type PriceUnit = 'per tree' | 'per stump' | 'per visit';

export interface TreeService {
  /** Stable URL-safe unique identifier. */
  id: string;
  /** Primary trade category used to group services on Services and Home. */
  trade: ServiceTrade;
  /** Service display name. */
  name: string;
  /** Concise one-sentence summary of the work. */
  summary: string;
  /** Concrete items included with the job (at least one). */
  includes: readonly string[];
  /** Whole-USD guide "from" price (50–10000), or null when quote-only. */
  fromPrice: number | null;
  /** Pricing unit shown after the guide price. */
  priceUnit: PriceUnit;
  /** Must be true if and only if fromPrice is null. */
  quoteOnly: boolean;
  /** Marks the three featured trades shown on the Home planks (one each of removal, pruning, stump). */
  featured: boolean;
}

export const services: readonly TreeService[] = [
  {
    id: 'removal-small',
    trade: 'removal',
    name: 'Small tree removal (under 30 ft)',
    summary: 'Straight fell or compact dismantling with brush chipped and trunk wood hauled off.',
    includes: [
      'Directional felling or small-section dismantling',
      'Brush chipped on site and hauled away',
      'Trunk cut to firewood lengths or removed',
      'Yard raked clear of twigs and sawdust',
    ],
    fromPrice: 450,
    priceUnit: 'per tree',
    quoteOnly: false,
    featured: true,
  },
  {
    id: 'removal-sectional',
    trade: 'removal',
    name: 'Sectional removal with rigging',
    summary: 'Climbed and lowered piece by piece on ropes over roofs, sheds, fences and garden beds.',
    includes: [
      'Climber ascent with friction-managed rigging lines',
      'Controlled lowering of limbs and trunk rounds',
      'Plywood ground protection over lawns and paths',
      'Full brush chipping and wood haul-out',
    ],
    fromPrice: 1400,
    priceUnit: 'per tree',
    quoteOnly: false,
    featured: false,
  },
  {
    id: 'removal-crane',
    trade: 'removal',
    name: 'Crane-assisted removal',
    summary: 'Heavy picks for tight-access conifers and hazard trees, including crane hire and street-use permit help.',
    includes: [
      'Licensed crane operator and certified arborist climber',
      'Portland street-use and tree-removal permit assistance',
      'High-volume brush chipping and log truck haul-away',
      'Traffic cones, signage and ground crew spotters',
    ],
    fromPrice: null,
    priceUnit: 'per tree',
    quoteOnly: true,
    featured: false,
  },
  {
    id: 'crown-thin',
    trade: 'pruning',
    name: 'Crown thinning',
    summary: 'Selective removal of 10–20% of the inner canopy to open light and reduce winter wind sail.',
    includes: [
      'Selective interior branch thinning to ANSI A300 standards',
      'Preservation of the tree’s natural outer silhouette',
      'Removal of rubbing and crossing limbs',
      'All brush chipped and raked clean',
    ],
    fromPrice: 380,
    priceUnit: 'per tree',
    quoteOnly: false,
    featured: true,
  },
  {
    id: 'crown-lift',
    trade: 'pruning',
    name: 'Crown lift and clearance',
    summary: 'Raises lower limbs neatly to clear roofs, gutters, driveways, sightlines and sidewalks.',
    includes: [
      'Clearance cuts back to proper branch collars',
      'Roofline, chimney and gutter buffer clearance',
      'Sidewalk and driveway headroom clearance',
      'Complete clean-up and brush chipping',
    ],
    fromPrice: 260,
    priceUnit: 'per tree',
    quoteOnly: false,
    featured: false,
  },
  {
    id: 'crown-reduction',
    trade: 'pruning',
    name: 'Crown reduction',
    summary: 'Carefully reduces overall height or lateral spread back to healthy lateral growth points.',
    includes: [
      'Drop-crotch reduction cuts (never topping)',
      'Balanced weight reduction over structures',
      'Canopy health inspection while aloft',
      'Brush chipping and tidy sweep-down',
    ],
    fromPrice: 520,
    priceUnit: 'per tree',
    quoteOnly: false,
    featured: false,
  },
  {
    id: 'deadwood',
    trade: 'pruning',
    name: 'Deadwood removal',
    summary: 'Clears dead, dying and fractured limbs over 2 inches across before wind knocks them loose.',
    includes: [
      'Removal of dead and cracked branches over 2 in diameter',
      'Inspection of major unions for hidden hangers',
      'Target-zone protection for beds and roofs below',
      'Chipped brush and clean yard finish',
    ],
    fromPrice: 300,
    priceUnit: 'per tree',
    quoteOnly: false,
    featured: false,
  },
  {
    id: 'stump-small',
    trade: 'stump',
    name: 'Stump grinding (under 18 in across)',
    summary: 'Ground 6–8 inches below grade so you can replant grass or beds, with chips left as mulch.',
    includes: [
      'Grinding 6–8 inches below surrounding soil grade',
      'Compact gate-friendly grinder for tight side yards',
      'Chips raked neat into the hole as mulch (haul-out optional)',
    ],
    fromPrice: 140,
    priceUnit: 'per stump',
    quoteOnly: false,
    featured: true,
  },
  {
    id: 'stump-large',
    trade: 'stump',
    name: 'Stump grinding (18 in and over)',
    summary: 'Deep grinding for big conifer and maple stumps, including surface-root chase within 3 feet.',
    includes: [
      'Grinding 8–10 inches below grade for large root flares',
      'Surface-root chase within 3 feet of the trunk',
      'Debris shields set up to protect nearby glass and siding',
      'Mulch mound levelled or hauled away on request',
    ],
    fromPrice: 260,
    priceUnit: 'per stump',
    quoteOnly: false,
    featured: false,
  },
  {
    id: 'risk-assessment',
    trade: 'assessment',
    name: 'Tree risk assessment and written report',
    summary: 'TRAQ-method structural inspection and signed report for homeowners, HOAs and insurers.',
    includes: [
      'On-site inspection by a TRAQ-qualified arborist',
      'Root flare, trunk decay and canopy load evaluation',
      'Plain-English written report with mitigation options',
      'Suitable for HOA boards, city permits and insurers',
    ],
    fromPrice: 195,
    priceUnit: 'per visit',
    quoteOnly: false,
    featured: false,
  },
  {
    id: 'storm-cleanup',
    trade: 'storm',
    name: 'Storm damage clearing',
    summary: 'Stabilising snapped conifers, split leaders and windthrow limbs, triaged by danger.',
    includes: [
      'Hazard assessment around roofs, fences and driveways',
      'Controlled tension cutting and crane or rigging support',
      'Damage photographs and itemised invoice for your insurer',
      'Priority triage via the storm phone line',
    ],
    fromPrice: null,
    priceUnit: 'per tree',
    quoteOnly: true,
    featured: false,
  },
];

/** Format a service's guide price consistently across planks, tags and planner tabs. */
export function formatServicePrice(service: Pick<TreeService, 'fromPrice' | 'priceUnit' | 'quoteOnly'>): string {
  if (service.quoteOnly || service.fromPrice === null) return 'Quote after site visit';
  return `from $${service.fromPrice.toLocaleString('en-US')} ${service.priceUnit}`;
}

export function getServiceById(id: string): TreeService | undefined {
  return services.find(service => service.id === id);
}
