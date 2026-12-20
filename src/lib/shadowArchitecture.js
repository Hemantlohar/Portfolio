const CHAMBER_SPECS = [
  {
    id: 'sitebot',
    text: 'H',
    separatedAnchor: { x: 0.20, y: 0.33 },
    unifiedDepth: 1.0,
    unifiedLift: 0,
  },
  {
    id: 'georock-ai',
    text: 'e',
    separatedAnchor: { x: 0.50, y: 0.33 },
    unifiedDepth: 1.0,
    unifiedLift: 0,
  },
  {
    id: 'phishnet-ai',
    text: 'm',
    separatedAnchor: { x: 0.80, y: 0.33 },
    unifiedDepth: 1.0,
    unifiedLift: 0,
  },
  {
    id: 'zyra-travels',
    text: 'a',
    separatedAnchor: { x: 0.34, y: 0.70 },
    unifiedDepth: 1.0,
    unifiedLift: 0,
  },
  {
    id: 'portfolio',
    text: 'nt.',
    separatedAnchor: { x: 0.66, y: 0.70 },
    unifiedDepth: 1.0,
    unifiedLift: 0,
    highlightSuffix: '.',
  },
];

const ACCENT_RGB = [95, 153, 255];
const CYAN_RGB = [110, 210, 255];

// Deterministic ambient dust motes so particles never jump between frames.
const MOTES = Array.from({ length: 42 }, (_, i) => {
  const s1 = Math.sin(i * 12.9898) * 43758.5453;
  const s2 = Math.sin(i * 78.233 + 1.4) * 43758.5453;
  const s3 = Math.sin(i * 39.425 + 4.7) * 43758.5453;
  const r1 = s1 - Math.floor(s1);
  const r2 = s2 - Math.floor(s2);
  const r3 = s3 - Math.floor(s3);
  return {
    x: r1,
    y: r2,
    size: 0.7 + r3 * 1.45,
    speed: 0.008 + r3 * 0.018,
    phase: r1 * Math.PI * 2,
    isAccent: i % 3 === 0,
  };
});

function clamp(value, min, max) {
  return Math.max(min, Math.min(max, value));
}

function lerp(a, b, t) {
  return a + (b - a) * t;
}

function smoothstep(edge0, edge1, x) {
  const t = clamp((x - edge0) / (edge1 - edge0), 0, 1);
  return t * t * (3 - 2 * t);
}

function rgba(r, g, b, a = 1) {
  return `rgba(${Math.round(r)}, ${Math.round(g)}, ${Math.round(b)}, ${a})`;
}

/**
 * Measures the real rendered horizontal span of each letter group inside
 * the full name string so the architectural shadow preserves true kerning.
 */
export function sampleNameArchitecture(nameText = 'Hemant.') {
  if (typeof document === 'undefined') {
    return CHAMBER_SPECS.map((spec, index) => ({
      ...spec,
      index,
      relStart: index / CHAMBER_SPECS.length,
      relWidth: 1 / CHAMBER_SPECS.length,
      relCenter: (index + 0.5) / CHAMBER_SPECS.length,
    }));
  }

  const probe = document.createElement('canvas');
  const ctx = probe.getContext('2d');
  const refSize = 100;
  const fullText = nameText && nameText.trim() ? nameText.trim() : 'Hemant.';
  const isDefaultName = fullText.toLowerCase() === 'hemant.';

  if (!ctx) {
    return CHAMBER_SPECS.map((spec, index) => ({
      ...spec,
      index,
      relStart: index / CHAMBER_SPECS.length,
      relWidth: 1 / CHAMBER_SPECS.length,
      relCenter: (index + 0.5) / CHAMBER_SPECS.length,
    }));
  }

  ctx.font = `800 ${refSize}px "Plus Jakarta Sans", system-ui, -apple-system, sans-serif`;
  const totalWidth = Math.max(1, ctx.measureText(fullText).width);

  let cursor = 0;
  return CHAMBER_SPECS.map((spec, index) => {
    const labelText = isDefaultName
      ? spec.text
      : fullText.slice(
          Math.floor((index * fullText.length) / CHAMBER_SPECS.length),
          Math.max(
            Math.floor((index * fullText.length) / CHAMBER_SPECS.length) + 1,
            Math.floor(((index + 1) * fullText.length) / CHAMBER_SPECS.length)
          )
        );
    const prefixW = ctx.measureText(fullText.slice(0, cursor)).width;
    cursor += labelText.length;
    const endW = ctx.measureText(fullText.slice(0, cursor)).width;
    const spanW = Math.max(8, endW - prefixW);

    return {
      ...spec,
      text: labelText,
      index,
      relStart: prefixW / totalWidth,
      relWidth: spanW / totalWidth,
      relCenter: (prefixW + spanW * 0.5) / totalWidth,
      mainText:
        spec.highlightSuffix && labelText.endsWith(spec.highlightSuffix)
          ? labelText.slice(0, -spec.highlightSuffix.length)
          : labelText,
      dotText:
        spec.highlightSuffix && labelText.endsWith(spec.highlightSuffix)
          ? spec.highlightSuffix
          : '',
    };
  });
}

