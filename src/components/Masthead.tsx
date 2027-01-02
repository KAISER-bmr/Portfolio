import { useEffect, useRef, useState } from 'react';
import { NAV_ITEMS, SITE_META } from '../content';

export function Masthead() {
  const navRef = useRef<HTMLElement | null>(null);
  const [hasMoreRight, setHasMoreRight] = useState(false);

  useEffect(() => {
    const el = navRef.current;
    if (!el) return;

    const updateFade = () => {
      setHasMoreRight(el.scrollWidth - el.clientWidth - el.scrollLeft > 4);
    };

    updateFade();
    el.addEventListener('scroll', updateFade, { passive: true });
    window.addEventListener('resize', updateFade);

    return () => {
      el.removeEventListener('scroll', updateFade);
      window.removeEventListener('resize', updateFade);
    };
  }, []);

  return (
    <header className="masthead">
      <div className="container masthead-inner">
        <a href="#top" className="masthead-brand" aria-label="Back to top">
          {SITE_META.firstName} <span>{SITE_META.lastName}</span>
        </a>

        <div className={`masthead-nav-wrap${hasMoreRight ? ' has-fade-right' : ''}`}>
          <nav ref={navRef} className="masthead-nav" aria-label="Primary sections">
            {NAV_ITEMS.map((item) => (
              <a key={item.href} href={item.href}>
                {item.label}
              </a>
            ))}
          </nav>
        </div>
      </div>
    </header>
  );
}
