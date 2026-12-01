import { DarkModeToggle } from 'jamstacks';
import { business } from '../content/business';
import { stormLine } from '../content/storm';
import { headerLocality } from './arborist-details';
import { LightningIcon, PhoneIcon } from './art/icons';
import { SawnRound } from './art/sawn-round';
import { MobileNav, type NavItem } from './mobile-nav';
import { SiteLink } from './site-link';

const NAV_ITEMS: readonly NavItem[] = [
  { href: '/services/', label: 'Services' },
  { href: '/storm/', label: 'Storm line' },
  { href: '/crew/', label: 'Crew' },
  { href: '/contact/', label: 'Contact' },
];

export function SiteHeader({ stormActive = stormLine.active }: { stormActive?: boolean } = {}) {
  const split = /^(.+?)\s+(Tree Care|Tree Service|Tree Surgery|Arborists|Arboriculture)$/i.exec(business.name.trim());
  const primaryName = split ? split[1] : business.name;
  const secondaryTrade = split ? split[2] : '';

  return (
    <header className="relative z-40 bg-surface">
      <div className="h-1.5 bg-bark-deep" aria-hidden="true" />
      <div className="wrap flex min-h-16 items-center justify-between gap-2 py-2 sm:min-h-[4.75rem] sm:gap-3 sm:py-2.5">
        {/* Wordmark linking to Home */}
        <SiteLink
          href="/"
          className="group inline-flex shrink-0 items-center gap-2.5 text-ink no-underline sm:gap-3"
        >
          <span className="block w-8 shrink-0 sm:w-10">
            <SawnRound ringCount={5} detailed={false} />
          </span>
          <span className="flex flex-col leading-none">
            <span className="whitespace-nowrap font-display text-lg font-bold tracking-tight text-ink group-hover:underline sm:text-2xl">
              {primaryName}
            </span>
            {secondaryTrade || headerLocality ? (
              <span className="mt-0.5 whitespace-nowrap font-mono-stamp text-[0.62rem] font-bold uppercase tracking-[0.18em] text-muted sm:text-[0.68rem] sm:tracking-[0.2em]">
                {secondaryTrade}
                {secondaryTrade && headerLocality ? (
                  <span className="hidden sm:inline"> · {headerLocality}</span>
                ) : (
                  headerLocality
                )}
              </span>
            ) : null}
          </span>
        </SiteLink>

        {/* Desktop navigation */}
        <nav aria-label="Main" className="hidden items-center gap-7 lg:flex">
          {NAV_ITEMS.map(item => (
            <SiteLink key={item.href} href={item.href} markCurrent="page" className="rope-nav-link">
              {item.label}
            </SiteLink>
          ))}
        </nav>

        {/* Right actions: storm pill (only when active), desktop quote button, dark toggle, mobile menu */}
        <div className="site-header-actions flex shrink-0 items-center gap-1.5 sm:gap-2.5">
          {stormActive ? (
            business.phone ? (
              <a
                href={business.phoneHref}
                className="inline-flex min-h-8 items-center gap-1 whitespace-nowrap rounded-full border-2 border-bark-deep bg-hivis px-2.5 py-1 font-mono-stamp text-[0.68rem] font-bold text-on-hivis no-underline shadow-2xs hover:underline sm:min-h-9 sm:gap-1.5 sm:px-3.5 sm:text-xs"
                aria-label={`Call the storm line at ${business.phone}`}
              >
                <LightningIcon size={12} className="shrink-0" />
                <span className="hidden sm:inline">Storm:</span>
                <span>{business.phone}</span>
              </a>
            ) : null
          ) : null}

          <SiteLink
            href="/contact/"
            className="button hidden min-h-10 px-4 py-1.5 text-sm lg:inline-flex"
          >
            Ask for a quote
          </SiteLink>

          <DarkModeToggle />

          <MobileNav items={NAV_ITEMS} quoteLabel="Ask for a quote" />
        </div>
      </div>
      <div className="wood-hairline" aria-hidden="true" />
      <span className="sr-only">
        <PhoneIcon size={16} />
      </span>
    </header>
  );
}