/**
 * Renders the futuristic perspective shadow sculpture cast by "Hemant.".
 * Returns clean screen anchors for the clickable DOM labels when separated.
 */
export function renderShadowArchitecture(ctx, width, height, chambers, state) {
  const {
    lightX,
    lightY,
    scrollProgress,
    hoveredIndex,
    time,
    isMobile,
    originRect,
  } = state;

  ctx.clearRect(0, 0, width, height);

  const sep = isMobile ? 0 : smoothstep(0.12, 0.80, scrollProgress);
  const driftX = Math.sin(time * 0.36) * 0.02;
  const driftY = Math.cos(time * 0.28) * 0.016;
  const lx = clamp(lightX + driftX, -1, 1);
  const ly = clamp(lightY + driftY, -1, 1);

  const seamX = originRect ? originRect.right : width * 0.39;
  const seamTop = originRect ? originRect.top : height * 0.36;
  const seamBottom = originRect ? originRect.bottom : height * 0.52;
  const seamMidY = (seamTop + seamBottom) * 0.5;

  // Deep atmospheric bloom responding to the cursor's light angle.
  const glowX = isMobile ? width * 0.5 : lerp(width * 0.72, width * 0.50, sep) - lx * 56;
  const glowY = isMobile ? height * 0.52 : lerp(seamMidY, height * 0.50, sep) - ly * 38;
  const glowRadius = Math.max(width, height) * (isMobile ? 0.62 : 0.48);
  const bgGlow = ctx.createRadialGradient(glowX, glowY, 0, glowX, glowY, glowRadius);
  bgGlow.addColorStop(0, rgba(ACCENT_RGB[0], ACCENT_RGB[1], ACCENT_RGB[2], 0.19));
  bgGlow.addColorStop(0.32, rgba(35, 78, 165, 0.10));
  bgGlow.addColorStop(0.68, rgba(12, 22, 48, 0.04));
  bgGlow.addColorStop(1, 'rgba(0, 0, 0, 0)');
  ctx.fillStyle = bgGlow;
  ctx.fillRect(0, 0, width, height);

  // Subtle floating dust motes drifting across the chamber light.
  drawAmbientMotes(ctx, width, height, lx, ly, time, sep, isMobile);

  // Center cursor (lx = 0, ly = 0) projects straight back symmetrically.
  const extrudeMagX = isMobile ? 28 : clamp(width * 0.048, 38, 72);
  const extrudeMagY = isMobile ? 18 : clamp(height * 0.038, 24, 46);
  const extX = -lx * extrudeMagX;
  const extY = -ly * extrudeMagY;

  const leftEdge = isMobile ? width * 0.08 : clamp(seamX + width * 0.048, width * 0.42, width * 0.52);
  const rightPadding = isMobile ? width * 0.10 : Math.max(width * 0.07, extrudeMagX + 36);
  const maxWordWidth = Math.max(220, width - leftEdge - rightPadding);

  const fontUnified = isMobile
    ? clamp(width * 0.18, 68, 118)
    : clamp(maxWordWidth * 0.225, 76, 148);

  ctx.font = `800 ${fontUnified}px "Plus Jakarta Sans", system-ui, -apple-system, sans-serif`;
  const fullName = chambers.map((c) => c.text).join('');
  const liveWordW = Math.max(1, ctx.measureText(fullName).width);
  const unifiedScale = liveWordW > maxWordWidth ? maxWordWidth / liveWordW : 1;
  const effUnifiedFont = fontUnified * unifiedScale;

  ctx.font = `800 ${effUnifiedFont}px "Plus Jakarta Sans", system-ui, -apple-system, sans-serif`;
  const fittedWordW = ctx.measureText(fullName).width;
  // Slightly open spacing between the 5 chamber groups keeps silhouettes distinct.
  const unifiedSpread = Math.min(maxWordWidth * 0.018, 10);
  const totalUnifiedSpan = fittedWordW + unifiedSpread * (chambers.length - 1);
  const unifiedStartX = isMobile
    ? (width - totalUnifiedSpan) * 0.5
    : leftEdge + Math.max(0, (maxWordWidth - totalUnifiedSpan) * 0.36);
  const unifiedCenterX = unifiedStartX + totalUnifiedSpan * 0.5;
  // Sit the sculpted name lower across the shoulders so the portrait face stays unobstructed.
  const unifiedBaseY = isMobile ? height * 0.72 : height * 0.76;

  // Seamless vanishing perspective floor receding beneath the unified monument.
  drawPerspectiveFloor(
    ctx,
    width,
    height,
    unifiedCenterX,
    unifiedBaseY + 30,
    lx,
    ly,
    sep,
    isMobile
  );

  // Subtle corner framing ticks (HUD spatial reference) around the right viewport zone.
  if (!isMobile && sep < 0.72) {
    drawSpatialTicks(
      ctx,
      unifiedStartX - 28,
      unifiedBaseY - effUnifiedFont * 0.96,
      totalUnifiedSpan + 64,
      effUnifiedFont * 1.24,
      1 - smoothstep(0.18, 0.72, sep),
      lx,
      ly
    );
  }

  // Separated gallery font size with wide breathing room on desktop screens.
  const sepFont = clamp(Math.min(width * 0.088, height * 0.165), 68, 124);

  const layouts = chambers.map((chamber, idx) => {
    const stagger = isMobile ? 0 : smoothstep(0.08 + idx * 0.04, 0.72 + idx * 0.04, scrollProgress);

    const uX = unifiedStartX + chamber.relCenter * fittedWordW + idx * unifiedSpread;
    const uY = unifiedBaseY + chamber.unifiedLift;
    const pX = -lx * 10;
    const pY = -ly * 6;

    const sX = width * chamber.separatedAnchor.x - lx * 8;
    const sY = height * chamber.separatedAnchor.y - ly * 5;

    const fontSize = lerp(effUnifiedFont, chamber.text.length > 1 ? sepFont * 0.82 : sepFont, stagger);
    const cx = lerp(uX + pX, sX, stagger);
    const cy = lerp(uY + pY, sY, stagger);

    const lExtX = extX * lerp(1, 0.72, stagger);
    const lExtY = extY * lerp(1, 0.75, stagger);

    ctx.font = `800 ${fontSize}px "Plus Jakarta Sans", system-ui, -apple-system, sans-serif`;
    const glyphW = ctx.measureText(chamber.text).width;
    const mainW = chamber.mainText ? ctx.measureText(chamber.mainText).width : 0;
    const dotW = chamber.dotText ? ctx.measureText(chamber.dotText).width : 0;

    return {
      chamber,
      idx,
      cx,
      cy,
      fontSize,
      glyphW,
      mainW,
      dotW,
      sep: stagger,
      extX: lExtX,
      extY: lExtY,
      isHovered: hoveredIndex === idx,
      isDimmed: hoveredIndex !== -1 && hoveredIndex !== idx && stagger > 0.25,
    };
  });

  // Back-to-front draw order; hovered chamber always renders cleanly on top.
  const ordered = [...layouts].sort((a, b) => {
    if (a.idx === hoveredIndex) return 1;
    if (b.idx === hoveredIndex) return -1;
    return a.idx - b.idx;
  });

  // Luminous unified scanline beam drifting slowly across the monument floor.
  if (sep < 0.72) {
    const floorAlpha = (1 - sep) * 0.55;
    const floorY = unifiedBaseY + 30;
    const lineGrad = ctx.createLinearGradient(
      unifiedStartX - 80,
      floorY,
      unifiedStartX + totalUnifiedSpan + Math.max(48, extX) + 80,
      floorY
    );
    lineGrad.addColorStop(0, 'rgba(95, 153, 255, 0)');
    lineGrad.addColorStop(0.25, rgba(ACCENT_RGB[0], ACCENT_RGB[1], ACCENT_RGB[2], floorAlpha * 0.6));
    lineGrad.addColorStop(0.55, rgba(CYAN_RGB[0], CYAN_RGB[1], CYAN_RGB[2], floorAlpha * 0.45));
    lineGrad.addColorStop(0.82, rgba(220, 236, 255, floorAlpha * 0.25));
    lineGrad.addColorStop(1, 'rgba(95, 153, 255, 0)');
    ctx.strokeStyle = lineGrad;
    ctx.lineWidth = 1.1;
    ctx.beginPath();
    ctx.moveTo(unifiedStartX - 80, floorY);
    ctx.lineTo(unifiedStartX + totalUnifiedSpan + Math.max(48, extX) + 80, floorY);
    ctx.stroke();

    // Soft glass reflection pool beneath the unified shadow monument.
    const poolGrad = ctx.createRadialGradient(
      unifiedStartX + totalUnifiedSpan * 0.52,
      floorY + 26,
      0,
      unifiedStartX + totalUnifiedSpan * 0.52,
      floorY + 26,
      totalUnifiedSpan * 0.68
    );
    poolGrad.addColorStop(0, rgba(ACCENT_RGB[0], ACCENT_RGB[1], ACCENT_RGB[2], floorAlpha * 0.2));
    poolGrad.addColorStop(1, 'rgba(0, 0, 0, 0)');
    ctx.fillStyle = poolGrad;
    ctx.beginPath();
    ctx.ellipse(unifiedStartX + totalUnifiedSpan * 0.52, floorY + 26, totalUnifiedSpan * 0.68, 42, 0, 0, Math.PI * 2);
    ctx.fill();
  }

  // Draw globally by depth (all pedestals → all back slices → all front faces)
  // so no letter's shadow tail can ever cover a neighboring letter's front face.
  const steps = 32;
  const lightLift = clamp(0.65 - ly * 0.35 - lx * 0.22, 0.4, 1.25);

  // Pass 0: pedestals, hover light beams, and dot halo strictly behind geometry.
  for (const lay of ordered) {
    drawGlyphBackdrop(ctx, lay, time);
  }

  // Pass 1: shared Z-slice extrusion from deepest layer back toward front.
  for (let i = steps; i >= 1; i -= 1) {
    for (const lay of ordered) {
      drawGlyphSlice(ctx, lay, i, steps, lightLift);
    }
  }

  // Pass 2: crisp front faces and index labels always stay unobstructed on top.
  for (const lay of ordered) {
    drawGlyphFrontFace(ctx, lay, lx);
  }

  return {
    heroCenterX: unifiedCenterX,
    anchors: layouts.map((lay) => ({
      id: lay.chamber.id,
      x: lay.cx,
      y: lay.cy + 46,
      width: Math.max(120, lay.glyphW + 44),
      opacity: isMobile ? 0 : smoothstep(0.45, 0.88, lay.sep),
    })),
  };
}

