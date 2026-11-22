import { areas } from '../content/areas.ts';
import { business } from '../content/business.ts';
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

  return {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    name: business.name,
    description: business.introduction,
    email: business.email,
    ...(business.phone ? { telephone: business.phone } : {}),
    ...(url ? { url } : {}),
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Portland',
      addressRegion: 'OR',
      postalCode: '97203',
      addressCountry: 'US',
    },
    areaServed: areas.map(area => ({
      '@type': 'Place',
      name: `${area.name}, Portland, OR`,
    })),
    openingHoursSpecification,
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
