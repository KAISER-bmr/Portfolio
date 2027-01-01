import { NAV_ITEMS, SITE_META } from '../content';

export function Masthead() {
  return (
    <header className="masthead">
      <div className="container masthead-inner">
        <a href="#top" className="masthead-brand" aria-label="Back to top">
          {SITE_META.firstName} <span>{SITE_META.lastName}</span>
        </a>

        <nav className="masthead-nav" aria-label="Primary sections">
          {NAV_ITEMS.map((item) => (
            <a key={item.href} href={item.href}>
              {item.label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}
