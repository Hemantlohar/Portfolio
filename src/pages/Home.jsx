import React from 'react';
import { Link } from 'react-router-dom';
import { portfolioData } from '../data/portfolioData';
import ProjectCard from '../components/ProjectCard';
import { GitHubIcon } from '../components/Icons';
import { useScrollReveal } from '../hooks/useScrollReveal';

export default function Home() {
  const { personal, projects, socials, skills } = portfolioData;
  const featuredProjects = projects.slice(0, 3);
  const skillsetReveal = useScrollReveal();
  const skillsReveal = useScrollReveal();
  const projectsReveal = useScrollReveal();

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
      <section
        ref={skillsetReveal.ref}
        className={`container split-section reveal ${skillsetReveal.isVisible ? 'is-visible' : ''}`}
      >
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
      <section
        ref={skillsReveal.ref}
        className={`section skills-section reveal ${skillsReveal.isVisible ? 'is-visible' : ''}`}
      >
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
      <section
        ref={projectsReveal.ref}
        className={`section projects-section reveal ${projectsReveal.isVisible ? 'is-visible' : ''}`}
      >
        <div className="container">
          <div className="projects-header">
            <div>
              <span className="eyebrow">Featured Work</span>
              <h2 className="section-heading">
                Recent <br />Projects <span className="accent-mark">+</span>
              </h2>
            </div>

            <div className="page-header-actions">
              {socials.github && (
                <a
                  href={socials.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-underline"
                >
                  <span>GitHub</span>
                  <GitHubIcon size={18} />
                </a>
              )}
              <Link to="/projects" className="btn btn-secondary">
                View All Projects
              </Link>
            </div>
          </div>

          <div className="projects-grid">
            {featuredProjects.map((project) => (
              <ProjectCard key={project.id} project={project} headingLevel="h3" />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
