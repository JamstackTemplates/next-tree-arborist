import config from '../site.config.json' with { type: 'json' };
import { parseOpeningHours, summarizeOpeningHours, type OpeningHours } from '../lib/hours.ts';

/** Homepage hero headline. */
export const headline: string = "Big trees, brought down to size.";
/** Plain-text introduction used on the homepage, fallback metadata and structured data. */
export const introduction: string = "Certified arborists for removals, pruning and stump grinding across north and northwest Portland. We climb, rig and clean up, and you get a written quote before anyone starts a saw.";
/** Public contact email address, always visible on Contact and Footer. */
export const publicEmail = "hello@next-tree-arborist.jamstacks.net";
/** Formatted public phone number used for office calls and the storm line, or "" when omitted. */
export const publicPhone: string = "(503) 555-0148";
/** Public service region label, or "" when omitted. */
export const serviceArea: string = "North & Northwest Portland";
/** Physical crew yard address used on the public site, map embed and structured data, or "" when omitted. */
export const mapAddress: string = "Crew yard by Cathedral Park, under the St. Johns Bridge, Portland, OR, 97203, US";
/** Weekly office hours in local time, or "" when omitted. */
export const openingSchedule: string = "Mo-Fr 07:00–17:00; Sa 08:00–12:00";
/** True on the unmodified demo template; switched to false when location or service area is customized. */
export const useDemoAreas: boolean = true;

function telHref(phone: string): string {
  const cleaned = phone.replace(/[^\d+]/g, '');
  return cleaned ? `tel:${cleaned}` : '';
}

export interface Business {
  /** Public display name from site.config.json. */
  name: string;
  /** Short headline for the home page and metadata fallback. */
  tagline: string;
  /** Plain-text introduction used by fallback metadata and structured data. */
  introduction: string;
  /** Public contact email address, always visible on Contact and Footer. */
  email: string;
  /** Formatted public phone number used for office calls and the storm line, or "" when omitted. */
  phone: string;
  /** Tel link value for phone numbers, or "" when omitted. */
  phoneHref: string;
  /** Public crew yard address/landmark, or "" when omitted. */
  yardLandmark: string;
  /** Map query for the Google Map embed, or "" when omitted. */
  yardMapQuery: string;
  /** Service region summary, or "" when omitted. */
  serviceAreaSummary: string;
  /** Seven weekday office-hours records in the site's IANA timeZone, or [] when omitted. */
  officeHours: readonly OpeningHours[];
  /** Human-readable grouped office hours for compact display. */
  officeHoursSummary: readonly { days: string; hours: string }[];
  /** Contact page metadata and message checklist; the hosted form owns name, email and message only. */
  enquiries: {
    /** Contact page heading. */
    title: string;
    /** Contact page metadata description (enquiry wording only). */
    introduction: string;
    /** Suggestions to include in the message body, rendered as nailed tree tags. */
    usefulToInclude: readonly string[];
  };
}

const parsedOfficeHours = parseOpeningHours(openingSchedule);

export const business: Business = {
  name: config.name,
  tagline: headline,
  introduction,
  email: publicEmail,
  phone: publicPhone,
  phoneHref: telHref(publicPhone),
  yardLandmark: mapAddress,
  yardMapQuery: mapAddress,
  serviceAreaSummary: serviceArea,
  officeHours: parsedOfficeHours,
  officeHoursSummary: summarizeOpeningHours(parsedOfficeHours),
  enquiries: {
    title: 'Ask for a quote',
    introduction:
      'Tell us about the tree and we will reply within one working day to arrange a free site visit. Every message is a quote enquiry until we agree on a time together.',
    usefulToInclude: [
      'The street address or nearest cross-streets',
      'The type of tree, if you know it, and its rough height',
      "What you'd like done: removal, pruning or stump grinding",
      'How close it is to the house, fences or power lines',
      'Any access limits, such as a narrow side gate or steep slope',
      "A phone number if you'd prefer a call back",
    ],
  },
};
