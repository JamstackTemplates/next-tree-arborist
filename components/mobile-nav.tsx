'use client';

import { useEffect, useId, useRef, useState } from 'react';
import { SiteLink } from './site-link';

export interface NavItem {
  href: string;
  label: string;
}

export function MobileNav({ items, quoteLabel }: { items: readonly NavItem[]; quoteLabel: string }) {
  const [open, setOpen] = useState(false);
  const panelId = useId();
  const triggerRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpen(false);
        triggerRef.current?.focus();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open]);

  return (
    <div className="lg:hidden">
      <button
        ref={triggerRef}
        type="button"
        aria-expanded={open}
        aria-controls={panelId}
        aria-label={open ? 'Close menu' : 'Open menu'}
        onClick={() => setOpen(prev => !prev)}
        className="inline-flex min-h-9 min-w-9 items-center justify-center gap-1 rounded-ui border-2 border-bark bg-bg px-2 py-1 font-mono-stamp text-[0.72rem] font-bold uppercase tracking-wider text-ink sm:min-h-10 sm:px-2.5 sm:text-xs"
      >
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true">
          {open ? (
            <path d="M5 5l14 14M19 5L5 19" />
          ) : (
            <path d="M4 7h16M4 12h16M4 17h16" />
          )}
        </svg>
        <span className="hidden sm:inline">{open ? 'Close' : 'Menu'}</span>
      </button>

      {open ? (
        <div
          id={panelId}
          className="absolute inset-x-0 top-full z-50 border-b-2 border-bark bg-surface px-4 pb-5 pt-3 shadow-lg"
        >
          <nav aria-label="Mobile" className="wrap flex flex-col gap-1">
            {items.map(item => (
              <SiteLink
                key={item.href}
                href={item.href}
                markCurrent="page"
                onClick={() => setOpen(false)}
                className="rope-nav-link justify-between border-b border-line py-2.5 text-lg"
              >
                {item.label}
              </SiteLink>
            ))}
            <div className="pt-3">
              <SiteLink
                href="/contact/"
                onClick={() => setOpen(false)}
                className="button w-full text-center"
              >
                {quoteLabel}
              </SiteLink>
            </div>
          </nav>
        </div>
      ) : null}
    </div>
  );
}
