import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRightIcon, ExternalLinkIcon, GitHubIcon } from './Icons';

export default function ProjectCard({ project, headingLevel = 'h3' }) {
  const Heading = headingLevel;
  const detailPath = `/projects/${project.id}`;
  const hasImage = Boolean(project.image);

  return (
    <article className="project-card project-card--media">
      <Link
        to={detailPath}
        className="project-card-media"
        tabIndex={-1}
        aria-hidden="true"
      >
        {hasImage ? (
          <img
            src={project.image}
            alt=""
            className="project-card-img"
            loading="lazy"
            decoding="async"
          />
        ) : (
          <div className="project-card-cover">
            <div className="project-cover-meta">
              {project.language && (
                <span className="project-cover-lang">
                  <span className="project-cover-dot" />
                  {project.language}
                </span>
              )}
              {project.visibility && (
                <span className="project-cover-visibility">{project.visibility}</span>
              )}
            </div>
            <div className="project-cover-center">
              <span className="project-cover-title">{project.title}</span>
              <span className="project-cover-sub">{project.category}</span>
            </div>
          </div>
        )}
      </Link>

      <div className="project-card-body">
        <div>
          <span className="project-category">{project.category}</span>
          <Heading className="project-title">
            <Link to={detailPath} className="project-title-link">
              {project.title}
            </Link>
          </Heading>
          <p className="project-desc">{project.description}</p>
          <div className="project-tags">
            {project.tags.map((tag) => (
              <span key={tag} className="project-tag">
                {tag}
              </span>
            ))}
          </div>
        </div>

        <div className="project-card-footer">
          <Link to={detailPath} className="project-link">
            <span>View Details</span>
            <ArrowRightIcon size={15} />
          </Link>

          <div className="project-card-actions">
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="project-icon-link"
                aria-label={`View ${project.title} on GitHub`}
                title="GitHub repository"
              >
                <GitHubIcon size={16} />
              </a>
            )}
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="project-icon-link"
                aria-label={`Open ${project.title} live site`}
                title="Live demo"
              >
                <ExternalLinkIcon size={16} />
              </a>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}
