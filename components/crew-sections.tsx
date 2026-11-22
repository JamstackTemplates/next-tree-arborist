import type { ReactNode } from 'react';
import { credentials, crew, getCredentialById, type Credential } from '../content/crew';
import { ClimbingHelmet, CredentialPatch } from './art/credential-patch';
import { RopeDivider } from './art/scenes';
import { SiteLink } from './site-link';

/* --------------------------------------------------------------------------
   Crew Roster — Alternating left/right helmet & field dossier rows
   -------------------------------------------------------------------------- */
export function CrewRosterSection() {
  return (
    <section className="wrap py-14 sm:py-16" aria-labelledby="crew-roster-heading">
      <div className="max-w-2xl">
        <RopeDivider className="mb-3" />
        <p className="eyebrow">Four-person crew</p>
        <h2 id="crew-roster-heading" className="mt-1 font-display text-3xl font-bold text-ink sm:text-4xl">
          The people who show up on your driveway
        </h2>
      </div>

      <div className="mt-10 space-y-8">
        {crew.map((member, idx) => {
          const memberCreds = member.credentialIds
            .map(id => getCredentialById(id))
            .filter((c): c is Credential => Boolean(c));
          const flip = idx % 2 === 1;

          return (
            <article
              key={member.id}
              className="grid items-center gap-8 rounded-ui border-2 border-bark/55 bg-surface-raised p-6 shadow-xs sm:p-8 lg:grid-cols-12"
            >
              <div className={`flex justify-center rounded-ui border border-line bg-surface/75 p-5 lg:col-span-5 ${flip ? 'lg:order-2' : ''}`}>
                <ClimbingHelmet member={member} memberCredentials={memberCreds} />
              </div>

              <div className={`lg:col-span-7 ${flip ? 'lg:order-1' : ''}`}>
                <p className="inline-flex items-center gap-2 rounded-ui border border-line bg-surface px-2.5 py-0.5 font-mono-stamp text-xs font-bold uppercase tracking-[0.15em] text-accent-ink">
                  Climbing since {member.climbingSince}
                </p>
                <h3 className="mt-2 font-display text-3xl font-bold text-ink">{member.name}</h3>
                <p className="mt-0.5 text-lg font-medium text-muted">{member.role}</p>
                <p className="mt-4 max-w-xl text-base leading-relaxed text-ink sm:text-lg">
                  {member.bio}
                </p>
                <dl className="mt-5 flex flex-wrap gap-x-8 gap-y-2 border-t border-line pt-4 text-sm">
                  <div>
                    <dt className="font-mono-stamp text-xs font-bold uppercase tracking-wider text-muted">
                      Favourite tree
                    </dt>
                    <dd className="mt-0.5 font-display text-base font-bold text-ink">
                      {member.favouriteTree}
                    </dd>
                  </div>
                  <div>
                    <dt className="font-mono-stamp text-xs font-bold uppercase tracking-wider text-muted">
                      Patches carried
                    </dt>
                    <dd className="mt-0.5 font-mono-stamp text-sm font-bold text-ink">
                      {memberCreds.map(c => c.code).join(' · ')}
                    </dd>
                  </div>
                </dl>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}

/* --------------------------------------------------------------------------
   Patch Glossary — Waxed-canvas two-column patch board with brass grommets
   -------------------------------------------------------------------------- */
export function PatchGlossaryBoard({
  heading,
  intro,
}: {
  heading: ReactNode;
  intro: ReactNode;
}) {
  return (
    <section className="wrap py-12 sm:py-16" aria-labelledby="patch-glossary-heading">
      <div className="patch-board rounded-ui p-6 sm:p-10">
        {/* Four decorative corner brass grommets */}
        <span aria-hidden="true" className="print-hide absolute left-3.5 top-3.5 h-3.5 w-3.5 rounded-full border-2 border-art-stroke bg-ring-light" />
        <span aria-hidden="true" className="print-hide absolute right-3.5 top-3.5 h-3.5 w-3.5 rounded-full border-2 border-art-stroke bg-ring-light" />
        <span aria-hidden="true" className="print-hide absolute bottom-3.5 left-3.5 h-3.5 w-3.5 rounded-full border-2 border-art-stroke bg-ring-light" />
        <span aria-hidden="true" className="print-hide absolute bottom-3.5 right-3.5 h-3.5 w-3.5 rounded-full border-2 border-art-stroke bg-ring-light" />

        <div className="max-w-2xl">
          <p className="eyebrow">Credential glossary</p>
          <h2 id="patch-glossary-heading" className="mt-1 font-display text-3xl font-bold text-ink sm:text-4xl">
            {heading}
          </h2>
          <p className="mt-3 text-base text-muted sm:text-lg">{intro}</p>
        </div>

        <dl className="mt-8 grid gap-6 md:grid-cols-2">
          {credentials.map(cred => (
            <div
              key={cred.id}
              className="flex items-start gap-5 rounded-ui border-2 border-bark/50 bg-surface-raised p-5 shadow-2xs"
            >
              <CredentialPatch credential={cred} size="lg" />
              <div>
                <dt className="font-display text-xl font-bold text-ink">{cred.name}</dt>
                <p className="mt-0.5 font-mono-stamp text-xs font-bold uppercase tracking-wider text-accent-ink">
                  {cred.issuer}
                </p>
                <dd className="mt-2 text-sm leading-relaxed text-muted sm:text-base">
                  {cred.meaning}
                </dd>
              </div>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

/* --------------------------------------------------------------------------
   Insurance and Safety — Narrow statement on plank-edged band
   -------------------------------------------------------------------------- */
export function CrewInsuranceBand({
  heading,
  children,
  ctaHeading,
  ctaLabel,
}: {
  heading: ReactNode;
  children: ReactNode;
  ctaHeading: ReactNode;
  ctaLabel: string;
}) {
  return (
    <section className="border-t-4 border-bark bg-surface py-14 sm:py-16" aria-labelledby="insurance-safety-heading">
      <div className="wrap grid items-center gap-10 lg:grid-cols-12">
        <div className="border-l-4 border-primary pl-6 lg:col-span-7">
          <p className="eyebrow">Insurance &amp; site safety</p>
          <h2 id="insurance-safety-heading" className="mt-1 font-display text-3xl font-bold text-ink">
            {heading}
          </h2>
          <div className="mt-4 space-y-3 text-base leading-relaxed text-muted sm:text-lg">
            {children}
          </div>
        </div>

        <div className="routed-plank p-7 lg:col-span-5">
          <h3 className="routed-heading text-2xl">{ctaHeading}</h3>
          <p className="mt-2 text-sm text-on-bark/92 sm:text-base">
            Maren or Rosa visits every tree in person and writes out the scope and price before you decide.
          </p>
          <SiteLink href="/contact/" className="button mt-5 border-ring">
            {ctaLabel}
          </SiteLink>
        </div>
      </div>
    </section>
  );
}
