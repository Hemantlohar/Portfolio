import React, { useState } from 'react';
import { NavLink, Link } from 'react-router-dom';
import { portfolioData } from '../data/portfolioData';

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const toggleMenu = () => setMobileMenuOpen((prev) => !prev);
  const closeMenu = () => setMobileMenuOpen(false);

  return (
    <header className="navbar">
      <div className="container navbar-inner">
        <Link to="/" className="navbar-logo-link" onClick={closeMenu}>
          <img
            src={portfolioData.personal.logo}
            alt={`${portfolioData.personal.name} Logo`}
            className="navbar-logo-img"
          />
        </Link>

        <button
          type="button"
          className="mobile-toggle"
          onClick={toggleMenu}
          aria-label="Toggle navigation menu"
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

        <nav
          id="primary-navigation"
          aria-label="Primary"
          className={`navbar-links ${mobileMenuOpen ? 'open' : ''}`}
        >
          <NavLink
            to="/"
            end
            className={({ isActive }) => `navbar-link ${isActive ? 'active' : ''}`}
            onClick={closeMenu}
          >
            Home
          </NavLink>
          <NavLink
            to="/projects"
            className={({ isActive }) => `navbar-link ${isActive ? 'active' : ''}`}
            onClick={closeMenu}
          >
            Projects
          </NavLink>
          <NavLink
            to="/process"
            className={({ isActive }) => `navbar-link ${isActive ? 'active' : ''}`}
            onClick={closeMenu}
          >
            Process
          </NavLink>
          <NavLink
            to="/career"
            className={({ isActive }) => `navbar-link ${isActive ? 'active' : ''}`}
            onClick={closeMenu}
          >
            Career
          </NavLink>
          <NavLink
            to="/about"
            className={({ isActive }) => `navbar-link ${isActive ? 'active' : ''}`}
            onClick={closeMenu}
          >
            About
          </NavLink>
          <NavLink
            to="/contact"
            className={({ isActive }) => `navbar-link ${isActive ? 'active' : ''}`}
            onClick={closeMenu}
          >
            Contact
          </NavLink>
          <a
            href={portfolioData.personal.resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-primary navbar-cta"
            onClick={closeMenu}
          >
            Get CV
          </a>
        </nav>
      </div>
    </header>
  );
}
