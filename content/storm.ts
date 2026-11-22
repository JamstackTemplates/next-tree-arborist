/**
 * Storm call-out line status and priority triage ladder.
 * Most frequent owner edit: toggle `stormLine.active` during storm season or after high winds,
 * and update `stormLine.note` with current conditions. This is static content — rebuild to publish.
 */
export interface StormLineState {
  /** Switch to true during storm call-outs; false hides the header pill & Home storm button and shows resting copy. */
  active: boolean;
  /** Message displayed while the storm line is active. */
  note: string;
  /** Message displayed when the storm line is resting (active === false). */
  restingNote: string;
}

export interface TriageTier {
  /** Stable URL-safe unique identifier. */
  id: string;
  /** Priority order from 1 (highest) to 4 (lowest), unique. */
  priority: 1 | 2 | 3 | 4;
  /** Short priority tier heading. */
  title: string;
  /** Concrete examples of damage at this tier. */
  examples: string;
  /** Practical guidance for the homeowner while waiting. */
  advice: string;
}

export const stormLine: StormLineState = {
  active: true,
  note: "Storm line open: we're working through calls in order of danger.",
  restingNote: 'Storm line resting: for non-urgent clean-up, send an enquiry.',
};

/** Helper to read the current public storm line notice for either state. */
export function stormLineMessage(state: StormLineState = stormLine): string {
  return state.active ? state.note : state.restingNote;
}

/**
 * Four-rung priority triage ladder.
 * Power-line hazards are intentionally excluded from this ladder: always call your power utility or 911 first.
 */
export const triage: readonly TriageTier[] = [
  {
    id: 'tree-on-structure',
    priority: 1,
    title: 'Tree on a structure',
    examples: 'A trunk or heavy limb resting on a house, roof, car or occupied outbuilding.',
    advice: 'Keep everyone out of rooms beneath the impact zone. Do not pull limbs off the roof yourself.',
  },
  {
    id: 'blocked-access',
    priority: 2,
    title: 'Blocked access',
    examples: 'A fallen tree sealing off a driveway, private lane or the only exit from the property.',
    advice: 'Let us know if anyone inside needs medical access so we can move your call to the front of the tier.',
  },
  {
    id: 'hanging-limbs',
    priority: 3,
    title: 'Hanging limbs and split leaders',
    examples: 'Snapped branches hung up in the canopy or a split trunk leaning over a walkway, deck or roof.',
    advice: 'Rope off or stay clear of the area underneath, especially while gusts are still blowing.',
  },
  {
    id: 'down-in-yard',
    priority: 4,
    title: 'Down in the yard',
    examples: 'A tree or limb already on the ground in the lawn or garden with no immediate hazard.',
    advice: 'Safe to wait until emergency calls are cleared. You can leave a message or send a non-urgent enquiry.',
  },
];
