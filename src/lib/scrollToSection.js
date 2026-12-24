export function getScrollBehavior() {
  if (typeof window === 'undefined') return 'auto';
  return window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
    ? 'auto'
    : 'smooth';
}

export function scrollToSection(sectionId) {
  if (typeof document === 'undefined') return false;
  if (!sectionId || sectionId === 'home') {
    window.scrollTo({ top: 0, left: 0, behavior: getScrollBehavior() });
    return true;
  }
  const target = document.getElementById(sectionId);
  if (!target) return false;
  target.scrollIntoView({ behavior: getScrollBehavior(), block: 'start' });
  return true;
}
