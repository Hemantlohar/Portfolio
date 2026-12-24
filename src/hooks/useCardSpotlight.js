import { useEffect } from 'react';

const CARD_SELECTOR = [
  '.project-card',
  '.exp-card',
  '.exp-achievement-card',
  '.career-card',
  '.about-pillar',
  '.detail-meta-card',
  '.detail-nav-card',
  '.contact-form-card',
  '.cta-banner',
  '.skillset-pillar',
].join(', ');

/**
 * Tracks pointer position inside hovered cards using one delegated listener
 * so every surface gets a subtle cursor spotlight without React re-renders.
 */
export function useCardSpotlight() {
  useEffect(() => {
    if (
      typeof window === 'undefined' ||
      !window.matchMedia?.('(hover: hover) and (pointer: fine)').matches ||
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
    ) {
      return undefined;
    }

    let rafId = 0;
    let activeCard = null;
    let nextX = 0;
    let nextY = 0;

    const flush = () => {
      rafId = 0;
      if (!activeCard) return;
      const rect = activeCard.getBoundingClientRect();
      activeCard.style.setProperty('--mx', `${(nextX - rect.left).toFixed(1)}px`);
      activeCard.style.setProperty('--my', `${(nextY - rect.top).toFixed(1)}px`);
    };

    const handlePointerMove = (e) => {
      const card = e.target?.closest?.(CARD_SELECTOR);
      if (!card) {
        activeCard = null;
        return;
      }
      activeCard = card;
      nextX = e.clientX;
      nextY = e.clientY;
      if (!rafId) {
        rafId = requestAnimationFrame(flush);
      }
    };

    document.addEventListener('pointermove', handlePointerMove, { passive: true });
    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      document.removeEventListener('pointermove', handlePointerMove);
    };
  }, []);
}
