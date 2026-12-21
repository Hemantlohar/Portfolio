import React from 'react';
import { Link } from 'react-router-dom';
import { portfolioData } from '../data/portfolioData';
import { useDocumentTitle } from '../hooks/useDocumentTitle';

export default function Process() {
  useDocumentTitle('Process');
  const { process } = portfolioData;

  return (
    <div className="fade-in page-section">
      <div className="container">
        <div className="page-header">
          <div>
            <span className="eyebrow">Workflow &amp; Methodology</span>
            <h1 className="section-heading">
              Process <span className="accent-mark">+</span>
            </h1>
          </div>
          <Link to="/contact" className="btn btn-primary">
            Start a Project
          </Link>
        </div>

        <div className="process-grid">
          {process.map((stepItem) => (
            <article key={stepItem.step} className="process-card">
              <div className="process-num">{stepItem.step}</div>
              <p className="process-stage">Stage {stepItem.step}</p>
              <h2 className="process-title">{stepItem.title}</h2>
              <ul className="process-list">
                {stepItem.items.map((item) => (
                  <li key={item} className="process-item">
                    {item}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}
