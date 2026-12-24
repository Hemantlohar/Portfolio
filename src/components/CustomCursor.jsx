import React, { useEffect, useRef } from 'react';

const INTERACTIVE_SELECTOR = 'a, button, [role="button"], .skill-flip, .filter-btn';
const TEXT_INPUT_SELECTOR = 'input, textarea, select, [contenteditable="true"]';

export default function CustomCursor() {
  const coreRef = useRef(null);
  const frameRef = useRef(null);

  useEffect(() => {
    if (typeof window === 'undefined') return undefined;

    const finePointerMQ = window.matchMedia('(hover: hover) and (pointer: fine)');
    const motionMQ = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (!finePointerMQ.matches || motionMQ.matches) {
      return undefined;
    }

    const core = coreRef.current;
    const frame = frameRef.current;
    if (!core || !frame) return undefined;

    document.documentElement.classList.add('has-custom-cursor');

    let targetX = -100;
    let targetY = -100;
    let frameX = -100;
    let frameY = -100;
    let rafId = 0;
    let visible = false;

    const setVisible = (next) => {
      if (visible === next) return;
      visible = next;
      core.classList.toggle('is-visible', next);
      frame.classList.toggle('is-visible', next);
    };

    const updateFrame = () => {
      frameX += (targetX - frameX) * 0.16;
      frameY += (targetY - frameY) * 0.16;
      frame.style.transform = `translate3d(${frameX.toFixed(1)}px, ${frameY.toFixed(1)}px, 0)`;

      if (Math.abs(targetX - frameX) > 0.12 || Math.abs(targetY - frameY) > 0.12) {
        rafId = requestAnimationFrame(updateFrame);
      } else {
        frameX = targetX;
        frameY = targetY;
        frame.style.transform = `translate3d(${frameX.toFixed(1)}px, ${frameY.toFixed(1)}px, 0)`;
        rafId = 0;
      }
    };

    const handlePointerMove = (e) => {
      if (e.pointerType !== 'mouse' && e.pointerType !== 'pen') return;

      targetX = e.clientX;
      targetY = e.clientY;
      core.style.transform = `translate3d(${targetX.toFixed(1)}px, ${targetY.toFixed(1)}px, 0)`;

      if (!visible) {
        frameX = targetX;
        frameY = targetY;
        frame.style.transform = `translate3d(${frameX.toFixed(1)}px, ${frameY.toFixed(1)}px, 0)`;
      }

      const isText = Boolean(e.target?.closest?.(TEXT_INPUT_SELECTOR));
      const isInteractive = !isText && Boolean(e.target?.closest?.(INTERACTIVE_SELECTOR));

      setVisible(!isText);
      core.classList.toggle('is-hover', isInteractive);
      frame.classList.toggle('is-hover', isInteractive);

      if (!rafId && !isText) {
        rafId = requestAnimationFrame(updateFrame);
      }
    };

    const handlePointerDown = () => {
      core.classList.add('is-pressed');
      frame.classList.add('is-pressed');
    };

    const handlePointerUp = () => {
      core.classList.remove('is-pressed');
      frame.classList.remove('is-pressed');
    };

    const handleMouseLeave = () => {
      setVisible(false);
    };

    document.addEventListener('pointermove', handlePointerMove, { passive: true });
    document.addEventListener('pointerdown', handlePointerDown, { passive: true });
    document.addEventListener('pointerup', handlePointerUp, { passive: true });
    document.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      document.documentElement.classList.remove('has-custom-cursor');
      document.removeEventListener('pointermove', handlePointerMove);
      document.removeEventListener('pointerdown', handlePointerDown);
      document.removeEventListener('pointerup', handlePointerUp);
      document.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, []);

  return (
    <>
      <div ref={frameRef} className="cursor-ring" aria-hidden="true">
        <svg
          className="cursor-ring-svg"
          width="34"
          height="34"
          viewBox="0 0 34 34"
          fill="none"
        >
          <path
            d="M 17 3 A 14 14 0 0 1 29.9 11.4"
            stroke="currentColor"
            strokeWidth="1.4"
            strokeLinecap="round"
          />
          <path
            d="M 17 31 A 14 14 0 0 1 4.1 22.6"
            stroke="currentColor"
            strokeWidth="1.4"
            strokeLinecap="round"
          />
          <circle cx="27.2" cy="26.4" r="1.8" fill="currentColor" />
        </svg>
      </div>

      <div ref={coreRef} className="cursor-core" aria-hidden="true">
        <span className="cursor-diamond" />
      </div>
    </>
  );
}
