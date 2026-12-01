import type { ReactNode } from 'react';
import { business } from '../content/business';
import { triage } from '../content/storm';
import { EnvelopeIcon, LightningIcon, PhoneIcon, SawIcon } from './art/icons';
import { SiteLink } from './site-link';

type ContentProps = { children: ReactNode };

/* --------------------------------------------------------------------------
   Safety First — Full-bleed hazard-tape panel (shown prominently & in print)
   -------------------------------------------------------------------------- */
function SafetyPanelRoot({ children }: ContentProps) {
  return (
    <section
      aria-labelledby="safety-first-heading"
      className="storm-safety-panel border-y-2 border-bark-deep bg-surface"
    >
      <div className="hazard-tape" aria-hidden="true" />
      <div className="wrap py-10 sm:py-12">{children}</div>
      <div className="hazard-tape" aria-hidden="true" />
    </section>
  );
}

function SafetyPanelHeader({ children }: ContentProps) {
  return (
    <div className="max-w-3xl">
      <p className="font-mono-stamp text-xs font-bold uppercase tracking-[0.18em] text-hivis">
        Immediate danger protocol
      </p>
      <h2 id="safety-first-heading" className="mt-1 font-display text-3xl font-bold text-ink sm:text-4xl">
        {children}
      </h2>
    </div>
  );
}

function SafetyRulesGrid({ children }: ContentProps) {
  return <ol className="mt-7 grid gap-5 md:grid-cols-3">{children}</ol>;
}

function SafetyRuleItem({
  icon,
  title,
  children,
}: {
  icon: 'lightning' | 'phone' | 'saw';
  title: string;
  children: ReactNode;
}) {
  const Icon = icon === 'lightning' ? LightningIcon : icon === 'phone' ? PhoneIcon : SawIcon;
  return (
    <li className="rounded-ui border-2 border-bark-deep bg-surface-raised p-5 shadow-xs">
      <div className="flex items-center gap-3">
        <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-ui border-2 border-art-stroke bg-hivis text-on-hivis shadow-2xs">
          <Icon size={22} />
        </span>
        <h3 className="font-display text-xl font-bold text-ink">{title}</h3>
      </div>
      <p className="mt-3 text-base leading-relaxed text-ink">{children}</p>
    </li>
  );
}

export const StormSafetyPanel = Object.assign(SafetyPanelRoot, {
  Heading: SafetyPanelHeader,
  Rules: SafetyRulesGrid,
  Rule: SafetyRuleItem,
});

/* --------------------------------------------------------------------------
   Triage Ladder — Vertical braided climbing-rope ladder with 4 priority rungs
   -------------------------------------------------------------------------- */
