import React from 'react';
import { Link } from 'react-router-dom';
import { portfolioData } from '../data/portfolioData';

export default function Home() {
  const { personal, projects } = portfolioData;
  const featuredProjects = projects.slice(0, 3);

  return (
    <div className="fade-in">
      {/* Hero Section */}
      <section className="main-section heavy0heavy wf-section" style={{ minHeight: '650px', height: 'auto', paddingBottom: '60px' }}>
        <div className="container w-container">
          <div className="side-box nnoo">
            <div className="top-title">{personal.tagline}</div>

            <h1 className="heading-2 name">
              {personal.name}<span className="dot vf">.</span>
            </h1>

            <p className="paragraph-2 qll" style={{ opacity: 1, marginBottom: '24px' }}>
              {personal.shortBio}
            </p>

            <h1 className="heading-2 titlesd" style={{ opacity: 1, marginBottom: '30px' }}>
              Software <br />Developer
            </h1>

            <div style={{ display: 'flex', gap: '15px', flexWrap: 'wrap' }}>
              <Link to="/projects" className="sroll-button w-button" style={{ opacity: 1 }}>
                EXPLORE WORK
              </Link>
              <Link to="/process" className="sroll-button w-button" style={{ opacity: 1, background: '#222', border: '1px solid #444' }}>
                MY PROCESS
              </Link>
            </div>
          </div>

          <div className="side-image">
            <img 
              id="dp" 
              src={personal.avatar} 
              alt={personal.name} 
              style={{
                borderRadius: '4px',
                objectFit: 'cover',
                maxWidth: '100%',
                maxHeight: '480px',
                boxShadow: '0 20px 40px rgba(0,0,0,0.5)'
              }}
            />
          </div>
        </div>
      </section>

      {/* Skillset & Introduction Section */}
      <section className="section mm23 wf-section" style={{ paddingTop: '80px', paddingBottom: '80px' }}>
        <div className="container-2 bvc w-container">
          <div className="left-plenty-text" style={{ opacity: 1 }}>
            <div className="skilld">
              <strong className="bold-text">My Skillset</strong>
            </div>
            <h1 style={{ fontSize: '32px', lineHeight: '1.3', marginTop: '15px', marginBottom: '25px' }}>
              Graphic Designer, Software Developer &amp; <br />UI Designer
            </h1>
            <div style={{ display: 'flex', gap: '15px', flexWrap: 'wrap' }}>
              <Link to="/process" className="sroll-button w-button" style={{ opacity: 1 }}>
                HOW I WORK
              </Link>
              <Link to="/contact" className="sroll-button w-button" style={{ opacity: 1, background: '#222', border: '1px solid #444' }}>
                LET'S TALK
              </Link>
            </div>
          </div>

          <div className="right-getr">
            <p className="paragraph-2 downsa" style={{ opacity: 1, whiteSpace: 'pre-line' }}>
              {personal.detailedBio}
            </p>
          </div>
        </div>
      </section>

      {/* Featured Projects Highlight */}
      <section className="section mmq wf-section" style={{ paddingTop: '60px', paddingBottom: '60px' }}>
        <div className="w-container">
          <div className="just-to-hold" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: '20px', marginBottom: '40px' }}>
            <div>
              <div className="skilld" style={{ marginBottom: '8px' }}>
                <strong className="bold-text">Featured Work</strong>
              </div>
              <h1 className="heading-2 name nnew" style={{ margin: 0 }}>
                Recent <br />Projects <span className="vew">+</span>
              </h1>
            </div>
            <div style={{ display: 'flex', gap: '15px' }}>
              <a 
                href={portfolioData.socials.dribbble} 
                target="_blank" 
                rel="noopener noreferrer" 
                className="sroll-button ntreq ffe w-button"
              >
                DRIBBBLE
              </a>
              <Link to="/projects" className="sroll-button w-button">
                VIEW ALL PROJECTS
              </Link>
            </div>
          </div>

          <div className="project-card-grid">
            {featuredProjects.map((project) => (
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
                  View Details →
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

