import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { prefersReducedMotion } from '../utils/useEditorialMotion';
import './ScrollJourneyPath.css';

gsap.registerPlugin(ScrollTrigger);

export const JOURNEY_STAGES = [
  { id: '01', stage: 'Beginner', detail: 'Starting from foundational curiosity' },
  { id: '02', stage: 'Learning', detail: 'Developing practical business & tech skills' },
  { id: '03', stage: 'Building', detail: 'Creating real-world projects & case briefs' },
  { id: '04', stage: 'Industry Ready', detail: 'Tools, resume clarity & mentor feedback' },
  { id: '05', stage: 'First Placement', detail: 'Transitioning into your first opportunity' },
  { id: '06', stage: 'Career Growth', detail: 'Moving toward stronger roles & impact' },
];

const JOURNEY_PATH = 'M 178 92 C 470 128, 690 150, 616 240 C 544 328, 218 258, 202 372 C 184 500, 760 388, 706 516 C 666 610, 250 546, 300 664 C 342 760, 700 672, 782 784';

const JOURNEY_POINTS = [
  { x: 178, y: 92 },
  { x: 616, y: 240 },
  { x: 202, y: 372 },
  { x: 706, y: 516 },
  { x: 300, y: 664 },
  { x: 782, y: 784 },
];

export function ScrollJourneyPath() {
  const sectionRef = useRef(null);
  const pathRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const section = sectionRef.current;
    const path = pathRef.current;
    if (!section || !path) return undefined;

    const length = path.getTotalLength();
    path.style.strokeDasharray = `${length}`;
    const reducedMotion = prefersReducedMotion();
    path.style.strokeDashoffset = reducedMotion ? '0' : `${length}`;
    if (reducedMotion) setActiveIndex(JOURNEY_STAGES.length - 1);

    const ctx = gsap.context(() => {
      gsap.to({ value: reducedMotion ? 1 : 0 }, {
        value: 1,
        ease: 'none',
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: 'bottom bottom',
          scrub: 0.5,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            const drawn = length * self.progress;
            path.style.strokeDashoffset = `${length - drawn}`;
            setActiveIndex(Math.min(JOURNEY_STAGES.length - 1, Math.floor(self.progress * JOURNEY_STAGES.length)));
          },
        },
      });
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="journey-story-section" aria-labelledby="journey-story-title">
      <div className="journey-story__sticky">
        <div className="journey-story__intro">
          <span className="eyebrow">A Six-Stage Learning Journey</span>
          <h2 id="journey-story-title">
            From Beginner to Career Growth
          </h2>
          <p>See how curiosity becomes practical skills, real projects, industry readiness and long-term growth.</p>
          <span className="journey-story__scroll-note">Scroll through the journey</span>
        </div>

        <div className="journey-story__map" aria-label="Career journey stages">
          <svg
            className="journey-story__svg"
            viewBox="0 0 900 860"
            preserveAspectRatio="xMidYMid meet"
            fill="none"
            aria-hidden="true"
          >
            <path d={JOURNEY_PATH} className="journey-story__guide" />
            <path ref={pathRef} d={JOURNEY_PATH} className="journey-story__active" />
            {JOURNEY_POINTS.map((point, index) => (
              <circle
                key={JOURNEY_STAGES[index].id}
                cx={point.x}
                cy={point.y}
                r="11"
                className={`journey-story__node ${index <= activeIndex ? 'journey-story__node--active' : ''}`}
              />
            ))}
          </svg>

          <ol className="journey-story__stages">
            {JOURNEY_STAGES.map((item, index) => (
              <li
                key={item.id}
                className={`journey-story__stage journey-story__stage--${index + 1} ${index === activeIndex ? 'journey-story__stage--active' : ''} ${index < activeIndex ? 'journey-story__stage--passed' : ''}`}
              >
                <span className="journey-story__stage-num">{item.id}</span>
                <div>
                  <strong>{item.stage}</strong>
                  <span>{item.detail}</span>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