function drawPerspectiveFloor(ctx, width, height, centerX, horizonY, lx, ly, sep, isMobile) {
  const alpha = isMobile ? 0.14 : lerp(0.24, 0.08, sep);
  if (alpha <= 0.01) return;

  ctx.save();
  const floorStartY = clamp(horizonY - 2, height * 0.45, height * 0.72);
  const floorBottomY = height + 40;
  const vanishX = centerX - lx * 90;
  const vanishY = floorStartY - 120 - ly * 28;
  const spanHalf = isMobile ? width * 0.85 : width * 0.62;

  // Radial fade mask feel via soft stroke gradients on converging perspective rays.
  const rays = 14;
  ctx.lineWidth = 0.8;
  for (let i = 0; i <= rays; i += 1) {
    const t = i / rays - 0.5;
    const bx = vanishX + t * spanHalf * 2.2;
    const topX = lerp(vanishX, bx, clamp((floorStartY - vanishY) / (floorBottomY - vanishY), 0, 1));
    const fadeEdge = 1 - Math.abs(t * 2) * 0.85;
    const grad = ctx.createLinearGradient(topX, floorStartY, bx, floorBottomY);
    grad.addColorStop(0, rgba(ACCENT_RGB[0], ACCENT_RGB[1], ACCENT_RGB[2], 0));
    grad.addColorStop(0.28, rgba(ACCENT_RGB[0], ACCENT_RGB[1], ACCENT_RGB[2], alpha * fadeEdge));
    grad.addColorStop(0.75, rgba(ACCENT_RGB[0], ACCENT_RGB[1], ACCENT_RGB[2], alpha * 0.35 * fadeEdge));
    grad.addColorStop(1, 'rgba(0, 0, 0, 0)');
    ctx.strokeStyle = grad;
    ctx.beginPath();
    ctx.moveTo(topX, floorStartY);
    ctx.lineTo(bx, floorBottomY);
    ctx.stroke();
  }

  // Cross-horizon latitude ribs accelerating forward with quadratic perspective spacing.
  const rows = 6;
  for (let r = 1; r <= rows; r += 1) {
    const p = (r / rows) * (r / rows);
    const ry = lerp(floorStartY, height * 0.96, p);
    const halfW = spanHalf * (0.48 + p * 0.62);
    const grad = ctx.createLinearGradient(centerX - halfW, ry, centerX + halfW, ry);
    grad.addColorStop(0, 'rgba(95, 153, 255, 0)');
    grad.addColorStop(0.5, rgba(ACCENT_RGB[0], ACCENT_RGB[1], ACCENT_RGB[2], alpha * (1 - p * 0.55) * 0.85));
    grad.addColorStop(1, 'rgba(95, 153, 255, 0)');
    ctx.strokeStyle = grad;
    ctx.beginPath();
    ctx.moveTo(centerX - halfW, ry);
    ctx.lineTo(centerX + halfW, ry);
    ctx.stroke();
  }
  ctx.restore();
}

