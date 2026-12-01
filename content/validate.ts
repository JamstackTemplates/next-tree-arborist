import { validateHours } from '../lib/hours.ts';
import type { ServiceArea } from './areas.ts';
import type { Business } from './business.ts';
import type { Credential, CrewMember } from './crew.ts';
import type { HistoryRing } from './history.ts';
import type { PruningCut } from './pruning-cuts.ts';
import type { TreeService } from './services.ts';
import type { StormLineState, TriageTier } from './storm.ts';

const URL_SAFE_ID = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function assertUniqueIds(items: readonly { id: string }[], collection: string): Set<string> {
  const seen = new Set<string>();
  for (const item of items) {
    if (!item.id || !URL_SAFE_ID.test(item.id)) {
      throw new Error(`${collection}: "${item.id}" must be a non-empty URL-safe lowercase slug`);
    }
    if (seen.has(item.id)) {
      throw new Error(`${collection}: duplicate id "${item.id}"`);
    }
    seen.add(item.id);
  }
  return seen;
}

export function validateBusiness(item: Business): void {
  for (const key of ['name', 'tagline', 'introduction', 'email'] as const) {
    if (!item[key].trim()) throw new Error(`business.${key}: required`);
  }
  if (!EMAIL_PATTERN.test(item.email)) {
    throw new Error(`business.email: "${item.email}" is not a valid public email`);
  }
  if (item.officeHours.length) validateHours(item.officeHours);
  if (!item.enquiries.title.trim()) throw new Error('business.enquiries.title: required');
  if (!item.enquiries.introduction.trim()) throw new Error('business.enquiries.introduction: required');
  if (!item.enquiries.usefulToInclude.length) {
    throw new Error('business.enquiries.usefulToInclude: must contain at least one tip');
  }
  for (const [index, tip] of item.enquiries.usefulToInclude.entries()) {
    if (!tip.trim()) throw new Error(`business.enquiries.usefulToInclude[${index}]: empty tip`);
  }
}

export function validateServices(items: readonly TreeService[]): Set<string> {
  const ids = assertUniqueIds(items, 'services');
  const featuredTrades = new Set<string>();
  let featuredCount = 0;

  for (const item of items) {
    if (!item.name.trim()) throw new Error(`services[${item.id}]: name is required`);
    if (!item.summary.trim()) throw new Error(`services[${item.id}]: summary is required`);
    if (!item.includes.length || item.includes.some(line => !line.trim())) {
      throw new Error(`services[${item.id}]: includes must contain at least one non-empty item`);
    }
    if (item.quoteOnly) {
      if (item.fromPrice !== null) {
        throw new Error(`services[${item.id}]: quoteOnly service must have fromPrice = null`);
      }
    } else {
      if (item.fromPrice === null) {
        throw new Error(`services[${item.id}]: non-quoteOnly service must set fromPrice`);
      }
      if (!Number.isInteger(item.fromPrice) || item.fromPrice < 50 || item.fromPrice > 10_000) {
        throw new Error(`services[${item.id}]: fromPrice (${item.fromPrice}) must be a whole USD amount between 50 and 10000`);
      }
    }
    if (item.featured) {
      featuredCount++;
      featuredTrades.add(item.trade);
    }
  }

  if (featuredCount !== 3 || !featuredTrades.has('removal') || !featuredTrades.has('pruning') || !featuredTrades.has('stump')) {
    throw new Error('services: expected exactly three featured services — one each of removal, pruning and stump');
  }
  return ids;
}

export function validatePruningCuts(cuts: readonly PruningCut[], serviceIds: ReadonlySet<string>): void {
  assertUniqueIds(cuts, 'pruning-cuts');
  for (const cut of cuts) {
    if (!cut.label.trim()) throw new Error(`pruning-cuts[${cut.id}]: label is required`);
    if (!cut.what.trim()) throw new Error(`pruning-cuts[${cut.id}]: what is required`);
    if (!cut.why.trim()) throw new Error(`pruning-cuts[${cut.id}]: why is required`);
    if (!serviceIds.has(cut.serviceId)) {
      throw new Error(`pruning-cuts[${cut.id}]: serviceId "${cut.serviceId}" does not exist in services`);
    }
    if (!cut.branches.length) {
      throw new Error(`pruning-cuts[${cut.id}]: must highlight at least one SVG branch group`);
    }
  }
}

