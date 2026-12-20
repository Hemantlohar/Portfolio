import React, { useCallback, useEffect, useRef, useState } from 'react';
import { NavLink, Link } from 'react-router-dom';
import { portfolioData } from '../data/portfolioData';

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const toggleRef = useRef(null);
  const navRef = useRef(null);

  const closeMenu = useCallback((restoreFocus = false) => {
    setMobileMenuOpen(false);
    if (restoreFocus) {
      toggleRef.current?.focus();
    }
  }, []);

  const toggleMenu = () => setMobileMenuOpen((prev) => !prev);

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
    <header className="navbar">
      <div className="container navbar-inner">
        <Link to="/" className="navbar-logo-link" onClick={() => closeMenu()}>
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
          <NavLink
            to="/"
            end
            className={({ isActive }) => `navbar-link ${isActive ? 'active' : ''}`}
            onClick={() => closeMenu()}
          >
            Home
          </NavLink>
          <NavLink
            to="/projects"
            className={({ isActive }) => `navbar-link ${isActive ? 'active' : ''}`}
            onClick={() => closeMenu()}
          >
            Projects
          </NavLink>
          <NavLink
            to="/process"
            className={({ isActive }) => `navbar-link ${isActive ? 'active' : ''}`}
            onClick={() => closeMenu()}
          >
            Process
          </NavLink>
          <NavLink
            to="/career"
            className={({ isActive }) => `navbar-link ${isActive ? 'active' : ''}`}
            onClick={() => closeMenu()}
          >
            Career
          </NavLink>
          <NavLink
            to="/about"
            className={({ isActive }) => `navbar-link ${isActive ? 'active' : ''}`}
            onClick={() => closeMenu()}
          >
            About
          </NavLink>
          <NavLink
            to="/contact"
            className={({ isActive }) => `navbar-link ${isActive ? 'active' : ''}`}
            onClick={() => closeMenu()}
          >
            Contact
          </NavLink>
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
