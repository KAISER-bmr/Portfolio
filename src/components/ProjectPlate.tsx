import { useState } from 'react';
import { ImageLightbox } from './ImageLightbox';

interface ProjectPlateProps {
  src: string;
  alt: string;
  caption?: string;
  className?: string;
  figureCode: string;
  fallbackTitle: string;
  fallbackBody: string;
  fallbackItems: Array<{ label: string; value: string }>;
}

export function ProjectPlate({
  src,
  alt,
  caption,
  className = '',
  figureCode,
  fallbackTitle,
  fallbackBody,
  fallbackItems,
}: ProjectPlateProps) {
  const [failed, setFailed] = useState(false);
  const [open, setOpen] = useState(false);

  return (
    <>
      <div className={`plate-frame ${className}`}>
        {!failed ? (
          <button
            type="button"
            className="plate-zoom-btn"
            onClick={() => setOpen(true)}
            aria-label={`Open ${alt} full screen`}
          >
            <img
              src={src}
              alt={alt}
              loading="lazy"
              decoding="async"
              onError={() => setFailed(true)}
            />
          </button>
        ) : (
          <div className="plate-fallback" role="img" aria-label={alt}>
            <div className="plate-fallback-top">
              <span className="kicker kicker-accent">{figureCode}</span>
            </div>

            <div>
              <p className="plate-fallback-title">{fallbackTitle}</p>
              <p className="plate-fallback-body">{fallbackBody}</p>
            </div>

            <div className="plate-fallback-foot">
              {fallbackItems.map((item) => (
                <span key={item.label}>
                  <strong>{item.value}</strong> {item.label}
                </span>
              ))}
            </div>
          </div>
        )}
      </div>

      {open && (
        <ImageLightbox
          src={src}
          alt={alt}
          caption={caption}
          onClose={() => setOpen(false)}
        />
      )}
    </>
  );
}
