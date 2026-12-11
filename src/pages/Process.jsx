import React from 'react';
import { Link } from 'react-router-dom';
import { portfolioData } from '../data/portfolioData';

export default function Process() {
  const { process } = portfolioData;

  return (
    <div className="fade-in" style={{ padding: '40px 0 80px 0' }}>
      <div className="w-container">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: '20px', borderBottom: '1px solid rgba(255,255,255,0.08)', paddingBottom: '30px' }}>
          <div>
            <div className="skilld" style={{ marginBottom: '8px' }}>
              <strong className="bold-text">Workflow & Methodology</strong>
            </div>
            <h1 className="heading-2 careers" style={{ margin: 0 }}>
              Process <span className="vew">+</span>
            </h1>
          </div>
          <Link to="/contact" className="sroll-button w-button">
            START A PROJECT
          </Link>
        </div>

        {/* Process Cards Grid */}
        <div className="process-grid">
          {process.map((stepItem) => (
            <div key={stepItem.step} className="process-card">
              <div className="process-card-number">{stepItem.step}</div>
              <h3 className="company nq" style={{ color: '#faaf52', marginBottom: '8px' }}>
                Stage {stepItem.step}
              </h3>
              <h2 className="process-card-title">{stepItem.title}</h2>
              <ul className="process-items-list">
                {stepItem.items.map((item, idx) => (
                  <li key={idx} className="process-item-li">
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

