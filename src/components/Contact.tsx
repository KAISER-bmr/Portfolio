import { useState } from 'react';
import { SITE_META } from '../content';
import { useAssetAvailable } from '../hooks/useAssetAvailable';

export function Contact() {
  const resumeAvailable = useAssetAvailable(SITE_META.resumePath);
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(SITE_META.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      // Fallback: open mail client if clipboard is blocked
      window.location.href = `mailto:${SITE_META.email}`;
    }
  };

  return (
    <footer
      id="contact"
      className="section-block contact-section container"
      aria-labelledby="contact-heading"
    >
      <div className="section-header">
        <h2 id="contact-heading" className="kicker">
          05 / Contact
        </h2>
        <span className="section-meta">{SITE_META.locationLabel}</span>
      </div>

      <div className="editorial-grid">
        <div className="col-span-6">
          <h3 className="contact-headline">
            Let&apos;s talk <em>data.</em>
          </h3>
        </div>

        <div className="col-span-6 contact-actions-col">
          <div className="contact-email-row">
            <a
              href={`mailto:${SITE_META.email}`}
              className="contact-email-link"
            >
              {SITE_META.email}
            </a>
            <button
              type="button"
              onClick={handleCopyEmail}
              className="btn-flat"
              aria-live="polite"
            >
              {copied ? 'Copied' : 'Copy email'}
            </button>
          </div>

          {resumeAvailable && (
            <a
              href={SITE_META.resumePath}
              download="Prathamesh Chaumwal.pdf"
              className="btn-flat btn-accent"
            >
              Download Résumé ↓
            </a>
          )}
        </div>
      </div>

      <div className="colophon">
        <span>
          {SITE_META.name} · {SITE_META.locationLabel}
        </span>

        <div className="colophon-links">
          <a
            href={SITE_META.githubUrl}
            target="_blank"
            rel="noreferrer noopener"
          >
            GitHub ↗
          </a>
          <a
            href={SITE_META.linkedinUrl}
            target="_blank"
            rel="noreferrer noopener"
          >
            LinkedIn ↗
          </a>
          <a href="#top">Back to top ↑</a>
        </div>
      </div>
    </footer>
  );
}
