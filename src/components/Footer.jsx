import React from 'react';
import { portfolioData } from '../data/portfolioData';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="custom-footer">
      <div className="footer-inner">
        <h4 className="heading-3" style={{ margin: 0 }}>
          built from scratch by me :)
        </h4>
        <div className="footer-social-links">
          {portfolioData.socials.dribbble && (
            <a 
              href={portfolioData.socials.dribbble} 
              target="_blank" 
              rel="noopener noreferrer" 
              className="footer-social-link"
            >
              Dribbble
            </a>
          )}
          {portfolioData.socials.instagram && (
            <a 
              href={portfolioData.socials.instagram} 
              target="_blank" 
              rel="noopener noreferrer" 
              className="footer-social-link"
            >
              Instagram
            </a>
          )}
          {portfolioData.socials.github && (
            <a 
              href={portfolioData.socials.github} 
              target="_blank" 
              rel="noopener noreferrer" 
              className="footer-social-link"
            >
              GitHub
            </a>
          )}
          {portfolioData.socials.linkedin && (
            <a 
              href={portfolioData.socials.linkedin} 
              target="_blank" 
              rel="noopener noreferrer" 
              className="footer-social-link"
            >
              LinkedIn
            </a>
          )}
        </div>
        <p className="footer-tagline">
          © {currentYear} {portfolioData.personal.name}. All Rights Reserved.
        </p>
      </div>
    </footer>
  );
}

