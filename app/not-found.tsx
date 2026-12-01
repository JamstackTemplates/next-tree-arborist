import { Felled404Art } from '../components/art/scenes';
import { SiteLink } from '../components/site-link';
import { business } from '../content/business';

export default function NotFound() {
  return (
    <section className="wrap py-16 sm:py-24">
      <div className="grid items-center gap-10 md:grid-cols-12">
        <div className="flex justify-center md:col-span-5 md:justify-start">
          <Felled404Art />
        </div>

        <div className="md:col-span-7">
          <p className="eyebrow">Error 404 · Trail end</p>
          <h1 className="mt-2 font-display text-[clamp(2.4rem,6vw,4rem)] font-bold text-ink">
            This page has been felled.
          </h1>
          <p className="mt-4 max-w-lg text-lg text-muted">
            Nothing is standing at this address anymore. Pick one of the trail signs below to head
            back into {business.name}.
          </p>

          <nav aria-label="Recovery links" className="mt-8 grid gap-4 sm:grid-cols-3">
            <SiteLink href="/" className="routed-plank routed-plank-interactive block px-5 py-4 no-underline">
              <span className="block font-mono-stamp text-xs uppercase tracking-widest text-ring-light">Trail 01</span>
              <span className="routed-heading mt-1 block text-lg">Home →</span>
            </SiteLink>
            <SiteLink href="/services/" className="routed-plank routed-plank-interactive block px-5 py-4 no-underline">
              <span className="block font-mono-stamp text-xs uppercase tracking-widest text-ring-light">Trail 02</span>
              <span className="routed-heading mt-1 block text-lg">Services →</span>
            </SiteLink>
            <SiteLink href="/contact/" className="routed-plank routed-plank-interactive block px-5 py-4 no-underline">
              <span className="block font-mono-stamp text-xs uppercase tracking-widest text-ring-light">Trail 03</span>
              <span className="routed-heading mt-1 block text-lg">Contact →</span>
            </SiteLink>
          </nav>
        </div>
      </div>
    </section>
  );
}