function drawSpatialTicks(ctx, x, y, w, h, alpha, lx, ly) {
  if (alpha <= 0.01) return;
  const ox = -lx * 6;
  const oy = -ly * 4;
  const len = 14;

  ctx.save();
  ctx.strokeStyle = rgba(ACCENT_RGB[0], ACCENT_RGB[1], ACCENT_RGB[2], 0.38 * alpha);
  ctx.lineWidth = 1;

  const corners = [
    [x + ox, y + oy, 1, 1],
    [x + w + ox, y + oy, -1, 1],
    [x + ox, y + h + oy, 1, -1],
    [x + w + ox, y + h + oy, -1, -1],
  ];

  for (const [cx, cy, dx, dy] of corners) {
    ctx.beginPath();
    ctx.moveTo(cx, cy + dy * len);
    ctx.lineTo(cx, cy);
    ctx.lineTo(cx + dx * len, cy);
    ctx.stroke();
  }
  ctx.restore();
}

function drawAmbientMotes(ctx, width, height, lx, ly, time, sep, isMobile) {
  ctx.save();
  const minX = isMobile ? 0 : lerp(width * 0.36, width * 0.06, sep);
  const spanX = width - minX;

  for (let i = 0; i < MOTES.length; i += 1) {
    const m = MOTES[i];
    const wrappedX = (((m.x + Math.sin(time * 0.18 + m.phase) * 0.015) % 1) + 1) % 1;
    const px = minX + wrappedX * spanX - lx * 14 * m.size;
    const py = (((m.y - time * m.speed) % 1) + 1) % 1 * height - ly * 10 * m.size;
    const twinkle = 0.45 + 0.55 * Math.sin(time * 1.4 + m.phase);
    const edgeFade = Math.sin(clamp((px - minX) / Math.max(1, spanX), 0, 1) * Math.PI);
    const alpha = twinkle * edgeFade * (m.isAccent ? 0.5 : 0.24);
    if (alpha <= 0.02) continue;

    ctx.fillStyle = m.isAccent
      ? rgba(ACCENT_RGB[0], ACCENT_RGB[1], ACCENT_RGB[2], alpha)
      : rgba(215, 232, 255, alpha);
    ctx.beginPath();
    ctx.arc(px, py, m.size, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
}

function drawGlyphBackdrop(ctx, lay, time) {
  const { chamber, cx, cy, fontSize, glyphW, mainW, dotW, sep, isHovered, isDimmed } = lay;
  const startX = cx - glyphW * 0.5;
  const dim = isDimmed ? 0.30 : 1;
  const boost = isHovered ? 1.42 : 1;

  ctx.save();
  ctx.globalAlpha = dim;
  ctx.font = `800 ${fontSize}px "Plus Jakarta Sans", system-ui, -apple-system, sans-serif`;
  ctx.textBaseline = 'alphabetic';
  ctx.textAlign = 'left';

  if (sep > 0.22) {
    drawChamberPedestal(ctx, cx, cy, glyphW, fontSize, chamber, mainW, sep, isHovered, time);
  }

  if (sep > 0.35 && isHovered) {
    const beamGrad = ctx.createLinearGradient(cx, cy - fontSize * 1.4, cx, cy + 20);
    beamGrad.addColorStop(0, 'rgba(95, 153, 255, 0)');
    beamGrad.addColorStop(0.5, rgba(ACCENT_RGB[0], ACCENT_RGB[1], ACCENT_RGB[2], 0.14 * sep));
    beamGrad.addColorStop(1, rgba(CYAN_RGB[0], CYAN_RGB[1], CYAN_RGB[2], 0.22 * sep));
    ctx.fillStyle = beamGrad;
    ctx.beginPath();
    ctx.moveTo(cx - glyphW * 0.72, cy - fontSize * 1.35);
    ctx.lineTo(cx + glyphW * 0.72, cy - fontSize * 1.35);
    ctx.lineTo(cx + glyphW * 0.9, cy + 20);
    ctx.lineTo(cx - glyphW * 0.9, cy + 20);
    ctx.closePath();
    ctx.fill();
  }

  if (chamber.dotText) {
    const dotX = startX + mainW + dotW * 0.5;
    const dotY = cy - fontSize * 0.11;
    const pulse = 0.86 + Math.sin(time * 2.1) * 0.14;
    const radius = fontSize * 0.95;
    const halo = ctx.createRadialGradient(dotX, dotY, 0, dotX, dotY, radius);
    halo.addColorStop(0, rgba(CYAN_RGB[0], CYAN_RGB[1], CYAN_RGB[2], 0.48 * pulse * boost));
    halo.addColorStop(0.28, rgba(ACCENT_RGB[0], ACCENT_RGB[1], ACCENT_RGB[2], 0.20 * pulse));
    halo.addColorStop(1, 'rgba(95, 153, 255, 0)');
    ctx.fillStyle = halo;
    ctx.beginPath();
    ctx.arc(dotX, dotY, radius, 0, Math.PI * 2);
    ctx.fill();
  }

  ctx.restore();
}

function drawGlyphSlice(ctx, lay, i, steps, lightLift) {
  const { chamber, cx, cy, fontSize, glyphW, mainW, extX, extY, isHovered, isDimmed } = lay;
  const pivotY = cy - fontSize * 0.36;
  const t = i / steps;
  const scale = 1 - t * 0.16;
  const tx = cx + extX * t;
  const ty = pivotY + extY * t;
  const dim = isDimmed ? 0.30 : 1;

  ctx.save();
  ctx.globalAlpha = dim;
  ctx.font = `800 ${fontSize}px "Plus Jakarta Sans", system-ui, -apple-system, sans-serif`;
  ctx.textBaseline = 'alphabetic';
  ctx.textAlign = 'left';
  ctx.translate(tx, ty);
  ctx.scale(scale, scale);

  const relX = -glyphW * 0.5;
  const relY = fontSize * 0.36;

  const shade = Math.pow(1 - t, 1.8);
  const r = 6 + shade * 28 * lightLift;
  const g = 12 + shade * 46 * lightLift;
  const b = 26 + shade * 92 * lightLift;
  const alpha = lerp(0.10, 0.96, 1 - t * 0.68);

  if (chamber.mainText) {
    ctx.fillStyle = rgba(r, g, b, alpha);
    ctx.fillText(chamber.mainText, relX, relY);

    if (i % 5 === 0 && t < 0.88) {
      const ringAlpha = (isHovered ? 0.42 : 0.18) * (1 - t * 0.55);
      ctx.strokeStyle = i <= 10
        ? rgba(CYAN_RGB[0], CYAN_RGB[1], CYAN_RGB[2], ringAlpha)
        : rgba(ACCENT_RGB[0], ACCENT_RGB[1], ACCENT_RGB[2], ringAlpha * 0.85);
      ctx.lineWidth = i <= 10 ? 0.95 : 0.7;
      ctx.strokeText(chamber.mainText, relX, relY);
    }
  }

  if (chamber.dotText) {
    const ds = 1 - t * 0.68;
    ctx.fillStyle = rgba(
      ACCENT_RGB[0] * ds * 0.72,
      lerp(ACCENT_RGB[1], CYAN_RGB[1], 0.35) * ds * 0.82,
      255 * ds,
      lerp(0.14, 0.95, 1 - t * 0.58)
    );
    ctx.fillText(chamber.dotText, relX + mainW, relY);
  }

  ctx.restore();
}

function drawGlyphFrontFace(ctx, lay, lx) {
  const { chamber, cx, cy, fontSize, glyphW, mainW, dotW, sep, isHovered, isDimmed } = lay;
  const startX = cx - glyphW * 0.5;
  const dim = isDimmed ? 0.30 : 1;

  ctx.save();
  ctx.globalAlpha = dim;
  ctx.font = `800 ${fontSize}px "Plus Jakarta Sans", system-ui, -apple-system, sans-serif`;
  ctx.textBaseline = 'alphabetic';
  ctx.textAlign = 'left';

  if (chamber.mainText) {
    const faceGrad = ctx.createLinearGradient(
      cx - glyphW * 0.4,
      cy - fontSize * 0.8,
      cx + glyphW * 0.4,
      cy + 8
    );
    if (isHovered) {
      faceGrad.addColorStop(0, '#142442');
      faceGrad.addColorStop(0.55, '#0b1426');
      faceGrad.addColorStop(1, '#070b14');
    } else {
      faceGrad.addColorStop(0, '#0f182b');
      faceGrad.addColorStop(0.55, '#070c17');
      faceGrad.addColorStop(1, '#04060c');
    }
    ctx.fillStyle = faceGrad;
    ctx.fillText(chamber.mainText, startX, cy);

    const rimGrad = ctx.createLinearGradient(
      startX + (lx < 0 ? 0 : glyphW),
      cy - fontSize * 0.8,
      startX + (lx < 0 ? glyphW : 0),
      cy + 4
    );
    if (isHovered) {
      rimGrad.addColorStop(0, 'rgba(220, 244, 255, 0.96)');
      rimGrad.addColorStop(0.5, rgba(CYAN_RGB[0], CYAN_RGB[1], CYAN_RGB[2], 0.82));
      rimGrad.addColorStop(1, rgba(ACCENT_RGB[0], ACCENT_RGB[1], ACCENT_RGB[2], 0.42));
    } else {
      rimGrad.addColorStop(0, 'rgba(224, 238, 255, 0.72)');
      rimGrad.addColorStop(0.48, rgba(ACCENT_RGB[0], ACCENT_RGB[1], ACCENT_RGB[2], 0.46));
      rimGrad.addColorStop(1, rgba(ACCENT_RGB[0], ACCENT_RGB[1], ACCENT_RGB[2], 0.14));
    }
    ctx.strokeStyle = rimGrad;
    ctx.lineWidth = isHovered ? 1.65 : 1.15;
    ctx.strokeText(chamber.mainText, startX, cy);
  }

  if (chamber.dotText) {
    const dotGrad = ctx.createLinearGradient(startX + mainW, cy - fontSize * 0.25, startX + mainW + dotW, cy);
    dotGrad.addColorStop(0, '#c8e8ff');
    dotGrad.addColorStop(0.55, '#5f99ff');
    dotGrad.addColorStop(1, '#2f6fe8');
    ctx.fillStyle = dotGrad;
    ctx.fillText(chamber.dotText, startX + mainW, cy);
  }

  if (sep > 0.36) {
    ctx.fillStyle = isHovered
      ? rgba(CYAN_RGB[0], CYAN_RGB[1], CYAN_RGB[2], sep)
      : rgba(200, 220, 255, 0.48 * sep);
    ctx.font = '700 10px "Plus Jakarta Sans", system-ui, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(`0${chamber.index + 1}`, cx, cy - fontSize * 0.86);
  }

  ctx.restore();
}

function drawChamberPedestal(ctx, cx, cy, glyphW, fontSize, chamber, mainW, sep, isHovered, time) {
  const rx = Math.max(58, glyphW * 0.74);
  const ry = Math.max(12, rx * 0.21);
  const py = cy + 16;
  const pulse = 0.78 + Math.sin(time * 2.2 + chamber.index * 1.1) * 0.22;

  ctx.save();

  // Soft base glow pool inside the dark glass pedestal.
  const discGlow = ctx.createRadialGradient(cx, py, 2, cx, py, rx * 1.15);
  discGlow.addColorStop(0, rgba(ACCENT_RGB[0], ACCENT_RGB[1], ACCENT_RGB[2], (isHovered ? 0.34 : 0.16) * sep));
  discGlow.addColorStop(0.6, rgba(35, 70, 145, (isHovered ? 0.12 : 0.05) * sep));
  discGlow.addColorStop(1, 'rgba(0, 0, 0, 0)');
  ctx.fillStyle = discGlow;
  ctx.beginPath();
  ctx.ellipse(cx, py, rx * 1.15, ry * 1.35, 0, 0, Math.PI * 2);
  ctx.fill();

  // Clipped subtle mirror reflection of the floating letter inside the glass ellipse.
  ctx.save();
  ctx.beginPath();
  ctx.ellipse(cx, py, rx * 0.94, ry * 0.94, 0, 0, Math.PI * 2);
  ctx.clip();
  ctx.translate(cx, cy + 14);
  ctx.scale(1, -0.28);
  ctx.globalAlpha = (isHovered ? 0.24 : 0.13) * sep;
  const startRelX = -glyphW * 0.5;
  if (chamber.mainText) {
    ctx.fillStyle = rgba(CYAN_RGB[0], CYAN_RGB[1], CYAN_RGB[2], 1);
    ctx.fillText(chamber.mainText, startRelX, 0);
  }
  if (chamber.dotText) {
    ctx.fillStyle = rgba(ACCENT_RGB[0], ACCENT_RGB[1], ACCENT_RGB[2], 1);
    ctx.fillText(chamber.dotText, startRelX + mainW, 0);
  }
  ctx.restore();

  // Outer precision orbital ring.
  ctx.strokeStyle = isHovered
    ? rgba(CYAN_RGB[0], CYAN_RGB[1], CYAN_RGB[2], 0.72 * sep)
    : rgba(ACCENT_RGB[0], ACCENT_RGB[1], ACCENT_RGB[2], 0.28 * sep);
  ctx.lineWidth = isHovered ? 1.2 : 0.85;
  ctx.beginPath();
  ctx.ellipse(cx, py, rx, ry, 0, 0, Math.PI * 2);
  ctx.stroke();

  // Subtle rotating energy arc on the pedestal perimeter.
  const arcStart = time * (isHovered ? 1.2 : 0.45) + chamber.index * 1.3;
  ctx.strokeStyle = rgba(CYAN_RGB[0], CYAN_RGB[1], CYAN_RGB[2], (isHovered ? 0.9 : 0.5) * pulse * sep);
  ctx.lineWidth = isHovered ? 1.6 : 1.1;
  ctx.beginPath();
  ctx.ellipse(cx, py, rx, ry, 0, arcStart, arcStart + Math.PI * 0.42);
  ctx.stroke();

  ctx.restore();
}
