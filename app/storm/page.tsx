import type { Metadata } from 'next';
import { PageHead } from '../../components/page-head';
import {
  StormCallBand,
  StormChecklistSection,
  StormSafetyPanel,
  TriageLadder,
} from '../../components/storm-sections';
import { serviceArea } from '../../content/business';
import { stormLine, stormLineMessage } from '../../content/storm';
import { absoluteUrl } from '../../lib/paths';

export const metadata: Metadata = {
  title: 'Storm Line & Triage',
  description: serviceArea
    ? `What to do when a tree or heavy limb comes down in ${serviceArea}: power-line safety rules, priority triage ladder and storm call-out phone.`
    : 'What to do when a tree or heavy limb comes down: power-line safety rules, priority triage ladder and storm call-out phone.',
  alternates: { canonical: absoluteUrl('/storm/') },
};

const CALL_CHECKLIST = [
  'Your street address and the nearest cross-streets',
  'Whether any overhead power line, service drop or pole is touching or near the tree',
  'Whether the tree is resting on a house, car, roof or blocking your only driveway out',
  'Rough size of the trunk or fallen limb and whether it is still hung up in the canopy',
  'The best phone number to reach you back on if we are in a saw or climbing',
] as const;

export default function StormPage() {
  const statusCopy = stormLineMessage(stormLine);

  return (
    <>
      <PageHead
        eyebrow="Storm call-outs"
        title="Storm line & emergency triage"
        art="storm-scene"
        badge={
          <span
            className={`inline-flex items-center gap-2 rounded-ui border-2 border-ink px-3.5 py-1.5 font-mono-stamp text-xs font-bold uppercase tracking-wider ${
              stormLine.active
                ? 'bg-hivis text-on-hivis'
                : 'bg-tag text-on-tag'
            }`}
          >
            <span>{statusCopy}</span>
          </span>
        }
      >
        <p>
          When high winds or freezing rain bring a fir or maple down, we work through calls in order
          of danger — starting with occupied structures and blocked exits.
        </p>
      </PageHead>

      {/* Safety first — prominent on mobile and preserved in print */}
      <StormSafetyPanel>
        <StormSafetyPanel.Heading>Safety first — before you call anyone</StormSafetyPanel.Heading>
        <StormSafetyPanel.Rules>
          <StormSafetyPanel.Rule icon="lightning" title="Stay away from power lines">
            Keep at least 35 feet back from any downed wire, sagging drop line or tree resting on
            lines. Treat every line — and wet fences or puddles touching it — as live.
          </StormSafetyPanel.Rule>
          <StormSafetyPanel.Rule icon="phone" title="Call your utility or 911 first">
            For downed or sparking power lines, call your power utility immediately. If anyone is
            hurt or trapped, call 911 first. Tree crews cannot work near energised lines until the
            utility clears them.
          </StormSafetyPanel.Rule>
          <StormSafetyPanel.Rule icon="saw" title="Don’t climb or cut under tension">
            Fallen trunks and bent limbs store huge spring tension. Stay out from underneath hangers
            and leave saw cuts to equipped climbers once the wind drops.
          </StormSafetyPanel.Rule>
        </StormSafetyPanel.Rules>
      </StormSafetyPanel>

      {/* Four-rung priority triage ladder */}
      <TriageLadder>
        <TriageLadder.Heading>Triage ladder: four priority tiers</TriageLadder.Heading>
        <TriageLadder.Intro>
          Power-line hazards are outside this ladder — always call your power utility or 911 first.
          For everything else, we dispatch in the order below.
        </TriageLadder.Intro>
      </TriageLadder>

      {/* What to tell us checklist + insurance note */}
      <StormChecklistSection
        checklistHeading="What to tell us when you call"
        items={CALL_CHECKLIST}
        insuranceHeading="A straight note on insurance"
        insuranceNote={
          <>
            <p>
              When a storm tree hits a roof, fence or garage, we photograph the damage before cutting
              and give you a clear itemised written invoice for your insurer.
            </p>
            <p>
              We work directly for you and can&apos;t promise what your policy will reimburse — check
              with your adjuster if you need pre-approval for non-hazard yard clean-up.
            </p>
          </>
        }
      />

      {/* Huge storm call band + non-urgent enquiry path */}
      <StormCallBand
        heading="Call the storm line directly"
        active={stormLine.active}
        note={statusCopy}
        nonUrgentCopy={
          <>
            <strong>Don&apos;t use the contact form for urgent storm emergencies</strong> — the
            website form is for non-urgent quote enquiries only and is answered during regular
            office hours. For non-urgent yard clean-up, email us or send an enquiry below.
          </>
        }
      />
    </>
  );
}
