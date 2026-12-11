import React, { useState } from 'react';
import { NavLink, Link } from 'react-router-dom';
import { portfolioData } from '../data/portfolioData';

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const toggleMenu = () => {
    setMobileMenuOpen(!mobileMenuOpen);
  };

  const closeMenu = () => {
    setMobileMenuOpen(false);
  };

  return (
    <nav className="nav">
      <div className="nav-contain">
        <Link to="/" className="nav-logo-link" onClick={closeMenu}>
          <img 
            src={portfolioData.personal.logo} 
            alt={`${portfolioData.personal.name} Logo`} 
            className="nav-logo-img" 
          />
        </Link>

        <button 
          className="mobile-toggle" 
          onClick={toggleMenu} 
          aria-label="Toggle navigation menu"
        >
          <span className="mobile-bar" style={{ transform: mobileMenuOpen ? 'rotate(45deg) translate(5px, 5px)' : 'none' }}></span>
          <span className="mobile-bar" style={{ opacity: mobileMenuOpen ? 0 : 1 }}></span>
          <span className="mobile-bar" style={{ transform: mobileMenuOpen ? 'rotate(-45deg) translate(5px, -5px)' : 'none' }}></span>
        </button>

        <div className={`nav-links ${mobileMenuOpen ? 'open' : ''}`}>
          <NavLink to="/" end className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`} onClick={closeMenu}>
            Home
          </NavLink>
          <NavLink to="/projects" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`} onClick={closeMenu}>
            Projects
          </NavLink>
          <NavLink to="/process" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`} onClick={closeMenu}>
            Process
          </NavLink>
          <NavLink to="/career" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`} onClick={closeMenu}>
            Career
          </NavLink>
          <NavLink to="/about" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`} onClick={closeMenu}>
            About
          </NavLink>
          <NavLink to="/contact" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`} onClick={closeMenu}>
            Contact
          </NavLink>
          <a 
            href={portfolioData.personal.resumeUrl} 
            target="_blank" 
            rel="noopener noreferrer" 
            className="nav-cta-btn"
            onClick={closeMenu}
          >
            Get CV
          </a>
        </div>
      </div>
    </nav>
  );
}

