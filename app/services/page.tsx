import type { Metadata } from 'next';
import { PageHead } from '../../components/page-head';
import {
  AssessmentsStormClipboards,
  PricingFieldNotes,
  PruningSection,
  RiggingRemovals,
  StumpGrindingSection,
} from '../../components/services-sections';
import { serviceArea } from '../../content/business';
import { absoluteUrl } from '../../lib/paths';

export const metadata: Metadata = {
  title: 'Services & Guide Prices',
  description: serviceArea
    ? `Tree removals, selective pruning, stump grinding, TRAQ risk assessments and storm clean-up with clear guide prices in ${serviceArea}.`
    : 'Tree removals, selective pruning, stump grinding, TRAQ risk assessments and storm clean-up with clear guide prices.',
  alternates: { canonical: absoluteUrl('/services/') },
};

export default function ServicesPage() {
  return (
    <>
      <PageHead eyebrow="Services & guide prices" title="Removals, pruning and stumps" art="saw">
        <p>
          Honest guide prices for everyday tree work around houses, fences and gardens. Every job
          gets a free site visit and written quote before we climb.
        </p>
      </PageHead>

      <RiggingRemovals>
        <RiggingRemovals.Heading eyebrow="Removals">
          Controlled dismantling, from yard maples to tight-access firs
        </RiggingRemovals.Heading>
        <RiggingRemovals.Lead>
          Whether a tree can be felled into a clear drop zone or needs to be roped down piece by
          piece over a roof, every removal includes brush chipping and clean-up.
        </RiggingRemovals.Lead>
      </RiggingRemovals>

      <PruningSection>
        <PruningSection.Heading eyebrow="Pruning cut planner">
          Four cuts on one tree — pick a tab to see what comes off
        </PruningSection.Heading>
        <PruningSection.Lead>
          We prune to ANSI A300 arborist standards and never top trees. Explore each cut below to
          see which limbs are targeted and what it typically starts at.
        </PruningSection.Lead>
      </PruningSection>

      <StumpGrindingSection
        chipsNote={
          <p>
            <strong>What happens to the chips:</strong> we grind stumps 6–10 inches below soil grade
            and rake the fresh woodchips neatly back into the hollow as garden mulch. Want the mound
            hauled away and topped with clean loam instead? Let us know at the site visit and
            we&apos;ll include haul-out on your written quote.
          </p>
        }
      >
        <StumpGrindingSection.Heading eyebrow="Stump grinding">
          Two size tiers, measured across the widest root flare
        </StumpGrindingSection.Heading>
        <StumpGrindingSection.Lead>
          Our narrow-track grinder fits through standard 36-inch side gates so backyard stumps don&apos;t
          get left behind.
        </StumpGrindingSection.Lead>
      </StumpGrindingSection>

      <AssessmentsStormClipboards>
        <AssessmentsStormClipboards.Heading eyebrow="Reports & emergency clearing">
          Risk assessments and storm damage work orders
        </AssessmentsStormClipboards.Heading>
        <AssessmentsStormClipboards.Lead>
          Need a written health opinion for an HOA or insurer, or dealing with windthrow after a
          gorge storm? Both follow clear written field documentation.
        </AssessmentsStormClipboards.Lead>
      </AssessmentsStormClipboards>

      <PricingFieldNotes>
        <PricingFieldNotes.Notes heading="How pricing works">
          <p>
            Every dollar figure on this page is a real <strong>&ldquo;from&rdquo; guide price</strong>{' '}
            so you can tell right away what ballpark a job sits in. Final pricing depends on tree
            height, canopy weight, targets directly underneath (roofs, power drops, greenhouses) and
            how close we can park the chipper.
          </p>
          <p>
            We visit in person —{' '}
            <strong>
              {serviceArea ? `free within our ${serviceArea} service area` : 'free within our local service area'}
            </strong>{' '}
            — and email a written quote with the exact scope and clean-up plan. Sending a quote
            enquiry never obligates you to go ahead, and no work is arranged until you approve the
            written quote and we agree on a day together.
          </p>
        </PricingFieldNotes.Notes>

        <PricingFieldNotes.PlankCta
          heading="Ready for a straight written quote?"
          actionLabel="Ask for a quote"
        >
          Send us your cross-streets and a sentence about the tree — we&apos;ll reply within one
          working day to arrange your free site visit.
        </PricingFieldNotes.PlankCta>
      </PricingFieldNotes>
    </>
  );
}
