import { HERO_LINKS, SITE_META } from '../content';

export function Hero() {
  return (
    <section id="top" className="hero container" aria-label="Introduction">
      <div className="hero-folio">
        <p className="kicker">{SITE_META.issueLabel}</p>
        <p className="kicker tabular">{SITE_META.locationLabel}</p>
      </div>

      <div className="hero-rule-strong" aria-hidden="true" />

      <div className="hero-grid">
        <div>
          <h1 className="hero-title">
            {SITE_META.firstName}
            <span className="hero-surname">{SITE_META.lastName}</span>
          </h1>
        </div>

        <div className="hero-lead-col">
          <p className="hero-tagline">{SITE_META.tagline}</p>
        </div>
      </div>

      <div className="hero-links-bar" aria-label="Direct profile links">
        {HERO_LINKS.map((link) => (
          <a
            key={link.href}
            href={link.href}
            className="hero-link-item"
            target={link.external ? '_blank' : undefined}
            rel={link.external ? 'noreferrer noopener' : undefined}
          >
            <span className="hero-link-prefix">
              {link.external ? link.shortLabel : 'Email'}
            </span>
            <span>{link.label}</span>
            {link.external && (
              <span className="editorial-link-arrow" aria-hidden="true">
                ↗
              </span>
            )}
          </a>
        ))}
      </div>
    </section>
  );
}
