import React from 'react';
import { portfolioData } from '../../data/portfolioData';
import { useScrollReveal } from '../../hooks/useScrollReveal';

export default function CareerSection() {
  const { career, personal } = portfolioData;
  const reveal = useScrollReveal({ threshold: 0.02 });

  return (
    <section
      id="career"
      ref={reveal.ref}
      className={`section sp-section sp-section--bordered reveal ${reveal.isVisible ? 'is-visible' : ''}`}
      aria-labelledby="career-heading"
    >
      <div className="container">
        <div className="page-header">
          <div>
            <span className="eyebrow">Academic &amp; Journey</span>
            <h2 id="career-heading" className="section-heading">
              Career <span className="accent-mark">+</span>
            </h2>
          </div>
          <a
            href={personal.resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-primary"
          >
            Download CV
          </a>
        </div>

        <div className="timeline">
          {career.map((item) => (
            <div key={`${item.institution}-${item.qualification}`} className="timeline-item">
              <span className="timeline-dot" aria-hidden="true" />
              <article className="career-card">
                <div className="timeline-meta">
                  <p className="career-institution">
                    {item.institution}
                    {item.location ? ` · ${item.location}` : ''}
                  </p>
                  <div className="timeline-badges">
                    {item.year && <span className="timeline-badge">{item.year}</span>}
                    <span className="timeline-badge">{item.period}</span>
                  </div>
                </div>
                <h3 className="career-role">{item.qualification}</h3>
                {item.highlight && <p className="career-highlight">{item.highlight}</p>}
              </article>
            </div>
          ))}
        </div>

        <div className="cta-banner">
          <div>
            <h3 className="cta-banner-title">
              Interested in full work history or credentials?
            </h3>
            <p className="body-copy">
              Download my official CV or reach out via email for references and project walkthroughs.
            </p>
          </div>
          <a
            href={personal.resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-underline"
          >
            View Full Resume
          </a>
        </div>
      </div>
    </section>
  );
}
