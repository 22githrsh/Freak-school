import { useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';
import './CursorGuide.css';

export function CursorGuide() {
  const cursorRef = useRef(null);
  const { pathname } = useLocation();

  useEffect(() => {
    const target = document.querySelector('.hero__title');
    const cursor = cursorRef.current;
    if (!cursor) return undefined;
    if (!target) {
      cursor.style.display = 'none';
      return undefined;
    }
    cursor.style.display = '';

    let frame = 0;
    const positionSelection = () => {
      const rect = target.getBoundingClientRect();
      cursor.style.setProperty('--selection-left', `${rect.left - 8}px`);
      cursor.style.setProperty('--selection-top', `${rect.top - 8}px`);
      cursor.style.setProperty('--selection-width', `${rect.width + 16}px`);
      cursor.style.setProperty('--selection-height', `${rect.height + 16}px`);
      frame = 0;
    };

    const schedulePosition = () => {
      if (!frame) frame = requestAnimationFrame(positionSelection);
    };

    positionSelection();
    window.addEventListener('scroll', schedulePosition, { passive: true });
    window.addEventListener('resize', schedulePosition);
    const resizeObserver = new ResizeObserver(schedulePosition);
    resizeObserver.observe(target);

    return () => {
      window.removeEventListener('scroll', schedulePosition);
      window.removeEventListener('resize', schedulePosition);
      resizeObserver.disconnect();
      if (frame) cancelAnimationFrame(frame);
    };
  }, [pathname]);

  return (
    <span ref={cursorRef} className="cursor-guide" aria-hidden="true">
      <span className="cursor-guide__handle cursor-guide__handle--tl" />
      <span className="cursor-guide__handle cursor-guide__handle--tr" />
      <span className="cursor-guide__handle cursor-guide__handle--bl" />
      <span className="cursor-guide__handle cursor-guide__handle--br" />
      <span className="cursor-guide__tag">You</span>
    </span>
  );
}
