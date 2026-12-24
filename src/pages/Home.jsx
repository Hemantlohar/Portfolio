import React from 'react';
import { portfolioData } from '../data/portfolioData';
import ShadowWorldHero from '../components/ShadowWorldHero';
import AboutSection from '../components/sections/AboutSection';
import ProjectsSection from '../components/sections/ProjectsSection';
import ExperienceSection from '../components/sections/ExperienceSection';
import CareerSection from '../components/sections/CareerSection';
import ContactSection from '../components/sections/ContactSection';
import { useDocumentTitle } from '../hooks/useDocumentTitle';

export default function Home() {
  useDocumentTitle();
  const { personal, projects } = portfolioData;

  return (
    <div className="fade-in">
      <div id="home">
        {/* Living Architectural Shadow Hero */}
        <ShadowWorldHero personal={personal} projects={projects} />

        {/* Editorial Status Strip */}
        <div className="status-strip" aria-label="Availability and focus">
          <div className="container status-strip-inner">
            <span className="status-pill status-pill--inline">
              <span className="status-dot" aria-hidden="true" />
              Available for opportunities
            </span>
            <span className="status-strip-sep" aria-hidden="true">/</span>
            <span className="status-strip-item">MCA Student · Vadodara, India</span>
            <span className="status-strip-sep" aria-hidden="true">/</span>
            <span className="status-strip-item">Full-Stack, Security &amp; AI</span>
            <span className="status-strip-sep" aria-hidden="true">/</span>
            <span className="status-strip-item">GSSoC Community Manager</span>
          </div>
        </div>
      </div>

      <AboutSection />
      <ProjectsSection />
      <ExperienceSection />
      <CareerSection />
      <ContactSection />
    </div>
  );
}
