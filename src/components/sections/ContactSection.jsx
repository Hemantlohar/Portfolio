import React, { useEffect, useRef, useState } from 'react';
import { portfolioData } from '../../data/portfolioData';
import { CheckIcon, CopyIcon } from '../Icons';
import { useScrollReveal } from '../../hooks/useScrollReveal';

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const WEB3FORMS_ENDPOINT = 'https://api.web3forms.com/submit';
const INITIAL_FORM = {
  name: '',
  email: '',
  subject: '',
  message: '',
  company: '',
};

function validateForm(values) {
  const errors = {};
  if (values.name.trim().length < 2) {
    errors.name = 'Please enter your name.';
  }
  if (!EMAIL_PATTERN.test(values.email.trim())) {
    errors.email = 'Please enter a valid email address.';
  }
  if (values.subject.trim().length < 2) {
    errors.subject = 'Please add a short subject.';
  }
  if (values.message.trim().length < 10) {
    errors.message = 'Please write at least 10 characters.';
  }
  return errors;
}

export default function ContactSection() {
  const { personal, socials } = portfolioData;
  const accessKey = import.meta.env.VITE_WEB3FORMS_ACCESS_KEY;
  const reveal = useScrollReveal({ threshold: 0.02 });

  const [formData, setFormData] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle');
  const [submitError, setSubmitError] = useState('');
  const [copied, setCopied] = useState(false);
  const copyTimerRef = useRef(null);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current) {
        clearTimeout(copyTimerRef.current);
      }
    };
  }, []);

  const handleCopyEmail = async () => {
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(personal.email);
      } else {
        const tempInput = document.createElement('textarea');
        tempInput.value = personal.email;
        tempInput.setAttribute('readonly', '');
        tempInput.style.position = 'fixed';
        tempInput.style.opacity = '0';
        document.body.appendChild(tempInput);
        tempInput.select();
        document.execCommand('copy');
        document.body.removeChild(tempInput);
      }

      setCopied(true);
      if (copyTimerRef.current) {
        clearTimeout(copyTimerRef.current);
      }
      copyTimerRef.current = setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
    if (submitError) {
      setSubmitError('');
    }
  };

  const handleReset = () => {
    setFormData(INITIAL_FORM);
    setErrors({});
    setSubmitError('');
    setStatus('idle');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Silently accept if the hidden honeypot field is filled by a bot.
    if (formData.company.trim()) {
      setStatus('success');
      return;
    }

    const nextErrors = validateForm(formData);
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    if (!accessKey) {
      setStatus('error');
      setSubmitError(
        `The contact form isn't configured yet. Please email me directly at ${personal.email}.`
      );
      return;
    }

    setStatus('submitting');
    setSubmitError('');

    try {
      const response = await fetch(WEB3FORMS_ENDPOINT, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          access_key: accessKey,
          name: formData.name.trim(),
          email: formData.email.trim(),
          subject: formData.subject.trim(),
          message: formData.message.trim(),
          from_name: formData.name.trim(),
        }),
      });

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(result.message || 'Could not send message.');
      }

      setFormData(INITIAL_FORM);
      setErrors({});
      setStatus('success');
    } catch (err) {
      setStatus('error');
      setSubmitError(
        err.message ||
          `Something went wrong while sending your message. Please email ${personal.email} directly.`
      );
    }
  };

  const isSubmitting = status === 'submitting';

  return (
    <section
      id="contact"
      ref={reveal.ref}
      className={`section sp-section sp-section--bordered reveal ${reveal.isVisible ? 'is-visible' : ''}`}
      aria-labelledby="contact-heading"
    >
      <div className="container">
        <div className="contact-grid">
          <div>
            <span className="eyebrow">What&apos;s Next</span>
            <h2 id="contact-heading" className="section-heading" style={{ marginBottom: '20px' }}>
              Let&apos;s work together<span className="accent-mark">.</span>
            </h2>
            <p className="body-copy">
              Interested in hiring for a software engineering role, collaborating on a full-stack or AI product, or discussing a project idea? Feel free to drop me a message.
            </p>

            <div className="email-box">
              <span className="email-box-label">Direct Email</span>
              <div className="email-box-row">
                <a href={`mailto:${personal.email}`} className="email-box-link">
                  {personal.email}
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className={`copy-email-btn ${copied ? 'copied' : ''}`}
                  aria-label={copied ? 'Email address copied' : 'Copy email address'}
                >
                  {copied ? <CheckIcon size={14} /> : <CopyIcon size={14} />}
                  <span aria-live="polite">{copied ? 'Copied' : 'Copy'}</span>
                </button>
              </div>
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
            <h3 className="contact-form-title">Send a Quick Message</h3>
            {status === 'success' ? (
              <div className="form-success" role="status">
                <p style={{ margin: 0 }}>
                  Thanks for reaching out! Your message has been sent and I&apos;ll get back to you soon.
                </p>
                <div className="form-success-actions">
                  <button
                    type="button"
                    className="btn btn-secondary"
                    onClick={handleReset}
                  >
                    Send Another Message
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate>
                <div className="form-honeypot" aria-hidden="true">
                  <label htmlFor="company">Company</label>
                  <input
                    type="text"
                    id="company"
                    name="company"
                    tabIndex={-1}
                    autoComplete="off"
                    value={formData.company}
                    onChange={handleChange}
                  />
                </div>

                <div className="form-group">
                  <label className="form-label" htmlFor="name">
                    Your Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    className={`form-input ${errors.name ? 'form-input-error' : ''}`}
                    placeholder="John Doe"
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? 'name-error' : undefined}
                  />
                  {errors.name && (
                    <span id="name-error" className="form-error-text">
                      {errors.name}
                    </span>
                  )}
                </div>

                <div className="form-group">
                  <label className="form-label" htmlFor="email">
                    Your Email
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    className={`form-input ${errors.email ? 'form-input-error' : ''}`}
                    placeholder="john@example.com"
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? 'email-error' : undefined}
                  />
                  {errors.email && (
                    <span id="email-error" className="form-error-text">
                      {errors.email}
                    </span>
                  )}
                </div>

                <div className="form-group">
                  <label className="form-label" htmlFor="subject">
                    Subject
                  </label>
                  <input
                    type="text"
                    id="subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    className={`form-input ${errors.subject ? 'form-input-error' : ''}`}
                    placeholder="New Project / Role Opportunity"
                    aria-invalid={Boolean(errors.subject)}
                    aria-describedby={errors.subject ? 'subject-error' : undefined}
                  />
                  {errors.subject && (
                    <span id="subject-error" className="form-error-text">
                      {errors.subject}
                    </span>
                  )}
                </div>

                <div className="form-group">
                  <label className="form-label" htmlFor="message">
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    className={`form-textarea ${errors.message ? 'form-input-error' : ''}`}
                    placeholder="Tell me about the role, project, or timeline..."
                    aria-invalid={Boolean(errors.message)}
                    aria-describedby={errors.message ? 'message-error' : undefined}
                  />
                  {errors.message && (
                    <span id="message-error" className="form-error-text">
                      {errors.message}
                    </span>
                  )}
                </div>

                {status === 'error' && submitError && (
                  <div className="form-alert-error" role="alert">
                    {submitError}
                  </div>
                )}

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="btn btn-primary form-submit"
                >
                  {isSubmitting ? 'Sending...' : 'Send Message'}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
