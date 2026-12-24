import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { portfolioData } from '../data/portfolioData';
import { scrollToSection } from '../lib/scrollToSection';

const NAV_ITEMS = [
  { id: 'home', label: 'Home', to: '/' },
  { id: 'about', label: 'About', to: '/#about' },
  { id: 'projects', label: 'Projects', to: '/#projects' },
  { id: 'experience', label: 'Experience', to: '/#experience' },
  { id: 'career', label: 'Career', to: '/#career' },
  { id: 'contact', label: 'Contact', to: '/#contact' },
];

export default function Navbar() {
  const { pathname } = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const toggleRef = useRef(null);
  const navRef = useRef(null);

  useEffect(() => {
    let rafId = 0;

    const updateNavState = () => {
      rafId = 0;
      const nextScrolled = window.scrollY > 40;
      setIsScrolled((prev) => (prev === nextScrolled ? prev : nextScrolled));

      if (pathname !== '/') {
        return;
      }

      if (window.scrollY < 100) {
        setActiveSection((prev) => (prev === 'home' ? prev : 'home'));
        return;
      }

      const nearBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 40;
      if (nearBottom) {
        setActiveSection((prev) => (prev === 'contact' ? prev : 'contact'));
        return;
      }

      const anchor = Math.min(260, window.innerHeight * 0.35);
      let current = 'home';

      for (const item of NAV_ITEMS) {
        const el = document.getElementById(item.id);
        if (el && el.getBoundingClientRect().top <= anchor) {
          current = item.id;
        }
      }

      setActiveSection((prev) => (prev === current ? prev : current));
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = requestAnimationFrame(updateNavState);
      }
    };

    if (pathname.startsWith('/projects/')) {
      setActiveSection('projects');
    } else if (pathname !== '/') {
      setActiveSection('');
    }

    updateNavState();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [pathname]);

  const closeMenu = useCallback((restoreFocus = false) => {
    setMobileMenuOpen(false);
    if (restoreFocus) {
      toggleRef.current?.focus();
    }
  }, []);

  const toggleMenu = () => setMobileMenuOpen((prev) => !prev);

  const handleSectionClick = (e, item) => {
    closeMenu();
    if (pathname === '/') {
      e.preventDefault();
      const targetUrl = item.id === 'home' ? '/' : `/#${item.id}`;
      window.history.replaceState(null, '', targetUrl);
      setActiveSection(item.id);
      scrollToSection(item.id);
    }
  };

  useEffect(() => {
    if (!mobileMenuOpen) {
      return undefined;
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const focusFrame = requestAnimationFrame(() => {
      navRef.current?.querySelector('a')?.focus();
    });

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        closeMenu(true);
      }
    };

    const mediaQuery = window.matchMedia('(min-width: 861px)');
    const handleViewportChange = (e) => {
      if (e.matches) {
        setMobileMenuOpen(false);
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    if (mediaQuery.addEventListener) {
      mediaQuery.addEventListener('change', handleViewportChange);
    } else {
      mediaQuery.addListener(handleViewportChange);
    }

    return () => {
      cancelAnimationFrame(focusFrame);
      document.body.style.overflow = previousOverflow;
      document.removeEventListener('keydown', handleKeyDown);
      if (mediaQuery.removeEventListener) {
        mediaQuery.removeEventListener('change', handleViewportChange);
      } else {
        mediaQuery.removeListener(handleViewportChange);
      }
    };
  }, [mobileMenuOpen, closeMenu]);

  return (
    <header className={`navbar ${isScrolled ? 'is-scrolled' : ''}`}>
      <div className="container navbar-inner">
        <Link
          to="/"
          className="navbar-logo-link"
          onClick={(e) => handleSectionClick(e, NAV_ITEMS[0])}
        >
          <img
            src={portfolioData.personal.logo}
            alt={`${portfolioData.personal.name} Logo`}
            width={92}
            height={36}
            decoding="async"
            className="navbar-logo-img"
          />
        </Link>

        <button
          ref={toggleRef}
          type="button"
          className="mobile-toggle"
          onClick={toggleMenu}
          aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={mobileMenuOpen}
          aria-controls="primary-navigation"
        >
          <span
            className="mobile-bar"
            style={{ transform: mobileMenuOpen ? 'rotate(45deg) translate(5px, 5px)' : 'none' }}
          />
          <span
            className="mobile-bar"
            style={{ opacity: mobileMenuOpen ? 0 : 1 }}
          />
          <span
            className="mobile-bar"
            style={{ transform: mobileMenuOpen ? 'rotate(-45deg) translate(5px, -5px)' : 'none' }}
          />
        </button>

        {mobileMenuOpen && (
          <div
            className="navbar-backdrop"
            aria-hidden="true"
            onClick={() => closeMenu(true)}
          />
        )}

        <nav
          ref={navRef}
          id="primary-navigation"
          aria-label="Primary"
          className={`navbar-links ${mobileMenuOpen ? 'open' : ''}`}
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <Link
                key={item.id}
                to={item.to}
                className={`navbar-link ${isActive ? 'active' : ''}`}
                aria-current={isActive ? 'true' : undefined}
                onClick={(e) => handleSectionClick(e, item)}
              >
                {item.label}
              </Link>
            );
          })}
          <a
            href={portfolioData.personal.resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-primary navbar-cta"
            onClick={() => closeMenu()}
          >
            Get CV
          </a>
        </nav>
      </div>
    </header>
  );
}
