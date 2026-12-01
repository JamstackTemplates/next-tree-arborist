import { business } from '../content/business';
import { stormLine, stormLineMessage, type StormLineState } from '../content/storm';
import { LightningIcon, PhoneIcon } from './art/icons';
import { SiteLink } from './site-link';

/**
 * Full-bleed hazard-tape storm line dispatch band for Home.
 * Sits at z-20 above the gutter climbing line so hazard tape spans cleanly edge to edge.
 * When stormLine.active is false, the hazard tape desaturates to --muted with the resting copy.
 */
export function StormLineBand({ state = stormLine }: { state?: StormLineState }) {
  const message = stormLineMessage(state);
  return (
    <section
      aria-label="Storm call-out line"
      className={
        state.active
          ? 'relative z-20 border-y-2 border-bark-deep bg-surface'
          : 'relative z-20 border-y border-line bg-surface/85'
      }
    >
      <div className={state.active ? 'hazard-tape' : 'hazard-tape-resting'} aria-hidden="true" />
      <div className="wrap flex flex-col gap-4 py-5 sm:py-6 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex items-start gap-3.5">
          <span
            className={`mt-0.5 inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-ui border-2 border-art-stroke shadow-xs ${
              state.active ? 'bg-hivis text-on-hivis' : 'bg-tag text-on-tag'
            }`}
          >
            <LightningIcon size={21} />
          </span>
          <div>
            <p className="inline-flex items-center gap-2 font-mono-stamp text-xs font-bold uppercase tracking-[0.15em] text-muted">
              <span
                aria-hidden="true"
                className={`h-2 w-2 rounded-full ${state.active ? 'bg-hivis' : 'bg-muted'}`}
              />
              <span>{state.active ? 'Storm call-out line · Active' : 'Storm call-out line · Resting'}</span>
            </p>
            <p className="mt-1 font-mono-stamp text-base font-bold text-ink sm:text-lg">{message}</p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-4 lg:shrink-0">
          {state.active && business.phone ? (
            <a
              href={business.phoneHref}
              className="button-hivis px-5 py-2.5 text-xl sm:text-2xl"
            >
              <PhoneIcon size={21} />
              <span>{business.phone}</span>
            </a>
          ) : (
            <SiteLink href="/contact/" className="button">
              Send a non-urgent enquiry
            </SiteLink>
          )}
          <SiteLink
            href="/storm/"
            className="font-display text-base font-bold text-accent-ink underline decoration-2"
          >
            What to do in a storm →
          </SiteLink>
        </div>
      </div>
      <div className={state.active ? 'hazard-tape' : 'hazard-tape-resting'} aria-hidden="true" />
    </section>
  );
}

/**
 * Storm notice strip placed above the Contact form.
 * Always states: "Tree down right now? Don't use this form. Call the storm line."
 * and reminds visitors to call their power utility or 911 first for downed lines or injuries.
 */
export function ContactStormNotice({ state = stormLine }: { state?: StormLineState }) {
  const message = stormLineMessage(state);
  return (
    <aside
      aria-label="Storm emergency notice"
      className="storm-safety-panel overflow-hidden rounded-ui border-2 border-bark-deep bg-surface shadow-xs"
    >
      <div className={state.active ? 'hazard-tape' : 'hazard-tape-resting'} aria-hidden="true" />
      <div className="flex flex-col gap-3 px-5 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <div className="space-y-1">
          <p className="font-display text-lg font-bold text-ink">
            Tree down right now? Don&apos;t use this form. Call the storm line.
          </p>
          <p className="font-mono-stamp text-sm font-bold text-ink">{message}</p>
          <p className="text-sm text-muted">
            For downed power lines or injuries, stay clear and call your power utility or 911 first.{' '}
            <SiteLink href="/storm/" className="text-link font-semibold">
              Read storm safety &amp; triage
            </SiteLink>
          </p>
        </div>
        {business.phone ? (
          <a
            href={business.phoneHref}
            className={
              state.active
                ? 'button-hivis shrink-0 text-base'
                : 'button button-quiet shrink-0 font-mono-stamp text-base'
            }
          >
            <PhoneIcon size={18} />
            <span>{business.phone}</span>
          </a>
        ) : null}
      </div>
    </aside>
  );
}
