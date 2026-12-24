import React from 'react';
import { Link } from 'react-router-dom';
import { portfolioData } from '../../data/portfolioData';
import { useScrollReveal } from '../../hooks/useScrollReveal';
import { scrollToSection } from '../../lib/scrollToSection';

export default function ExperienceSection() {
  const { experience, achievements, personal } = portfolioData;
  const reveal = useScrollReveal({ threshold: 0.02 });

  return (
    <section
      id="experience"
      ref={reveal.ref}
      className={`section sp-section sp-section--bordered reveal ${reveal.isVisible ? 'is-visible' : ''}`}
      aria-labelledby="experience-heading"
    >
      <div className="container">
        <div className="page-header">
          <div>
            <span className="eyebrow">Open Source &amp; Impact</span>
            <h2 id="experience-heading" className="section-heading">
              Experience<span className="accent-mark">.</span>
            </h2>
          </div>
          <div className="page-header-actions">
            <a
              href={personal.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-secondary"
            >
              View Resume
            </a>
            <Link
              to="/#contact"
              className="btn btn-primary"
              onClick={(e) => {
                e.preventDefault();
                window.history.replaceState(null, '', '/#contact');
                scrollToSection('contact');
              }}
            >
              Get in Touch
            </Link>
          </div>
        </div>

        <div className="exp-list">
          {experience.map((item) => (
            <article key={item.id} className="exp-card">
              <div className="exp-header">
                <div>
                  <span className="exp-org">{item.organization}</span>
                  <h3 className="exp-role">{item.role}</h3>
                </div>
                <div className="exp-meta">
                  <span className="timeline-badge">{item.period}</span>
                  <span className="exp-location">
                    {item.type} · {item.location}
                  </span>
                </div>
              </div>

              {item.metrics?.length > 0 && (
                <div className="exp-metrics">
                  {item.metrics.map((metric) => (
                    <div key={metric.label} className="exp-metric">
                      <span className="exp-metric-value">{metric.value}</span>
                      <span className="exp-metric-label">{metric.label}</span>
                    </div>
                  ))}
                </div>
              )}

              <ul className="detail-highlights exp-highlights">
                {item.highlights.map((bullet) => (
                  <li key={bullet} className="detail-highlight-item">
                    {bullet}
                  </li>
                ))}
              </ul>

              {item.tags?.length > 0 && (
                <div className="project-tags exp-tags">
                  {item.tags.map((tag) => (
                    <span key={tag} className="project-tag">
                      {tag}
                    </span>
                  ))}
                </div>
              )}
            </article>
          ))}
        </div>

        {achievements?.length > 0 && (
          <div className="exp-achievements">
            <div className="exp-section-head">
              <span className="eyebrow">Recognition</span>
              <h3 className="sub-heading">
                Certifications &amp; Achievements<span className="accent-mark">.</span>
              </h3>
            </div>

            <div className="exp-achievements-grid">
              {achievements.map((item) => (
                <article key={item.title} className="exp-achievement-card">
                  <span className="exp-achievement-issuer">{item.issuer}</span>
                  <h4 className="exp-achievement-title">{item.title}</h4>
                  <p className="body-copy exp-achievement-desc">{item.description}</p>
                </article>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
