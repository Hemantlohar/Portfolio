import React from 'react';
import { portfolioData } from '../data/portfolioData';

export default function About() {
  const { about, socials, personal } = portfolioData;

  return (
    <div className="fade-in" style={{ padding: '40px 0 80px 0' }}>
      <div className="w-container">
        <div className="container-2 bvc" style={{ display: 'flex', flexWrap: 'wrap', gap: '40px', marginBottom: '50px' }}>
          <div className="left-plenty-text" style={{ flex: '1 1 350px' }}>
            <div className="skilld" style={{ marginBottom: '12px' }}>
              <strong className="bold-text">{about.tag}</strong>
            </div>
            <h1 className="llk" style={{ fontSize: '36px', lineHeight: '1.25', marginBottom: '24px' }}>
              Designing with passion for Problem<br />Solving
            </h1>
            <a 
              href={socials.instagram} 
              target="_blank" 
              rel="noopener noreferrer" 
              className="sroll-button bff w-button"
            >
              FOLLOW ME ON INSTAGRAM
            </a>
          </div>

          <div className="right-getr" style={{ flex: '1 1 450px' }}>
            {about.storyParagraphs.map((para, index) => (
              <p 
                key={index} 
                className="paragraph-2 downsa" 
                style={{ marginBottom: '18px', fontFamily: 'Quattrocento, serif', fontSize: '16px', lineHeight: '1.7', color: '#c1c1c6' }}
              >
                {para}
              </p>
            ))}
          </div>
        </div>

        {/* Video Banner with Overlay */}
        <div 
          style={{ 
            position: 'relative', 
            width: '100%', 
            height: '420px', 
            overflow: 'hidden', 
            borderRadius: '4px',
            border: '1px solid rgba(255,255,255,0.08)' 
          }}
        >
          <video
            autoPlay
            loop
            muted
            playsInline
            poster={about.videoPoster}
            style={{
              position: 'absolute',
              top: '50%',
              left: '50%',
              minWidth: '100%',
              minHeight: '100%',
              width: 'auto',
              height: 'auto',
              transform: 'translate(-50%, -50%)',
              objectFit: 'cover'
            }}
          >
            <source src={about.videoUrl} type="video/mp4" />
          </video>
          <div 
            style={{ 
              position: 'absolute', 
              top: 0, 
              left: 0, 
              right: 0, 
              bottom: 0, 
              background: 'rgba(0, 0, 0, 0.45)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}
          >
            <div style={{ textAlign: 'center', padding: '20px' }}>
              <h2 style={{ fontSize: '28px', color: '#fff', marginBottom: '10px' }}>
                Creative & Thoughtful Product Execution
              </h2>
              <p style={{ color: '#faaf52', letterSpacing: '1px', textTransform: 'uppercase', fontSize: '13px', margin: 0 }}>
                {personal.name} — {personal.heroTitle}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

