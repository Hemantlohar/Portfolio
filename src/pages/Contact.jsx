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
    <div className="fade-in page-section">
      <div className="container">
        <div className="contact-grid">
          <div>
            <span className="eyebrow">What&apos;s Next</span>
            <h1 className="section-heading" style={{ marginBottom: '20px' }}>
              Let&apos;s work together<span className="accent-mark">.</span>
            </h1>
            <p className="body-copy">
              Interested in hiring for a software engineering role, collaborating on a full-stack or AI product, or discussing a project idea? Feel free to drop me a message.
            </p>

            <div className="email-box">
              <span className="email-box-label">Direct Email</span>
              <a href={`mailto:${personal.email}`} className="email-box-link">
                {personal.email}
              </a>
            </div>

            <div className="contact-actions">
              <a
                href={`mailto:${personal.email}?subject=Project%20Opportunity`}
                className="btn btn-primary"
              >
                Write Me an Email
              </a>
              <a
                href={personal.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-secondary"
              >
                View Resume
              </a>
            </div>

            <div className="social-group">
              <span className="social-group-label">Connect on Socials</span>
              <div className="social-links">
                {socials.github && (
                  <a
                    href={socials.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="social-pill"
                  >
                    GitHub
                  </a>
                )}
                {socials.linkedin && (
                  <a
                    href={socials.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="social-pill"
                  >
                    LinkedIn
                  </a>
                )}
                {socials.dribbble && (
                  <a
                    href={socials.dribbble}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="social-pill"
                  >
                    Dribbble
                  </a>
                )}
                {socials.instagram && (
                  <a
                    href={socials.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="social-pill"
                  >
                    Instagram
                  </a>
                )}
              </div>
            </div>
          </div>

          <div className="contact-form-card">
            <h2 className="contact-form-title">Send a Quick Message</h2>
            {submitted ? (
              <div className="form-success">
                Thank you! Your email client has been prepared. If it didn&apos;t open automatically, please write directly to <strong>{personal.email}</strong>.
              </div>
            ) : (
              <form onSubmit={handleSubmit}>
                <div className="form-group">
                  <label className="form-label" htmlFor="name">
                    Your Name
                  </label>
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
                  <label className="form-label" htmlFor="email">
                    Your Email
                  </label>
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
                  <label className="form-label" htmlFor="subject">
                    Subject
                  </label>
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
                  <label className="form-label" htmlFor="message">
                    Message
                  </label>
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

                <button type="submit" className="btn btn-primary form-submit">
                  Send Message
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
