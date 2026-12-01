import assert from 'node:assert/strict';
import { test } from 'node:test';
import { areas } from '../content/areas.ts';
import { business, useDemoAreas } from '../content/business.ts';
import { credentials, crew } from '../content/crew.ts';
import { history } from '../content/history.ts';
import { pruningCuts } from '../content/pruning-cuts.ts';
import { formatServicePrice, services } from '../content/services.ts';
import { stormLine, triage } from '../content/storm.ts';
import {
  validateAreas,
  validateBusiness,
  validateCrew,
  validateHistory,
  validatePruningCuts,
  validateServices,
  validateStorm,
} from '../content/validate.ts';
import { businessStructuredData, jsonLd } from '../lib/structured-data.ts';

test('all business and industry content collections pass validation', () => {
  assert.doesNotThrow(() => validateBusiness(business));
  const serviceIds = validateServices(services);
  assert.doesNotThrow(() => validatePruningCuts(pruningCuts, serviceIds));
  assert.doesNotThrow(() => validateCrew(crew, credentials));
  assert.doesNotThrow(() => validateStorm(stormLine, triage));
  assert.doesNotThrow(() => validateHistory(history));
  assert.doesNotThrow(() => validateAreas(areas));
});

test('service validation rejects bad IDs, out-of-range prices, quoteOnly mismatches and featured count with item names', () => {
  assert.throws(
    () => validateServices(services.map((s, i) => (i === 0 ? { ...s, id: 'Bad ID!' } : s))),
    /Bad ID!/,
  );
  assert.throws(
    () => validateServices([...services, { ...services[0] }]),
    /duplicate id "removal-small"/,
  );
  assert.throws(
    () => validateServices(services.map(s => (s.id === 'crown-thin' ? { ...s, fromPrice: 25 } : s))),
    /crown-thin/,
  );
  assert.throws(
    () => validateServices(services.map(s => (s.id === 'crown-thin' ? { ...s, fromPrice: 12000 } : s))),
    /crown-thin/,
  );
  assert.throws(
    () => validateServices(services.map(s => (s.id === 'removal-crane' ? { ...s, fromPrice: 900 } : s))),
    /removal-crane/,
  );
  assert.throws(
    () => validateServices(services.map(s => (s.id === 'stump-small' ? { ...s, fromPrice: null } : s))),
    /stump-small/,
  );
  assert.throws(
    () => validateServices(services.map(s => (s.id === 'stump-small' ? { ...s, featured: false } : s))),
    /three featured services/,
  );
});

test('pruning-cuts and crew cross-references fail naming the offending item', () => {
  const serviceIds = new Set(services.map(s => s.id));
  assert.throws(
    () =>
      validatePruningCuts(
        pruningCuts.map(c => (c.id === 'crown-lift' ? { ...c, serviceId: 'missing-service' } : c)),
        serviceIds,
      ),
    /crown-lift.*missing-service/,
  );
  assert.throws(
    () =>
      validateCrew(
        crew.map(m => (m.id === 'dev-okafor' ? { ...m, credentialIds: ['nonexistent-patch'] } : m)),
        credentials,
      ),
    /dev-okafor.*nonexistent-patch/,
  );
  assert.throws(
    () =>
      validateCrew(
        crew.map(m => (m.id === 'maren-holt' ? { ...m, bio: 'x'.repeat(201) } : m)),
        credentials,
      ),
    /maren-holt/,
  );
  assert.throws(
    () =>
      validateCrew(
        crew.map(m => (m.id === 'callum-fitch' ? { ...m, climbingSince: 1985 } : m)),
        credentials,
      ),
    /callum-fitch/,
  );
});

test('triage priorities, history years and area coordinates validate with item-specific errors', () => {
  assert.throws(
    () => validateStorm(stormLine, triage.map(t => (t.id === 'down-in-yard' ? { ...t, priority: 1 } : t))),
    /down-in-yard/,
  );
  assert.throws(
    () => validateHistory([...history, { year: 2021, title: 'Dup', text: 'Duplicate year' }]),
    /2021/,
  );
  assert.throws(
    () => validateHistory([...history, { year: new Date().getFullYear() + 2, title: 'Future', text: 'Too late' }]),
    /no later than/,
  );
  assert.throws(
    () => validateHistory([history[1], history[0]]),
    /ascending/,
  );
  assert.throws(
    () => validateAreas(areas.map(a => (a.id === 'kenton' ? { ...a, mapX: 112 } : a))),
    /kenton/,
  );
  assert.throws(
    () => validateAreas(areas.map(a => (a.id === 'linnton' ? { ...a, mapY: -4 } : a))),
    /linnton/,
  );
});

test('LocalBusiness JSON-LD derives areas, office hours and offers from content and omits price on quote-only services', () => {
  const schema = businessStructuredData();
  assert.equal(schema['@type'], 'LocalBusiness');
  assert.equal(schema.name, business.name);
  assert.equal(schema.email, business.email);
  if (business.phone) {
    assert.equal(schema.telephone, business.phone);
  } else {
    assert.equal('telephone' in schema, false);
  }

  if (useDemoAreas) {
    assert.ok(schema.areaServed);
    assert.equal(schema.areaServed.length, areas.length);
    assert.ok(schema.areaServed.some(place => place.name.includes('St. Johns')));
    assert.ok(schema.areaServed.some(place => place.name.includes('Forest Park edge')));
  } else if (business.serviceAreaSummary) {
    assert.ok(schema.areaServed);
    assert.equal(schema.areaServed.length, 1);
    assert.equal(schema.areaServed[0].name, business.serviceAreaSummary);
  } else {
    assert.equal('areaServed' in schema, false);
  }

  const expectedOpenDays = business.officeHours.filter(h => h.opens && h.closes).length;
  if (expectedOpenDays > 0) {
    assert.ok(schema.openingHoursSpecification);
    assert.equal(schema.openingHoursSpecification.length, expectedOpenDays);
  } else {
    assert.equal('openingHoursSpecification' in schema, false);
  }

  const offers = schema.hasOfferCatalog.itemListElement;
  assert.equal(offers.length, services.length);

  const thinOffer = offers.find(o => o.itemOffered.name === 'Crown thinning');
  assert.ok(thinOffer && 'priceSpecification' in thinOffer);
  assert.equal(thinOffer.priceSpecification.minPrice, services.find(s => s.id === 'crown-thin')?.fromPrice);
  assert.equal(thinOffer.priceSpecification.priceCurrency, 'USD');

  const craneOffer = offers.find(o => o.itemOffered.name === 'Crane-assisted removal');
  assert.ok(craneOffer);
  assert.equal('priceSpecification' in craneOffer, false, 'quote-only crane service must not emit a price');

  const stormOffer = offers.find(o => o.itemOffered.name === 'Storm damage clearing');
  assert.ok(stormOffer);
  assert.equal('priceSpecification' in stormOffer, false, 'quote-only storm service must not emit a price');
});

test('formatServicePrice formats guide prices and quote-only services cleanly', () => {
  assert.equal(
    formatServicePrice({ fromPrice: 380, priceUnit: 'per tree', quoteOnly: false }),
    'from $380 per tree',
  );
  assert.equal(
    formatServicePrice({ fromPrice: null, priceUnit: 'per tree', quoteOnly: true }),
    'Quote after site visit',
  );
});

test('inline JSON-LD escapes closing script content without changing values', () => {
  const value = { name: '</script><script>alert(1)</script>', text: '< & >' };
  const encoded = jsonLd(value);
  assert.ok(!encoded.includes('<'), 'JSON-LD must escape <');
  assert.deepEqual(JSON.parse(encoded), value);
});
