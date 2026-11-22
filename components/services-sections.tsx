import type { ReactNode } from 'react';
import { pruningCuts } from '../content/pruning-cuts';
import { formatServicePrice, getServiceById, services } from '../content/services';
import { ChipperIcon, LightningIcon, RopeIcon } from './art/icons';
import { HalfGroundStumpArt, RopeDivider } from './art/scenes';
import { PruningCutPlanner, type ResolvedPruningCut } from './pruning-planner';
import { SiteLink } from './site-link';

type ContentProps = { children: ReactNode };

/* --------------------------------------------------------------------------
   Removals (#removals) — Three-row rope-and-pulley rigging chart
   -------------------------------------------------------------------------- */
function RiggingRemovalsRoot({ children }: ContentProps) {
  const removals = services.filter(s => s.trade === 'removal');
  return (
    <section id="removals" className="wrap py-14 sm:py-16" aria-labelledby="removals-heading">
      {children}
      <div className="relative mt-10 space-y-6">
        {/* Vertical braided rigging line running through pulley sheaves */}
        <div
          aria-hidden="true"
          className="braided-rope-v print-hide absolute bottom-8 left-7 top-8 hidden w-2.5 rounded-full sm:block"
        />

        {removals.map((service, idx) => (
          <article
            key={service.id}
            className="relative grid gap-5 rounded-ui border-2 border-bark bg-surface p-5 shadow-xs sm:grid-cols-12 sm:p-6 sm:pl-16"
          >
            {/* Pulley sheave block marker on the rigging line */}
            <span
              aria-hidden="true"
              className="print-hide absolute left-2.5 top-7 z-10 hidden h-11 w-11 items-center justify-center rounded-full border-2 border-art-stroke bg-tag font-mono-stamp text-xs font-bold text-on-tag shadow-xs sm:inline-flex"
            >
              R{idx + 1}
            </span>

            {/* Timber rigging block: name & guide price */}
            <div className="routed-plank flex flex-col justify-between p-5 sm:col-span-5">
              <div>
                <p className="font-mono-stamp text-xs font-bold uppercase tracking-widest text-ring-light">
                  Removal 0{idx + 1}
                </p>
                <h3 className="mt-1 font-display text-2xl font-bold text-on-bark">{service.name}</h3>
                <p className="mt-2 text-sm leading-relaxed text-on-bark/92">{service.summary}</p>
              </div>
              <p className="mt-4 border-t border-ring/30 pt-3 font-mono-stamp text-base font-bold text-ring-light">
                {formatServicePrice(service)}
              </p>
            </div>

            {/* Includes checklist beside the rigging block */}
            <div className="flex flex-col justify-center rounded-ui border border-line bg-surface-raised/85 p-5 sm:col-span-7">
              <p className="font-mono-stamp text-xs font-bold uppercase tracking-widest text-muted">
                Included in the job
              </p>
              <ul className="mt-3 space-y-2.5 text-sm text-ink sm:text-base">
                {service.includes.map(line => (
                  <li key={line} className="flex items-start gap-2.5">
                    <span aria-hidden="true" className="mt-2 h-2 w-2 shrink-0 rounded-full bg-primary" />
                    <span>{line}</span>
                  </li>
                ))}
              </ul>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

function SectionHeading({
  id,
  eyebrow,
  children,
}: {
  id: string;
  eyebrow: string;
  children: ReactNode;
}) {
  return (
    <div>
      <RopeDivider className="mb-3" />
      <p className="eyebrow">{eyebrow}</p>
      <h2 id={id} className="mt-1 font-display text-[clamp(1.85rem,3.6vw,2.75rem)] font-bold text-ink">
        {children}
      </h2>
    </div>
  );
}

function SectionLead({ children }: ContentProps) {
  return <p className="mt-3 max-w-2xl text-base text-muted sm:text-lg">{children}</p>;
}

export const RiggingRemovals = Object.assign(RiggingRemovalsRoot, {
  Heading: ({ eyebrow, children }: { eyebrow: string; children: ReactNode }) => (
    <SectionHeading id="removals-heading" eyebrow={eyebrow}>{children}</SectionHeading>
  ),
  Lead: SectionLead,
});

/* --------------------------------------------------------------------------
   Pruning Cut Planner & Aluminium Price Tag Strip (#pruning)
   -------------------------------------------------------------------------- */
function PruningSectionRoot({ children }: ContentProps) {
  const pruningServices = services.filter(s => s.trade === 'pruning');
  const resolvedCuts: ResolvedPruningCut[] = pruningCuts
    .map(cut => {
      const service = getServiceById(cut.serviceId);
      return service ? { ...cut, service } : null;
    })
    .filter((entry): entry is ResolvedPruningCut => Boolean(entry));

  return (
    <section id="pruning" className="border-y-2 border-line bg-surface/65 py-14 sm:py-16" aria-labelledby="pruning-heading">
      <div className="wrap">
        {children}
        <PruningCutPlanner cuts={resolvedCuts} />

        {/* Stamped aluminium price tag strip nailed onto a horizontal cedar plank */}
        <div className="mt-14">
          <h3 className="font-display text-2xl font-bold text-ink">Pruning guide prices</h3>
          <div className="routed-plank mt-4 p-5 sm:p-6">
            <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {pruningServices.map((service, idx) => (
                <li key={service.id} className="tree-tag flex flex-col justify-between p-4">
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span aria-hidden="true" className="h-3 w-3 rounded-full border-2 border-art-stroke bg-bark" />
                      <span className="font-mono-stamp text-xs font-bold uppercase text-on-tag/80">
                        PR-0{idx + 1}
                      </span>
                    </div>
                    <h4 className="mt-2 font-display text-lg font-bold text-on-tag">{service.name}</h4>
                    <p className="mt-1.5 text-sm leading-snug text-on-tag/92">{service.summary}</p>
                  </div>
                  <p className="mt-4 border-t border-art-stroke/20 pt-2 font-mono-stamp text-sm font-bold text-on-tag">
                    {formatServicePrice(service)}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

export const PruningSection = Object.assign(PruningSectionRoot, {
  Heading: ({ eyebrow, children }: { eyebrow: string; children: ReactNode }) => (
    <SectionHeading id="pruning-heading" eyebrow={eyebrow}>{children}</SectionHeading>
  ),
  Lead: SectionLead,
});

/* --------------------------------------------------------------------------
   Stump Grinding (#stumps) — Half-ground round + stamped steel diameter ruler
   -------------------------------------------------------------------------- */
function StumpGrindingRoot({ children, chipsNote }: { children: ReactNode; chipsNote: ReactNode }) {
  const stumps = services.filter(s => s.trade === 'stump');
  const rulerMarks = ['0"', '6"', '12"', '18"', '24"', '30"'];

  return (
    <section id="stumps" className="wrap py-14 sm:py-16" aria-labelledby="stumps-heading">
      {children}
      <div className="mt-8 grid items-center gap-10 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <HalfGroundStumpArt />
        </div>

        <div className="lg:col-span-7">
          {/* Stamped steel ruler-style size scale */}
          <div className="rounded-ui border-2 border-bark bg-surface p-5 shadow-xs sm:p-6">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b-2 border-art-stroke pb-2 font-mono-stamp text-xs font-bold uppercase tracking-widest text-muted">
              <span>Stump diameter ruler</span>
              <span>Measured across widest flare</span>
            </div>

            {/* Stamped inch ticks & scale labels */}
            <div aria-hidden="true" className="pt-2">
              <div className="flex items-end justify-between">
                {Array.from({ length: 31 }, (_, i) => (
                  <span
                    key={i}
                    className={`w-0.5 ${
                      i === 18
                        ? 'h-6 bg-primary'
                        : i % 6 === 0
                          ? 'h-5 bg-ink'
                          : i % 3 === 0
                            ? 'h-3.5 bg-ink/75'
                            : 'h-2 bg-ink/45'
                    }`}
                  />
                ))}
              </div>
              <div className="mt-1 flex justify-between font-mono-stamp text-[0.7rem] font-bold text-muted">
                {rulerMarks.map(mark => (
                  <span key={mark} className={mark === '18"' ? 'text-accent-ink' : undefined}>
                    {mark}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              {stumps.map(service => (
                <div key={service.id} className="rounded-ui border-2 border-art-stroke bg-surface-raised p-5">
                  <p className="font-mono-stamp text-xs font-bold uppercase tracking-wider text-accent-ink">
                    {service.id === 'stump-small' ? '0 – 17 in across' : '18 in and over'}
                  </p>
                  <p className="mt-2 font-mono-stamp text-3xl font-bold text-ink">
                    {service.fromPrice ? `$${service.fromPrice}` : 'Quote'}
                  </p>
                  <p className="font-mono-stamp text-xs font-bold uppercase tracking-wider text-muted">
                    from · {service.priceUnit}
                  </p>
                  <h3 className="mt-2 font-display text-lg font-bold text-ink">{service.name}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted">{service.summary}</p>
                </div>
              ))}
            </div>

            <div className="mt-5 flex items-start gap-3 rounded-ui border border-line bg-surface-raised/90 p-4 text-sm text-ink">
              <ChipperIcon size={22} className="mt-0.5 shrink-0 text-accent-ink" />
              <div>{chipsNote}</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export const StumpGrindingSection = Object.assign(StumpGrindingRoot, {
  Heading: ({ eyebrow, children }: { eyebrow: string; children: ReactNode }) => (
    <SectionHeading id="stumps-heading" eyebrow={eyebrow}>{children}</SectionHeading>
  ),
  Lead: SectionLead,
});

/* --------------------------------------------------------------------------
   Assessments & Storm Clean-up — Two side-by-side clipped field reports
   -------------------------------------------------------------------------- */
function AssessmentsStormRoot({ children }: ContentProps) {
  const assessment = getServiceById('risk-assessment');
  const storm = getServiceById('storm-cleanup');

  return (
    <section className="border-y-2 border-line bg-surface/65 py-14 sm:py-16" aria-labelledby="assessments-heading">
      <div className="wrap">
        {children}
        <div className="mt-11 grid gap-10 md:grid-cols-2">
          {/* Left clipboard: TRAQ assessment report */}
          {assessment ? (
            <article className="clipboard-sheet p-6 pt-8">
              <div
                aria-hidden="true"
                className="clipboard-clasp print-hide mx-auto -mt-12 mb-4 h-9 w-36 font-mono-stamp text-[0.68rem] font-bold uppercase tracking-wider"
              >
                <span className="h-2 w-2 rounded-full border border-art-stroke bg-bg" />
                <span>TRAQ FORM</span>
                <span className="h-2 w-2 rounded-full border border-art-stroke bg-bg" />
              </div>
              <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-line pb-3">
                <h3 className="font-display text-2xl font-bold text-ink">{assessment.name}</h3>
                <span className="font-mono-stamp text-sm font-bold text-accent-ink">
                  {formatServicePrice(assessment)}
                </span>
              </div>
              <p className="mt-3 text-base text-muted">{assessment.summary}</p>
              <ul className="mt-4 space-y-2 border-t border-dashed border-line pt-4 text-sm text-ink">
                {assessment.includes.map(item => (
                  <li key={item} className="flex items-start gap-2">
                    <RopeIcon size={16} className="mt-0.5 shrink-0 text-moss" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-6">
                <SiteLink href="/contact/" className="button text-sm">
                  Request a risk assessment
                </SiteLink>
              </div>
            </article>
          ) : null}

          {/* Right clipboard: Storm work order */}
          {storm ? (
            <article className="clipboard-sheet p-6 pt-8">
              <div
                aria-hidden="true"
                className="print-hide mx-auto -mt-12 mb-4 flex h-9 w-40 items-center justify-center gap-1.5 rounded-t-md border-2 border-bark-deep bg-hivis font-mono-stamp text-[0.68rem] font-bold uppercase tracking-wider text-on-hivis shadow-xs"
              >
                <LightningIcon size={13} />
                <span>STORM TRIAGE</span>
              </div>
              <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-line pb-3">
                <h3 className="font-display text-2xl font-bold text-ink">{storm.name}</h3>
                <span className="font-mono-stamp text-sm font-bold text-muted">
                  {formatServicePrice(storm)}
                </span>
              </div>
              <p className="mt-3 text-base text-muted">{storm.summary}</p>
              <ul className="mt-4 space-y-2 border-t border-dashed border-line pt-4 text-sm text-ink">
                {storm.includes.map(item => (
                  <li key={item} className="flex items-start gap-2">
                    <LightningIcon size={16} className="mt-0.5 shrink-0 text-hivis" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-6">
                <SiteLink href="/storm/" className="button-hivis text-sm">
                  Go to the storm line &amp; triage →
                </SiteLink>
              </div>
            </article>
          ) : null}
        </div>
      </div>
    </section>
  );
}

export const AssessmentsStormClipboards = Object.assign(AssessmentsStormRoot, {
  Heading: ({ eyebrow, children }: { eyebrow: string; children: ReactNode }) => (
    <SectionHeading id="assessments-heading" eyebrow={eyebrow}>{children}</SectionHeading>
  ),
  Lead: SectionLead,
});

/* --------------------------------------------------------------------------
   How Pricing Works (narrow field-notes) + Plank CTA
   -------------------------------------------------------------------------- */
function PricingFieldNotesRoot({ children }: ContentProps) {
  return (
    <section className="wrap py-14 sm:py-16" aria-labelledby="pricing-notes-heading">
      {children}
    </section>
  );
}

function PricingFieldNotesBlock({ heading, children }: { heading: ReactNode; children: ReactNode }) {
  return (
    <div className="mx-auto max-w-2xl border-l-4 border-ring pl-6">
      <p className="eyebrow">Field notes</p>
      <h2 id="pricing-notes-heading" className="mt-1 font-display text-3xl font-bold text-ink">
        {heading}
      </h2>
      <div className="mt-4 space-y-3 text-base leading-relaxed text-muted sm:text-lg">
        {children}
      </div>
    </div>
  );
}

function PricingPlankCta({ heading, actionLabel, children }: { heading: ReactNode; actionLabel: string; children: ReactNode }) {
  return (
    <div className="routed-plank mt-12 flex flex-col gap-5 p-7 sm:flex-row sm:items-center sm:justify-between sm:p-9">
      <div>
        <h3 className="routed-heading text-2xl sm:text-3xl">{heading}</h3>
        <p className="mt-2 max-w-xl text-base text-on-bark/92">{children}</p>
      </div>
      <SiteLink href="/contact/" className="button shrink-0 border-ring">
        {actionLabel}
      </SiteLink>
    </div>
  );
}

export const PricingFieldNotes = Object.assign(PricingFieldNotesRoot, {
  Notes: PricingFieldNotesBlock,
  PlankCta: PricingPlankCta,
});
