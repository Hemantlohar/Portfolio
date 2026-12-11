import React, { useState } from 'react';
import { portfolioData } from '../data/portfolioData';

export default function Projects() {
  const { projects, socials } = portfolioData;
  const [selectedCategory, setSelectedCategory] = useState('All');

  // Derive unique categories
  const categories = ['All', ...new Set(projects.map((p) => p.category))];

  const filteredProjects = selectedCategory === 'All'
    ? projects
    : projects.filter((p) => p.category === selectedCategory);

  return (
    <div className="fade-in" style={{ padding: '40px 0 80px 0' }}>
      <div className="w-container">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: '20px', borderBottom: '1px solid rgba(255,255,255,0.08)', paddingBottom: '30px' }}>
          <div>
            <div className="skilld" style={{ marginBottom: '8px' }}>
              <strong className="bold-text">Selected Portfolio</strong>
            </div>
            <h1 className="heading-2 name" style={{ margin: 0 }}>
              Recent Projects <span className="vew">+</span>
            </h1>
          </div>
          <div>
            <a 
              href={socials.dribbble} 
              target="_blank" 
              rel="noopener noreferrer" 
              className="sroll-button ntreq ffe w-button"
            >
              MY DRIBBBLE
            </a>
          </div>
        </div>

        {/* Category Filters */}
        <div className="filter-container">
          {categories.map((cat) => (
            <button
              key={cat}
              className={`filter-btn ${selectedCategory === cat ? 'active' : ''}`}
              onClick={() => setSelectedCategory(cat)}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        <div className="project-card-grid">
          {filteredProjects.map((project) => (
            <div key={project.id} className="custom-project-card">
              <div>
                <span className="project-category-badge">{project.category}</span>
                <h3 className="project-card-title">{project.title}</h3>
                <p className="project-card-desc">{project.description}</p>
                <div className="project-tags">
                  {project.tags.map((tag, idx) => (
                    <span key={idx} className="project-tag">{tag}</span>
                  ))}
                </div>
              </div>
              <a 
                href={project.link} 
                target="_blank" 
                rel="noopener noreferrer" 
                className="project-link-btn"
              >
                Explore Project →
              </a>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

