import { PROJECTS } from '../content';
import { BeforeAfterSlider } from './BeforeAfterSlider';
import { CountUpNumber } from './CountUpNumber';
import { FakeNewsChart } from './FakeNewsChart';
import { ProjectPlate } from './ProjectPlate';
import { RevenueShareChart } from './RevenueShareChart';

export function Projects() {
  const { retailPulse, sliceOfSuccess, fakeNews, phishing, olist } = PROJECTS;

  return (
    <section
      id="projects"
      className="section-block container"
      aria-labelledby="projects-heading"
    >
      <div className="section-header">
        <h2 id="projects-heading" className="kicker">
          02 / Selected Projects
        </h2>
        <span className="section-meta tabular">05 Studies</span>
      </div>

      {/* 01. RetailPulse — ~60% Dashboard Spread */}
      <article className="project-spread">
        <div className="project-row project-row-media-right">
          <div>
            <span className="project-numeral tabular">{retailPulse.index}</span>
            <p className="kicker" style={{ marginTop: '0.65rem' }}>
              {retailPulse.kicker}
            </p>
            <h3 className="project-title">{retailPulse.title}</h3>
            <p className="project-stack-line">{retailPulse.stack.join(' · ')}</p>
            <p className="project-summary">{retailPulse.summary}</p>

            <div className="fact-strip" aria-label="RetailPulse architectural summary">
              {retailPulse.facts.map((fact) => (
                <div className="fact-cell" key={fact.label}>
                  <span className="fact-value tabular">{fact.value}</span>
                  <span className="fact-label">{fact.label}</span>
                </div>
              ))}
            </div>

            <div className="project-repo-wrap">
              <a
                href={retailPulse.repoUrl}
                target="_blank"
                rel="noreferrer noopener"
                className="editorial-link"
              >
                <span>{retailPulse.repoLabel}</span>
                <span className="editorial-link-arrow" aria-hidden="true">
                  ↗
                </span>
              </a>
            </div>
          </div>

          <figure style={{ margin: 0 }}>
            <ProjectPlate
              src={retailPulse.imagePath}
              alt={retailPulse.imageAlt}
              caption={retailPulse.caption}
              className="plate-retailpulse"
              figureCode="Fig. 02"
              fallbackTitle="RetailPulse — Database to Dashboard"
              fallbackBody="Normalised PostgreSQL schema, regional SQL analysis, REST API endpoints, and three-page Power BI reporting suite."
              fallbackItems={[
                { value: '6', label: 'tables' },
                { value: '8', label: 'regions' },
                { value: '8', label: 'endpoints' },
                { value: '3', label: 'pages' },
              ]}
            />
            <figcaption className="caption">{retailPulse.caption}</figcaption>
          </figure>
        </div>
      </article>

      {/* 02. Slice of Success — Full-Width Data Story Spread */}
      <article className="project-spread">
        <div>
          <div className="project-title-row">
            <span className="project-numeral tabular">{sliceOfSuccess.index}</span>
            <p className="kicker">{sliceOfSuccess.kicker}</p>
          </div>
          <h3 className="project-title">{sliceOfSuccess.title}</h3>
          <p className="slice-lead">{sliceOfSuccess.lead}</p>
        </div>

        <div className="kpi-band" aria-label="Slice of Success headline metrics">
          {sliceOfSuccess.kpis.map((kpi) => (
            <div className="kpi-cell" key={kpi.label}>
              <CountUpNumber
                end={kpi.end}
                decimals={kpi.decimals}
                suffix={kpi.suffix}
                className="kpi-number tabular"
              />
              <span className="kpi-caption">{kpi.label}</span>
            </div>
          ))}
          <div className="kpi-cell">
            <span className="kpi-number kpi-number-accent tabular">
              {sliceOfSuccess.peakHoursValue}
            </span>
            <span className="kpi-caption">{sliceOfSuccess.peakHoursLabel}</span>
          </div>
        </div>

        <div className="project-row project-row-slider-left slice-visual-row">
          <BeforeAfterSlider />
          <RevenueShareChart />
        </div>

        <div className="project-repo-wrap">
          <a
            href={sliceOfSuccess.repoUrl}
            target="_blank"
            rel="noreferrer noopener"
            className="editorial-link"
          >
            <span>{sliceOfSuccess.repoLabel}</span>
            <span className="editorial-link-arrow" aria-hidden="true">
              ↗
            </span>
          </a>
        </div>
      </article>

      {/* 03. Fake News Detection — Redrawn Palette Chart (~62% width) */}
      <article className="project-spread">
        <div className="project-row project-row-media-right">
          <div>
            <span className="project-numeral tabular">{fakeNews.index}</span>
            <p className="kicker" style={{ marginTop: '0.65rem' }}>
              {fakeNews.kicker}
            </p>
            <h3 className="project-title">{fakeNews.title}</h3>
            <p className="project-stack-line tabular">
              {fakeNews.datasetSize} · {fakeNews.datasetName}
            </p>
            <p className="project-summary">{fakeNews.summary}</p>

            <div className="key-result-callout">
              <span className="kicker kicker-accent">{fakeNews.highlightLabel}</span>
              <p className="key-result-line tabular">{fakeNews.highlightValue}</p>
            </div>

            <div className="project-repo-wrap">
              <a
                href={fakeNews.repoUrl}
                target="_blank"
                rel="noreferrer noopener"
                className="editorial-link"
              >
                <span>{fakeNews.repoLabel}</span>
                <span className="editorial-link-arrow" aria-hidden="true">
                  ↗
                </span>
              </a>
            </div>
          </div>

          <FakeNewsChart />
        </div>
      </article>

      {/* 04. Phishing Email Detection — Offset Margin Note + Comparative Matrix */}
      <article className="project-spread">
        <div className="project-row project-row-margin">
          <aside className="margin-note phishing-aside" aria-label="Phishing study specifications">
            <div>
              <span className="margin-stat tabular">{phishing.datasetSize}</span>
              <span className="margin-stat-label">{phishing.datasetName}</span>
            </div>
            <div>
              <p className="kicker" style={{ color: 'var(--ink)' }}>
                Features
              </p>
              <p className="caption" style={{ marginTop: '0.25rem' }}>
                {phishing.features}
              </p>
            </div>
            <div>
              <p className="caption" style={{ marginTop: 0 }}>
                {phishing.sharedRepoNote}
              </p>
              <div style={{ marginTop: '0.55rem' }}>
                <a
                  href={phishing.repoUrl}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="editorial-link"
                >
                  <span>IICT Repo</span>
                  <span className="editorial-link-arrow" aria-hidden="true">
                    ↗
                  </span>
                </a>
              </div>
            </div>
          </aside>

          <div className="phishing-head">
            <div className="project-title-row">
              <span className="project-numeral tabular">{phishing.index}</span>
              <p className="kicker">{phishing.kicker}</p>
            </div>
            <h3 className="project-title">{phishing.title}</h3>
            <p className="project-summary">{phishing.summary}</p>
          </div>

          <div className="matrix-wrap phishing-matrix">
            <p className="kicker">{phishing.matrixTitle}</p>
            <table className="matrix-table">
              <thead>
                <tr>
                  <th scope="col">Model family</th>
                  <th scope="col">03 · Fake news</th>
                  <th scope="col">04 · Phishing</th>
                </tr>
              </thead>
              <tbody>
                {phishing.matrix.map((row) => (
                  <tr key={row.model}>
                    <td>{row.model}</td>
                    <td>
                      {row.fakeNews ? (
                        <span
                          className="matrix-dot"
                          role="img"
                          aria-label="Included in Fake news detection"
                        />
                      ) : (
                        <span className="matrix-dash" aria-label="Not included">
                          —
                        </span>
                      )}
                    </td>
                    <td>
                      {row.phishing ? (
                        <span
                          className="matrix-dot"
                          role="img"
                          aria-label="Included in Phishing email detection"
                        />
                      ) : (
                        <span className="matrix-dash" aria-label="Not included">
                          —
                        </span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </article>

      {/* 05. Olist E-Commerce Analysis — ~62% Dashboard Left / Single Key Result Right */}
      <article className="project-spread">
        <div className="project-row project-row-media-left">
          <figure style={{ margin: 0 }}>
            <ProjectPlate
              src={olist.imagePath}
              alt={olist.imageAlt}
              caption={olist.caption}
              className="plate-olist"
              figureCode="Fig. 05"
              fallbackTitle="Olist E-Commerce — Hackathon Dashboard"
              fallbackBody="Collaborative data analytics hackathon project. Built the dashboard interface and contributed to the analysis code."
              fallbackItems={[
                { value: '8.1%', label: 'late rate' },
                { value: '96.476K', label: 'delivered orders' },
              ]}
            />
            <figcaption className="caption">{olist.caption}</figcaption>
          </figure>

          <div className="olist-note-col">
            <span className="project-numeral tabular">{olist.index}</span>
            <p className="kicker" style={{ marginTop: '0.65rem' }}>
              {olist.kicker}
            </p>
            <h3 className="project-title">{olist.title}</h3>

            <div className="key-result-callout">
              <span className="key-result-big tabular">{olist.keyResultValue}</span>
              <span className="key-result-sub">
                {olist.keyResultLabel} {olist.keyResultContext}
              </span>
            </div>

            <p className="project-summary">{olist.roleNote}</p>

            <div className="project-repo-wrap">
              <a
                href={olist.repoUrl}
                target="_blank"
                rel="noreferrer noopener"
                className="editorial-link"
              >
                <span>{olist.repoLabel}</span>
                <span className="editorial-link-arrow" aria-hidden="true">
                  ↗
                </span>
              </a>
            </div>
          </div>
        </div>
      </article>
    </section>
  );
}
