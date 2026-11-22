import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { test } from 'node:test';
import { stormLine } from '../content/storm.ts';
import { getStormView } from '../lib/storm-view.ts';

const read = (relPath: string) => readFileSync(new URL(`../${relPath}`, import.meta.url), 'utf8');

test('storm toggle hides header pill and Home storm button and shows resting copy when inactive', () => {
  const activeView = getStormView({ ...stormLine, active: true });
  assert.equal(activeView.showHeaderPill, true);
  assert.equal(activeView.showHomeHeroButton, true);
  assert.equal(activeView.tapeClass, 'hazard-tape');
  assert.match(activeView.message, /Storm line open/);

  const restingView = getStormView({ ...stormLine, active: false });
  assert.equal(restingView.showHeaderPill, false);
  assert.equal(restingView.showHomeHeroButton, false);
  assert.equal(restingView.tapeClass, 'hazard-tape-resting');
  assert.equal(restingView.message, 'Storm line resting: for non-urgent clean-up, send an enquiry.');

  // Verify the UI components gate the pill, hero button, band, Storm head and Contact notice on `active`
  const headerSrc = read('components/site-header.tsx');
  assert.match(headerSrc, /\{stormActive \?/);
  const homeHeroSrc = read('components/home-sections.tsx');
  assert.match(homeHeroSrc, /\{stormActive && stormActionLabel \?/);
  const stormBannerSrc = read('components/storm-banner.tsx');
  assert.match(stormBannerSrc, /stormLineMessage\(state\)/);
  assert.match(stormBannerSrc, /hazard-tape-resting/);
});

test('Storm page and Contact storm notice always include power-line/911 instruction and "Don\'t use this form"', () => {
  const stormPageSrc = read('app/storm/page.tsx');
  assert.match(stormPageSrc, /power utility|utility or 911/i);
  assert.match(stormPageSrc, /911/);
  assert.match(stormPageSrc, /Don(&apos;|')t use the contact form/i);

  const contactNoticeSrc = read('components/storm-banner.tsx');
  assert.match(contactNoticeSrc, /Don(&apos;|')t use this form/i);
  assert.match(contactNoticeSrc, /power lines/i);
  assert.match(contactNoticeSrc, /power utility or 911/i);

  // Also check built HTML when present
  for (const routeFile of ['out/storm/index.html', 'out/contact/index.html']) {
    const abs = new URL(`../${routeFile}`, import.meta.url);
    if (!existsSync(abs)) continue;
    const html = readFileSync(abs, 'utf8');
    assert.match(html, /911/, `${routeFile} must include 911 safety instruction`);
    assert.match(html, /power lines|power utility/i, `${routeFile} must include power-line safety instruction`);
    assert.match(html, /Don(&#x27;|')t use (this|the contact) form/i, `${routeFile} must warn not to use the form for emergencies`);
  }
});

test('Contact, Services and Storm pages never use "booked", "confirmed" or "scheduled" near form copy', () => {
  const forbidden = /\b(booked|confirmed|scheduled)\b/i;

  for (const sourceFile of [
    'app/contact/page.tsx',
    'app/services/page.tsx',
    'app/storm/page.tsx',
    'components/storm-banner.tsx',
    'components/storm-sections.tsx',
    'components/services-sections.tsx',
    'content/business.ts',
  ]) {
    const content = read(sourceFile);
    assert.doesNotMatch(content, forbidden, `${sourceFile} must not imply form enquiries are booked, confirmed or scheduled`);
  }

  for (const builtFile of ['out/contact/index.html', 'out/services/index.html', 'out/storm/index.html']) {
    const abs = new URL(`../${builtFile}`, import.meta.url);
    if (!existsSync(abs)) continue;
    const html = readFileSync(abs, 'utf8');
    // Strip Next.js script payloads to scan visible rendered HTML content
    const visibleHtml = html.replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, '');
    assert.doesNotMatch(visibleHtml, forbidden, `${builtFile} must not render booked/confirmed/scheduled copy`);
  }
});
