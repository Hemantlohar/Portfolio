import React from 'react';
import { portfolioData } from '../data/portfolioData';

export default function Footer() {
  const currentYear = new Date().getFullYear();
  const { socials, personal } = portfolioData;

  return (
    <footer className="footer">
      <div className="container footer-inner">
        <p className="footer-note">Built from scratch by {personal.name}</p>
        <div className="footer-links">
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
          {socials.dribbble && (
            <a
              href={socials.dribbble}
              target="_blank"
              rel="noopener noreferrer"
              className="footer-link"
            >
              Dribbble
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
        <p className="footer-copy">
          © {currentYear} {personal.fullName || personal.name}. All Rights Reserved.
        </p>
      </div>
    </footer>
  );
}
