'use client';

import { useEffect } from 'react';

/** Opens the <details> a link points at, e.g. /work/#reliance-ai-data. */
export function OpenFromHash() {
  useEffect(() => {
    const open = () => {
      const target = document.getElementById(location.hash.slice(1));
      if (target instanceof HTMLDetailsElement) target.open = true;
    };
    open();
    window.addEventListener('hashchange', open);
    return () => window.removeEventListener('hashchange', open);
  }, []);
  return null;
}
