import { useState, type PointerEvent } from 'react';
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from 'motion/react';
import { ABOUT, SITE_META } from '../content';
import { useIsFinePointer } from '../hooks/useAssetAvailable';

export function About() {
  const [photoVisible, setPhotoVisible] = useState(true);
  const [activeSkill, setActiveSkill] = useState<string | null>(null);
  const isFinePointer = useIsFinePointer();
  const prefersReducedMotion = useReducedMotion();

  const rawRotateX = useMotionValue(0);
  const rawRotateY = useMotionValue(0);
  const rotateX = useSpring(rawRotateX, { stiffness: 180, damping: 20 });
  const rotateY = useSpring(rawRotateY, { stiffness: 180, damping: 20 });

  const handlePointerMove = (e: PointerEvent<HTMLDivElement>) => {
    if (!isFinePointer || prefersReducedMotion) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    rawRotateY.set((px - 0.5) * 11);
    rawRotateX.set((0.5 - py) * 11);
  };

  const handlePointerLeave = () => {
    rawRotateX.set(0);
    rawRotateY.set(0);
  };

  const handleSkillTap = (name: string) => {
    setActiveSkill((prev) => (prev === name ? null : name));
  };

  return (
    <section id="about" className="section-block container" aria-labelledby="about-heading">
      <div className="section-header">
        <h2 id="about-heading" className="kicker">
          {ABOUT.kicker}
        </h2>
        <span className="section-meta tabular">{ABOUT.years}</span>
      </div>

      <div className={photoVisible ? 'about-grid' : 'about-grid about-grid-full'}>
        {photoVisible && (
          <figure className="about-photo-col" style={{ margin: 0 }}>
            <div className="tilt-stage">
              <motion.div
                className="portrait-frame"
                onPointerMove={handlePointerMove}
                onPointerLeave={handlePointerLeave}
                style={
                  isFinePointer && !prefersReducedMotion
                    ? { rotateX, rotateY }
                    : undefined
                }
                whileTap={prefersReducedMotion ? undefined : { scale: 0.98 }}
                transition={{ type: 'spring', stiffness: 320, damping: 24 }}
              >
                <div className="portrait-inner">
                  <img
                    src={SITE_META.photoPath}
                    alt={`Head and shoulders portrait of ${SITE_META.name}`}
                    className="portrait-img-crop"
                    loading="lazy"
                    decoding="async"
                    onError={() => setPhotoVisible(false)}
                  />
                </div>
              </motion.div>
            </div>
            <figcaption className="caption">{ABOUT.photoCaption}</figcaption>
          </figure>
        )}

        <div className="about-body-col">
          <div>
            <h3 className="about-degree">
              {ABOUT.degree}
              <em>{ABOUT.specialisation}</em>
            </h3>
            <p className="about-meta-line">
              <span>{ABOUT.university}</span>
              <span className="about-meta-sep" aria-hidden="true">
                ·
              </span>
              <span className="tabular">{ABOUT.years}</span>
            </p>
            <p className="about-seeking">{ABOUT.seeking}</p>
          </div>

          <div className="about-story">
            <h4 className="about-story-heading">{ABOUT.storyHeading}</h4>
            {ABOUT.storyParagraphs.map((paragraph) => (
              <p className="about-story-paragraph" key={paragraph.slice(0, 24)}>
                {paragraph}
              </p>
            ))}
          </div>

          <div className="skills-group">
            <p className="kicker">{ABOUT.coreSkillsHeading}</p>

            <div className="skills-grid" role="group" aria-label="Core technical skills">
              {ABOUT.coreSkills.map((skill) => {
                const isActive = activeSkill === skill.name;
                return (
                  <motion.button
                    key={skill.name}
                    type="button"
                    className={`skill-cell${isActive ? ' is-active' : ''}`}
                    onClick={() => handleSkillTap(skill.name)}
                    aria-pressed={isActive}
                    whileTap={prefersReducedMotion ? undefined : { scale: 0.97 }}
                    transition={{ type: 'spring', stiffness: 420, damping: 26 }}
                  >
                    <span className="skill-index tabular">{skill.index}</span>
                    <span className="skill-name">{skill.name}</span>
                    <span className="skill-note">{skill.roleNote}</span>
                  </motion.button>
                );
              })}
            </div>

            <p className="secondary-skills" aria-label="Additional tools and technologies">
              <span className="secondary-skills-label">{ABOUT.secondaryHeading}:</span>
              {ABOUT.secondarySkills.map((tool, idx) => (
                <span key={tool}>
                  {tool}
                  {idx < ABOUT.secondarySkills.length - 1 && (
                    <span className="secondary-dot" aria-hidden="true">
                      {' '}
                      ·
                    </span>
                  )}
                </span>
              ))}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
