import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRightIcon } from './Icons';
import {
  renderShadowArchitecture,
  sampleNameArchitecture,
} from '../lib/shadowArchitecture';
import { createPortraitCutout } from '../lib/portraitCutout';

const REST_LIGHT_X = -0.34;
const REST_LIGHT_Y = -0.22;

function clamp01(value) {
  return Math.max(0, Math.min(1, value));
}

export default function ShadowWorldHero({ personal, projects }) {
  const stageRef = useRef(null);
  const stickyRef = useRef(null);
  const canvasRef = useRef(null);
  const copyRef = useRef(null);
  const nameRef = useRef(null);
  const portraitRef = useRef(null);
  const hintRef = useRef(null);
  const labelRefs = useRef([]);

  const stateRef = useRef({
    lightTargetX: REST_LIGHT_X,
    lightTargetY: REST_LIGHT_Y,
    lightX: REST_LIGHT_X,
    lightY: REST_LIGHT_Y,
    scrollTarget: 0,
    scrollProgress: 0,
    hoveredIndex: -1,
    inView: true,
    isMobile: false,
    reducedMotion: false,
    chambers: [],
    originRect: null,
    width: 0,
    height: 0,
    dpr: 1,
  });

  const [hoveredIdx, setHoveredIdx] = useState(-1);
  const [portraitSrc, setPortraitSrc] = useState(null);
  const [compactLayout, setCompactLayout] = useState(() => {
    if (typeof window === 'undefined') return false;
    return (
      window.matchMedia('(max-width: 860px)').matches ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    );
  });

  // Only match projects that correspond to the five architectural chambers.
  const chamberProjects = projects.slice(0, 5);

  useEffect(() => {
    let active = true;
    createPortraitCutout(personal.avatar).then((dataUrl) => {
      if (active && dataUrl) {
        setPortraitSrc(dataUrl);
      }
    });
    return () => {
      active = false;
    };
  }, [personal.avatar]);

  useEffect(() => {
    const mobileMQ = window.matchMedia('(max-width: 860px)');
    const motionMQ = window.matchMedia('(prefers-reduced-motion: reduce)');
    const s = stateRef.current;
    const canvas = canvasRef.current;
    const stage = stageRef.current;
    const sticky = stickyRef.current;

    if (!canvas || !stage || !sticky) {
      return undefined;
    }

    const ctx = canvas.getContext('2d');
    if (!ctx) {
      return undefined;
    }

    const nameText = `${personal.name}.`;
    s.chambers = sampleNameArchitecture(nameText);

    const syncModes = () => {
      s.isMobile = mobileMQ.matches;
      s.reducedMotion = motionMQ.matches;
      setCompactLayout(s.isMobile || s.reducedMotion);
    };
    syncModes();

    const measureOrigin = () => {
      if (!nameRef.current) {
        s.originRect = null;
        return;
      }
      const stickyRect = sticky.getBoundingClientRect();
      const nameRect = nameRef.current.getBoundingClientRect();
      const liftOffset = s.isMobile || s.reducedMotion ? 0 : -s.scrollProgress * 56;
      s.originRect = {
        left: nameRect.left - stickyRect.left,
        right: nameRect.right - stickyRect.left,
        top: nameRect.top - stickyRect.top - liftOffset,
        bottom: nameRect.bottom - stickyRect.top - liftOffset,
      };
    };

    const resizeCanvas = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = Math.max(1, Math.round(rect.width));
      const h = Math.max(1, Math.round(rect.height));
      if (w !== s.width || h !== s.height || dpr !== s.dpr) {
        s.width = w;
        s.height = h;
        s.dpr = dpr;
        canvas.width = w * dpr;
        canvas.height = h * dpr;
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      }
      measureOrigin();
    };
    resizeCanvas();

    const updateScrollTarget = () => {
      if (s.isMobile || s.reducedMotion) {
        s.scrollTarget = 0;
        return;
      }
      const rect = stage.getBoundingClientRect();
      const scrollable = Math.max(1, stage.offsetHeight - sticky.offsetHeight);
      const passed = -rect.top;
      s.scrollTarget = clamp01(passed / scrollable);
    };
    updateScrollTarget();

    let rafId = 0;
    const startTime = performance.now();

    const drawFrame = (now) => {
      const elapsed = s.reducedMotion ? 0 : (now - startTime) * 0.001;
      const smooth = s.reducedMotion ? 1 : 0.095;

      s.lightX += (s.lightTargetX - s.lightX) * smooth;
      s.lightY += (s.lightTargetY - s.lightY) * smooth;
      s.scrollProgress += (s.scrollTarget - s.scrollProgress) * (s.reducedMotion ? 1 : 0.1);

      const { heroCenterX, anchors } = renderShadowArchitecture(ctx, s.width, s.height, s.chambers, {
        lightX: s.lightX,
        lightY: s.lightY,
        scrollProgress: s.scrollProgress,
        hoveredIndex: s.hoveredIndex,
        time: elapsed,
        isMobile: s.isMobile || s.reducedMotion,
        originRect: s.originRect,
      });

      // Keep CSS typography shadows locked to the same imaginary light source.
      sticky.style.setProperty('--lx', s.lightX.toFixed(3));
      sticky.style.setProperty('--ly', s.lightY.toFixed(3));

      if (portraitRef.current) {
        const px = -s.lightX * 10;
        const py = -s.lightY * 7;
        if (s.isMobile || s.reducedMotion) {
          portraitRef.current.style.transform = `translate3d(calc(-50% + ${px.toFixed(1)}px), ${py.toFixed(1)}px, 0)`;
          portraitRef.current.style.opacity = '0.32';
        } else {
          const t = Math.max(0, Math.min(1, (s.scrollProgress - 0.12) / 0.68));
          const eased = t * t * (3 - 2 * t);
          const rightShiftPx = heroCenterX - s.width * 0.5;
          const xOffsetPx = (1 - eased) * rightShiftPx + px;
          const opacity = 0.34 - eased * 0.02;
          const scale = 1 + eased * 0.03;
          portraitRef.current.style.transform = `translate3d(calc(-50% + ${xOffsetPx.toFixed(1)}px), ${py.toFixed(1)}px, 0) scale(${scale.toFixed(3)})`;
          portraitRef.current.style.opacity = opacity.toFixed(3);
        }
      }

      if (!s.isMobile && !s.reducedMotion) {
        const copyFade = 1 - clamp01((s.scrollProgress - 0.08) / 0.42);
        const copyLift = -s.scrollProgress * 56;
        if (copyRef.current) {
          copyRef.current.style.opacity = copyFade.toFixed(3);
          copyRef.current.style.transform = `translate3d(0, ${copyLift.toFixed(1)}px, 0)`;
          copyRef.current.style.pointerEvents = copyFade > 0.25 ? 'auto' : 'none';
        }

        if (hintRef.current) {
          const hintAlpha = 1 - clamp01(s.scrollProgress / 0.28);
          hintRef.current.style.opacity = hintAlpha.toFixed(3);
        }

        for (let i = 0; i < anchors.length; i += 1) {
          const node = labelRefs.current[i];
          if (!node) continue;
          const a = anchors[i];
          node.style.transform = `translate3d(${a.x.toFixed(1)}px, ${a.y.toFixed(1)}px, 0) translate(-50%, 0)`;
          node.style.opacity = a.opacity.toFixed(3);
          node.style.pointerEvents = a.opacity > 0.4 ? 'auto' : 'none';
        }
      } else if (copyRef.current) {
        copyRef.current.style.opacity = '1';
        copyRef.current.style.transform = 'none';
        copyRef.current.style.pointerEvents = 'auto';
      }
    };

    const tick = (now) => {
      if (!s.inView && !s.reducedMotion) {
        rafId = 0;
        return;
      }
      drawFrame(now);
      if (!s.reducedMotion) {
        rafId = requestAnimationFrame(tick);
      } else {
        rafId = 0;
      }
    };

    const ensureLoop = () => {
      if (s.reducedMotion) {
        drawFrame(performance.now());
      } else if (!rafId && s.inView) {
        rafId = requestAnimationFrame(tick);
      }
    };

    const handlePointerMove = (e) => {
      const rect = sticky.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return;
      const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1;
      s.lightTargetX = Math.max(-1, Math.min(1, nx));
      s.lightTargetY = Math.max(-1, Math.min(1, ny));
      if (s.reducedMotion) {
        drawFrame(performance.now());
      }
    };

    const handlePointerLeave = () => {
      if (s.scrollProgress > 0.35) {
        s.lightTargetX = 0;
        s.lightTargetY = 0;
      } else {
        s.lightTargetX = REST_LIGHT_X;
        s.lightTargetY = REST_LIGHT_Y;
      }
    };

    const handleResize = () => {
      syncModes();
      resizeCanvas();
      updateScrollTarget();
      ensureLoop();
    };

    const handleScroll = () => {
      updateScrollTarget();
    };

    const intersectionObserver = new IntersectionObserver(
      (entries) => {
        s.inView = entries.some((entry) => entry.isIntersecting);
        if (s.inView) {
          ensureLoop();
        }
      },
      { threshold: 0.01 }
    );
    intersectionObserver.observe(stage);

    let cancelled = false;
    if (document.fonts?.ready) {
      document.fonts.ready.then(() => {
        if (!cancelled) {
          s.chambers = sampleNameArchitecture(nameText);
          measureOrigin();
          drawFrame(performance.now());
        }
      });
    }

    sticky.addEventListener('pointermove', handlePointerMove, { passive: true });
    sticky.addEventListener('pointerleave', handlePointerLeave);
    window.addEventListener('resize', handleResize);
    window.addEventListener('scroll', handleScroll, { passive: true });

    if (mobileMQ.addEventListener) {
      mobileMQ.addEventListener('change', handleResize);
      motionMQ.addEventListener('change', handleResize);
    }

    ensureLoop();

    return () => {
      cancelled = true;
      if (rafId) cancelAnimationFrame(rafId);
      intersectionObserver.disconnect();
      sticky.removeEventListener('pointermove', handlePointerMove);
      sticky.removeEventListener('pointerleave', handlePointerLeave);
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('scroll', handleScroll);
      if (mobileMQ.removeEventListener) {
        mobileMQ.removeEventListener('change', handleResize);
        motionMQ.removeEventListener('change', handleResize);
      }
    };
  }, [personal.name]);

  const setActiveChamber = (index) => {
    stateRef.current.hoveredIndex = index;
    setHoveredIdx(index);
  };

  return (
    <section
      ref={stageRef}
      className={`shadow-stage ${compactLayout ? 'shadow-stage--compact' : ''}`}
      aria-label="Hero"
    >
      <div ref={stickyRef} className="shadow-sticky">
        {portraitSrc && (
          <div ref={portraitRef} className="shadow-portrait-wrap" aria-hidden="true">
            <img
              src={portraitSrc}
              alt=""
              className="shadow-portrait-img"
              decoding="async"
            />
          </div>
        )}

        <canvas
          ref={canvasRef}
          className="shadow-canvas"
          aria-hidden="true"
        />

        <div className="container shadow-foreground">
          <div ref={copyRef} className="shadow-copy">
            <div className="hero-watermark" aria-hidden="true">
              Software <br />Developer
            </div>
            <div className="hero-tagline">{personal.tagline}</div>
            <h1 ref={nameRef} className="hero-name shadow-hero-name">
              {personal.name}
              <span className="accent-mark">.</span>
            </h1>
            <p className="body-copy hero-bio">{personal.shortBio}</p>
            <div className="hero-actions">
              <Link to="/projects" className="btn btn-underline">
                Explore Work
              </Link>
              <Link to="/process" className="btn btn-secondary">
                My Process
              </Link>
            </div>
          </div>
        </div>

        {!compactLayout && (
          <>
            <div className="shadow-labels">
              {chamberProjects.map((project, index) => (
                <Link
                  key={project.id}
                  ref={(el) => {
                    labelRefs.current[index] = el;
                  }}
                  to={`/projects/${project.id}`}
                  className={`shadow-world-label ${hoveredIdx === index ? 'is-active' : ''}`}
                  onMouseEnter={() => setActiveChamber(index)}
                  onMouseLeave={() => setActiveChamber(-1)}
                  onFocus={() => setActiveChamber(index)}
                  onBlur={() => setActiveChamber(-1)}
                >
                  <span className="shadow-world-title">
                    {project.title}
                    <ArrowRightIcon size={13} />
                  </span>
                  <span className="shadow-world-cat">{project.category}</span>
                </Link>
              ))}
            </div>

            <div ref={hintRef} className="shadow-hint" aria-hidden="true">
              <span className="shadow-hint-line" />
              <span>Move light · Scroll to separate</span>
            </div>
          </>
        )}
      </div>

      {compactLayout && (
        <div className="container shadow-compact-worlds">
          <span className="eyebrow">Project Worlds</span>
          <div className="shadow-compact-grid">
            {chamberProjects.map((project, index) => (
              <Link
                key={project.id}
                to={`/projects/${project.id}`}
                className="shadow-compact-link"
              >
                <span className="shadow-compact-index">0{index + 1}</span>
                <span className="shadow-compact-name">{project.title}</span>
                <ArrowRightIcon size={14} />
              </Link>
            ))}
          </div>
        </div>
      )}
    </section>
  );
}
