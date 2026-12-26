import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { portfolioData } from '../../data/portfolioData';
import ProjectShowcaseCover from '../ProjectShowcaseCover';
import { ArrowLeftIcon, ArrowRightIcon, ExternalLinkIcon, GitHubIcon } from '../Icons';

const STEP_VH = 0.92;
const HOLD_RATIO = 0.08;

function clamp(value, min, max) {
  return Math.max(min, Math.min(max, value));
}

function formatIndex(num) {
  return String(num + 1).padStart(2, '0');
}

function getDisplayWordmark(project) {
  if (project.id === 'portfolio') return 'Portfolio';
  if (project.id === 'phishnet-ai') return 'PhishNet';
  if (project.id === 'georock-ai') return 'GeoRock';
  if (project.id === 'zyra-travels') return 'Zyra';
  return project.title;
}

export default function ProjectsSection() {
  const { projects, socials } = portfolioData;
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [activeIndex, setActiveIndex] = useState(0);
  const [compactMode, setCompactMode] = useState(() => {
    if (typeof window === 'undefined') return false;
    return (
      window.matchMedia('(max-width: 860px)').matches ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    );
  });

  const sectionRef = useRef(null);
  const stickyRef = useRef(null);
  const stageRef = useRef(null);
  const progressBarRef = useRef(null);
  const hintRef = useRef(null);
  const slideRefs = useRef([]);
  const titleRefs = useRef([]);
  const metaRefs = useRef([]);
  const cardRefs = useRef([]);
  const mobileTrackRef = useRef(null);

  const animRef = useRef({
    target: 0,
    current: 0,
    revealTarget: 1,
    reveal: 1,
    rafId: 0,
    activeIdx: 0,
    width: 1280,
    inView: false,
  });

  const categories = useMemo(
    () => [
      'All',
      ...new Set(projects.flatMap((p) => p.filterCategories || [p.category])),
    ],
    [projects]
  );

  const filteredProjects = useMemo(
    () =>
      selectedCategory === 'All'
        ? projects
        : projects.filter((p) =>
            (p.filterCategories || [p.category]).includes(selectedCategory)
          ),
    [projects, selectedCategory]
  );

  const count = filteredProjects.length;
  const maxFloat = Math.max(0, count - 1);
  const trackVh = compactMode ? 'auto' : `${Math.round(100 + Math.max(0.6, count - 1) * STEP_VH * 100)}vh`;

  useEffect(() => {
    const mobileMQ = window.matchMedia('(max-width: 860px)');
    const motionMQ = window.matchMedia('(prefers-reduced-motion: reduce)');

    const sync = () => {
      setCompactMode(mobileMQ.matches || motionMQ.matches);
    };

    sync();
    if (mobileMQ.addEventListener) {
      mobileMQ.addEventListener('change', sync);
      motionMQ.addEventListener('change', sync);
    }
    return () => {
      if (mobileMQ.removeEventListener) {
        mobileMQ.removeEventListener('change', sync);
        motionMQ.removeEventListener('change', sync);
      }
    };
  }, []);

  const applyFrame = useCallback(
    (floatPos, reveal = 1) => {
      const vw = animRef.current.width || window.innerWidth || 1440;
      // Scale concave gallery cylinder radius smoothly to viewport width
      const scaleFactor = clamp(vw / 1440, 0.68, 1.2);
      const radius = 2050 * scaleFactor;
      const baseZ = -340 * scaleFactor;
      const persp = 900 * scaleFactor;
      const angleStep = 0.6; // ~34.4deg between adjacent project bays with clean gap
      const easedReveal = 1 - Math.pow(1 - clamp(reveal, 0, 1), 3);
      const depthZ = -(1 - easedReveal) * 760 * scaleFactor;

      for (let i = 0; i < count; i += 1) {
        const slide = slideRefs.current[i];
        const titleEl = titleRefs.current[i];
        const metaEl = metaRefs.current[i];
        const cardEl = cardRefs.current[i];
        if (!slide) continue;

        const rel = i - floatPos; // >0 right wall, 0 recessed center, <0 left wall
        const abs = Math.abs(rel);

        if (abs > 1.35) {
          slide.style.visibility = 'hidden';
          continue;
        }
        slide.style.visibility = 'visible';

        // True concave cylindrical wall: center recedes back (-Z), sides curve forward (+Z)
        const theta = rel * angleStep;
        const clampedTheta = clamp(theta, -0.92, 0.92);
        const x = Math.sin(clampedTheta) * radius;
        const extraZ = i === 0 ? depthZ : 0;
        const z = (1 - Math.cos(clampedTheta)) * radius + baseZ + extraZ;
        const rotateYDeg = (-clampedTheta * 180) / Math.PI;
        const baseOpacity = clamp(1.28 - abs * 0.56, 0.14, 1);
        const revealAlpha = i === 0 ? 0.08 + easedReveal * 0.92 : Math.pow(easedReveal, 2.2);
        const slideOpacity = baseOpacity * revealAlpha;

        slide.style.transform = `perspective(${persp.toFixed(0)}px) translate3d(${x.toFixed(1)}px, 0, ${z.toFixed(1)}px) rotateY(${rotateYDeg.toFixed(2)}deg)`;
        slide.style.opacity = slideOpacity.toFixed(3);
        slide.style.zIndex = String(Math.round((2 - abs) * 20));

        // Giant wordmark lags behind the card and fades cleanly before touching neighbors
        if (titleEl) {
          const parallaxX = rel * 48 * scaleFactor;
          const titleOpacity =
            rel > 0
              ? clamp(1.06 - rel * 1.25, 0, 1)
              : clamp(1.05 - abs * 1.05, 0, 1);
          titleEl.style.transform = `translate3d(${parallaxX.toFixed(1)}px, 0, 0)`;
          titleEl.style.opacity = titleOpacity.toFixed(3);
        }

        // Top metadata row fades out before adjacent items cross the crease
        if (metaEl) {
          const metaOpacity = clamp(1.06 - abs * 1.48, 0, 1);
          metaEl.style.opacity = metaOpacity.toFixed(3);
        }

        // Dim side-wall cards gently & soften focus while emerging from behind
        if (cardEl) {
          const brightness = clamp(1.05 - abs * 0.28, 0.64, 1);
          const blurPx = i === 0 ? (1 - easedReveal) * 4.5 : 0;
          if (abs < 0.04 && blurPx < 0.12) {
            cardEl.style.filter = 'none';
          } else if (blurPx >= 0.12) {
            cardEl.style.filter = `brightness(${brightness.toFixed(3)}) blur(${blurPx.toFixed(2)}px)`;
          } else {
            cardEl.style.filter = `brightness(${brightness.toFixed(3)})`;
          }
        }
      }

      const normProgress = maxFloat > 0 ? clamp(floatPos / maxFloat, 0, 1) : 1;

      if (progressBarRef.current) {
        progressBarRef.current.style.transform = `scaleX(${normProgress.toFixed(4)})`;
      }
      if (hintRef.current) {
        hintRef.current.style.opacity = String(
          clamp(easedReveal * (1 - normProgress * 3.4), 0, 1).toFixed(2)
        );
      }

      const nearest = clamp(Math.round(floatPos), 0, maxFloat);
      if (nearest !== animRef.current.activeIdx) {
        animRef.current.activeIdx = nearest;
        setActiveIndex(nearest);
      }
    },
    [count, maxFloat]
  );

  useEffect(() => {
    if (compactMode || count === 0) {
      return undefined;
    }

    const section = sectionRef.current;
    const sticky = stickyRef.current;
    if (!section || !sticky) return undefined;

    const state = animRef.current;
    state.activeIdx = clamp(state.activeIdx, 0, maxFloat);

    const measure = () => {
      state.width = stageRef.current?.clientWidth || window.innerWidth;
    };

    const readScrollTarget = () => {
      const rect = section.getBoundingClientRect();
      const vh = window.innerHeight || 900;
      const scrollable = Math.max(1, section.offsetHeight - sticky.offsetHeight);

      if (rect.top > 0) {
        // Approach zone: fade & move project 01 forward from behind the screen
        const startY = vh * 0.85;
        state.revealTarget = clamp((startY - rect.top) / startY, 0, 1);
        state.target = 0;
        return;
      }

      state.revealTarget = 1;
      const passed = clamp(-rect.top, 0, scrollable);
      const norm = passed / scrollable;
      if (maxFloat <= 0) {
        state.target = 0;
      } else {
        state.target = clamp((norm - HOLD_RATIO) / (1 - HOLD_RATIO), 0, 1) * maxFloat;
      }
    };

    const tick = () => {
      const diff = state.target - state.current;
      const revealDiff = state.revealTarget - state.reveal;
      if (Math.abs(diff) > 0.0009 || Math.abs(revealDiff) > 0.0015) {
        state.current += diff * 0.12;
        state.reveal += revealDiff * 0.14;
        applyFrame(state.current, state.reveal);
        state.rafId = requestAnimationFrame(tick);
      } else {
        state.current = state.target;
        state.reveal = state.revealTarget;
        applyFrame(state.current, state.reveal);
        state.rafId = 0;
      }
    };

    const ensureLoop = () => {
      if (!state.rafId) {
        state.rafId = requestAnimationFrame(tick);
      }
    };

    const onScroll = () => {
      readScrollTarget();
      ensureLoop();
    };

    const onResize = () => {
      measure();
      readScrollTarget();
      applyFrame(state.current, state.reveal);
    };

    measure();
    readScrollTarget();
    state.current = state.target;
    state.reveal = state.revealTarget;
    applyFrame(state.current, state.reveal);

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onResize, { passive: true });

    return () => {
      if (state.rafId) {
        cancelAnimationFrame(state.rafId);
        state.rafId = 0;
      }
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onResize);
    };
  }, [compactMode, count, maxFloat, applyFrame]);

  const scrollToProjectIndex = useCallback(
    (index) => {
      const targetIdx = clamp(index, 0, maxFloat);

      if (compactMode) {
        const track = mobileTrackRef.current;
        const card = track?.children?.[targetIdx];
        if (card) {
          card.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
        }
        setActiveIndex(targetIdx);
        return;
      }

      const section = sectionRef.current;
      const sticky = stickyRef.current;
      if (!section || !sticky) return;

      const sectionTop = window.scrollY + section.getBoundingClientRect().top;
      const scrollable = Math.max(1, section.offsetHeight - sticky.offsetHeight);
      const norm =
        maxFloat <= 0 || targetIdx === 0
          ? 0
          : HOLD_RATIO + (targetIdx / maxFloat) * (1 - HOLD_RATIO);
      window.scrollTo({
        top: sectionTop + norm * scrollable,
        behavior: 'smooth',
      });
    },
    [compactMode, maxFloat]
  );

  const handleCategoryChange = (cat) => {
    setSelectedCategory(cat);
    setActiveIndex(0);
    animRef.current.activeIdx = 0;
    animRef.current.target = 0;
    animRef.current.current = 0;
    animRef.current.revealTarget = 1;
    animRef.current.reveal = 1;

    if (compactMode && mobileTrackRef.current) {
      mobileTrackRef.current.scrollTo({ left: 0, behavior: 'smooth' });
      return;
    }

    const section = sectionRef.current;
    if (section) {
      const sectionTop = window.scrollY + section.getBoundingClientRect().top;
      window.scrollTo({ top: sectionTop, behavior: 'smooth' });
    }
  };

  const handleMobileScroll = () => {
    const track = mobileTrackRef.current;
    if (!track || count === 0) return;
    const center = track.scrollLeft + track.clientWidth / 2;
    let closest = 0;
    let closestDist = Infinity;
    for (let i = 0; i < track.children.length; i += 1) {
      const child = track.children[i];
      const childCenter = child.offsetLeft + child.offsetWidth / 2;
      const dist = Math.abs(childCenter - center);
      if (dist < closestDist) {
        closestDist = dist;
        closest = i;
      }
    }
    if (closest !== activeIndex) {
      setActiveIndex(closest);
    }
  };

  const activeProject = filteredProjects[clamp(activeIndex, 0, maxFloat)] || filteredProjects[0];

  if (compactMode) {
    return (
      <section
        id="projects"
        className="showcase-section showcase-section--compact sp-section sp-section--bordered"
        aria-labelledby="projects-heading"
      >
        <div className="container">
          <div className="showcase-compact-head">
            <div>
              <span className="eyebrow">Selected Work</span>
              <h2 id="projects-heading" className="section-heading">
                Recent Projects <span className="accent-mark">+</span>
              </h2>
            </div>

            {socials.github && (
              <a
                href={socials.github}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-underline"
              >
                <span>GitHub</span>
                <GitHubIcon size={16} />
              </a>
            )}
          </div>

          <div className="showcase-filters" role="group" aria-label="Filter projects by category">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                className={`showcase-filter-btn ${selectedCategory === cat ? 'active' : ''}`}
                aria-pressed={selectedCategory === cat}
                onClick={() => handleCategoryChange(cat)}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div
          ref={mobileTrackRef}
          className="showcase-mobile-track"
          onScroll={handleMobileScroll}
        >
          {filteredProjects.map((project, idx) => (
            <article key={project.id} className="showcase-mobile-slide">
              <div className="showcase-meta-row">
                <span className="showcase-meta-left">
                  <span className="showcase-meta-idx">({formatIndex(idx)})</span>{' '}
                  {project.category}
                </span>
                <span className="showcase-meta-right">{project.language}</span>
              </div>

              <h3 className="showcase-mobile-title">{project.title}</h3>

              <Link to={`/projects/${project.id}`} className="showcase-mobile-card">
                <ProjectShowcaseCover project={project} eager={idx < 2} />
              </Link>

              <p className="showcase-mobile-desc">{project.description}</p>

              <div className="showcase-mobile-footer">
                <Link to={`/projects/${project.id}`} className="showcase-action-link">
                  <span>View Project</span>
                  <ArrowRightIcon size={14} />
                </Link>
                <div className="showcase-icon-group">
                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="project-icon-link"
                      aria-label={`View ${project.title} on GitHub`}
                    >
                      <GitHubIcon size={15} />
                    </a>
                  )}
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="project-icon-link"
                      aria-label={`Open ${project.title} live site`}
                    >
                      <ExternalLinkIcon size={15} />
                    </a>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="container showcase-compact-controls">
          <span className="showcase-counter">
            {formatIndex(activeIndex)} / {formatIndex(count - 1)}
          </span>
          <div className="showcase-arrows">
            <button
              type="button"
              className="showcase-arrow-btn"
              aria-label="Previous project"
              disabled={activeIndex <= 0}
              onClick={() => scrollToProjectIndex(activeIndex - 1)}
            >
              <ArrowLeftIcon size={16} />
            </button>
            <button
              type="button"
              className="showcase-arrow-btn"
              aria-label="Next project"
              disabled={activeIndex >= count - 1}
              onClick={() => scrollToProjectIndex(activeIndex + 1)}
            >
              <ArrowRightIcon size={16} />
            </button>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section
      id="projects"
      ref={sectionRef}
      className="showcase-section sp-section sp-section--bordered"
      style={{ height: trackVh }}
      aria-labelledby="projects-heading"
    >
      <div ref={stickyRef} className="showcase-sticky">
        {/* Top editorial bar */}
        <div className="container showcase-topbar">
          <div className="showcase-topbar-left">
            <h2 id="projects-heading" className="showcase-label">
              Selected Work <span className="accent-mark">({formatIndex(count - 1)})</span>
            </h2>
          </div>

          <div className="showcase-filters" role="group" aria-label="Filter projects by category">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                className={`showcase-filter-btn ${selectedCategory === cat ? 'active' : ''}`}
                aria-pressed={selectedCategory === cat}
                onClick={() => handleCategoryChange(cat)}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="showcase-topbar-right">
            {socials.github && (
              <a
                href={socials.github}
                target="_blank"
                rel="noopener noreferrer"
                className="showcase-github-link"
              >
                <span>GitHub</span>
                <GitHubIcon size={15} />
              </a>
            )}
          </div>
        </div>

        {/* 3D concave gallery stage + glossy studio floor */}
        <div ref={stageRef} className="showcase-stage">
          <div className="showcase-floor" aria-hidden="true" />
          <div className="showcase-horizon" aria-hidden="true" />

          <div className="showcase-viewport">
            {filteredProjects.map((project, idx) => {
              const isReversed = idx % 2 === 1;
              return (
                <article
                  key={project.id}
                  ref={(el) => {
                    slideRefs.current[idx] = el;
                  }}
                  className={`showcase-slide ${isReversed ? 'showcase-slide--even' : 'showcase-slide--odd'}`}
                >
                  <div className="showcase-composition">
                    <div
                      ref={(el) => {
                        metaRefs.current[idx] = el;
                      }}
                      className="showcase-meta-row"
                    >
                      <span className="showcase-meta-left">
                        <span className="showcase-meta-idx">({formatIndex(idx)})</span>{' '}
                        {project.category}
                        {project.language ? ` — ${project.language}` : ''}
                      </span>
                      <span className="showcase-meta-right">
                        {project.tags.slice(0, 3).join(' · ')}
                      </span>
                    </div>

                    <div className="showcase-body">
                      {/* Giant parallax display title + faint reflection */}
                      <div
                        ref={(el) => {
                          titleRefs.current[idx] = el;
                        }}
                        className="showcase-title-layer"
                        aria-hidden="true"
                      >
                        <span className="showcase-giant-title">{getDisplayWordmark(project)}</span>
                        <span className="showcase-giant-reflection">{getDisplayWordmark(project)}</span>
                      </div>

                      {/* Preview card + opaque floor occlusion + crisp mirror reflection */}
                      <div className="showcase-card-stack">
                        <Link
                          ref={(el) => {
                            cardRefs.current[idx] = el;
                          }}
                          to={`/projects/${project.id}`}
                          className="showcase-card"
                          onFocus={(e) => {
                            if (e.target.matches?.(':focus-visible')) {
                              scrollToProjectIndex(idx);
                            }
                          }}
                          aria-label={`Open ${project.title} case study`}
                        >
                          <ProjectShowcaseCover project={project} eager={idx < 2} />
                          <span className="showcase-card-cta" aria-hidden="true">
                            <span>View Case Study</span>
                            <ArrowRightIcon size={14} />
                          </span>
                        </Link>

                        <div className="showcase-card-reflection-shell" aria-hidden="true">
                          <div className="showcase-card-reflection">
                            <ProjectShowcaseCover project={project} eager={idx < 2} />
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>

        {/* Bottom chrome bar */}
        <div className="container showcase-bottombar">
          <div className="showcase-bottom-left">
            <span className="showcase-counter">
              {formatIndex(activeIndex)} / {formatIndex(count - 1)}
            </span>
            {activeProject && (
              <>
                <Link to={`/projects/${activeProject.id}`} className="showcase-action-link">
                  <span>{activeProject.title}</span>
                  <ArrowRightIcon size={14} />
                </Link>
                {activeProject.githubUrl && (
                  <a
                    href={activeProject.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="showcase-sub-link"
                    aria-label={`${activeProject.title} GitHub repository`}
                  >
                    <GitHubIcon size={14} />
                  </a>
                )}
                {activeProject.liveUrl && (
                  <a
                    href={activeProject.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="showcase-sub-link"
                    aria-label={`${activeProject.title} live demo`}
                  >
                    <ExternalLinkIcon size={14} />
                  </a>
                )}
              </>
            )}
          </div>

          <div className="showcase-bottom-center">
            <div className="showcase-progress-track" aria-hidden="true">
              <div ref={progressBarRef} className="showcase-progress-fill" />
            </div>
            <span ref={hintRef} className="showcase-scroll-hint">
              Scroll to glide right → left
            </span>
          </div>

          <div className="showcase-arrows">
            <button
              type="button"
              className="showcase-arrow-btn"
              aria-label="Previous project"
              disabled={activeIndex <= 0}
              onClick={() => scrollToProjectIndex(activeIndex - 1)}
            >
              <ArrowLeftIcon size={16} />
            </button>
            <button
              type="button"
              className="showcase-arrow-btn"
              aria-label="Next project"
              disabled={activeIndex >= count - 1}
              onClick={() => scrollToProjectIndex(activeIndex + 1)}
            >
              <ArrowRightIcon size={16} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
