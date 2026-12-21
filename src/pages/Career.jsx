import React from 'react';
import { portfolioData } from '../data/portfolioData';
import { useDocumentTitle } from '../hooks/useDocumentTitle';

export default function Career() {
  useDocumentTitle('Career');
  const { career, personal } = portfolioData;

  return (
    <div className="fade-in page-section">
      <div className="container">
        <div className="page-header">
          <div>
            <span className="eyebrow">Academic &amp; Journey</span>
            <h1 className="section-heading">
              Career <span className="accent-mark">+</span>
            </h1>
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
                  <p className="career-institution">{item.institution}</p>
                  <div className="timeline-badges">
                    {item.year && <span className="timeline-badge">{item.year}</span>}
                    <span className="timeline-badge">{item.period}</span>
                  </div>
                </div>
                <h2 className="career-role">{item.qualification}</h2>
                {item.highlight && <p className="career-highlight">{item.highlight}</p>}
              </article>
            </div>
          ))}
        </div>

        <div className="cta-banner">
          <div>
            <h2 className="cta-banner-title">
              Interested in full work history or credentials?
            </h2>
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
    </div>
  );
}
