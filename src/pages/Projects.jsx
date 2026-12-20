import React, { useState } from 'react';
import { portfolioData } from '../data/portfolioData';
import ProjectCard from '../components/ProjectCard';
import { DribbbleIcon, GitHubIcon } from '../components/Icons';

export default function Projects() {
  const { projects, socials } = portfolioData;
  const [selectedCategory, setSelectedCategory] = useState('All');

  const categories = [
    'All',
    ...new Set(projects.flatMap((p) => p.filterCategories || [p.category])),
  ];

  const filteredProjects =
    selectedCategory === 'All'
      ? projects
      : projects.filter((p) =>
          (p.filterCategories || [p.category]).includes(selectedCategory)
        );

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
            {socials.dribbble && (
              <a
                href={socials.dribbble}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-underline"
              >
                <span>Dribbble</span>
                <DribbbleIcon size={18} />
              </a>
            )}
          </div>
        </div>

        <div className="filter-bar" role="group" aria-label="Filter projects by category">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              className={`filter-btn ${selectedCategory === cat ? 'active' : ''}`}
              aria-pressed={selectedCategory === cat}
              onClick={() => setSelectedCategory(cat)}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="projects-grid">
          {filteredProjects.map((project) => (
            <ProjectCard key={project.id} project={project} headingLevel="h2" />
          ))}
        </div>
      </div>
    </div>
  );
}
