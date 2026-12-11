import React from 'react';
import { portfolioData } from '../data/portfolioData';

export default function Career() {
  const { career, personal } = portfolioData;

  return (
    <div className="fade-in" style={{ padding: '40px 0 80px 0' }}>
      <div className="w-container">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: '20px', borderBottom: '1px solid rgba(255,255,255,0.08)', paddingBottom: '30px', marginBottom: '50px' }}>
          <div>
            <div className="skilld" style={{ marginBottom: '8px' }}>
              <strong className="bold-text">Academic & Journey</strong>
            </div>
            <h1 className="heading-2 careers" style={{ margin: 0 }}>
              Career <span className="vew">+</span>
            </h1>
          </div>
          <a 
            href={personal.resumeUrl} 
            target="_blank" 
            rel="noopener noreferrer" 
            className="sroll-button ntreq gee bgr w-button"
          >
            DOWNLOAD CV
          </a>
        </div>

        {/* Education Timeline Cards */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: '25px', marginBottom: '60px' }}>
          {career.map((item, index) => (
            <div 
              key={index} 
              className="career-column" 
              style={{ 
                background: '#181818', 
                border: '1px solid rgba(255,255,255,0.08)', 
                padding: '30px', 
                borderRadius: '2px',
                transition: 'border-color 0.3s ease, transform 0.3s ease'
              }}
            >
              <h3 className="place" style={{ color: '#faaf52', margin: '0 0 10px 0', fontSize: '18px' }}>
                {item.institution}
              </h3>
              <h1 className="position" style={{ fontSize: '22px', margin: '0 0 15px 0', lineHeight: '1.3' }}>
                {item.qualification}
              </h1>
              <span style={{ fontSize: '12px', letterSpacing: '1px', textTransform: 'uppercase', color: '#888' }}>
                Status: {item.period}
              </span>
            </div>
          ))}
        </div>

        {/* Highlight Banner */}
        <div style={{ background: '#141414', border: '1px solid rgba(250, 175, 82, 0.2)', padding: '40px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '20px' }}>
          <div>
            <h3 style={{ margin: '0 0 8px 0', fontSize: '24px', color: '#fff' }}>
              Interested in full work history or credentials?
            </h3>
            <p style={{ margin: 0, color: '#a1a1a6', fontFamily: 'Quattrocento, serif' }}>
              Download my official CV or reach out via email for references and case studies.
            </p>
          </div>
          <a 
            href={personal.resumeUrl} 
            target="_blank" 
            rel="noopener noreferrer" 
            className="sroll-button w-button"
          >
            VIEW FULL RESUME
          </a>
        </div>
      </div>
    </div>
  );
}

