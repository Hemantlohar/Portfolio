import React, { useState } from 'react';
import { portfolioData } from '../data/portfolioData';

export default function Projects() {
  const { projects, socials } = portfolioData;
  const [selectedCategory, setSelectedCategory] = useState('All');

  const categories = ['All', ...new Set(projects.map((p) => p.category))];

  const filteredProjects =
    selectedCategory === 'All'
      ? projects
      : projects.filter((p) => p.category === selectedCategory);

  return (
    <div className="fade-in page-section">
      <div className="container">
        <div className="page-header">
          <div>
            <span className="eyebrow">Selected Portfolio</span>
            <h1 className="section-heading">
              Recent Projects <span className="accent-mark">+</span>
            </h1>
          </div>
          <div className="page-header-actions">
            <a
              href={socials.dribbble}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-underline"
            >
              <span>My Dribbble</span>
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
          </div>
        </div>

        <div className="filter-bar" role="group" aria-label="Filter projects by category">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              className={`filter-btn ${selectedCategory === cat ? 'active' : ''}`}
              onClick={() => setSelectedCategory(cat)}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="projects-grid">
          {filteredProjects.map((project) => (
            <article key={project.id} className="project-card">
              <div>
                <span className="project-category">{project.category}</span>
                <h2 className="project-title">{project.title}</h2>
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
                Explore Project →
              </a>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}
