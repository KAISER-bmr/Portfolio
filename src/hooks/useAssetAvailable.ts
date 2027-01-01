import { useEffect, useState } from 'react';

/**
 * Checks whether a static file inside `public/` actually exists (not an SPA HTML fallback).
 * Returns `false` while checking or if missing, so UI elements like the résumé button
 * hide cleanly without broken links or layout jumps.
 */
export function useAssetAvailable(url: string): boolean {
  const [available, setAvailable] = useState(false);

  useEffect(() => {
    let active = true;
    const controller = new AbortController();

    fetch(url, { method: 'HEAD', signal: controller.signal })
      .then((res) => {
        if (!active) return;
        const ct = res.headers.get('content-type') ?? '';
        // Vite dev server & Vercel SPA rewrites return text/html with 200 for missing paths
        const isHtmlFallback = ct.includes('text/html');
        setAvailable(res.ok && !isHtmlFallback);
      })
      .catch(() => {
        if (active) setAvailable(false);
      });

    return () => {
      active = false;
      controller.abort();
    };
  }, [url]);

  return available;
}

/**
 * Detects whether the user is primarily on a fine pointer (mouse/trackpad) vs touch.
 */
export function useIsFinePointer(): boolean {
  const [isFine, setIsFine] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mq = window.matchMedia('(hover: hover) and (pointer: fine)');
    const update = () => setIsFine(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);

  return isFine;
}
