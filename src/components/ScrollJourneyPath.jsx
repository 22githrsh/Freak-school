import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { prefersReducedMotion } from '../utils/useEditorialMotion';
import './ScrollJourneyPath.css';

gsap.registerPlugin(ScrollTrigger);

export const JOURNEY_STAGES = [
  {
    id: '01',
    stage: 'Beginner',
    detail: 'Starting with foundational curiosity and zero prerequisites.',
    outcome: 'Curiosity & first questions',
  },
  {
    id: '02',
    stage: 'Learning',
    detail: 'Developing practical business, brand, and product skills.',
    outcome: 'Applied core fluency',
  },
  {
    id: '03',
    stage: 'Building',
    detail: 'Creating real-world projects, teardowns, and case briefs.',
    outcome: 'Tangible proof of work',
  },
  {
    id: '04',
    stage: 'Industry Ready',
    detail: 'Resume clarity, structured thinking, and mentor feedback.',
    outcome: 'Professional confidence',
  },
  {
    id: '05',
    stage: 'First Placement',
    detail: 'Transitioning from learning into your first professional opportunity.',
    outcome: 'First real-world role',
  },
  {
    id: '06',
    stage: 'Career Growth',
    detail: 'Moving toward stronger roles, broader ownership, and long-term growth.',
    outcome: 'Compounding momentum',
  },
];

/**
 * Generous, organically winding S-curve path well inside the 760x640 viewBox
 * so curves, milestone emblems, and labels never clip on any viewport.
 */
const WINDING_PATH =
  'M 135 92 C 360 32, 625 78, 605 182 C 585 280, 155 215, 138 318 C 122 418, 635 348, 618 446 C 600 538, 225 488, 286 554 C 344 616, 535 595, 622 548';

const MILESTONE_NODES = [
  { id: '01', x: 135, y: 92, labelX: 175, labelY: 82, align: 'start', t: 0.0 },
  { id: '02', x: 605, y: 182, labelX: 562, labelY: 174, align: 'end', t: 0.2 },
  { id: '03', x: 138, y: 318, labelX: 178, labelY: 310, align: 'start', t: 0.4 },
  { id: '04', x: 618, y: 446, labelX: 575, labelY: 438, align: 'end', t: 0.6 },
  { id: '05', x: 286, y: 554, labelX: 242, labelY: 546, align: 'end', t: 0.8 },
  { id: '06', x: 622, y: 548, labelX: 582, labelY: 504, align: 'end', t: 0.96 },
];

/**
 * Renders a distinct SVG emblem for each career milestone rather than identical pins.
 */
function MilestoneEmblem({ id, active }) {
  const strokeColor = active ? '#FFFFFF' : '#0C0A3E';
  const fillBg = active ? '#0060FF' : '#FFFFFF';
  const ringColor = active ? '#0060FF' : 'rgba(12, 10, 62, 0.22)';

  return (
    <g className={`journey-emblem ${active ? 'journey-emblem--active' : ''}`}>
      <circle cx="0" cy="0" r="24" fill="none" stroke={ringColor} strokeWidth="1.5" strokeDasharray={active ? 'none' : '3 4'} />
      <circle cx="0" cy="0" r="18" fill={fillBg} stroke={active ? '#0060FF' : '#0C0A3E'} strokeWidth="1.8" />

      {id === '01' && (
        // 01 Beginner: 4-point spark
        <path
          d="M0 -8 L2.2 -2.2 L8 0 L2.2 2.2 L0 8 L-2.2 2.2 L-8 0 L-2.2 -2.2 Z"
          fill={strokeColor}
        />
      )}

      {id === '02' && (
        // 02 Learning: Open book / dual pages
        <path
          d="M-8 -5 C-4 -6 0 -4 0 -4 C0 -4 4 -6 8 -5 L8 5 C4 4 0 6 0 6 C0 6 -4 4 -8 5 Z M0 -4 L0 6"
          fill="none"
          stroke={strokeColor}
          strokeWidth="1.6"
          strokeLinejoin="round"
        />
      )}

      {id === '03' && (
        // 03 Building: Layered blueprint blocks
        <g fill="none" stroke={strokeColor} strokeWidth="1.6" strokeLinejoin="round">
          <rect x="-7" y="-7" width="6.5" height="6.5" rx="1" />
          <rect x="0.5" y="-7" width="6.5" height="6.5" rx="1" />
          <rect x="-3.5" y="0.5" width="10.5" height="6.5" rx="1" />
        </g>
      )}

      {id === '04' && (
        // 04 Industry Ready: Verified shield + check
        <g fill="none" stroke={strokeColor} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
          <path d="M0 -8 L7 -5 V1 C7 5 3.5 7.5 0 9 C-3.5 7.5 -7 5 -7 1 V-5 Z" />
          <path d="M-3 0.5 L-0.8 2.8 L3.5 -2" />
        </g>
      )}

      {id === '05' && (
        // 05 First Placement: Launch doorway + upward arrow
        <g fill="none" stroke={strokeColor} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
          <path d="M-6 7 V-5 H2" />
          <path d="M-1 4 L7 -4 M2 -4 H7 V1" />
        </g>
      )}

      {id === '06' && (
        // 06 Career Growth: Ascending curve + peak node
        <g fill="none" stroke={strokeColor} strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
          <path d="M-8 6 L-2 1 L2 3 L8 -6" />
          <path d="M4 -6 H8 V-2" />
        </g>
      )}
    </g>
  );
}

