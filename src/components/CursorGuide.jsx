import { useEffect, useRef, useState } from 'react';
import './CursorGuide.css';

/**
 * Collaborative design-tool text selection cursor for the Hero headline.
 * - Movement is triggered strictly by hover/focus on [data-cursor-target] words (never by scroll).
 * - Stays visible resting on the primary learning word even when the user is not hovering.
 * - Uses course/learning labels ("Learner" / "Mentor" + course context) instead of "Figma".
 */
export function CursorGuide({ containerRef }) {
  const boxRef = useRef(null);
  const [activeLabel, setActiveLabel] = useState('Course Skills');
  const [mentorPos, setMentorPos] = useState({ left: 0, top: 0, visible: false });

  useEffect(() => {
    const container = containerRef?.current;
    const box = boxRef.current;
    if (!container || !box) return undefined;

    const targets = Array.from(container.querySelectorAll('[data-cursor-target]'));
    if (!targets.length) {
      box.style.opacity = '0';
      return undefined;
    }

    let activeTarget = targets[0];
    let frame = 0;

    const updateBounds = () => {
      frame = 0;
      const hostRect = container.getBoundingClientRect();
      const targetRect = activeTarget.getBoundingClientRect();

      const padX = 10;
      const padY = 5;
      box.style.setProperty('--sel-left', `${(targetRect.left - hostRect.left - padX).toFixed(1)}px`);
      box.style.setProperty('--sel-top', `${(targetRect.top - hostRect.top - padY).toFixed(1)}px`);
      box.style.setProperty('--sel-width', `${(targetRect.width + padX * 2).toFixed(1)}px`);
      box.style.setProperty('--sel-height', `${(targetRect.height + padY * 2).toFixed(1)}px`);
      box.style.opacity = '1';

      const firstRect = targets[0].getBoundingClientRect();
      setMentorPos({
        left: Number((firstRect.left - hostRect.left - 14).toFixed(1)),
        top: Number((firstRect.top - hostRect.top + firstRect.height * 0.48).toFixed(1)),
        visible: true,
      });
    };

    const scheduleUpdate = () => {
      if (!frame) frame = requestAnimationFrame(updateBounds);
    };

    const handleSelectTarget = (target) => {
      activeTarget = target;
      const label = target.getAttribute('data-cursor-label') || 'Course Skills';
      setActiveLabel(label);
      scheduleUpdate();
    };

    // Initial placement
    setActiveLabel(targets[0].getAttribute('data-cursor-label') || 'Course Skills');
    scheduleUpdate();
    const settleTimer = setTimeout(scheduleUpdate, 320);

    const ro = new ResizeObserver(scheduleUpdate);
    ro.observe(container);
    targets.forEach((t) => ro.observe(t));
    window.addEventListener('resize', scheduleUpdate);

    const listeners = targets.map((target) => {
      const onActivate = () => handleSelectTarget(target);
      target.addEventListener('pointerenter', onActivate);
      target.addEventListener('focus', onActivate);
      return { target, onActivate };
    });

    return () => {
      clearTimeout(settleTimer);
      if (frame) cancelAnimationFrame(frame);
      ro.disconnect();
      window.removeEventListener('resize', scheduleUpdate);
      listeners.forEach(({ target, onActivate }) => {
        target.removeEventListener('pointerenter', onActivate);
        target.removeEventListener('focus', onActivate);
      });
    };
  }, [containerRef]);

  return (
    <div className="cursor-layer" aria-hidden="true">
      {/* Primary Interactive Selection Box + Course Learner Cursor */}
      <div ref={boxRef} className="cursor-guide">
        <span className="cursor-guide__handle cursor-guide__handle--tl" />
        <span className="cursor-guide__handle cursor-guide__handle--tr" />
        <span className="cursor-guide__handle cursor-guide__handle--bl" />
        <span className="cursor-guide__handle cursor-guide__handle--br" />

        <div className="cursor-guide__pointer">
          <svg
            width="18"
            height="18"
            viewBox="0 0 18 18"
            fill="none"
            className="cursor-guide__arrow"
          >
            <path
              d="M2.2 1.8L15.6 7.4L9.2 9.7L6.8 15.8L2.2 1.8Z"
              fill="#EF5A3C"
              stroke="#FFFFFF"
              strokeWidth="1.2"
              strokeLinejoin="round"
            />
          </svg>
          <span className="cursor-guide__tag">{activeLabel}</span>
        </div>
      </div>

      {/* Companion Mentor Cursor (inspired by reference collaborative selection) */}
      {mentorPos.visible && (
        <div
          className="cursor-mentor"
          style={{
            transform: `translate(${mentorPos.left}px, ${mentorPos.top}px)`,
          }}
        >
          <svg
            width="16"
            height="16"
            viewBox="0 0 18 18"
            fill="none"
            className="cursor-mentor__arrow"
          >
            <path
              d="M15.5 2L2.5 7.5L8.6 9.8L11 15.6L15.5 2Z"
              fill="#0060FF"
              stroke="#FFFFFF"
              strokeWidth="1.2"
              strokeLinejoin="round"
            />
          </svg>
          <span className="cursor-mentor__tag">Mentor</span>
        </div>
      )}
    </div>
  );
}
