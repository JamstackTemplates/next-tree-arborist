import type { CSSProperties, ReactNode } from 'react';
import { business, useDemoAreas } from '../content/business';
import { crew, getCredentialById, type Credential } from '../content/crew';
import { history } from '../content/history';
import { formatServicePrice, services, type ServiceTrade } from '../content/services';
import { stormLine } from '../content/storm';
import { asset } from '../lib/paths';
import { serviceAreaVisual } from './arborist-details';
import { ClimbingHelmet } from './art/credential-patch';
import { ClockIcon, EnvelopeIcon, LeafIcon, LightningIcon, PhoneIcon, SawIcon, StumpIcon } from './art/icons';
import { StumpGroundArt } from './art/scenes';
import { RopeClippedHeading } from './climbing-rope-reveal';
import { HistoryRings } from './history-rings';
import { OpenBadge } from './open-badge';
import { SiteLink } from './site-link';
import { TimeZoneNote } from './time-zone-note';

type ContentProps = { children: ReactNode };

/* --------------------------------------------------------------------------
   1. Hero — Asymmetric Pacific Northwest WPA clearing split
   -------------------------------------------------------------------------- */
function HeroRoot({
  children,
  stormActive = stormLine.active,
  primaryActionLabel = 'Ask for a quote',
  stormActionLabel,
  credentials,
}: {
  children: ReactNode;
  stormActive?: boolean;
  primaryActionLabel?: string;
  stormActionLabel?: string;
  credentials?: ReactNode;
}) {
  return (
    <section className="hero-canopy-stage relative z-20 overflow-hidden border-b border-line pb-8 pt-5 sm:pb-12 sm:pt-8 lg:pb-12 lg:pt-9">
      {/* Subtle topographic elevation sweep uniting the hero text & fir canopy */}
      <svg
        viewBox="0 0 1200 540"
        preserveAspectRatio="none"
        className="print-hide pointer-events-none absolute inset-0 h-full w-full opacity-25"
        aria-hidden="true"
        focusable="false"
      >
        <g fill="none" stroke="var(--ring)" strokeWidth="1.2">
          <path d="M-40 390 C180 340, 390 365, 620 430 C830 488, 1020 465, 1240 410" />
          <path d="M-40 445 C190 400, 410 422, 640 478 C860 530, 1040 508, 1240 460" />
          <path d="M-40 120 C160 72, 340 62, 540 108" strokeDasharray="6 8" opacity="0.55" />
        </g>
      </svg>

      <div className="wrap relative">
        <div className="grid items-center gap-6 lg:grid-cols-12 lg:grid-rows-[1fr_auto_auto_1fr] lg:gap-x-8 lg:gap-y-0">
          <div className="relative z-10 lg:col-span-7 lg:col-start-1 lg:row-start-2">
            {children}

            <div className="mt-5 flex flex-wrap items-center gap-3 sm:mt-6">
              <SiteLink href="/contact/" className="button w-full text-base sm:w-auto sm:text-lg">
                {primaryActionLabel}
              </SiteLink>
              {stormActive && stormActionLabel ? (
                business.phone ? (
                  <a href={business.phoneHref} className="button-hivis w-full text-sm sm:w-auto sm:text-base">
                    <LightningIcon size={17} />
                    <span>
                      {stormActionLabel}: {business.phone}
                    </span>
                  </a>
                ) : null
              ) : null}
            </div>
          </div>

          <div
            role="img"
            aria-label="An arborist on a rope beside a towering Douglas fir, with a freshly sawn timber round in the foreground."
            className="hero-art print-hide mx-auto aspect-square w-full max-w-[360px] sm:max-w-md lg:col-span-5 lg:col-start-8 lg:row-span-4 lg:row-start-1 lg:max-w-none"
            style={{
              '--hero-art-light': `url(${asset('/tree-light.webp')})`,
              '--hero-art-dark': `url(${asset('/tree-dark.webp')})`,
            } as CSSProperties}
          />

          {credentials ? <div className="lg:col-span-7 lg:col-start-1 lg:row-start-3">{credentials}</div> : null}
        </div>
      </div>
    </section>
  );
}

