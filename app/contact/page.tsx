import type { Metadata } from 'next';
import { yardMapCaption } from '../../components/arborist-details';
import { ClockIcon, EnvelopeIcon, PhoneIcon } from '../../components/art/icons';
import { CopyEmail } from '../../components/copy-email';
import { GoogleMap } from '../../components/google-map';
import { JamstacksSupportForm } from '../../components/jamstacks-support-form';
import { OpenBadge } from '../../components/open-badge';
import { PageHead } from '../../components/page-head';
import { ContactStormNotice } from '../../components/storm-banner';
import { TimeZoneNote } from '../../components/time-zone-note';
import { business } from '../../content/business';
import { stormLine } from '../../content/storm';
import { absoluteUrl } from '../../lib/paths';
import { site } from '../../lib/site';

export const metadata: Metadata = {
  title: 'Contact & Quote Enquiries',
  description: business.enquiries.introduction,
  alternates: { canonical: absoluteUrl('/contact/') },
};

export default function ContactPage() {
  const hosted = Boolean(site.jamstacksSite && site.jamstacksEmbedUrl);

  return (
    <>
      <PageHead eyebrow="Quote enquiries" title={business.enquiries.title} art="tag">
        <p>
          Tell us about the tree and we&apos;ll reply within one working day to arrange a free site
          visit. Every message is a quote enquiry — no visit or work is arranged until we reply and
          agree on a time with you.
        </p>
      </PageHead>

      <div className="wrap py-10 sm:py-12">
        {/* Storm notice strip in hazard tape */}
        <ContactStormNotice state={stormLine} />

        {/* Two-column layout: left clipboard form / email fallback, right tree tags + contact details */}
        <div className="mt-12 grid items-start gap-10 lg:grid-cols-12">
          <section aria-label="Quote enquiry form" className="clipboard-sheet p-6 pt-9 sm:p-8 lg:col-span-7">
            <div
              aria-hidden="true"
              className="clipboard-clasp print-hide mx-auto -mt-13 mb-5 h-9 w-40 font-mono-stamp text-xs font-bold uppercase tracking-wider"
            >
              <span className="h-2 w-2 rounded-full border border-art-stroke bg-bg" />
              <span>QUOTE ENQUIRY</span>
              <span className="h-2 w-2 rounded-full border border-art-stroke bg-bg" />
            </div>

            {hosted ? (
              <>
                <h2 className="font-display text-2xl font-bold text-ink">Send a quote enquiry</h2>
                <p className="mt-2 text-sm text-muted sm:text-base">
                  Name, email and message are all we need. No photo upload required — we&apos;ll look
                  in person at the site visit.
                </p>
                <div className="mt-5">
                  <JamstacksSupportForm
                    siteId={site.jamstacksSite}
                    embedUrl={site.jamstacksEmbedUrl}
                    email={business.email}
                  />
                </div>
              </>
            ) : (
              <div>
                <h2 className="font-display text-2xl font-bold text-ink">Write to us directly</h2>
                <p className="mt-3 text-base text-muted">
                  The online enquiry form is not connected on this preview. Send your tree enquiry
                  straight to our inbox below — it reaches the exact same crew desk, and we&apos;ll
                  look in person at the site visit.
                </p>
                <div className="mt-5 rounded-ui border-2 border-bark bg-surface p-4">
                  <p className="font-mono-stamp text-xs font-bold uppercase tracking-wider text-muted">
                    Direct quote inbox
                  </p>
                  <a
                    href={`mailto:${business.email}`}
                    className="mt-1 inline-flex items-center gap-2 font-mono-stamp text-base font-bold text-accent-ink underline wrap-anywhere"
                  >
                    <EnvelopeIcon size={18} />
                    <span>{business.email}</span>
                  </a>
                </div>
              </div>
            )}
          </section>

          <aside aria-label="Contact details and message checklist" className="space-y-8 lg:col-span-5">
            {/* Useful to include as nailed tree tags */}
            <div>
              <h2 className="font-display text-2xl font-bold text-ink">
                Useful to include in your message
              </h2>
              <p className="mt-1 text-sm text-muted">
                No photo uploads needed — we&apos;ll look in person at the site visit.
              </p>
              <ul className="mt-4 space-y-2.5">
                {business.enquiries.usefulToInclude.map((tip, idx) => (
                  <li key={tip} className="tree-tag flex items-start gap-3 px-4 py-2.5 text-sm">
                    <span
                      aria-hidden="true"
                      className="mt-1 h-2.5 w-2.5 shrink-0 rounded-full border border-art-stroke bg-bg"
                    />
                    <span className="font-mono-stamp text-xs font-bold leading-5 text-on-tag/80">
                      0{idx + 1}
                    </span>
                    <span className="font-medium text-on-tag">{tip}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Always-visible email, phone, office hours + open badge, yard landmark */}
            <div className="space-y-5 rounded-ui border-2 border-bark bg-surface-raised p-6 shadow-xs">
              <div>
                <h2 className="font-display text-xl font-bold text-ink">Email</h2>
                <a
                  className="mt-1 inline-flex items-center gap-2 font-mono-stamp text-sm font-bold text-accent-ink underline wrap-anywhere"
                  href={`mailto:${business.email}`}
                >
                  <EnvelopeIcon size={17} />
                  <span>{business.email}</span>
                </a>
                <div className="mt-3 flex flex-wrap items-center gap-3">
                  <CopyEmail email={business.email} />
                </div>
              </div>

              {business.phone ? (
                <div className="border-t border-line pt-4">
                  <h2 className="font-display text-xl font-bold text-ink">Office &amp; storm phone</h2>
                  <a
                    className="mt-1 inline-flex items-center gap-2 font-mono-stamp text-lg font-bold text-accent-ink underline"
                    href={business.phoneHref}
                  >
                    <PhoneIcon size={18} />
                    <span>{business.phone}</span>
                  </a>
                </div>
              ) : null}

              {business.officeHoursSummary.length > 0 ? (
                <div className="border-t border-line pt-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h2 className="inline-flex items-center gap-1.5 font-display text-xl font-bold text-ink">
                      <ClockIcon size={18} />
                      <span>Office hours</span>
                    </h2>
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

              {business.yardLandmark ? (
                <div className="border-t border-line pt-4">
                  <h2 className="font-display text-xl font-bold text-ink">Crew yard</h2>
                  <p className="mt-1 text-sm text-ink">{business.yardLandmark}.</p>
                  <p className="mt-1 font-mono-stamp text-xs font-bold uppercase tracking-wider text-muted">
                    Visits by appointment only
                  </p>
                </div>
              ) : null}
            </div>
          </aside>
        </div>

        {/* Optional GoogleMap */}
        {business.yardMapQuery ? (
          <section className="mt-12" aria-labelledby="crew-yard-map-heading">
            <div className="mb-3 flex flex-wrap items-baseline justify-between gap-2">
              <h2 id="crew-yard-map-heading" className="font-display text-2xl font-bold text-ink">
                Area around our crew yard
              </h2>
              {yardMapCaption ? (
                <p className="font-mono-stamp text-xs uppercase tracking-wider text-muted">
                  {yardMapCaption}
                </p>
              ) : null}
            </div>
            <GoogleMap
              address={business.yardMapQuery}
              title="Area around our crew yard"
              className="overflow-hidden rounded-ui border-2 border-bark bg-surface"
            />
          </section>
        ) : null}
      </div>
    </>
  );
}
