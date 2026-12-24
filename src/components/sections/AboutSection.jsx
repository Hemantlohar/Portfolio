import React from 'react';
import { Link } from 'react-router-dom';
import { portfolioData } from '../../data/portfolioData';
import LiquidMetalSculpture from '../LiquidMetalSculpture';
import SkillFlipCard from '../SkillFlipCard';
import { useScrollReveal } from '../../hooks/useScrollReveal';
import { scrollToSection } from '../../lib/scrollToSection';

export default function AboutSection() {
  const { about, skills, socials, personal } = portfolioData;
  const introReveal = useScrollReveal({ threshold: 0.02 });
  const stackReveal = useScrollReveal({ threshold: 0.02 });

  return (
    <section id="about" className="sp-section sp-section--about" aria-labelledby="about-heading">
      <div
        ref={introReveal.ref}
        className={`container split-section sp-split reveal ${introReveal.isVisible ? 'is-visible' : ''}`}
      >
        <div className="split-left">
          <span className="eyebrow">{about.tag}</span>
          <h2 id="about-heading" className="sub-heading">
            {about.headline}
          </h2>
          <p className="sp-location-line">
            {personal.fullName} · {personal.location}
          </p>
          <div className="split-actions">
            <Link
              to="/#experience"
              className="btn btn-underline"
              onClick={(e) => {
                e.preventDefault();
                window.history.replaceState(null, '', '/#experience');
                scrollToSection('experience');
              }}
            >
              Experience
            </Link>
            <Link
              to="/#contact"
              className="btn btn-secondary"
              onClick={(e) => {
                e.preventDefault();
                window.history.replaceState(null, '', '/#contact');
                scrollToSection('contact');
              }}
            >
              Let&apos;s Talk
            </Link>
            {socials.instagram && (
              <a
                href={socials.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-underline sp-subtle-link"
              >
                Instagram
              </a>
            )}
          </div>
        </div>

        <div className="split-right">
          <div className="skillset-paragraphs">
            {about.storyParagraphs.map((paragraph, idx) => (
              <p key={idx} className="body-copy">
                {paragraph}
              </p>
            ))}
          </div>

          {about.highlights?.length > 0 && (
            <div className="skillset-pillars">
              {about.highlights.map((pillar, idx) => (
                <article key={pillar.title} className="skillset-pillar">
                  <span className="skillset-pillar-num">0{idx + 1}</span>
                  <h3 className="skillset-pillar-title">{pillar.title}</h3>
                  <p className="skillset-pillar-desc">{pillar.desc}</p>
                </article>
              ))}
            </div>
          )}
        </div>
      </div>

      <div
        ref={stackReveal.ref}
        className={`container skills-band reveal ${stackReveal.isVisible ? 'is-visible' : ''}`}
      >
        <div className="skills-editorial-top">
          <div className="skills-header">
            <span className="eyebrow">Tech Stack</span>
            <h3 className="section-heading">
              Tools &amp; Technologies <span className="accent-mark">+</span>
            </h3>
            <p className="body-copy skills-lead">
              A focused stack across React &amp; Next.js interfaces, Java, Node.js, and FastAPI backends, databases, security, and applied AI.
            </p>
          </div>
          <LiquidMetalSculpture />
        </div>
        <div className="skills-grid">
          {skills.map((group, index) => (
            <SkillFlipCard key={group.category} group={group} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
