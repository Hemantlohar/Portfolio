import React from 'react';
import { portfolioData } from '../data/portfolioData';
import { useDocumentTitle } from '../hooks/useDocumentTitle';

export default function About() {
  useDocumentTitle('About');
  const { about, socials, personal } = portfolioData;

  return (
    <div className="fade-in page-section">
      <div className="container">
        <div className="about-grid">
          <div>
            <span className="eyebrow">{about.tag}</span>
            <h1 className="sub-heading">{about.headline}</h1>
            <a
              href={socials.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-underline"
            >
              Follow Me on Instagram
            </a>
          </div>

          <div className="about-story">
            {about.storyParagraphs.map((para, index) => (
              <p key={index} className="body-copy">
                {para}
              </p>
            ))}
          </div>
        </div>

        <div className="about-visual">
          <div className="about-visual-content" style={{ width: '100%' }}>
            <h2 className="about-visual-title">
              {personal.fullName || personal.name}
            </h2>
            <p className="about-visual-subtitle">{personal.heroTitle}</p>
            {about.highlights && about.highlights.length > 0 && (
              <div className="about-pillars">
                {about.highlights.map((pillar) => (
                  <div key={pillar.title} className="about-pillar">
                    <h3 className="about-pillar-title">{pillar.title}</h3>
                    <p className="about-pillar-desc">{pillar.desc}</p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
