import { areas } from '../content/areas.ts';
import { business, mapAddress, serviceArea, useDemoAreas } from '../content/business.ts';
import { services, type TreeService } from '../content/services.ts';
import { absoluteUrl } from './paths.ts';

function buildOffer(service: TreeService) {
  const base = {
    '@type': 'Offer',
    itemOffered: {
      '@type': 'Service',
      name: service.name,
      description: service.summary,
    },
  };
  if (service.quoteOnly || service.fromPrice === null) {
    return base;
  }
  return {
    ...base,
    priceSpecification: {
      '@type': 'PriceSpecification',
      minPrice: service.fromPrice,
      priceCurrency: 'USD',
      unitText: service.priceUnit,
    },
  };
}

/** LocalBusiness JSON-LD derived directly from typed business, areas and services collections. */
export function businessStructuredData() {
  const url = absoluteUrl('/');
  const openingHoursSpecification = business.officeHours
    .filter(entry => entry.opens && entry.closes)
    .map(entry => ({
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: `https://schema.org/${entry.day}`,
      opens: entry.opens,
      closes: entry.closes,
    }));

  const areaServed = useDemoAreas
    ? areas.map(area => ({
        '@type': 'Place',
        name: `${area.name}, Portland, OR`,
      }))
    : serviceArea
      ? [{ '@type': 'Place', name: serviceArea }]
      : [];

  return {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    name: business.name,
    description: business.introduction,
    email: business.email,
    ...(business.phone ? { telephone: business.phone } : {}),
    ...(url ? { url } : {}),
    ...(mapAddress ? { address: mapAddress } : {}),
    ...(areaServed.length ? { areaServed } : {}),
    ...(openingHoursSpecification.length ? { openingHoursSpecification } : {}),
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Arborist services',
      itemListElement: services.map(buildOffer),
    },
  };
}

/** Prevent content containing a closing script tag from escaping JSON-LD. */
export function jsonLd(value: unknown): string {
  return JSON.stringify(value).replace(/</g, '\\u003c');
}