function HeroEyebrow({ children }: ContentProps) {
  return (
    <p className="inline-flex items-center gap-2 rounded-ui border border-line bg-surface-raised/90 px-2.5 py-1 font-mono-stamp text-[0.65rem] font-bold uppercase tracking-[0.11em] text-accent-ink shadow-2xs sm:px-3 sm:text-xs sm:tracking-[0.15em]">
      <span aria-hidden="true" className="h-2 w-2 shrink-0 rounded-full bg-moss" />
      <span>{children}</span>
    </p>
  );
}

/** Split a headline so the closing sentence or half is highlighted in the accent colour. */
export function renderAccentHeadline(text: string): ReactNode {
  const trimmed = text.trim();
  if (!trimmed) return null;
  const sentences = trimmed.match(/[^.!?]+[.!?]*/g)?.map(s => s.trim()).filter(Boolean) ?? [];
  if (sentences.length > 1) {
    const lead = sentences.slice(0, -1).join(' ');
    const tail = sentences.at(-1)!;
    return (
      <>
        {lead}{' '}
        <em className="not-italic text-accent-ink">{tail}</em>
      </>
    );
  }
  const words = trimmed.split(/\s+/);
  if (words.length <= 1) return trimmed;
  const splitAt = Math.ceil(words.length / 2);
  return (
    <>
      {words.slice(0, splitAt).join(' ')}{' '}
      <em className="not-italic text-accent-ink">{words.slice(splitAt).join(' ')}</em>
    </>
  );
}

function HeroHeading({ children }: ContentProps) {
  return (
    <h1 className="mt-3 max-w-[13ch] font-display text-[clamp(2.4rem,8.4vw,4.75rem)] font-bold leading-[1.0] tracking-tight text-ink sm:mt-4 sm:max-w-[14ch]">
      {children}
    </h1>
  );
}

function HeroIntroduction({ children }: ContentProps) {
  return (
    <p className="mt-3 max-w-xl text-base leading-snug text-muted sm:mt-4 sm:text-[1.18rem] sm:leading-relaxed">
      {children}
    </p>
  );
}

function HeroPrimaryAction({ children }: ContentProps) {
  return (
    <div className="mt-4 flex flex-wrap items-center gap-3 sm:mt-5">
      <SiteLink href="/contact/" className="button w-full text-base sm:w-auto sm:text-lg">
        {children}
      </SiteLink>
    </div>
  );
}

function HeroCredentials({ children }: ContentProps) {
  return (
    <dl className="grid max-w-xl grid-cols-1 gap-2.5 border-t border-line pt-4 sm:grid-cols-3 sm:gap-4 lg:mt-6">
      {children}
    </dl>
  );
}

function HeroCredentialItem({ label, detail }: { label: ReactNode; detail: ReactNode }) {
  return (
    <div className="flex items-start gap-2.5">
      <span
        aria-hidden="true"
        className="mt-1.5 h-2 w-2 shrink-0 rounded-full border border-art-stroke bg-ring"
      />
      <div>
        <dt className="font-mono-stamp text-xs font-bold uppercase tracking-wider text-ink">
          {label}
        </dt>
        <dd className="text-xs leading-snug text-muted">{detail}</dd>
      </div>
    </div>
  );
}

export const Hero = Object.assign(HeroRoot, {
  Eyebrow: HeroEyebrow,
  Heading: HeroHeading,
  Introduction: HeroIntroduction,
  PrimaryAction: HeroPrimaryAction,
  Credentials: HeroCredentials,
  CredentialItem: HeroCredentialItem,
});

/* --------------------------------------------------------------------------
   3. Three Trades — Staggered hanging routed planks from a Douglas fir limb
   -------------------------------------------------------------------------- */
const TRADE_META: Record<
  Extract<ServiceTrade, 'removal' | 'pruning' | 'stump'>,
  { label: string; anchor: string; links: number; widthClass: string; tilt: string }
