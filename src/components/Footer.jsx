import React, { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { portfolioData } from '../data/portfolioData';
import { scrollToSection } from '../lib/scrollToSection';
import { CheckIcon, CopyIcon } from './Icons';

const NAV_LINKS = [
  { id: 'home', to: '/', label: 'Home' },
  { id: 'about', to: '/#about', label: 'About' },
  { id: 'projects', to: '/#projects', label: 'Projects' },
  { id: 'experience', to: '/#experience', label: 'Experience' },
  { id: 'career', to: '/#career', label: 'Career' },
  { id: 'contact', to: '/#contact', label: 'Contact' },
];

export default function Footer() {
  const { pathname } = useLocation();
  const currentYear = new Date().getFullYear();
  const { socials, personal } = portfolioData;
  const [copied, setCopied] = useState(false);
  const timerRef = useRef(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  const handleCopyEmail = async () => {
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(personal.email);
      } else {
        const temp = document.createElement('textarea');
        temp.value = personal.email;
        temp.setAttribute('readonly', '');
        temp.style.position = 'fixed';
        temp.style.opacity = '0';
        document.body.appendChild(temp);
        temp.select();
        document.execCommand('copy');
        document.body.removeChild(temp);
      }
      setCopied(true);
      if (timerRef.current) clearTimeout(timerRef.current);
      timerRef.current = setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const handleSectionClick = (e, item) => {
    if (pathname === '/') {
      e.preventDefault();
      window.history.replaceState(null, '', item.id === 'home' ? '/' : `/#${item.id}`);
      scrollToSection(item.id);
    }
  };

  const scrollToTop = () => {
    if (pathname === '/') {
      window.history.replaceState(null, '', '/');
    }
    scrollToSection('home');
  };

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <Link
              to="/"
              className="footer-logo-link"
              aria-label={`${personal.name} home`}
              onClick={(e) => handleSectionClick(e, NAV_LINKS[0])}
            >
              <img
                src={personal.logo}
                alt={`${personal.name} Logo`}
                width={82}
                height={32}
                decoding="async"
                className="footer-logo-img"
              />
            </Link>
            <p className="footer-tagline">
              Full-stack web engineering, applied AI systems, and clean interfaces built from scratch.
            </p>
            <span className="status-pill">
              <span className="status-dot" aria-hidden="true" />
              Open to Full-Stack &amp; AI roles
            </span>
          </div>

          <nav className="footer-col" aria-label="Footer navigation">
            <span className="footer-col-label">Navigate</span>
            <div className="footer-col-links">
              {NAV_LINKS.map((item) => (
                <Link
                  key={item.id}
                  to={item.to}
                  className="footer-link"
                  onClick={(e) => handleSectionClick(e, item)}
                >
                  {item.label}
                </Link>
              ))}
            </div>
          </nav>

          <div className="footer-col">
            <span className="footer-col-label">Connect</span>
            <div className="footer-col-links">
              {socials.github && (
                <a
                  href={socials.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="footer-link"
                >
                  GitHub
                </a>
              )}
              {socials.linkedin && (
                <a
                  href={socials.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="footer-link"
                >
                  LinkedIn
                </a>
              )}
              {socials.instagram && (
                <a
                  href={socials.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="footer-link"
                >
                  Instagram
                </a>
              )}
            </div>

            <div className="footer-actions">
              <button
                type="button"
                onClick={handleCopyEmail}
                className={`footer-email-btn ${copied ? 'copied' : ''}`}
                aria-label={copied ? 'Email copied' : 'Copy email address'}
              >
                {copied ? <CheckIcon size={13} /> : <CopyIcon size={13} />}
                <span aria-live="polite">{copied ? 'Copied email' : personal.email}</span>
              </button>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <p className="footer-copy">
            © {currentYear} {personal.fullName || personal.name}. All rights reserved.
          </p>
          <button type="button" onClick={scrollToTop} className="footer-top-btn">
            Back to top ↑
          </button>
        </div>
      </div>
    </footer>
  );
}