function TriageLadderRoot({ children }: ContentProps) {
  const sorted = [...triage].sort((a, b) => a.priority - b.priority);
  return (
    <section className="wrap py-14 sm:py-16" aria-labelledby="triage-ladder-heading">
      {children}

      <div className="relative mx-auto mt-10 max-w-4xl">
        {/* Two vertical braided kernmantle rope rails */}
        <div
          aria-hidden="true"
          className="braided-rope-v print-hide absolute bottom-4 left-4 top-4 w-3 rounded-full sm:left-8"
        />
        <div
          aria-hidden="true"
          className="braided-rope-v print-hide absolute bottom-4 right-4 top-4 hidden w-3 rounded-full sm:block sm:right-8"
        />

        <ol className="relative space-y-6 pl-10 sm:px-14">
          {sorted.map(tier => (
            <li
              key={tier.id}
              className={`relative rounded-ui border-2 bg-surface-raised p-5 shadow-xs sm:p-6 ${
                tier.priority === 1 ? 'border-hivis' : 'border-bark'
              }`}
            >
              {/* Lashed rope-knot connectors on left and right */}
              <span
                aria-hidden="true"
                className="print-hide absolute -left-3.5 top-8 hidden h-3 w-3 rounded-full border-2 border-art-stroke bg-ring-light sm:block"
              />
              <span
                aria-hidden="true"
                className="print-hide absolute -right-3.5 top-8 hidden h-3 w-3 rounded-full border-2 border-art-stroke bg-ring-light sm:block"
              />

              <div className="flex flex-col gap-4 sm:flex-row sm:items-start">
                <div
                  className={`inline-flex h-14 w-14 shrink-0 items-center justify-center rounded-ui border-2 border-art-stroke font-mono-stamp text-2xl font-bold shadow-2xs ${
                    tier.priority === 1
                      ? 'bg-hivis text-on-hivis'
                      : tier.priority === 2
                        ? 'bg-ring-light text-on-tag'
                        : 'bg-tag text-on-tag'
                  }`}
                >
                  0{tier.priority}
                </div>
                <div className="flex-1">
                  <p className="font-mono-stamp text-xs font-bold uppercase tracking-widest text-muted">
                    Priority {tier.priority}
                  </p>
                  <h3 className="mt-0.5 font-display text-2xl font-bold text-ink">{tier.title}</h3>
                  <p className="mt-2 text-base text-ink">
                    <strong className="font-semibold">Examples:</strong> {tier.examples}
                  </p>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted sm:text-base">
                    <strong className="font-semibold text-ink">While you wait:</strong> {tier.advice}
                  </p>
                </div>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function TriageHeading({ children }: ContentProps) {
  return (
    <div className="max-w-2xl">
      <p className="eyebrow">How we prioritise storm calls</p>
      <h2 id="triage-ladder-heading" className="mt-1 font-display text-3xl font-bold text-ink sm:text-4xl">
        {children}
      </h2>
    </div>
  );
}

function TriageIntro({ children }: ContentProps) {
  return <p className="mt-3 max-w-2xl text-base text-muted sm:text-lg">{children}</p>;
}

export const TriageLadder = Object.assign(TriageLadderRoot, {
  Heading: TriageHeading,
  Intro: TriageIntro,
});

/* --------------------------------------------------------------------------
   What to Tell Us (tree tag checklist) + Insurance Aside
   -------------------------------------------------------------------------- */
function StormChecklistSection({
  checklistHeading,
  items,
  insuranceHeading,
  insuranceNote,
}: {
  checklistHeading: ReactNode;
  items: readonly string[];
  insuranceHeading: ReactNode;
  insuranceNote: ReactNode;
}) {
  return (
    <section className="border-y-2 border-line bg-surface/65 py-14 sm:py-16">
      <div className="wrap grid items-start gap-8 lg:grid-cols-12">
        <div className="tree-tag p-6 sm:p-8 lg:col-span-7">
          <div className="flex items-center gap-3">
            <span aria-hidden="true" className="h-4 w-4 rounded-full border-2 border-art-stroke bg-bg" />
            <p className="font-mono-stamp text-xs font-bold uppercase tracking-widest text-on-tag/80">
              Field dispatch tag
            </p>
          </div>
          <h2 className="mt-3 font-display text-2xl font-bold text-on-tag sm:text-3xl">
            {checklistHeading}
          </h2>
          <ul className="mt-4 space-y-2.5 text-base text-on-tag">
            {items.map((item, idx) => (
              <li key={item} className="flex items-start gap-3">
                <span className="mt-0.5 font-mono-stamp text-sm font-bold">0{idx + 1}.</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <aside
          aria-labelledby="insurance-note-heading"
          className="rounded-ui border-2 border-line border-l-4 border-l-ring bg-surface-raised p-6 lg:col-span-5"
        >
          <p className="eyebrow">Documentation</p>
          <h2 id="insurance-note-heading" className="mt-1 font-display text-2xl font-bold text-ink">
            {insuranceHeading}
          </h2>
          <div className="mt-3 space-y-3 text-base leading-relaxed text-muted">
            {insuranceNote}
          </div>
        </aside>
      </div>
    </section>
  );
}

/* --------------------------------------------------------------------------
   Call Band — Huge storm phone + non-urgent email & Contact enquiry link
   -------------------------------------------------------------------------- */
function StormCallBand({
  heading,
  active,
  note,
  nonUrgentCopy,
}: {
  heading: ReactNode;
  active: boolean;
  note: string;
  nonUrgentCopy: ReactNode;
}) {
  return (
    <section className="wrap py-14 sm:py-16" aria-labelledby="storm-call-band-heading">
      <div className="rounded-ui border-2 border-bark-deep bg-surface p-7 shadow-xs sm:p-10">
        <p className="font-mono-stamp text-xs font-bold uppercase tracking-[0.18em] text-muted">
          {active ? 'Storm line open' : 'Storm line resting'}
        </p>
        <h2 id="storm-call-band-heading" className="mt-2 font-display text-3xl font-bold text-ink sm:text-4xl">
          {heading}
        </h2>
        <p className="mt-2 font-mono-stamp text-base font-bold text-ink">{note}</p>

        {business.phone ? (
          <div className="mt-6">
            <a
              href={business.phoneHref}
              className={
                active
                  ? 'button-hivis px-6 py-4 text-[clamp(1.6rem,5vw,2.8rem)]'
                  : 'button button-quiet px-6 py-4 font-mono-stamp text-[clamp(1.6rem,5vw,2.8rem)]'
              }
            >
              <PhoneIcon size={30} />
              <span>{business.phone}</span>
            </a>
          </div>
        ) : null}

        <div className="mt-7 border-t border-line pt-6 text-base text-muted">
          <p>{nonUrgentCopy}</p>
          <div className="mt-4 flex flex-wrap items-center gap-5">
            <a
              href={`mailto:${business.email}`}
              className="inline-flex items-center gap-2 font-mono-stamp text-sm font-bold text-accent-ink underline wrap-anywhere"
            >
              <EnvelopeIcon size={17} />
              <span>{business.email}</span>
            </a>
            <SiteLink href="/contact/" className="button button-quiet text-sm">
              Send a non-urgent enquiry →
            </SiteLink>
          </div>
        </div>
      </div>
    </section>
  );
}

export { StormChecklistSection, StormCallBand };
