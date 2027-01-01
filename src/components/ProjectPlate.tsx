import { useState } from 'react';

interface ProjectPlateProps {
  src: string;
  alt: string;
  className?: string;
  figureCode: string;
  fallbackTitle: string;
  fallbackBody: string;
  fallbackItems: Array<{ label: string; value: string }>;
}

export function ProjectPlate({
  src,
  alt,
  className = '',
  figureCode,
  fallbackTitle,
  fallbackBody,
  fallbackItems,
}: ProjectPlateProps) {
  const [failed, setFailed] = useState(false);

  return (
    <div className={`plate-frame ${className}`}>
      {!failed ? (
        <img
          src={src}
          alt={alt}
          loading="lazy"
          decoding="async"
          onError={() => setFailed(true)}
        />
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
  );
}
