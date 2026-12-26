import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { portfolioData } from '../../data/portfolioData';
import LiquidMetalSculpture from '../LiquidMetalSculpture';
import TechMarquee from '../TechMarquee';
import { ArrowRightIcon } from '../Icons';
import { useScrollReveal } from '../../hooks/useScrollReveal';
import { scrollToSection } from '../../lib/scrollToSection';

const STACK_META = {
  Languages: {
    accent: [0.74, 0.82, 0.96],
    accentHex: '#bdd1f5',
    projectIds: ['sitebot', 'phishnet-ai', 'georock-ai', 'zyra-travels'],
  },
  Frontend: {
    accent: [0.37, 0.60, 1.0],
    accentHex: '#5f99ff',
    projectIds: ['sitebot', 'zyra-travels', 'portfolio'],
  },
  'Backend & Data': {
    accent: [0.34, 0.78, 0.94],
    accentHex: '#57c7f0',
    projectIds: ['sitebot', 'phishnet-ai', 'georock-ai', 'zyra-travels'],
  },
  'AI & Security': {
    accent: [0.54, 0.58, 1.0],
    accentHex: '#8a94ff',
    projectIds: ['sitebot', 'phishnet-ai', 'georock-ai'],
  },
  'Tools & Core CS': {
    accent: [0.78, 0.83, 0.90],
    accentHex: '#c7d4e6',
    projectIds: ['portfolio', 'sitebot', 'phishnet-ai'],
  },
};

const DEFAULT_META = {
  accent: [0.37, 0.60, 1.0],
  accentHex: '#5f99ff',
  projectIds: ['sitebot'],
};

export default function AboutSection() {
  const { about, skills, socials, personal, projects } = portfolioData;
  const introReveal = useScrollReveal({ threshold: 0.02 });
  const stackReveal = useScrollReveal({ threshold: 0.02 });
  const [activeIndex, setActiveIndex] = useState(1); // Start on Frontend (electric blue)

  const projectById = useMemo(
    () => Object.fromEntries(projects.map((p) => [p.id, p])),
    [projects]
  );

  const safeIdx = Math.max(0, Math.min(activeIndex, skills.length - 1));
  const activeGroup = skills[safeIdx];
  const activeMeta = STACK_META[activeGroup?.category] || DEFAULT_META;
  const usedProjects = (activeMeta.projectIds || [])
    .map((id) => projectById[id])
    .filter(Boolean);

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

      <div className="container skills-band">
        <div className="skills-band-head">
          <div>
            <span className="eyebrow">Tech Stack</span>
            <h3 className="section-heading skills-band-title">
              Tools &amp;{' '}
              <span className="skills-nowrap">
                Technologies <span className="accent-mark">+</span>
              </span>
            </h3>
          </div>
          <p className="body-copy skills-lead">
            A focused stack across React &amp; Next.js interfaces, Java, Node.js, and FastAPI backends, databases, security, and applied AI.
          </p>
        </div>

        <div className="skills-index-layout">
          <div
            ref={stackReveal.ref}
            className={`skills-index-left reveal ${stackReveal.isVisible ? 'is-visible' : ''}`}
          >
            <div className="stack-index" role="tablist" aria-label="Technology stack categories">
              {skills.map((group, index) => {
                const isActive = index === safeIdx;
                const meta = STACK_META[group.category] || DEFAULT_META;
                return (
                  <button
                    key={group.category}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    className={`stack-row ${isActive ? 'is-active' : ''}`}
                    style={{ '--row-accent': meta.accentHex }}
                    onMouseEnter={() => setActiveIndex(index)}
                    onFocus={() => setActiveIndex(index)}
                    onClick={() => setActiveIndex(index)}
                  >
                    <div className="stack-row-top">
                      <span className="stack-row-num">0{index + 1}</span>
                      <span className="stack-row-title">{group.category}</span>
                      <span className="stack-row-count">
                        {String(group.items.length).padStart(2, '0')}
                      </span>
                    </div>

                    <div className="stack-row-items">
                      {group.items.map((tool) => (
                        <span key={tool} className="stack-row-pill">
                          {tool}
                        </span>
                      ))}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="skills-index-right">
            <div className="skills-sculpture-stage">
              <LiquidMetalSculpture
                focusIndex={safeIdx}
                accentColor={activeMeta.accent}
              />

              <div
                className="skills-active-caption"
                style={{ '--row-accent': activeMeta.accentHex }}
                aria-live="polite"
              >
                <div className="skills-active-head">
                  <span className="skills-active-num">0{safeIdx + 1}</span>
                  <span className="skills-active-label">{activeGroup.category}</span>
                </div>

                {usedProjects.length > 0 && (
                  <div className="skills-active-projects">
                    <span className="skills-active-meta">Used in</span>
                    <div className="skills-project-links">
                      {usedProjects.map((project) => (
                        <Link
                          key={project.id}
                          to={`/projects/${project.id}`}
                          className="skills-project-chip"
                        >
                          <span>{project.title}</span>
                          <ArrowRightIcon size={12} />
                        </Link>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      <TechMarquee
        skills={skills}
        activeIndex={safeIdx}
        accentHex={activeMeta.accentHex}
        onSelectCategory={setActiveIndex}
      />
    </section>
  );
}
