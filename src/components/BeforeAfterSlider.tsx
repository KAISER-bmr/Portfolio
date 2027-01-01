import { useState } from 'react';
import { PROJECTS } from '../content';

export function BeforeAfterSlider() {
  const {
    beforeImagePath,
    afterImagePath,
    beforeLabel,
    afterLabel,
    sliderCaption,
  } = PROJECTS.sliceOfSuccess;

  const [position, setPosition] = useState(50);
  const [beforeFailed, setBeforeFailed] = useState(false);
  const [afterFailed, setAfterFailed] = useState(false);

  if (beforeFailed || afterFailed) {
    return null;
  }

  return (
    <figure className="compare-wrap" style={{ margin: 0 }}>
      <div className="compare-badge-bar" aria-hidden="true">
        <span className="compare-badge">{beforeLabel}</span>
        <span className="compare-badge compare-badge-right">{afterLabel}</span>
      </div>

      <div className="compare-stage">
        <img
          src={beforeImagePath}
          alt={beforeLabel}
          className="compare-img"
          draggable={false}
          onError={() => setBeforeFailed(true)}
        />

        <div
          className="compare-after-clip"
          style={{ clipPath: `inset(0 0 0 ${position}%)` }}
        >
          <img
            src={afterImagePath}
            alt={afterLabel}
            className="compare-img"
            draggable={false}
            onError={() => setAfterFailed(true)}
          />
        </div>

        <div
          className="compare-divider"
          style={{ left: `${position}%` }}
          aria-hidden="true"
        >
          <div className="compare-handle">↔</div>
        </div>

        <input
          type="range"
          min={0}
          max={100}
          value={position}
          onChange={(e) => setPosition(Number(e.target.value))}
          className="compare-range"
          aria-label="Compare before and after Slice of Success dashboards"
        />
        <div className="compare-focus-ring" aria-hidden="true" />
      </div>
      <figcaption className="caption">{sliderCaption}</figcaption>
    </figure>
  );
}
