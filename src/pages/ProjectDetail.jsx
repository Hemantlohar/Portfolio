import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { portfolioData } from '../data/portfolioData';
import {
  ArrowLeftIcon,
  ArrowRightIcon,
  ExternalLinkIcon,
  GitHubIcon,
} from '../components/Icons';
import { useDocumentTitle } from '../hooks/useDocumentTitle';

export default function ProjectDetail() {
  const { id } = useParams();
  const { projects } = portfolioData;

  const projectIndex = projects.findIndex((p) => p.id === id);
  const project = projectIndex >= 0 ? projects[projectIndex] : null;
  useDocumentTitle(project ? project.title : 'Project Not Found');

  if (!project) {
    return (
      <div className="fade-in page-section">
        <div className="container detail-not-found">
          <span className="eyebrow">Not Found</span>
          <h1 className="section-heading">
            Project not found<span className="accent-mark">.</span>
          </h1>
          <p className="body-copy detail-not-found-copy">
            This project link does not match any case study in the portfolio.
          </p>
          <Link to="/#projects" className="btn btn-secondary">
            <ArrowLeftIcon size={16} />
            <span>Back to Projects</span>
          </Link>
        </div>
      </div>
    );
  }

  const prevProject = projectIndex > 0 ? projects[projectIndex - 1] : null;
  const nextProject =
    projectIndex < projects.length - 1 ? projects[projectIndex + 1] : null;

  return (
    <div className="fade-in page-section">
      <div className="container">
        <Link to="/#projects" className="detail-back-link">
          <ArrowLeftIcon size={16} />
          <span>Back to Projects</span>
        </Link>

        <header className="detail-header">
          <span className="eyebrow">{project.category}</span>
          <h1 className="section-heading">
            {project.title}
            <span className="accent-mark">.</span>
          </h1>
          <p className="body-copy detail-lead">{project.description}</p>

          {(project.githubUrl || project.liveUrl) && (
            <div className="detail-actions">
              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-primary"
                >
                  <GitHubIcon size={16} />
                  <span>View Source</span>
                </a>
              )}
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-secondary"
                >
                  <ExternalLinkIcon size={16} />
                  <span>Live Demo</span>
                </a>
              )}
            </div>
          )}
        </header>

        <div className="detail-media">
          {project.image ? (
            <img
              src={project.image}
              alt={`${project.title} preview`}
              className="detail-hero-img"
              decoding="async"
            />
          ) : (
            <div className="project-card-cover detail-cover">
              <div className="project-cover-meta">
                {project.language && (
                  <span className="project-cover-lang">
                    <span className="project-cover-dot" />
                    {project.language}
                  </span>
                )}
                {project.visibility && (
                  <span className="project-cover-visibility">
                    {project.visibility}
                  </span>
                )}
              </div>
              <div className="project-cover-center">
                <span className="detail-cover-title">{project.title}</span>
                <span className="project-cover-sub">{project.category}</span>
              </div>
            </div>
          )}
        </div>

        <div className="detail-grid">
          <div className="detail-main">
            {project.overview && (
              <section className="detail-block">
                <h2 className="detail-section-title">Overview</h2>
                <p className="body-copy">{project.overview}</p>
              </section>
            )}

            {project.highlights && project.highlights.length > 0 && (
              <section className="detail-block">
                <h2 className="detail-section-title">Key Highlights</h2>
                <ul className="detail-highlights">
                  {project.highlights.map((item) => (
                    <li key={item} className="detail-highlight-item">
                      {item}
                    </li>
                  ))}
                </ul>
              </section>
            )}
          </div>

          <aside className="detail-meta-card" aria-label="Project details">
            <div className="detail-meta-row">
              <span className="detail-meta-label">Category</span>
              <span className="detail-meta-value">{project.category}</span>
            </div>
            {project.language && (
              <div className="detail-meta-row">
                <span className="detail-meta-label">Primary Language</span>
                <span className="detail-meta-value">{project.language}</span>
              </div>
            )}
            {project.visibility && (
              <div className="detail-meta-row">
                <span className="detail-meta-label">Repository</span>
                <span className="detail-meta-value">{project.visibility}</span>
              </div>
            )}
            {project.tags && project.tags.length > 0 && (
              <div className="detail-meta-stack">
                <span className="detail-meta-label">Stack</span>
                <div className="project-tags detail-meta-tags">
                  {project.tags.map((tag) => (
                    <span key={tag} className="project-tag">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </aside>
        </div>

        {(prevProject || nextProject) && (
          <nav className="detail-nav" aria-label="More projects">
            {prevProject ? (
              <Link
                to={`/projects/${prevProject.id}`}
                className="detail-nav-card"
              >
                <span className="detail-nav-label">
                  <ArrowLeftIcon size={14} />
                  <span>Previous</span>
                </span>
                <span className="detail-nav-title">{prevProject.title}</span>
              </Link>
            ) : (
              <div />
            )}

            {nextProject && (
              <Link
                to={`/projects/${nextProject.id}`}
                className="detail-nav-card detail-nav-card--next"
              >
                <span className="detail-nav-label">
                  <span>Next</span>
                  <ArrowRightIcon size={14} />
                </span>
                <span className="detail-nav-title">{nextProject.title}</span>
              </Link>
            )}
          </nav>
        )}
      </div>
    </div>
  );
}
