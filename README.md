# Tall Timber Tree Care (`next-tree-arborist`)

A self-contained static Next.js website template for tree-care companies and certified arborists, built for the Jamstacks gallery. All business details, crew names, guide prices and contact addresses are fictitious sample data ready to replace with your real details.

## Local development

Requires Node 24+ and npm.

```sh
npm ci
npm run dev
```

Run the full local test, typecheck and static-export suite:

```sh
npm run check
```

Preview the static export locally:

```sh
npm start
```

## Pages

| Route | Purpose |
| --- | --- |
| `/` | Home: Douglas fir hero illustration with light and dark variants, storm line band, three hanging trade planks, interactive growth-ring history, crew helmet peg rail, four-step job trunk, Forest Park topo map with live office open badge, closing CTA and `LocalBusiness` JSON-LD |
| `/services/` | Services & guide prices: removals rigging chart, interactive pruning cut planner, pruning aluminium tag strip, stump grinding ruler scale, TRAQ assessment & storm work-order clipboards and pricing field notes |
| `/storm/` | Storm call-outs: live storm state, power-line/911 safety-first panel, four-rung priority triage ladder, call checklist tag, insurance note and storm phone line |
| `/crew/` | Crew & credentials: alternating helmet & sewn-on patch roster, canvas credential patch glossary and insurance statement |
| `/contact/` | Quote enquiries: hazard-tape storm notice, hosted Jamstacks support form (or direct email fallback), nailed tree-tag message checklist, office hours + live open badge, crew yard landmark and map |
| `/404.html` | Felled-stump error page with plank links to Home, Services and Contact |

## Make it yours (file ownership)

| File | Owns |
| --- | --- |
| `content/storm.ts` | **Frequent edit:** `stormLine.active` flag, active/resting messages and the 4-tier `triage` ladder |
| `content/services.ts` | **Frequent edit:** service names, summaries, includes, `fromPrice` (50–10,000 USD or `null`), `quoteOnly` and `featured` flags — drives Home planks, Services price lists, Pruning Cut Planner and `LocalBusiness` JSON-LD |
| `content/crew.ts` | **Frequent edit:** `crew` roster and embroidered `credentials` patches (used on Home, Crew and Footer) |
| `content/history.ts` | **Frequent edit:** yearly growth-ring milestones for Home's "Counted in rings" cross-section |
| `content/pruning-cuts.ts` | Interactive Pruning Cut Planner tabs (`Thin`, `Lift`, `Reduce`, `Deadwood`) linked to `content/services.ts` |
| `content/areas.ts` | Service area neighborhoods and topo map coordinates (`mapX`, `mapY`), also published in `LocalBusiness.areaServed` |
| `content/business.ts` | Business name, tagline, public email, phone, crew yard landmark, 7 weekday `officeHours` records and Contact checklist |
| `app/**/page.tsx` | Page-specific headings, prose, labels and calls to action directly in route order |
| `site.config.json` | Public name, description, hostname, IANA `timeZone` (`America/Los_Angeles`) and Jamstacks form settings |
| `app/tailwind.input.css` | Light/dark palette tokens (`--bg`, `--surface`, `--ink`, `--muted`, `--primary`, `--moss`, `--bark`, `--ring`, `--hivis`, `--tag`), textures, plank/tag/hazard styles, reduced-motion and print rules |
| `public/tree-light.webp`, `public/tree-dark.webp` | Paired homepage hero illustrations. Replace both with square WebP files using the same crop and subject positions, then rebuild. |
| `components/art/*` | Shared bespoke inline SVG artwork (SawnRound, helmets & patches, pruning maple, Forest Park topo map, storm scene, stump grinder, 404 stump and icons) |
| `lib/structured-data.ts` | `LocalBusiness` JSON-LD derived from `business`, `areas` and `services` |

### Common owner edits

- **Switch the storm line on or off:** edit `stormLine.active` and `stormLine.note` in `content/storm.ts`, then rebuild. Setting `active: false` hides the header storm pill and Home storm button and switches the storm band, Storm page head and Contact notice to resting copy.
- **Update a guide price:** edit `fromPrice` on any entry in `content/services.ts` (e.g. `crown-thin`) and rebuild. Home's Three Trades plank, Services' aluminium tag strip, the Pruning Cut Planner tab and `LocalBusiness` JSON-LD all update from that single field.
- **Add a crew member or annual history ring:** append to `crew` in `content/crew.ts` or `history` in `content/history.ts` and run `npm test` to verify cross-references and year ordering.

## Fonts and licences

Self-hosted via npm (`@fontsource`, all SIL Open Font License 1.1):
- **Zilla Slab** (`@fontsource/zilla-slab`, 600, 700, 500 italic) — headings, wordmark and routed plank signs
- **Alegreya Sans** (`@fontsource/alegreya-sans`, 400, 400 italic, 500, 700) — body copy
- **Anonymous Pro** (`@fontsource/anonymous-pro`, 400, 700) — prices, tree tags, storm status, office hours and patch codes

## Public configuration and Contact form

`site.config.json` keeps the Jamstacks provisioner shape (`name`, `description`, `domain`, `timeZone`, `jamstacks.siteId`, `jamstacks.cdnUrl`, optional `provisioningId`). Never place business content or credentials in `site.config.json`.

| Environment variable | Public build-time meaning |
| --- | --- |
| `JAMSTACKS_SITE` | Public website ID; blank retains file default, absent ID renders direct email fallback |
| `NEXT_PUBLIC_JAMSTACKS_CDN_URL` | CDN asset base; default `https://cdn.jamstacks.net` |
| `NEXT_PUBLIC_SITE_DOMAIN` | Hostname overriding `site.config.json` domain |
| `SITE_TIME_ZONE` | IANA zone overriding `timeZone` (default `America/Los_Angeles`) |
| `PAGES_BASE_PATH` | Project path such as `/preview`; blank for custom domain/root |
| `PAGES_BASE_URL` | Actual Pages origin and path; takes precedence for canonical URLs |
| `JAMSTACKS_ALLOW_LOCAL_CDN` | Explicit localhost-only testing opt-in; disallowed in Actions |

Only `/contact/` renders `<jamstacks-support-form>` and loads `{cdn}/sites/{siteId}/embed.js` when a site ID is configured. Email (`hello@next-tree-arborist.jamstacks.net`) is always visible. Navigation to and from `/contact/` uses full-document loads via `SiteLink`.

## Project-path build and publishing checks

```sh
PAGES_BASE_PATH=/preview PAGES_BASE_URL=https://owner.github.io/preview npm run build
npm start -- --base /preview --port 3000
```

Gallery publishing metadata lives solely in the removable `jamstacks/` directory (never imported by customer code, normal builds or tests). After a fresh normal build:

```sh
node /home/mythz/src/mythz/jamstacks.net/tools/template-screenshots/capture.mjs \
  --template /path/to/next-tree-arborist --modes light,dark --executable /usr/bin/chromium
node --test jamstacks/config.test.mjs
```

After reviewing the site, remove `plan/` and `.claude/skills/` before publishing.