export function validateCrew(
  members: readonly CrewMember[],
  credentialList: readonly Credential[],
  currentYear = new Date().getFullYear(),
): void {
  const credentialIds = assertUniqueIds(credentialList, 'credentials');
  for (const cred of credentialList) {
    if (!cred.name.trim()) throw new Error(`credentials[${cred.id}]: name is required`);
    if (!cred.issuer.trim()) throw new Error(`credentials[${cred.id}]: issuer is required`);
    if (!cred.meaning.trim()) throw new Error(`credentials[${cred.id}]: meaning is required`);
  }

  assertUniqueIds(members, 'crew');
  for (const member of members) {
    if (!member.name.trim()) throw new Error(`crew[${member.id}]: name is required`);
    if (!member.role.trim()) throw new Error(`crew[${member.id}]: role is required`);
    if (!member.favouriteTree.trim()) throw new Error(`crew[${member.id}]: favouriteTree is required`);
    if (!member.bio.trim() || member.bio.length > 200) {
      throw new Error(`crew[${member.id}]: bio must be 1–200 characters (got ${member.bio.length})`);
    }
    if (!Number.isInteger(member.climbingSince) || member.climbingSince < 1990 || member.climbingSince > currentYear) {
      throw new Error(`crew[${member.id}]: climbingSince (${member.climbingSince}) must be between 1990 and ${currentYear}`);
    }
    if (!member.credentialIds.length) {
      throw new Error(`crew[${member.id}]: must list at least one credentialId`);
    }
    for (const credId of member.credentialIds) {
      if (!credentialIds.has(credId)) {
        throw new Error(`crew[${member.id}]: unknown credentialId "${credId}"`);
      }
    }
  }
}

export function validateStorm(state: StormLineState, tiers: readonly TriageTier[]): void {
  if (typeof state.active !== 'boolean') throw new Error('stormLine.active: must be boolean');
  if (!state.note.trim()) throw new Error('stormLine.note: required');
  if (!state.restingNote.trim()) throw new Error('stormLine.restingNote: required');

  assertUniqueIds(tiers, 'triage');
  const priorities = new Set<number>();
  for (const tier of tiers) {
    if (!Number.isInteger(tier.priority) || tier.priority < 1 || tier.priority > 4) {
      throw new Error(`triage[${tier.id}]: priority (${tier.priority}) must be 1–4`);
    }
    if (priorities.has(tier.priority)) {
      throw new Error(`triage[${tier.id}]: duplicate priority ${tier.priority}`);
    }
    priorities.add(tier.priority);
    if (!tier.title.trim() || !tier.examples.trim() || !tier.advice.trim()) {
      throw new Error(`triage[${tier.id}]: title, examples and advice are required`);
    }
  }
  if (priorities.size !== 4) {
    throw new Error('triage: must cover all four priorities 1–4');
  }
}

export function validateHistory(rings: readonly HistoryRing[], currentYear = new Date().getFullYear()): void {
  if (!rings.length) throw new Error('history: must contain at least one ring');
  let previousYear = -Infinity;
  const seen = new Set<number>();
  for (const ring of rings) {
    if (!Number.isInteger(ring.year) || ring.year > currentYear) {
      throw new Error(`history[${ring.year}]: year must be an integer no later than ${currentYear}`);
    }
    if (seen.has(ring.year)) {
      throw new Error(`history[${ring.year}]: duplicate year`);
    }
    if (ring.year <= previousYear) {
      throw new Error(`history[${ring.year}]: years must be strictly ascending (previous was ${previousYear})`);
    }
    if (!ring.title.trim() || !ring.text.trim()) {
      throw new Error(`history[${ring.year}]: title and text are required`);
    }
    seen.add(ring.year);
    previousYear = ring.year;
  }
}

export function validateAreas(areaList: readonly ServiceArea[]): void {
  assertUniqueIds(areaList, 'areas');
  for (const area of areaList) {
    if (!area.name.trim()) throw new Error(`areas[${area.id}]: name is required`);
    if (typeof area.mapX !== 'number' || area.mapX < 0 || area.mapX > 100) {
      throw new Error(`areas[${area.id}]: mapX (${area.mapX}) must be within 0–100`);
    }
    if (typeof area.mapY !== 'number' || area.mapY < 0 || area.mapY > 100) {
      throw new Error(`areas[${area.id}]: mapY (${area.mapY}) must be within 0–100`);
    }
  }
}
