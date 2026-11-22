/**
 * Crew roster and credential patches for Tall Timber Tree Care (fictitious sample crew).
 * Frequent owner edit: add a new crew member or credential here; Home and Crew update automatically.
 */
export type PatchShape = 'shield' | 'round' | 'hex';
export type PatchToken = 'primary' | 'moss' | 'bark' | 'ring' | 'tag';

export interface Credential {
  /** Stable URL-safe unique identifier. */
  id: string;
  /** Short stamped code shown on the embroidered patch. */
  code: string;
  /** Full credential name. */
  name: string;
  /** Issuing body or training standard. */
  issuer: string;
  /** Plain-English explanation of what this qualification means on site. */
  meaning: string;
  /** Embroidered patch outline shape. */
  patchShape: PatchShape;
  /** Design palette token used for the patch fill. */
  patchColour: PatchToken;
}

export interface CrewMember {
  /** Stable URL-safe unique identifier. */
  id: string;
  /** Crew member name (fictitious). */
  name: string;
  /** Role on the crew. */
  role: string;
  /** Credential IDs held by this person (each must exist in `credentials`). */
  credentialIds: readonly string[];
  /** Year they started climbing or working in arboriculture (1990 to current year). */
  climbingSince: number;
  /** Favourite local Pacific Northwest species. */
  favouriteTree: string;
  /** Short bio, at most 200 characters. */
  bio: string;
  /** Accent token for the climbing helmet shell. */
  helmetTone: 'primary' | 'moss' | 'ring' | 'tag';
}

export const credentials: readonly Credential[] = [
  {
    id: 'certified-arborist',
    code: 'ISA-CA',
    name: 'ISA Certified Arborist',
    issuer: 'International Society of Arboriculture',
    meaning:
      'Verified tree biology, pruning and safety knowledge backed by years of field experience and ongoing continuing education.',
    patchShape: 'shield',
    patchColour: 'primary',
  },
  {
    id: 'tree-worker-climber',
    code: 'CTW-CS',
    name: 'ISA Certified Tree Worker / Climber Specialist',
    issuer: 'International Society of Arboriculture',
    meaning:
      'Practical rope-climbing, aerial work-positioning and rigging exam passed under timed field conditions aloft.',
    patchShape: 'round',
    patchColour: 'moss',
  },
  {
    id: 'traq',
    code: 'TRAQ',
    name: 'Tree Risk Assessment Qualified',
    issuer: 'International Society of Arboriculture',
    meaning:
      'Standardised method for inspecting structural defects, soil stability and targets, then writing clear risk reports.',
    patchShape: 'hex',
    patchColour: 'ring',
  },
  {
    id: 'aerial-rescue',
    code: 'RESCUE',
    name: 'Aerial rescue trained',
    issuer: 'Annual crew field drill & TCIA curriculum',
    meaning:
      'Practised every season so any ground or canopy teammate can reach and lower an injured climber safely.',
    patchShape: 'round',
    patchColour: 'bark',
  },
  {
    id: 'chainsaw-safety',
    code: 'SAW-L2',
    name: 'Chainsaw safety and felling level 2',
    issuer: 'PNW arborist sawyer training',
    meaning:
      'Precision directional felling, tension-wood cuts, bore cuts and reactive-force control for heavy timber.',
    patchShape: 'hex',
    patchColour: 'tag',
  },
];

export const crew: readonly CrewMember[] = [
  {
    id: 'maren-holt',
    name: 'Maren Holt',
    role: 'Founder and lead arborist',
    credentialIds: ['certified-arborist', 'traq', 'aerial-rescue'],
    climbingSince: 2006,
    favouriteTree: 'Douglas fir',
    bio: 'Started rigging big firs around Forest Park in 2006 and founded Tall Timber three years later. Still walks every quote site herself.',
    helmetTone: 'primary',
  },
  {
    id: 'dev-okafor',
    name: 'Dev Okafor',
    role: 'Production climber',
    credentialIds: ['tree-worker-climber', 'aerial-rescue', 'chainsaw-safety'],
    climbingSince: 2013,
    favouriteTree: 'Bigleaf maple',
    bio: 'Our go-to climber for tight sectional removals over roofs and greenhouses. Calm on a friction hitch and meticulous with rigging angles.',
    helmetTone: 'moss',
  },
  {
    id: 'rosa-quintero',
    name: 'Rosa Quintero',
    role: 'Consulting arborist',
    credentialIds: ['certified-arborist', 'traq'],
    climbingSince: 2011,
    favouriteTree: 'Oregon white oak',
    bio: 'Leads structural risk reports, HOA canopy plans and preservation pruning. Loves finding a way to keep a mature oak standing safely.',
    helmetTone: 'ring',
  },
  {
    id: 'callum-fitch',
    name: 'Callum Fitch',
    role: 'Ground crew and grinder operator',
    credentialIds: ['chainsaw-safety', 'aerial-rescue'],
    climbingSince: 2019,
    favouriteTree: 'Western red cedar',
    bio: 'Runs the lowering wraps, stump grinders and chipper. Keeps every drop zone calm, organised and spotless before the truck pulls out.',
    helmetTone: 'tag',
  },
];

export function getCredentialById(id: string): Credential | undefined {
  return credentials.find(cred => cred.id === id);
}
