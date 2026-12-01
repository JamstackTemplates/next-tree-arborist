'use client';

import { useEffect, useState } from 'react';
import { openingLabel, type OpeningHours } from '../lib/hours';
import { site } from '../lib/site';

/**
 * Office open status badge.
 * Static/no-JS output is neutral ("Office hours"); browser refreshes every minute in the configured IANA zone.
 */
export function OpenBadge({
  hours,
  className = '',
}: {
  hours: readonly OpeningHours[];
  className?: string;
}) {
  const [label, setLabel] = useState('Office hours');

  useEffect(() => {
    if (hours.length === 0) return;
    const update = () => setLabel(openingLabel(hours, site.timeZone));
    update();
    const timer = setInterval(update, 60_000);
    return () => clearInterval(timer);
  }, [hours]);

  if (hours.length === 0) return null;

  const isOpen = label.startsWith('Open now');

  return (
    <span
      className={`inline-flex items-center gap-2 rounded-ui border border-ink/25 bg-bg px-2.5 py-1 font-mono-stamp text-xs font-bold tracking-wider uppercase text-ink ${className}`}
    >
      <span
        aria-hidden="true"
        className={`h-2.5 w-2.5 rounded-full border border-ink/40 ${isOpen ? 'bg-moss' : 'bg-ring'}`}
      />
      <span>{label}</span>
    </span>
  );
}
