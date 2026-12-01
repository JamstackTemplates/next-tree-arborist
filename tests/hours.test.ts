import assert from 'node:assert/strict';
import { test } from 'node:test';
import { business } from '../content/business.ts';
import { DAYS, openingLabel, parseOpeningHours, validateHours, type OpeningHours } from '../lib/hours.ts';

const hours: OpeningHours[] = DAYS.map(day => (day === 'Monday' ? { day } : { day, opens: '09:00', closes: '17:00' }));
const sampleOfficeHours = parseOpeningHours('Mo-Fr 07:00–17:00; Sa 08:00–12:00');
const at = (date: string, zone = 'America/New_York') => openingLabel(hours, zone, new Date(date));
const officeAt = (date: string) => openingLabel(sampleOfficeHours, 'America/Los_Angeles', new Date(date));

test('opening inclusive, closing exclusive; business zone wins over visitor zone', () => {
  assert.equal(at('2026-11-17T13:59:00Z'), 'Closed · opens today at 09:00');
  assert.equal(at('2026-11-17T14:00:00Z'), 'Open now · until 17:00');
  assert.equal(at('2026-11-17T22:00:00Z'), 'Closed · opens Wednesday at 09:00');
  assert.equal(at('2026-11-17T14:00:00Z', 'Asia/Tokyo'), 'Closed · opens Wednesday at 09:00');
});

test('Tall Timber office hours boundaries: Fri 16:59/17:00, Sat 07:59/08:00/12:00, Sun closed (America/Los_Angeles)', () => {
  // Standard time (PST = UTC-8): Fri 2026-01-16, Sat 2026-01-17, Sun 2026-01-18
  assert.equal(officeAt('2026-01-17T00:59:00Z'), 'Open now · until 17:00'); // Fri 16:59 PST
  assert.equal(officeAt('2026-01-17T01:00:00Z'), 'Closed · opens Saturday at 08:00'); // Fri 17:00 PST
  assert.equal(officeAt('2026-01-17T15:59:00Z'), 'Closed · opens today at 08:00'); // Sat 07:59 PST
  assert.equal(officeAt('2026-01-17T16:00:00Z'), 'Open now · until 12:00'); // Sat 08:00 PST
  assert.equal(officeAt('2026-01-17T20:00:00Z'), 'Closed · opens Monday at 07:00'); // Sat 12:00 PST
  assert.equal(officeAt('2026-01-18T18:00:00Z'), 'Closed · opens Monday at 07:00'); // Sun 10:00 PST
});

test('Tall Timber office hours across March and November DST transitions in America/Los_Angeles', () => {
  // March 8, 2026: spring forward 02:00 PST -> 03:00 PDT (UTC-7)
  // Sat Mar 7 (still PST, UTC-8): 07:59 = 15:59Z, 08:00 = 16:00Z
  assert.equal(officeAt('2026-03-07T15:59:00Z'), 'Closed · opens today at 08:00');
  assert.equal(officeAt('2026-03-07T16:00:00Z'), 'Open now · until 12:00');
  // Sun Mar 8 (DST begins): closed all day
  assert.equal(officeAt('2026-03-08T17:00:00Z'), 'Closed · opens Monday at 07:00');
  // Mon Mar 9 (now PDT, UTC-7): 06:59 = 13:59Z, 07:00 = 14:00Z
  assert.equal(officeAt('2026-03-09T13:59:00Z'), 'Closed · opens today at 07:00');
  assert.equal(officeAt('2026-03-09T14:00:00Z'), 'Open now · until 17:00');

  // November 1, 2026: fall back 02:00 PDT -> 01:00 PST (UTC-8)
  // Sat Oct 31 (still PDT, UTC-7): 07:59 = 14:59Z, 08:00 = 15:00Z, 12:00 = 19:00Z
  assert.equal(officeAt('2026-10-31T14:59:00Z'), 'Closed · opens today at 08:00');
  assert.equal(officeAt('2026-10-31T15:00:00Z'), 'Open now · until 12:00');
  assert.equal(officeAt('2026-10-31T19:00:00Z'), 'Closed · opens Monday at 07:00');
  // Mon Nov 2 (now PST, UTC-8): 06:59 = 14:59Z, 07:00 = 15:00Z
  assert.equal(officeAt('2026-11-02T14:59:00Z'), 'Closed · opens today at 07:00');
  assert.equal(officeAt('2026-11-02T15:00:00Z'), 'Open now · until 17:00');
});

test('closed weekdays and week wrap find the next service', () => {
  assert.equal(at('2026-11-16T18:00:00Z'), 'Closed · opens Tuesday at 09:00');
  assert.equal(at('2026-11-15T23:00:00Z'), 'Closed · opens Tuesday at 09:00');
  assert.equal(openingLabel(DAYS.map(day => ({ day })), 'UTC'), 'Closed · see opening hours');
});

test('missing/invalid zones stay neutral and DST changes preserve local service times', () => {
  assert.equal(at('2026-11-17T14:00:00Z', ''), 'See opening hours');
  assert.equal(at('2026-11-17T14:00:00Z', 'Mars/Base'), 'See opening hours');
  assert.equal(at('2026-03-08T12:59:00Z'), 'Closed · opens today at 09:00');
  assert.equal(at('2026-03-08T13:00:00Z'), 'Open now · until 17:00');
  assert.equal(at('2026-11-01T13:59:00Z'), 'Closed · opens today at 09:00');
  assert.equal(at('2026-11-01T14:00:00Z'), 'Open now · until 17:00');
});

test('invalid/incomplete/overnight intervals name the weekday to fix', () => {
  assert.doesNotThrow(() => validateHours(hours));
  if (business.officeHours.length) assert.doesNotThrow(() => validateHours(business.officeHours));
  assert.deepEqual(parseOpeningHours(''), []);
  for (const opens of ['24:00', '9:00', '18:00']) {
    assert.throws(() => validateHours(hours.map(x => (x.day === 'Tuesday' ? { ...x, opens } : x))), /Tuesday/);
  }
  assert.throws(() => validateHours(hours.slice(1)), /Monday/);
  assert.throws(
    () => validateHours(hours.map(x => (x.day === 'Tuesday' ? { ...x, closes: undefined } : x))),
    /Tuesday/,
  );
});
