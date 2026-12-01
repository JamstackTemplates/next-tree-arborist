import type { Metadata } from 'next';
import {
  CrewInsuranceBand,
  CrewRosterSection,
  PatchGlossaryBoard,
} from '../../components/crew-sections';
import { PageHead } from '../../components/page-head';
import { business } from '../../content/business';
import { absoluteUrl } from '../../lib/paths';

export const metadata: Metadata = {
  title: 'Crew & Credentials',
  description: `Meet the four-person ${business.name} crew and read what each ISA certification, TRAQ qualification and rescue credential means.`,
  alternates: { canonical: absoluteUrl('/crew/') },
};

export default function CrewPage() {
  return (
    <>
      <PageHead eyebrow="Crew & credentials" title={`Who climbs for ${business.name}`} art="round">
        <p>
          We&apos;re a tight four-person crew, not a franchise or broker. Every climbing job has an
          ISA-certified arborist on site and at least two aerial-rescue-trained crew members on the
          drop zone.
        </p>
      </PageHead>

      <CrewRosterSection />

      <PatchGlossaryBoard
        heading="What the patches mean"
        intro="Tree care has plenty of acronyms. Here is what each credential stitched onto our kit actually covers on your property."
      />

      <CrewInsuranceBand
        heading="Insured for the heavy work, and open with paperwork"
        ctaHeading="Meet us under your tree"
        ctaLabel="Ask for a quote"
      >
        <p>
          {business.name} carries commercial general liability coverage and full workers&apos;
          compensation insurance for every climber and ground worker on your property.
        </p>
        <p>
          Current certificates of insurance are available on request before any saw starts — just ask
          when we send over your written quote.
        </p>
      </CrewInsuranceBand>
    </>
  );
}