> = {
  removal: {
    label: 'Removals',
    anchor: '/services/#removals',
    links: 3,
    widthClass: 'md:w-[96%]',
    tilt: 'md:-rotate-[0.7deg]',
  },
  pruning: {
    label: 'Pruning',
    anchor: '/services/#pruning',
    links: 5,
    widthClass: 'md:w-[100%]',
    tilt: 'md:rotate-[0.6deg]',
  },
  stump: {
    label: 'Stump grinding',
    anchor: '/services/#stumps',
    links: 4,
    widthClass: 'md:w-[92%]',
    tilt: 'md:-rotate-[0.5deg]',
  },
};

function ForgedChain({ links }: { links: number }) {
  const height = links * 11 + 8;
  return (
    <svg
      viewBox={`0 0 14 ${height}`}
      style={{ height: `${height}px` }}
      className="w-3.5 text-art-stroke"
      aria-hidden="true"
      focusable="false"
    >
      {Array.from({ length: links }, (_, i) => (
        <rect
          key={i}
          x={i % 2 === 0 ? 3 : 4.5}
          y={2 + i * 11}
          width={i % 2 === 0 ? 8 : 5}
          height={13}
          rx={3.5}
          fill={i % 2 === 0 ? 'var(--tag)' : 'var(--ring)'}
          stroke="currentColor"
          strokeWidth="1.6"
        />
      ))}
    </svg>
  );
}

function TradeEmblem({ trade }: { trade: 'removal' | 'pruning' | 'stump' }) {
  if (trade === 'removal') return <SawIcon size={20} className="text-ring-light" />;
  if (trade === 'pruning') return <LeafIcon size={20} className="text-ring-light" />;
  return <StumpIcon size={20} className="text-ring-light" />;
}

function ThreeTradesRoot({ children }: ContentProps) {
  return (
    <section className="wrap py-16 sm:py-20 xl:pl-12" aria-labelledby="three-trades-heading">
      {children}
    </section>
  );
}

function ThreeTradesHeading({ eyebrow, children }: { eyebrow: string; children: ReactNode }) {
  return (
    <RopeClippedHeading eyebrow={eyebrow} id="three-trades-heading">
      {children}
    </RopeClippedHeading>
  );
}

