import { areas } from '../content/areas';
import { business, useDemoAreas } from '../content/business';
import { credentials } from '../content/crew';
import { FirRidgeline } from './art/scenes';
import { SawnRound } from './art/sawn-round';
import { SiteLink } from './site-link';
import { TimeZoneNote } from './time-zone-note';

export function SiteFooter() {
  const hasHours = business.officeHoursSummary.length > 0;
  return (
    <footer className="relative z-20 mt-12">
      <div className="print-hide">
        <FirRidgeline />
      </div>
      <div className="bg-footer-bg text-footer-ink">
        <div className="wrap py-12 sm:py-14">
          <div className={`grid gap-10 ${hasHours ? 'md:grid-cols-3' : 'md:grid-cols-2'}`}>
            {/* Column 1: Contact */}
            <div>
              <div className="flex items-center gap-3">
                <span className="block w-9 shrink-0">
                  <SawnRound ringCount={4} detailed={false} />
                </span>
                <div>
                  <p className="font-display text-xl font-bold leading-none text-footer-ink">
                    {business.name}
                  </p>
                  {business.serviceAreaSummary ? (
                    <p className="mt-1 font-mono-stamp text-xs uppercase tracking-widest text-ring-light">
                      {business.serviceAreaSummary}
                    </p>
                  ) : null}
                </div>
              </div>
              {business.yardLandmark ? (
                <p className="mt-4 text-sm leading-relaxed text-footer-muted">
                  {business.yardLandmark}. Visits by appointment only.
                </p>
              ) : null}
              <ul className="mt-4 space-y-1.5 text-sm">
                {business.phone ? (
                  <li>
                    <a className="font-mono-stamp font-bold text-footer-ink underline" href={business.phoneHref}>
                      {business.phone}
                    </a>
                  </li>
                ) : null}
                <li>
                  <a className="wrap-anywhere text-footer-ink underline" href={`mailto:${business.email}`}>
                    {business.email}
                  </a>
                </li>
                <li className="pt-1.5">
                  <SiteLink href="/contact/" className="font-display font-bold text-ring-light underline">
                    Ask for a quote →
                  </SiteLink>
                </li>
              </ul>
            </div>

            {/* Column 2: Office hours */}
            {hasHours ? (
              <div>
                <h2 className="font-display text-lg font-bold uppercase tracking-wider text-footer-ink">
                  Office hours
                </h2>
                <p className="mt-1 text-xs text-footer-muted">
                  {business.phone ? 'Phone and email replies' : 'Email replies'}
                </p>
                <dl className="mt-3 space-y-1.5 font-mono-stamp text-sm">
                  {business.officeHoursSummary.map(row => (
                    <div key={row.days} className="flex justify-between gap-4 border-b border-footer-ink/15 pb-1">
                      <dt className="text-footer-muted">{row.days}</dt>
                      <dd className="font-bold text-footer-ink">{row.hours}</dd>
                    </div>
                  ))}
                </dl>
                <TimeZoneNote className="text-footer-muted" />
              </div>
            ) : null}

            {/* Column 3: Service area */}
            <div>
              <h2 className="font-display text-lg font-bold uppercase tracking-wider text-footer-ink">
                Where we climb
              </h2>
              {useDemoAreas ? (
                <ul className="mt-3 flex flex-wrap gap-1.5 text-xs text-footer-muted">
                  {areas.map(area => (
                    <li
                      key={area.id}
                      className="rounded-ui border border-footer-ink/20 bg-footer-ink/5 px-2.5 py-1 font-mono-stamp"
                    >
                      {area.name}
                    </li>
                  ))}
                </ul>
              ) : business.serviceAreaSummary ? (
                <p className="mt-3 text-sm leading-relaxed text-footer-muted">
                  {business.serviceAreaSummary}
                </p>
              ) : null}
              <nav aria-label="Footer" className="mt-5 flex flex-wrap gap-4 text-sm font-semibold">
                <SiteLink href="/services/" className="text-footer-ink underline">Services</SiteLink>
                <SiteLink href="/storm/" className="text-footer-ink underline">Storm line</SiteLink>
                <SiteLink href="/crew/" className="text-footer-ink underline">Crew</SiteLink>
                <SiteLink href="/contact/" className="text-footer-ink underline">Contact</SiteLink>
              </nav>
            </div>
          </div>

          {/* Stamped aluminium tree tags reading the crew's credentials */}
          <div className="mt-10 border-t border-footer-ink/20 pt-6">
            <p className="font-mono-stamp text-xs uppercase tracking-widest text-footer-muted">
              Crew credentials
            </p>
            <ul className="mt-3 flex flex-wrap gap-2.5" aria-label="Crew credentials">
              {credentials.map(cred => (
                <li
                  key={cred.id}
                  className="tree-tag inline-flex items-center gap-2 px-3 py-1 font-mono-stamp text-xs font-bold"
                >
                  <span aria-hidden="true" className="h-2 w-2 rounded-full border border-art-stroke bg-footer-bg" />
                  <span>{cred.name}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Bottom insurance & Jamstacks credit */}
          <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-footer-ink/15 pt-5 text-xs text-footer-muted">
            <p className="font-mono-stamp tracking-wide">
              Fully insured · Certified arborists on every job
            </p>
            <span title="Made with love by jamstacks.net">
              with <span role="img" aria-label="love">❤️</span>{' '}
              <a className="text-footer-ink no-underline hover:underline" href="https://jamstacks.net">
                jamstacks.net
              </a>
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
