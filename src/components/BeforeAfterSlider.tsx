import { useState } from 'react';
import { PROJECTS } from '../content';
import { ImageLightbox } from './ImageLightbox';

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
  const [activeLightbox, setActiveLightbox] = useState<'before' | 'after' | null>(null);

  if (beforeFailed || afterFailed) {
    return null;
  }

  return (
    <>
      <figure className="compare-wrap" style={{ margin: 0 }}>
        <div className="compare-badge-bar">
          <button
            type="button"
            className="compare-badge compare-badge-btn"
            onClick={() => setActiveLightbox('before')}
            aria-label={`Open ${beforeLabel} full screen`}
          >
            {beforeLabel} ↗
          </button>
          <button
            type="button"
            className="compare-badge compare-badge-right compare-badge-btn"
            onClick={() => setActiveLightbox('after')}
            aria-label={`Open ${afterLabel} full screen`}
          >
            {afterLabel} ↗
          </button>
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

      {activeLightbox === 'before' && (
        <ImageLightbox
          src={beforeImagePath}
          alt={beforeLabel}
          caption={`Slice of Success — ${beforeLabel}`}
          onClose={() => setActiveLightbox(null)}
        />
      )}
      {activeLightbox === 'after' && (
        <ImageLightbox
          src={afterImagePath}
          alt={afterLabel}
          caption={`Slice of Success — ${afterLabel}`}
          onClose={() => setActiveLightbox(null)}
        />
      )}
    </>
  );
}