function ThreeTradesPlanks() {
  const featuredOrder: Extract<ServiceTrade, 'removal' | 'pruning' | 'stump'>[] = [
    'removal',
    'pruning',
    'stump',
  ];
  const featured = featuredOrder
    .map(trade => services.find(s => s.featured && s.trade === trade))
    .filter((s): s is NonNullable<typeof s> => Boolean(s));

  return (
    <div className="mt-10">
      {/* Organic Douglas fir limb with needle sprigs & cones spanning across the section */}
      <svg
        viewBox="0 0 1000 68"
        preserveAspectRatio="none"
        className="print-hide hidden h-16 w-full text-art-stroke md:block"
        aria-hidden="true"
        focusable="false"
      >
        {/* Needle clusters behind the limb */}
        <g stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round">
          <path d="M96 32 C110 10, 146 8, 174 26 C146 28, 118 32, 96 32 Z" fill="var(--primary)" />
          <path d="M430 34 C448 8, 492 6, 522 28 C490 30, 456 34, 430 34 Z" fill="var(--moss)" />
          <path d="M788 30 C810 8, 854 8, 886 24 C854 28, 818 32, 788 30 Z" fill="var(--primary)" />
        </g>
        {/* Main gnarled cedar/fir bough */}
        <path
          d="M0 32 C145 20, 325 40, 515 28 C705 16, 865 34, 1000 22 L1000 36 C865 46, 705 32, 515 44 C325 56, 145 36, 0 48 Z"
          fill="var(--bark)"
          stroke="currentColor"
          strokeWidth="2.3"
          strokeLinejoin="round"
        />
        <path
          d="M30 40 C190 31, 355 46, 530 36 C710 25, 860 39, 980 30"
          fill="none"
          stroke="var(--ring)"
          strokeWidth="1.3"
          opacity="0.45"
        />
        {/* Hanging fir cones */}
        <g fill="var(--bark-deep)" stroke="currentColor" strokeWidth="1.4">
          <ellipse cx="144" cy="48" rx="4.5" ry="7.5" transform="rotate(8 144 48)" />
          <ellipse cx="486" cy="50" rx="4.5" ry="7.5" transform="rotate(-6 486 50)" />
          <ellipse cx="842" cy="46" rx="4.5" ry="7.5" transform="rotate(5 842 46)" />
        </g>
      </svg>

      {/* Staggered hanging routed cedar planks */}
      <div className="grid items-start gap-6 md:-mt-3 md:grid-cols-12 md:gap-7">
        {featured.map((service, idx) => {
          const tradeKey = service.trade as 'removal' | 'pruning' | 'stump';
          const meta = TRADE_META[tradeKey];
          return (
            <div key={service.id} className="flex flex-col items-center md:col-span-4">
              {/* Forged iron chains */}
              <div
                aria-hidden="true"
                className="print-hide hidden w-3/4 justify-between md:flex"
              >
                <ForgedChain links={meta.links} />
                <ForgedChain links={meta.links} />
              </div>

              <SiteLink
                href={meta.anchor}
                className={`routed-plank routed-plank-interactive group block w-full ${meta.widthClass} ${meta.tilt} p-6 pt-7 no-underline`}
              >
                {/* Two hammered eye-bolts */}
                <span aria-hidden="true" className="print-hide absolute left-6 top-3 h-3 w-3 rounded-full border-2 border-art-stroke bg-ring-light shadow-2xs" />
                <span aria-hidden="true" className="print-hide absolute right-6 top-3 h-3 w-3 rounded-full border-2 border-art-stroke bg-ring-light shadow-2xs" />

                <div className="mt-2 flex items-center justify-between gap-2">
                  <p className="font-mono-stamp text-xs font-bold uppercase tracking-[0.16em] text-ring-light">
                    Trade 0{idx + 1}
                  </p>
                  <span
                    aria-hidden="true"
                    className="inline-flex h-8 w-8 items-center justify-center rounded-ui border border-ring/40 bg-bark-deep/65"
                  >
                    <TradeEmblem trade={tradeKey} />
                  </span>
                </div>

                <h3 className="routed-heading mt-2 text-2xl group-hover:underline">
                  {meta.label}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-on-bark/92 sm:text-base">
                  {service.summary}
                </p>
                <div className="mt-5 flex items-center justify-between gap-2 border-t border-ring/30 pt-3.5">
                  <span className="rounded-ui border border-ring/40 bg-bark-deep/65 px-2.5 py-1 font-mono-stamp text-xs font-bold text-ring-light sm:text-sm">
                    {formatServicePrice(service)}
                  </span>
                  <span className="font-mono-stamp text-xs font-bold uppercase tracking-wider text-on-bark group-hover:underline">
                    See rates →
                  </span>
                </div>
              </SiteLink>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export const ThreeTrades = Object.assign(ThreeTradesRoot, {
  Heading: ThreeTradesHeading,
  Planks: ThreeTradesPlanks,
});

/* --------------------------------------------------------------------------
   4. Counted in Rings — Signature growth-ring history cross-section
   -------------------------------------------------------------------------- */
function RingsHistoryRoot({ children }: ContentProps) {
  return (
    <section className="wrap border-t border-line py-16 sm:py-20 xl:pl-12" aria-labelledby="rings-history-heading">
      {children}
      <HistoryRings rings={history} />
    </section>
  );
}

function RingsHistoryHeading({ eyebrow, children }: { eyebrow: string; children: ReactNode }) {
  return (
    <RopeClippedHeading eyebrow={eyebrow} id="rings-history-heading">
      {children}
    </RopeClippedHeading>
  );
}

function RingsHistoryLead({ children }: ContentProps) {
  return <p className="mt-3 max-w-2xl text-base text-muted sm:text-lg">{children}</p>;
}

export const RingsHistorySection = Object.assign(RingsHistoryRoot, {
  Heading: RingsHistoryHeading,
  Lead: RingsHistoryLead,
});

/* --------------------------------------------------------------------------
   5. Who's on the Rope — Carved timber peg rail & hanging climbing helmets
   -------------------------------------------------------------------------- */
function CrewPegRailRoot({ children }: ContentProps) {
  return (
    <section className="relative z-20 border-y-2 border-line bg-surface py-16 sm:py-20" aria-labelledby="crew-strip-heading">
      <div className="wrap xl:pl-12">
        {children}

        {/* Carved cedar gear rail running above the crew helmet pegs */}
        <div className="mt-10">
          <div
            aria-hidden="true"
            className="timber-peg-rail print-hide relative mb-4 hidden h-6 items-center justify-around px-8 lg:flex"
          >
            {crew.map(member => (
              <span key={member.id} className="relative flex flex-col items-center">
                <span className="h-3.5 w-3.5 rounded-full border-2 border-art-stroke bg-ring-light shadow-xs" />
                <span className="h-5 w-2 rounded-b-full border-x-2 border-b-2 border-art-stroke bg-bark-deep" />
              </span>
            ))}
          </div>

          <ul className="relative grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {crew.map(member => {
              const memberCreds = member.credentialIds
                .map(id => getCredentialById(id))
                .filter((c): c is Credential => Boolean(c));
              return (
                <li
                  key={member.id}
                  className="flex flex-col items-center rounded-ui border-2 border-bark/55 bg-surface-raised p-5 text-center shadow-xs"
                >
                  <ClimbingHelmet member={member} memberCredentials={memberCreds} compact />
                  <h3 className="mt-4 font-display text-xl font-bold text-ink">{member.name}</h3>
                  <p className="mt-0.5 text-sm font-medium text-muted">{member.role}</p>
                  <p className="mt-2 rounded-ui border border-line bg-surface px-2.5 py-0.5 font-mono-stamp text-xs font-bold uppercase tracking-wider text-accent-ink">
                    Climbing since {member.climbingSince}
                  </p>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}

function CrewPegRailHeader({
  eyebrow,
  heading,
  actionLabel,
}: {
  eyebrow: string;
  heading: ReactNode;
  actionLabel: ReactNode;
}) {
  return (
    <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
      <RopeClippedHeading eyebrow={eyebrow} id="crew-strip-heading">
        {heading}
      </RopeClippedHeading>
      <SiteLink href="/crew/" className="button button-quiet self-start sm:self-auto">
        {actionLabel}
      </SiteLink>
    </div>
  );
}

export const CrewPegRail = Object.assign(CrewPegRailRoot, {
  Header: CrewPegRailHeader,
});

/* --------------------------------------------------------------------------
   6. How a Job Runs — Vertical textured fir trunk with nailed aluminium tags
   -------------------------------------------------------------------------- */
function JobProcessRoot({ children }: ContentProps) {
  return (
    <section className="wrap py-16 sm:py-20 xl:pl-12" aria-labelledby="job-process-heading">
      {children}
    </section>
  );
}

function JobProcessHeading({ eyebrow, children }: { eyebrow: string; children: ReactNode }) {
  return (
    <RopeClippedHeading eyebrow={eyebrow} id="job-process-heading">
      {children}
    </RopeClippedHeading>
  );
}

function JobProcessList({ children }: ContentProps) {
  return (
    <div className="relative mt-12">
      {/* Vertical furrowed Douglas fir trunk: left edge on mobile, centre on md+ */}
      <div
        aria-hidden="true"
        className="print-hide absolute bottom-0 left-4 top-0 w-5 rounded-full border-2 border-bark-deep bg-bark shadow-xs md:left-1/2 md:-translate-x-1/2"
        style={{
          backgroundImage:
            'repeating-linear-gradient(28deg, rgba(201,164,106,0.22) 0 2px, transparent 2px 7px), linear-gradient(90deg, rgba(0,0,0,0.22), transparent 40%, rgba(0,0,0,0.2))',
        }}
      />
      <ol className="relative space-y-6 md:space-y-8">{children}</ol>
    </div>
  );
}

function JobProcessStep({
  number,
  title,
  side,
  children,
}: {
  number: string;
  title: string;
  side: 'left' | 'right';
  children: ReactNode;
}) {
  const isLeft = side === 'left';
  return (
    <li className="relative grid items-center pl-14 md:grid-cols-2 md:gap-14 md:pl-0">
      {/* Forged nail & washer driven into the trunk */}
      <span
        aria-hidden="true"
        className="print-hide absolute left-3 top-6 z-10 flex h-7 w-7 items-center justify-center rounded-full border-2 border-art-stroke bg-tag shadow-xs md:left-1/2 md:-translate-x-1/2"
      >
        <span className="h-2.5 w-2.5 rounded-full border border-art-stroke bg-bark-deep" />
      </span>
      <div className={isLeft ? 'md:col-start-1' : 'md:col-start-2'}>
        <div className="tree-tag p-5 text-left sm:p-6">
          <div className="flex items-center justify-between gap-3 border-b border-art-stroke/20 pb-3">
            <div className="flex items-center gap-3">
              <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border-2 border-art-stroke bg-surface-raised font-mono-stamp text-sm font-bold text-ink">
                {number}
              </span>
              <h3 className="font-display text-xl font-bold text-on-tag">{title}</h3>
            </div>
            <span
              aria-hidden="true"
              className="h-3 w-3 shrink-0 rounded-full border-2 border-art-stroke bg-bg"
            />
          </div>
          <p className="mt-3 text-sm leading-relaxed text-on-tag/92 sm:text-base">{children}</p>
        </div>
      </div>
    </li>
  );
}

export const JobProcessTrunk = Object.assign(JobProcessRoot, {
  Heading: JobProcessHeading,
  Steps: JobProcessList,
  Step: JobProcessStep,
});

/* --------------------------------------------------------------------------
   7. Where We Climb — USGS Forest Park topo map + clipped field clipboard
   -------------------------------------------------------------------------- */
function ServiceAreaRoot({ children }: ContentProps) {
  const showVisual = useDemoAreas || Boolean(business.yardMapQuery);
  const hasHours = business.officeHoursSummary.length > 0;
  return (
    <section className="wrap border-t border-line py-16 sm:py-20 xl:pl-12" aria-labelledby="service-area-heading">
      {children}
      <div className="mt-9 grid items-start gap-8 lg:grid-cols-12">
        {showVisual ? (
          <div className="lg:col-span-8">
            {serviceAreaVisual}
          </div>
        ) : null}
        <aside
          aria-label="Crew yard and office hours"
          className={`clipboard-sheet mt-3 flex flex-col justify-between p-6 pt-8 lg:mt-0 ${showVisual ? 'lg:col-span-4' : 'lg:col-span-6'}`}
        >
          {/* Stamped steel clipboard clasp */}
          <div
            aria-hidden="true"
            className="clipboard-clasp print-hide mx-auto -mt-12 mb-5 h-9 w-36 font-mono-stamp text-[0.7rem] font-bold uppercase tracking-[0.14em]"
          >
            <span className="h-2 w-2 rounded-full border border-art-stroke bg-bg" />
            <span>FIELD YARD</span>
            <span className="h-2 w-2 rounded-full border border-art-stroke bg-bg" />
          </div>

          <div>
            {business.yardLandmark ? (
              <>
                <p className="font-mono-stamp text-xs font-bold uppercase tracking-[0.16em] text-muted">
                  Crew yard
                </p>
                <p className="mt-2 font-display text-lg font-bold leading-snug text-ink">
                  {business.yardLandmark}
                </p>
                <p className="mt-1.5 text-sm text-muted">
                  Visits by appointment only — most quotes happen right at your property.
                </p>
              </>
            ) : (
              <>
                <p className="font-mono-stamp text-xs font-bold uppercase tracking-[0.16em] text-muted">
                  Free site visits
                </p>
                <p className="mt-2 text-sm text-muted">
                  Most quotes happen right at your property. Send an enquiry and we&apos;ll arrange a visit.
                </p>
              </>
            )}

            {hasHours ? (
              <div className="mt-6 border-t-2 border-dashed border-line pt-5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <p className="inline-flex items-center gap-1.5 font-display text-base font-bold text-ink">
                    <ClockIcon size={18} />
                    <span>Office hours</span>
                  </p>
                  <OpenBadge hours={business.officeHours} />
                </div>
                <dl className="mt-3 space-y-1.5 font-mono-stamp text-sm">
                  {business.officeHoursSummary.map(row => (
                    <div key={row.days} className="flex justify-between border-b border-line/70 pb-1">
                      <dt className="text-muted">{row.days}</dt>
                      <dd className="font-bold text-ink">{row.hours}</dd>
                    </div>
                  ))}
                </dl>
                <TimeZoneNote />
              </div>
            ) : null}
          </div>

          <div className="mt-6 border-t border-line pt-4 text-sm">
            {business.phone ? (
              <a href={business.phoneHref} className="inline-flex items-center gap-2 font-mono-stamp text-base font-bold text-accent-ink underline">
                <PhoneIcon size={17} />
                <span>{business.phone}</span>
              </a>
            ) : (
              <a href={`mailto:${business.email}`} className="inline-flex items-center gap-2 font-mono-stamp text-sm font-bold text-accent-ink underline wrap-anywhere">
                <EnvelopeIcon size={17} />
                <span>{business.email}</span>
              </a>
            )}
          </div>
        </aside>
      </div>
    </section>
  );
}

function ServiceAreaHeading({ eyebrow, children }: { eyebrow: string; children: ReactNode }) {
  return (
    <RopeClippedHeading eyebrow={eyebrow} id="service-area-heading">
      {children}
    </RopeClippedHeading>
  );
}

function ServiceAreaLead({ children }: ContentProps) {
  return <p className="mt-3 max-w-2xl text-base text-muted sm:text-lg">{children}</p>;
}

export const ServiceAreaTopo = Object.assign(ServiceAreaRoot, {
  Heading: ServiceAreaHeading,
  Lead: ServiceAreaLead,
});

/* --------------------------------------------------------------------------
   8. Closing Call to Action — Low cedar stump & coiled rope on sawdust ground
   -------------------------------------------------------------------------- */
function ClosingCtaRoot({ children }: ContentProps) {
  return (
    <section className="relative z-20 border-t-2 border-bark/55 bg-surface py-16 sm:py-20" aria-labelledby="closing-cta-heading">
      <div className="wrap xl:pl-12">
        <div className="grid items-center gap-8 md:grid-cols-12">
          <div className="md:col-span-7">{children}</div>
          <div className="print-hide flex justify-center md:col-span-5">
            <StumpGroundArt />
          </div>
        </div>
      </div>
    </section>
  );
}

function ClosingCtaHeading({ children }: ContentProps) {
  return (
    <h2 id="closing-cta-heading" className="font-display text-[clamp(1.9rem,4vw,2.9rem)] font-bold text-ink">
      {children}
    </h2>
  );
}

function ClosingCtaBody({ children }: ContentProps) {
  return <p className="mt-3 max-w-xl text-lg text-muted">{children}</p>;
}

function ClosingCtaActions({ primaryLabel }: { primaryLabel: string }) {
  return (
    <div className="mt-6 flex flex-wrap items-center gap-4">
      <SiteLink href="/contact/" className="button text-base">
        {primaryLabel}
      </SiteLink>
      <a
        href={`mailto:${business.email}`}
        className="inline-flex items-center gap-2 font-mono-stamp text-sm font-bold text-accent-ink underline wrap-anywhere"
      >
        <EnvelopeIcon size={17} />
        <span>{business.email}</span>
      </a>
    </div>
  );
}

export const ClosingStumpCta = Object.assign(ClosingCtaRoot, {
  Heading: ClosingCtaHeading,
  Body: ClosingCtaBody,
  Actions: ClosingCtaActions,
});
