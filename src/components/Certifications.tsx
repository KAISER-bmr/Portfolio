import { OTHER_CERTIFICATIONS, SCORED_CERTIFICATIONS } from '../content';

const TICKS = [0, 250, 500, 750, 1000];

export function Certifications() {
  return (
    <section
      id="certifications"
      className="section-block container"
      aria-labelledby="certifications-heading"
    >
      <div className="section-header">
        <h2 id="certifications-heading" className="kicker">
          04 / Certifications
        </h2>
        <span className="section-meta tabular">05 Credentials</span>
      </div>

      {/* Scored Microsoft Azure exams on an honest 0-1000 ruler */}
      <div className="cert-scores-grid">
        {SCORED_CERTIFICATIONS.map((cert) => {
          const percent = (cert.score / cert.maxScore) * 100;
          return (
            <article className="cert-score-card" key={cert.code}>
              <div className="cert-score-head">
                <div>
                  <span className="cert-score-code">
                    {cert.issuer} · {cert.code}
                  </span>
                  <h3 className="cert-score-title">{cert.name}</h3>
                </div>
                <div className="cert-score-num tabular">
                  {cert.score}
                  <span>/{cert.maxScore}</span>
                </div>
              </div>

              <div
                className="ruler"
                role="img"
                aria-label={`${cert.name} (${cert.code}) exam score ${cert.score} out of ${cert.maxScore}`}
              >
                <div className="ruler-line" />
                {TICKS.map((tick) => (
                  <div
                    key={tick}
                    className={`ruler-tick${
                      tick === 0 || tick === 1000 ? ' ruler-tick-end' : ''
                    }`}
                    style={{ left: `${(tick / 1000) * 100}%` }}
                  />
                ))}
                <div className="ruler-pin" style={{ left: `${percent}%` }} />
              </div>
              <div className="ruler-labels tabular" aria-hidden="true">
                <span>0</span>
                <span>500</span>
                <span>1000</span>
              </div>
            </article>
          );
        })}
      </div>

      {/* Remaining credentials in a clean ruled typographic ledger */}
      <div className="cert-ledger">
        {OTHER_CERTIFICATIONS.map((cert) => (
          <article className="cert-ledger-item" key={cert.name}>
            <span className="cert-ledger-issuer">{cert.issuer}</span>
            <h3 className="cert-ledger-name">{cert.name}</h3>
          </article>
        ))}
      </div>
    </section>
  );
}
