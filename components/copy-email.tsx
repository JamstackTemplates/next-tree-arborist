'use client';

import { useEffect, useRef, useState } from 'react';

/** Progressive enhancement: the mailto link always works; the copy button appears only with JavaScript. */
export function CopyEmail({ email }: { email: string }) {
  const [supported, setSupported] = useState(false);
  const [state, setState] = useState<'idle' | 'copied' | 'failed'>('idle');
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  useEffect(() => {
    setSupported(typeof navigator !== 'undefined' && !!navigator.clipboard?.writeText);
    return () => clearTimeout(timer.current);
  }, []);

  if (!supported) return null;

  async function copy() {
    try {
      await navigator.clipboard.writeText(email);
      setState('copied');
    } catch {
      setState('failed');
    }
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setState('idle'), 4000);
  }

  return (
    <>
      <button type="button" className="button button-quiet text-sm py-1.5 px-3 min-h-10" onClick={copy}>
        Copy email
      </button>
      <span className="copy-status font-mono-stamp text-xs text-muted" role="status" aria-live="polite">
        {state === 'copied'
          ? 'Copied to clipboard.'
          : state === 'failed'
            ? 'Could not copy — select the address instead.'
            : ''}
      </span>
    </>
  );
}
