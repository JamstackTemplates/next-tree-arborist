import type { OpeningHours } from '../lib/hours.ts';

/**
 * Shared business details for Tall Timber Tree Care (fictitious sample business).
 * Edit contact details, landmark, office hours and enquiry metadata here.
 * Also update site.config.json's `name` when renaming the business.
 */
export interface Business {
  /** Public display name; also update site.config.json's name when renaming. */
  name: string;
  /** Short headline for the home page and metadata fallback. */
  tagline: string;
  /** Plain-text introduction used by fallback metadata and structured data. */
  introduction: string;
  /** Public contact email address, always visible on Contact and Footer. */
  email: string;
  /** Formatted public phone number used for office calls and the storm line. */
  phone: string;
  /** E.164 phone value for tel: links. */
  phoneHref: string;
  /** Public crew yard landmark (visits by appointment only; no street number). */
  yardLandmark: string;
  /** Short map query for the optional Google Map embed. */
  yardMapQuery: string;
  /** Service region summary. */
  serviceAreaSummary: string;
  /** Seven weekday office-hours records in the site's IANA timeZone (America/Los_Angeles). */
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

export const business: Business = {
  name: 'Tall Timber Tree Care',
  tagline: 'Big trees, brought down to size.',
  introduction:
    'Certified arborists in north and northwest Portland for tree removal, pruning, stump grinding, risk assessments and storm call-outs.',
  email: 'hello@next-tree-arborist.jamstacks.net',
  phone: '(503) 555-0148',
  phoneHref: 'tel:+15035550148',
  yardLandmark: 'Crew yard by Cathedral Park, under the St. Johns Bridge, Portland, OR 97203',
  yardMapQuery: 'Cathedral Park, Portland, OR',
  serviceAreaSummary: 'North and northwest Portland and the hills around Forest Park',
  officeHours: [
    { day: 'Monday', opens: '07:00', closes: '17:00' },
    { day: 'Tuesday', opens: '07:00', closes: '17:00' },
    { day: 'Wednesday', opens: '07:00', closes: '17:00' },
    { day: 'Thursday', opens: '07:00', closes: '17:00' },
    { day: 'Friday', opens: '07:00', closes: '17:00' },
    { day: 'Saturday', opens: '08:00', closes: '12:00' },
    { day: 'Sunday' },
  ],
  officeHoursSummary: [
    { days: 'Mon–Fri', hours: '07:00–17:00' },
    { days: 'Sat', hours: '08:00–12:00' },
    { days: 'Sun', hours: 'Closed' },
  ],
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
