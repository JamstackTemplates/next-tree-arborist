import type { Metadata } from 'next';
import { GutterClimbingLine } from '../components/climbing-rope-reveal';
import {
  ClosingStumpCta,
  CrewPegRail,
  Hero,
  JobProcessTrunk,
  RingsHistorySection,
  ServiceAreaTopo,
  ThreeTrades,
} from '../components/home-sections';
import { StormLineBand } from '../components/storm-banner';
import { business } from '../content/business';
import { stormLine } from '../content/storm';
import { absoluteUrl } from '../lib/paths';
import { businessStructuredData, jsonLd } from '../lib/structured-data';

export const metadata: Metadata = {
  title: `${business.name} — Certified Arborists in North & NW Portland`,
  description: business.introduction,
  alternates: { canonical: absoluteUrl('/') },
};

export default function HomePage() {
  return (
    <div>
      {/* 1. Hero — Asymmetric split with a Douglas fir and sawn round */}
      <Hero
        stormActive={stormLine.active}
        primaryActionLabel="Ask for a quote"
        stormActionLabel="Call the storm line"
        credentials={
          <Hero.Credentials>
            <Hero.CredentialItem label="ISA Certified" detail="Arborist on every climb" />
            <Hero.CredentialItem label="Written Quotes" detail="Free on-site visits" />
            <Hero.CredentialItem label="Fully Insured" detail="Liability &amp; workers’ comp" />
          </Hero.Credentials>
        }
      >
        <Hero.Eyebrow>North &amp; Northwest Portland · Certified Arborists</Hero.Eyebrow>
        <Hero.Heading>
          Big trees, brought <em className="not-italic text-accent-ink">down to size.</em>
        </Hero.Heading>
        <Hero.Introduction>
          Certified arborists for removals, pruning and stump grinding across north and northwest
          Portland. We climb, rig and clean up, and you get a written quote before anyone starts a
          saw.
        </Hero.Introduction>
      </Hero>

      {/* 2. Storm line band — Full-bleed hazard-tape dispatch strip */}
      <StormLineBand state={stormLine} />

      {/* Content sections threaded by the left-gutter climbing rope */}
      <div className="relative">
        <GutterClimbingLine />

        {/* 3. Three trades — Staggered hanging routed park-sign planks */}
        <ThreeTrades>
          <ThreeTrades.Heading eyebrow="Three trades">
            Removals, pruning and stumps — priced clearly from the ground up
          </ThreeTrades.Heading>
          <ThreeTrades.Planks />
        </ThreeTrades>

        {/* 4. Counted in rings — Signature growth-ring history cross-section */}
        <RingsHistorySection>
          <RingsHistorySection.Heading eyebrow="Counted in rings">
            Fifteen winters of firs, maples and Forest Park windstorms
          </RingsHistorySection.Heading>
          <RingsHistorySection.Lead>
            Select or focus any year to highlight its ring on the cross-section — from our first truck
            in St. Johns to today&apos;s four-person climbing crew.
          </RingsHistorySection.Lead>
        </RingsHistorySection>

        {/* 5. Who's on the rope — Climbing helmets & credential patches on a peg rail */}
        <CrewPegRail>
          <CrewPegRail.Header
            eyebrow="Who’s on the rope"
            heading="Certified climbers, never subbed out"
            actionLabel="Meet the crew →"
          />
        </CrewPegRail>

        {/* 6. How a job runs — Vertical fir trunk with four alternating tree tags */}
        <JobProcessTrunk>
          <JobProcessTrunk.Heading eyebrow="How a job runs">
            Four steps from your first note to a raked yard
          </JobProcessTrunk.Heading>
          <JobProcessTrunk.Steps>
            <JobProcessTrunk.Step number="01" title="Send an enquiry" side="left">
              Tell us your street or cross-streets, what kind of tree you have and what you&apos;d
              like done. We reply within one working day.
            </JobProcessTrunk.Step>
            <JobProcessTrunk.Step number="02" title="Free site visit" side="right">
              An arborist visits in person to check target zones, rigging angles, gate access and tree
              health — free anywhere in our service area.
            </JobProcessTrunk.Step>
            <JobProcessTrunk.Step number="03" title="Written quote" side="left">
              You receive a clear written quote listing the scope, clean-up and total price. No saw
              starts until you read it and give the go-ahead.
            </JobProcessTrunk.Step>
            <JobProcessTrunk.Step number="04" title="Climb, cut and clean up" side="right">
              Our crew arrives with rigging gear, chipper and ground mats, completes the cuts safely
              and leaves your driveway and lawn swept clean.
            </JobProcessTrunk.Step>
          </JobProcessTrunk.Steps>
        </JobProcessTrunk>

        {/* 7. Where we climb — Forest Park topo map + yard landmark & office hours */}
        <ServiceAreaTopo>
          <ServiceAreaTopo.Heading eyebrow="Where we climb">
            North Portland, Forest Park slopes and the river corridor
          </ServiceAreaTopo.Heading>
          <ServiceAreaTopo.Lead>
            We keep our yard beneath the St. Johns Bridge so our trucks stay close to the big conifers
            and street maples between St. Johns, Linnton, Nob Hill and Sylvan.
          </ServiceAreaTopo.Lead>
        </ServiceAreaTopo>

        {/* 8. Closing call to action — Low stump on sawdust ground */}
        <ClosingStumpCta>
          <ClosingStumpCta.Heading>
            Got a tree that&apos;s keeping you up at night?
          </ClosingStumpCta.Heading>
          <ClosingStumpCta.Body>
            Send a quick note about the tree and we&apos;ll arrange a free site visit and written
            quote — no guesswork, no pressure.
          </ClosingStumpCta.Body>
          <ClosingStumpCta.Actions primaryLabel="Ask for a quote" />
        </ClosingStumpCta>
      </div>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLd(businessStructuredData()) }}
      />
    </div>
  );
}
