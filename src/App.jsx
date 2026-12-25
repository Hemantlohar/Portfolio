import React, { useEffect } from 'react';
import { Routes, Route, useLocation, Navigate } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import ScrollProgress from './components/ScrollProgress';
import CustomCursor from './components/CustomCursor';
import { useCardSpotlight } from './hooks/useCardSpotlight';
import { getScrollBehavior, scrollToSection } from './lib/scrollToSection';
import Home from './pages/Home';
import ProjectDetail from './pages/ProjectDetail';
import NotFound from './pages/NotFound';

function ScrollManager() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const targetId = hash.slice(1);
      const scrollNow = (instant = false) => {
        const el = document.getElementById(targetId);
        if (!el) return false;
        if (instant) {
          const marginTop = parseFloat(window.getComputedStyle(el).scrollMarginTop) || 0;
          const y = el.getBoundingClientRect().top + window.scrollY - marginTop;
          window.scrollTo({ top: Math.max(0, y), left: 0, behavior: 'auto' });
        } else {
          scrollToSection(targetId);
        }
        return true;
      };

      const frame = requestAnimationFrame(() => scrollNow(true));
      // Re-align once after fonts/hero canvas settle on cold hash loads
      const settleTimer = window.setTimeout(() => scrollNow(true), 220);
      return () => {
        cancelAnimationFrame(frame);
        window.clearTimeout(settleTimer);
      };
    }

    window.scrollTo({ top: 0, left: 0, behavior: getScrollBehavior() });
    return undefined;
  }, [pathname, hash]);

  return null;
}

export default function App() {
  useCardSpotlight();

  return (
    <div className="site-shell">
      <ScrollManager />
      <ScrollProgress />
      <CustomCursor />
      <Navbar />
      <main className="site-main">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/projects/:id" element={<ProjectDetail />} />
          <Route path="/projects" element={<Navigate to="/#projects" replace />} />
          <Route path="/experience" element={<Navigate to="/#experience" replace />} />
          <Route path="/process" element={<Navigate to="/#experience" replace />} />
          <Route path="/career" element={<Navigate to="/#career" replace />} />
          <Route path="/about" element={<Navigate to="/#about" replace />} />
          <Route path="/contact" element={<Navigate to="/#contact" replace />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}
