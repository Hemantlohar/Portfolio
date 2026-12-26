import React, { useEffect, useMemo, useRef } from 'react';

export default function TechMarquee({
  skills,
  activeIndex,
  accentHex,
  onSelectCategory,
}) {
  const wrapRef = useRef(null);
  const row1ShiftRef = useRef(null);
  const row2ShiftRef = useRef(null);

  const { row1, row2 } = useMemo(() => {
    const tagged = skills.flatMap((group, categoryIndex) =>
      group.items.map((name) => ({
        name,
        category: group.category,
        categoryIndex,
      }))
    );

    const first = [];
    const second = [];
    tagged.forEach((item, idx) => {
      if (idx % 2 === 0) {
        first.push(item);
      } else {
        second.push(item);
      }
    });

    return { row1: first, row2: second };
  }, [skills]);

  useEffect(() => {
    const wrap = wrapRef.current;
    if (!wrap) return undefined;

    const motionMQ = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (motionMQ.matches) {
      return undefined;
    }

    let inView = false;
    let rafId = 0;

    const updateShift = () => {
      rafId = 0;
      const rect = wrap.getBoundingClientRect();
      const vh = window.innerHeight || 900;
      const progress = (vh * 0.5 - (rect.top + rect.height * 0.5)) / vh;
      const shift = Math.max(-72, Math.min(72, progress * 68));

      if (row1ShiftRef.current) {
        row1ShiftRef.current.style.transform = `translate3d(${(-shift).toFixed(1)}px, 0, 0)`;
      }
      if (row2ShiftRef.current) {
        row2ShiftRef.current.style.transform = `translate3d(${shift.toFixed(1)}px, 0, 0)`;
      }
    };

    const onScroll = () => {
      if (inView && !rafId) {
        rafId = requestAnimationFrame(updateShift);
      }
    };

    const observer = new IntersectionObserver(
      (entries) => {
        inView = entries.some((entry) => entry.isIntersecting);
        if (inView) {
          updateShift();
        }
      },
      { threshold: 0.01 }
    );
    observer.observe(wrap);

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      observer.disconnect();
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  const renderTrack = (items, directionClass) => (
    <div className={`tech-marquee-track ${directionClass}`}>
      {[0, 1].map((dup) => (
        <div
          key={dup}
          className="tech-marquee-group"
          aria-hidden={dup === 1 ? 'true' : undefined}
        >
          {items.map((item) => {
            const isMatch = item.categoryIndex === activeIndex;
            return (
              <span key={`${dup}-${item.category}-${item.name}`} className="tech-marquee-entry">
                <button
                  type="button"
                  tabIndex={dup === 1 ? -1 : undefined}
                  className={`tech-marquee-item ${isMatch ? 'is-highlighted' : ''}`}
                  onMouseEnter={() => onSelectCategory(item.categoryIndex)}
                  onFocus={() => onSelectCategory(item.categoryIndex)}
                  onClick={() => onSelectCategory(item.categoryIndex)}
                  title={`${item.category} — ${item.name}`}
                >
                  {item.name}
                </button>
                <span className="tech-marquee-sep" aria-hidden="true" />
              </span>
            );
          })}
        </div>
      ))}
    </div>
  );

  return (
    <div
      ref={wrapRef}
      className="tech-marquee"
      style={{ '--marquee-accent': accentHex }}
      aria-label="Scrolling technology overview"
    >
      <div ref={row1ShiftRef} className="tech-marquee-row">
        {renderTrack(row1, 'tech-marquee-track--left')}
      </div>
      <div ref={row2ShiftRef} className="tech-marquee-row">
        {renderTrack(row2, 'tech-marquee-track--right')}
      </div>
    </div>
  );
}
