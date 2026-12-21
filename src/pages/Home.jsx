import React from 'react';
import { Link } from 'react-router-dom';
import { portfolioData } from '../data/portfolioData';
import ProjectCard from '../components/ProjectCard';
import ShadowWorldHero from '../components/ShadowWorldHero';
import LiquidMetalSculpture from '../components/LiquidMetalSculpture';
import SkillFlipCard from '../components/SkillFlipCard';
import { GitHubIcon } from '../components/Icons';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { useDocumentTitle } from '../hooks/useDocumentTitle';

export default function Home() {
  useDocumentTitle();
  const { personal, projects, socials, skills } = portfolioData;
  const featuredProjects = projects.slice(0, 3);
  const skillsetReveal = useScrollReveal();
  const skillsReveal = useScrollReveal();
  const projectsReveal = useScrollReveal();

  return (
    <div className="fade-in">
      {/* Living Architectural Shadow Hero */}
      <ShadowWorldHero personal={personal} projects={projects} />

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
          <div className="skills-editorial-top">
            <div className="skills-header">
              <span className="eyebrow">Tech Stack</span>
              <h2 className="section-heading">
                Tools &amp; Technologies <span className="accent-mark">+</span>
              </h2>
              <p className="body-copy skills-lead">
                A focused stack across React &amp; Next.js interfaces, Python &amp; FastAPI backends, applied AI pipelines, and edge deployment.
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
