import React, { useState } from 'react';
import { portfolioData } from '../data/portfolioData';

export default function Contact() {
  const { personal, socials } = portfolioData;

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const mailtoUrl = `mailto:${personal.email}?subject=${encodeURIComponent(
      formData.subject || 'Project Inquiry'
    )}&body=${encodeURIComponent(
      `Name: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}`
    )}`;
    window.location.href = mailtoUrl;
    setSubmitted(true);
  };

  return (
    <div className="fade-in" style={{ padding: '40px 0 80px 0' }}>
      <div className="w-container">
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '50px' }}>
          {/* Left Info Column */}
          <div>
            <div className="skilld" style={{ marginBottom: '10px' }}>
              <strong className="bold-text">WHAT'S NEXT</strong>
            </div>
            <h1 className="llk" style={{ fontSize: '42px', margin: '0 0 20px 0', lineHeight: '1.2' }}>
              Let's work together!
            </h1>
            <p className="paragraph-2 downsa emial" style={{ fontSize: '16px', lineHeight: '1.7', color: '#c1c1c6', fontFamily: 'Quattrocento, serif' }}>
              If you'd like to discuss a project you need help with, require consultation on design systems, or want to collaborate on building a full-stack digital product, feel free to drop me a message.
            </p>

            <div style={{ margin: '30px 0', padding: '20px', background: '#161616', borderLeft: '3px solid #faaf52' }}>
              <span style={{ fontSize: '12px', textTransform: 'uppercase', letterSpacing: '1.5px', color: '#888' }}>
                DIRECT EMAIL
              </span>
              <p style={{ margin: '6px 0 0 0', fontSize: '18px', color: '#fff', fontWeight: '500' }}>
                <a href={`mailto:${personal.email}`} style={{ color: '#faaf52', textDecoration: 'none' }}>
                  {personal.email}
                </a>
              </p>
            </div>

            <div style={{ display: 'flex', gap: '15px', flexWrap: 'wrap', marginTop: '25px' }}>
              <a 
                href={`mailto:${personal.email}?subject=Project%20Opportunity`} 
                className="sroll-button bff email w-button"
              >
                WRITE ME AN EMAIL
              </a>
              <a 
                href={personal.resumeUrl} 
                target="_blank" 
                rel="noopener noreferrer" 
                className="sroll-button w-button" 
                style={{ background: '#222', border: '1px solid #444' }}
              >
                VIEW RESUME
              </a>
            </div>

            {/* Social Badges */}
            <div style={{ marginTop: '40px' }}>
              <span style={{ fontSize: '12px', textTransform: 'uppercase', letterSpacing: '1.5px', color: '#888', display: 'block', marginBottom: '12px' }}>
                CONNECT ON SOCIALS
              </span>
              <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
                {socials.dribbble && (
                  <a href={socials.dribbble} target="_blank" rel="noopener noreferrer" className="filter-btn">
                    Dribbble
                  </a>
                )}
                {socials.instagram && (
                  <a href={socials.instagram} target="_blank" rel="noopener noreferrer" className="filter-btn">
                    Instagram
                  </a>
                )}
                {socials.github && (
                  <a href={socials.github} target="_blank" rel="noopener noreferrer" className="filter-btn">
                    GitHub
                  </a>
                )}
                {socials.linkedin && (
                  <a href={socials.linkedin} target="_blank" rel="noopener noreferrer" className="filter-btn">
                    LinkedIn
                  </a>
                )}
              </div>
            </div>
          </div>

          {/* Right Contact Form Column */}
          <div className="contact-form-container">
            <h3 style={{ margin: '0 0 20px 0', fontSize: '22px', color: '#fff' }}>
              Send a Quick Message
            </h3>
            {submitted ? (
              <div style={{ padding: '20px', background: 'rgba(250, 175, 82, 0.1)', border: '1px solid #faaf52', color: '#faaf52' }}>
                Thank you! Your email client has been prepared. If it didn't open automatically, please write directly to <strong>{personal.email}</strong>.
              </div>
            ) : (
              <form onSubmit={handleSubmit}>
                <div className="form-group">
                  <label className="form-label" htmlFor="name">Your Name</label>
                  <input 
                    type="text" 
                    id="name" 
                    name="name" 
                    required 
                    value={formData.name} 
                    onChange={handleChange} 
                    className="form-input" 
                    placeholder="John Doe"
                  />
                </div>

                <div className="form-group">
                  <label className="form-label" htmlFor="email">Your Email</label>
                  <input 
                    type="email" 
                    id="email" 
                    name="email" 
                    required 
                    value={formData.email} 
                    onChange={handleChange} 
                    className="form-input" 
                    placeholder="john@example.com"
                  />
                </div>

                <div className="form-group">
                  <label className="form-label" htmlFor="subject">Subject</label>
                  <input 
                    type="text" 
                    id="subject" 
                    name="subject" 
                    required 
                    value={formData.subject} 
                    onChange={handleChange} 
                    className="form-input" 
                    placeholder="New Project / Consultation"
                  />
                </div>

                <div className="form-group">
                  <label className="form-label" htmlFor="message">Message</label>
                  <textarea 
                    id="message" 
                    name="message" 
                    required 
                    value={formData.message} 
                    onChange={handleChange} 
                    className="form-textarea" 
                    placeholder="Tell me about your goals, timeline, or scope..."
                  />
                </div>

                <button type="submit" className="sroll-button w-button" style={{ width: '100%', marginTop: '10px' }}>
                  SEND MESSAGE
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