export function ScrollJourneyPath() {
  const sectionRef = useRef(null);
  const pathRef = useRef(null);
  const tipRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const section = sectionRef.current;
    const path = pathRef.current;
    if (!section || !path) return undefined;

    const length = path.getTotalLength();
    path.style.strokeDasharray = `${length}`;
    const reduced = prefersReducedMotion();

    if (reduced) {
      path.style.strokeDashoffset = '0';
      setActiveIndex(JOURNEY_STAGES.length - 1);
      return undefined;
    }

    path.style.strokeDashoffset = `${length}`;

    const ctx = gsap.context(() => {
      const proxy = { p: 0 };
      gsap.to(proxy, {
        p: 1,
        ease: 'none',
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: 'bottom bottom',
          scrub: 0.45,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            const progress = self.progress;
            const drawn = length * progress;
            path.style.strokeDashoffset = `${length - drawn}`;

            if (tipRef.current) {
              const pt = path.getPointAtLength(Math.min(length, Math.max(0, drawn)));
              tipRef.current.setAttribute('transform', `translate(${pt.x.toFixed(1)}, ${pt.y.toFixed(1)})`);
            }

            let reachedIdx = 0;
            MILESTONE_NODES.forEach((node, idx) => {
              if (progress >= node.t) reachedIdx = idx;
            });
            setActiveIndex(reachedIdx);
          },
        },
      });
    }, section);

    return () => ctx.revert();
  }, []);

  const currentStage = JOURNEY_STAGES[activeIndex] || JOURNEY_STAGES[0];

  return (
    <section
      ref={sectionRef}
      className="journey-story-section section--cream"
      aria-labelledby="journey-story-title"
    >
      <div className="journey-story__sticky">
        {/* Left Column: Narrative + Live Active Stage Spotlight */}
        <div className="journey-story__intro">
          <span className="eyebrow">Career Growth Journey</span>
          <h2 id="journey-story-title">
            From Beginner to <span className="editorial-italic">Career Growth</span>
          </h2>
          <p className="muted-on-cream">
            Watch how foundational curiosity evolves into applied skills, real projects, industry
            readiness, your first professional opportunity, and long-term momentum.
          </p>

          <div className="journey-spotlight" aria-live="polite">
            <div className="journey-spotlight__head">
              <span className="journey-spotlight__step">Stage {currentStage.id} / 06</span>
              <span className="journey-spotlight__outcome">{currentStage.outcome}</span>
            </div>
            <strong className="journey-spotlight__title">{currentStage.stage}</strong>
            <p className="journey-spotlight__desc">{currentStage.detail}</p>
            <div className="journey-spotlight__bar" aria-hidden="true">
              <span style={{ width: `${((activeIndex + 1) / JOURNEY_STAGES.length) * 100}%` }} />
            </div>
          </div>

          <span className="journey-story__scroll-note">Scroll to trace the journey</span>
        </div>

        {/* Right Column: Organically Winding Unclipped SVG Canvas */}
        <div className="journey-story__canvas">
          <svg
            className="journey-story__svg"
            viewBox="0 0 760 640"
            preserveAspectRatio="xMidYMid meet"
            fill="none"
            role="img"
            aria-label="Six-stage career progression diagram from Beginner to Career Growth"
          >
            <defs>
              <linearGradient id="journeyStrokeGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#0060FF" />
                <stop offset="100%" stopColor="#0C0A3E" />
              </linearGradient>
            </defs>

            {/* Dotted future track */}
            <path d={WINDING_PATH} className="journey-story__guide" />

            {/* Scroll-scrubbed winding path */}
            <path ref={pathRef} d={WINDING_PATH} className="journey-story__active" />

            {/* Moving tip halo */}
            <g ref={tipRef} transform={`translate(${MILESTONE_NODES[0].x}, ${MILESTONE_NODES[0].y})`}>
              <circle cx="0" cy="0" r="14" fill="rgba(0, 96, 255, 0.16)" />
              <circle cx="0" cy="0" r="5" fill="#0060FF" />
            </g>

            {/* 6 Distinct Milestone Emblems + Clean Non-Overlapping Labels */}
            {MILESTONE_NODES.map((node, idx) => {
              const info = JOURNEY_STAGES[idx];
              const isReached = idx <= activeIndex;
              const isCurrent = idx === activeIndex;
              return (
                <g key={node.id}>
                  <g transform={`translate(${node.x}, ${node.y})`}>
                    <MilestoneEmblem id={node.id} active={isReached} />
                  </g>

                  <g
                    className={`journey-svg-label ${isCurrent ? 'journey-svg-label--current' : ''} ${isReached ? 'journey-svg-label--reached' : ''}`}
                    transform={`translate(${node.labelX}, ${node.labelY})`}
                  >
                    <text
                      x="0"
                      y="0"
                      textAnchor={node.align}
                      className="journey-svg-label__num"
                    >
                      {info.id} • {info.outcome}
                    </text>
                    <text
                      x="0"
                      y="20"
                      textAnchor={node.align}
                      className="journey-svg-label__title"
                    >
                      {info.stage}
                    </text>
                  </g>
                </g>
              );
            })}
          </svg>

          {/* Compact Stage Pills on Mobile/Tablet so text remains crisp at any size */}
          <ol className="journey-mobile-stages">
            {JOURNEY_STAGES.map((st, idx) => (
              <li
                key={st.id}
                className={`journey-mobile-stage ${idx === activeIndex ? 'journey-mobile-stage--active' : ''} ${idx < activeIndex ? 'journey-mobile-stage--passed' : ''}`}
              >
                <span className="journey-mobile-stage__num">{st.id}</span>
                <div>
                  <strong>{st.stage}</strong>
                  <span>{st.outcome}</span>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
