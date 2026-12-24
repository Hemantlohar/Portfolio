import React, { useState } from 'react';
import { portfolioData } from '../../data/portfolioData';
import ProjectCard from '../ProjectCard';
import { GitHubIcon } from '../Icons';
import { useScrollReveal } from '../../hooks/useScrollReveal';

export default function ProjectsSection() {
  const { projects, socials } = portfolioData;
  const [selectedCategory, setSelectedCategory] = useState('All');
  const reveal = useScrollReveal({ threshold: 0.02 });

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
    <section
      id="projects"
      ref={reveal.ref}
      className={`section sp-section sp-section--bordered reveal ${reveal.isVisible ? 'is-visible' : ''}`}
      aria-labelledby="projects-heading"
    >
      <div className="container">
        <div className="projects-header">
          <div>
            <span className="eyebrow">Selected Portfolio</span>
            <h2 id="projects-heading" className="section-heading">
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
          </div>
        </div>

        <div className="filter-bar sp-filter-bar" role="group" aria-label="Filter projects by category">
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
            <ProjectCard key={project.id} project={project} headingLevel="h3" />
          ))}
        </div>
      </div>
    </section>
  );
}
