import React from 'react';
import { Link } from 'react-router-dom';
import { portfolioData } from '../data/portfolioData';

export default function Home() {
  const { personal, projects, socials, skills } = portfolioData;
  const featuredProjects = projects.slice(0, 3);

  return (
    <div className="fade-in">
      {/* Hero Section */}
      <section className="hero">
        <div className="container hero-grid">
          <div className="hero-content">
            <div className="hero-watermark" aria-hidden="true">
              Software <br />Developer
            </div>
            <div className="hero-tagline">{personal.tagline}</div>
            <h1 className="hero-name">
              {personal.name}<span className="accent-mark">.</span>
            </h1>
            <p className="body-copy hero-bio">{personal.shortBio}</p>
            <div className="hero-actions">
              <Link to="/projects" className="btn btn-underline">
                Explore Work
              </Link>
              <Link to="/process" className="btn btn-secondary">
                My Process
              </Link>
            </div>
          </div>

          <div className="hero-media">
            <div className="hero-photo-frame">
              <img
                src={personal.avatar}
                alt={personal.name}
                className="hero-photo"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Skillset Section */}
      <section className="container split-section">
        <div className="split-left">
          <span className="eyebrow">My Skillset</span>
          <h2 className="sub-heading">{personal.secondaryTitle}</h2>
          <div className="split-actions">
            <Link to="/process" className="btn btn-underline">
              How I Work
            </Link>
            <Link to="/contact" className="btn btn-secondary">
              Let&apos;s Talk
            </Link>
          </div>
        </div>

        <div className="split-right">
          <p className="body-copy">{personal.detailedBio}</p>
        </div>
      </section>

      {/* Tech Stack Section */}
      <section className="section skills-section">
        <div className="container">
          <div className="skills-header">
            <span className="eyebrow">Tech Stack</span>
            <h2 className="section-heading">
              Tools &amp; Technologies <span className="accent-mark">+</span>
            </h2>
          </div>
          <div className="skills-grid">
            {skills.map((group) => (
              <article key={group.category} className="skill-card">
                <h3 className="skill-card-title">{group.category}</h3>
                <div className="skill-pills">
                  {group.items.map((item) => (
                    <span key={item} className="skill-pill">
                      {item}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Projects Section */}
      <section className="section projects-section">
        <div className="container">
          <div className="projects-header">
            <div>
              <span className="eyebrow">Featured Work</span>
              <h2 className="section-heading">
                Recent <br />Projects <span className="accent-mark">+</span>
              </h2>
            </div>

            <div className="page-header-actions">
              <a
                href={socials.dribbble}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-underline"
              >
                <span>Dribbble</span>
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <circle cx="12" cy="12" r="10" />
                  <path d="M19.13 5.09C15.22 9.14 10 10.44 2.25 10.94" />
                  <path d="M21.75 12.84c-6.62-1.41-12.14 1-16.38 6.32" />
                  <path d="M8.56 2.75c4.37 6 6 9.42 8 17.72" />
                </svg>
              </a>
              <Link to="/projects" className="btn btn-secondary">
                View All Projects
              </Link>
            </div>
          </div>

          <div className="projects-grid">
            {featuredProjects.map((project) => (
              <article key={project.id} className="project-card">
                <div>
                  <span className="project-category">{project.category}</span>
                  <h3 className="project-title">{project.title}</h3>
                  <p className="project-desc">{project.description}</p>
                  <div className="project-tags">
                    {project.tags.map((tag) => (
                      <span key={tag} className="project-tag">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
                <a
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="project-link"
                >
                  View Details →
                </a>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
