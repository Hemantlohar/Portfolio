const CHAMBER_SPECS = [
  { id: 'sitebot', text: 'H', separatedAnchor: { x: 0.20, y: 0.33 } },
  { id: 'georock-ai', text: 'e', separatedAnchor: { x: 0.50, y: 0.33 } },
  { id: 'phishnet-ai', text: 'm', separatedAnchor: { x: 0.80, y: 0.33 } },
  { id: 'zyra-travels', text: 'a', separatedAnchor: { x: 0.34, y: 0.70 } },
  { id: 'portfolio', text: 'nt.', separatedAnchor: { x: 0.66, y: 0.70 }, highlightSuffix: '.' },
];

const ACCENT_RGB = [95, 153, 255];
const CYAN_RGB = [110, 210, 255];
const FONT_FAMILY = '"Plus Jakarta Sans", system-ui, -apple-system, sans-serif';
const SPRITE_FONT_SIZE = 152;
const EXTRUDE_STEPS = 16;

// Deterministic ambient dust motes so particles never jump between frames.
const MOTES = Array.from({ length: 24 }, (_, i) => {
  const s1 = Math.sin(i * 12.9898) * 43758.5453;
  const s2 = Math.sin(i * 78.233 + 1.4) * 43758.5453;
  const s3 = Math.sin(i * 39.425 + 4.7) * 43758.5453;
  const r1 = s1 - Math.floor(s1);
  const r2 = s2 - Math.floor(s2);
  const r3 = s3 - Math.floor(s3);
  return {
    x: r1,
    y: r2,
    size: 0.8 + r3 * 1.3,
    speed: 0.008 + r3 * 0.016,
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

function makeSpriteCanvas(w, h) {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  return c;
}

/**
 * Pre-renders each glyph group onto tiny offscreen canvases once so every
 * animation frame uses fast GPU drawImage blits instead of 160+ fillText calls.
 */
function buildGlyphSprites(mainText, dotText) {
  const probe = document.createElement('canvas');
  const pCtx = probe.getContext('2d');
  if (!pCtx) return null;

  pCtx.font = `800 ${SPRITE_FONT_SIZE}px ${FONT_FAMILY}`;
  const mainW = mainText ? pCtx.measureText(mainText).width : 0;
  const dotW = dotText ? pCtx.measureText(dotText).width : 0;
  const totalW = Math.max(12, mainW + dotW);

  const padX = 18;
  const padTop = 18;
  const padBottom = 22;
  const ascent = SPRITE_FONT_SIZE * 0.84;
  const cw = Math.ceil(totalW + padX * 2);
  const ch = Math.ceil(ascent + padTop + padBottom);
  const baseY = padTop + ascent;
  const drawX = padX;

  const setup = (canvas) => {
    const ctx = canvas.getContext('2d');
    ctx.font = `800 ${SPRITE_FONT_SIZE}px ${FONT_FAMILY}`;
    ctx.textBaseline = 'alphabetic';
    ctx.textAlign = 'left';
    return ctx;
  };

  // Three pre-shaded extrusion tones + contour ring sprite + front normal/hover faces.
  const sliceDeep = makeSpriteCanvas(cw, ch);
  {
    const c = setup(sliceDeep);
    if (mainText) {
      c.fillStyle = rgba(9, 17, 36, 0.9);
      c.fillText(mainText, drawX, baseY);
    }
    if (dotText) {
      c.fillStyle = rgba(34, 62, 128, 0.9);
      c.fillText(dotText, drawX + mainW, baseY);
    }
  }

  const sliceMid = makeSpriteCanvas(cw, ch);
  {
    const c = setup(sliceMid);
    if (mainText) {
      c.fillStyle = rgba(16, 30, 62, 0.95);
      c.fillText(mainText, drawX, baseY);
    }
    if (dotText) {
      c.fillStyle = rgba(58, 108, 212, 0.94);
      c.fillText(dotText, drawX + mainW, baseY);
    }
  }

  const sliceNear = makeSpriteCanvas(cw, ch);
  {
    const c = setup(sliceNear);
    if (mainText) {
      c.fillStyle = rgba(28, 52, 102, 0.96);
      c.fillText(mainText, drawX, baseY);
      c.strokeStyle = rgba(CYAN_RGB[0], CYAN_RGB[1], CYAN_RGB[2], 0.24);
      c.lineWidth = 1.05;
      c.strokeText(mainText, drawX, baseY);
    }
    if (dotText) {
      c.fillStyle = rgba(85, 152, 255, 0.96);
      c.fillText(dotText, drawX + mainW, baseY);
    }
  }

  const sliceRing = makeSpriteCanvas(cw, ch);
  {
    const c = setup(sliceRing);
    if (mainText) {
      c.fillStyle = rgba(19, 36, 72, 0.94);
      c.fillText(mainText, drawX, baseY);
      c.strokeStyle = rgba(ACCENT_RGB[0], ACCENT_RGB[1], ACCENT_RGB[2], 0.22);
      c.lineWidth = 0.95;
      c.strokeText(mainText, drawX, baseY);
    }
    if (dotText) {
      c.fillStyle = rgba(70, 128, 240, 0.95);
      c.fillText(dotText, drawX + mainW, baseY);
    }
  }

  const buildFront = (hovered) => {
    const canvas = makeSpriteCanvas(cw, ch);
    const c = setup(canvas);

    if (mainText) {
      const faceGrad = c.createLinearGradient(drawX, padTop, drawX + totalW, baseY + 6);
      if (hovered) {
        faceGrad.addColorStop(0, '#16294c');
        faceGrad.addColorStop(0.55, '#0b1528');
        faceGrad.addColorStop(1, '#070b14');
      } else {
        faceGrad.addColorStop(0, '#0f182b');
        faceGrad.addColorStop(0.55, '#070c17');
        faceGrad.addColorStop(1, '#04060c');
      }
      c.fillStyle = faceGrad;
      c.fillText(mainText, drawX, baseY);

      const rimGrad = c.createLinearGradient(drawX, padTop, drawX + totalW, baseY + 4);
      if (hovered) {
        rimGrad.addColorStop(0, 'rgba(220, 244, 255, 0.96)');
        rimGrad.addColorStop(0.5, rgba(CYAN_RGB[0], CYAN_RGB[1], CYAN_RGB[2], 0.84));
        rimGrad.addColorStop(1, rgba(ACCENT_RGB[0], ACCENT_RGB[1], ACCENT_RGB[2], 0.45));
      } else {
        rimGrad.addColorStop(0, 'rgba(224, 238, 255, 0.72)');
        rimGrad.addColorStop(0.48, rgba(ACCENT_RGB[0], ACCENT_RGB[1], ACCENT_RGB[2], 0.48));
        rimGrad.addColorStop(1, rgba(ACCENT_RGB[0], ACCENT_RGB[1], ACCENT_RGB[2], 0.16));
      }
      c.strokeStyle = rimGrad;
      c.lineWidth = hovered ? 1.8 : 1.25;
      c.strokeText(mainText, drawX, baseY);
    }

    if (dotText) {
      const dotGrad = c.createLinearGradient(drawX + mainW, baseY - SPRITE_FONT_SIZE * 0.25, drawX + mainW + dotW, baseY);
      dotGrad.addColorStop(0, '#c8e8ff');
      dotGrad.addColorStop(0.55, '#5f99ff');
      dotGrad.addColorStop(1, '#2f6fe8');
      c.fillStyle = dotGrad;
      c.fillText(dotText, drawX + mainW, baseY);
    }
    return canvas;
  };

  const reflection = makeSpriteCanvas(cw, ch);
  {
    const c = setup(reflection);
    if (mainText) {
      c.fillStyle = rgba(CYAN_RGB[0], CYAN_RGB[1], CYAN_RGB[2], 1);
      c.fillText(mainText, drawX, baseY);
    }
    if (dotText) {
      c.fillStyle = rgba(ACCENT_RGB[0], ACCENT_RGB[1], ACCENT_RGB[2], 1);
      c.fillText(dotText, drawX + mainW, baseY);
    }
  }

  return {
    sliceDeep,
    sliceMid,
    sliceNear,
    sliceRing,
    front: buildFront(false),
    frontHover: buildFront(true),
    reflection,
    cw,
    ch,
    baseY,
    mainW,
    dotW,
    totalW,
  };
}

/**
 * Measures the real rendered horizontal span of each letter group inside
 * the full name string and caches offscreen glyph sprites once.
 */
export function sampleNameArchitecture(nameText = 'Hemant.') {
  if (typeof document === 'undefined') {
    return CHAMBER_SPECS.map((spec, index) => ({
      ...spec,
      index,
      relWidth: 1 / CHAMBER_SPECS.length,
      relCenter: (index + 0.5) / CHAMBER_SPECS.length,
      mainText: spec.text,
      dotText: '',
      sprites: null,
    }));
  }

  const probe = document.createElement('canvas');
  const ctx = probe.getContext('2d');
  const fullText = nameText && nameText.trim() ? nameText.trim() : 'Hemant.';
  const isDefaultName = fullText.toLowerCase() === 'hemant.';

  if (!ctx) {
    return CHAMBER_SPECS.map((spec, index) => ({
      ...spec,
      index,
      relWidth: 1 / CHAMBER_SPECS.length,
      relCenter: (index + 0.5) / CHAMBER_SPECS.length,
      mainText: spec.text,
      dotText: '',
      sprites: null,
    }));
  }

  ctx.font = `800 ${SPRITE_FONT_SIZE}px ${FONT_FAMILY}`;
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

    const hasDot = Boolean(spec.highlightSuffix && labelText.endsWith(spec.highlightSuffix));
    const mainText = hasDot ? labelText.slice(0, -spec.highlightSuffix.length) : labelText;
    const dotText = hasDot ? spec.highlightSuffix : '';

    return {
      ...spec,
      text: labelText,
      index,
      relWidth: spanW / totalWidth,
      relCenter: (prefixW + spanW * 0.5) / totalWidth,
      refWidth: spanW,
      totalRefWidth: totalWidth,
      mainText,
      dotText,
      sprites: buildGlyphSprites(mainText, dotText),
    };
  });
}

/**
 * Renders the sprite-accelerated perspective shadow architecture cast by "Hemant.".
 */
export function renderShadowArchitecture(ctx, width, height, chambers, state) {
  const { lightX, lightY, scrollProgress, hoveredIndex, time, isMobile, originRect } = state;

  ctx.clearRect(0, 0, width, height);

  const sep = isMobile ? 0 : smoothstep(0.12, 0.80, scrollProgress);
  const driftX = Math.sin(time * 0.36) * 0.018;
  const driftY = Math.cos(time * 0.28) * 0.014;
  const lx = clamp(lightX + driftX, -1, 1);
  const ly = clamp(lightY + driftY, -1, 1);

  const seamX = originRect ? originRect.right : width * 0.39;

  // Single atmospheric radial bloom behind the sculpture.
  const glowX = isMobile ? width * 0.5 : lerp(width * 0.72, width * 0.50, sep) - lx * 48;
  const glowY = isMobile ? height * 0.52 : lerp(height * 0.45, height * 0.50, sep) - ly * 32;
  const glowRadius = Math.max(width, height) * (isMobile ? 0.6 : 0.46);
  const bgGlow = ctx.createRadialGradient(glowX, glowY, 0, glowX, glowY, glowRadius);
  bgGlow.addColorStop(0, rgba(ACCENT_RGB[0], ACCENT_RGB[1], ACCENT_RGB[2], 0.18));
  bgGlow.addColorStop(0.35, rgba(35, 78, 165, 0.09));
  bgGlow.addColorStop(1, 'rgba(0, 0, 0, 0)');
  ctx.fillStyle = bgGlow;
  ctx.fillRect(0, 0, width, height);

  drawAmbientMotes(ctx, width, height, lx, ly, time, sep, isMobile);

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

  const refTotalW = chambers[0]?.totalRefWidth || SPRITE_FONT_SIZE * 4.2;
  const liveWordW = refTotalW * (fontUnified / SPRITE_FONT_SIZE);
  const unifiedScale = liveWordW > maxWordWidth ? maxWordWidth / liveWordW : 1;
  const effUnifiedFont = fontUnified * unifiedScale;
  const fittedWordW = refTotalW * (effUnifiedFont / SPRITE_FONT_SIZE);

  const unifiedSpread = Math.min(maxWordWidth * 0.018, 10);
  const totalUnifiedSpan = fittedWordW + unifiedSpread * (chambers.length - 1);
  const unifiedStartX = isMobile
    ? (width - totalUnifiedSpan) * 0.5
    : leftEdge + Math.max(0, (maxWordWidth - totalUnifiedSpan) * 0.36);
  const unifiedCenterX = unifiedStartX + totalUnifiedSpan * 0.5;
  const unifiedBaseY = isMobile ? height * 0.72 : height * 0.76;

  drawPerspectiveFloor(ctx, width, height, unifiedCenterX, unifiedBaseY + 30, lx, ly, sep, isMobile);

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

  const sepFont = clamp(Math.min(width * 0.088, height * 0.165), 68, 124);

  const layouts = chambers.map((chamber, idx) => {
    const stagger = isMobile ? 0 : smoothstep(0.08 + idx * 0.04, 0.72 + idx * 0.04, scrollProgress);

    const uX = unifiedStartX + chamber.relCenter * fittedWordW + idx * unifiedSpread;
    const uY = unifiedBaseY;
    const sX = width * chamber.separatedAnchor.x - lx * 8;
    const sY = height * chamber.separatedAnchor.y - ly * 5;

    const fontSize = lerp(effUnifiedFont, chamber.text.length > 1 ? sepFont * 0.82 : sepFont, stagger);
    const scale = fontSize / SPRITE_FONT_SIZE;
    const cx = lerp(uX - lx * 10, sX, stagger);
    const cy = lerp(uY - ly * 6, sY, stagger);
    const glyphW = (chamber.sprites?.totalW || 60) * scale;

    return {
      chamber,
      idx,
      cx,
      cy,
      fontSize,
      scale,
      glyphW,
      sep: stagger,
      extX: extX * lerp(1, 0.72, stagger),
      extY: extY * lerp(1, 0.75, stagger),
      isHovered: hoveredIndex === idx,
      isDimmed: hoveredIndex !== -1 && hoveredIndex !== idx && stagger > 0.25,
    };
  });

  const ordered = [...layouts].sort((a, b) => {
    if (a.idx === hoveredIndex) return 1;
    if (b.idx === hoveredIndex) return -1;
    return a.idx - b.idx;
  });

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
    lineGrad.addColorStop(0.28, rgba(ACCENT_RGB[0], ACCENT_RGB[1], ACCENT_RGB[2], floorAlpha * 0.6));
    lineGrad.addColorStop(0.6, rgba(CYAN_RGB[0], CYAN_RGB[1], CYAN_RGB[2], floorAlpha * 0.42));
    lineGrad.addColorStop(1, 'rgba(95, 153, 255, 0)');
    ctx.strokeStyle = lineGrad;
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(unifiedStartX - 80, floorY);
    ctx.lineTo(unifiedStartX + totalUnifiedSpan + Math.max(48, extX) + 80, floorY);
    ctx.stroke();
  }

  // Pass 0: pedestals, hover light beams, and "." halo behind geometry.
  for (const lay of ordered) {
    drawGlyphBackdrop(ctx, lay, time);
  }

  // Pass 1: shared Z-slice blits back-to-front so no tail ever overlaps a neighbor.
  for (let i = EXTRUDE_STEPS; i >= 1; i -= 1) {
    const t = i / EXTRUDE_STEPS;
    const layerScale = 1 - t * 0.16;
    const baseAlpha = lerp(0.18, 0.94, 1 - t * 0.66);
    for (const lay of ordered) {
      const sp = lay.chamber.sprites;
      if (!sp) continue;
      let img = sp.sliceDeep;
      if (i % 4 === 0 && t < 0.88) img = sp.sliceRing;
      else if (t < 0.34) img = sp.sliceNear;
      else if (t < 0.66) img = sp.sliceMid;

      const s = lay.scale * layerScale;
      const dw = sp.cw * s;
      const dh = sp.ch * s;
      const pivotY = lay.cy - lay.fontSize * 0.36;
      const tx = lay.cx + lay.extX * t;
      const ty = pivotY + lay.extY * t;
      const dx = tx - dw * 0.5;
      const dy = ty - (sp.baseY - SPRITE_FONT_SIZE * 0.36) * s;

      ctx.globalAlpha = baseAlpha * (lay.isDimmed ? 0.30 : 1);
      ctx.drawImage(img, dx, dy, dw, dh);
    }
  }
  ctx.globalAlpha = 1;

  // Pass 2: crisp front faces and index tags stay unobstructed on top.
  for (const lay of ordered) {
    const sp = lay.chamber.sprites;
    if (!sp) continue;
    const s = lay.scale;
    const dw = sp.cw * s;
    const dh = sp.ch * s;
    const dx = lay.cx - dw * 0.5;
    const dy = lay.cy - sp.baseY * s;

    ctx.globalAlpha = lay.isDimmed ? 0.30 : 1;
    ctx.drawImage(lay.isHovered ? sp.frontHover : sp.front, dx, dy, dw, dh);

    if (lay.sep > 0.36) {
      ctx.fillStyle = lay.isHovered
        ? rgba(CYAN_RGB[0], CYAN_RGB[1], CYAN_RGB[2], lay.sep)
        : rgba(200, 220, 255, 0.48 * lay.sep);
      ctx.font = `700 10px ${FONT_FAMILY}`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'alphabetic';
      ctx.fillText(`0${lay.chamber.index + 1}`, lay.cx, lay.cy - lay.fontSize * 0.86);
    }
  }
  ctx.globalAlpha = 1;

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
  const alpha = isMobile ? 0.12 : lerp(0.20, 0.07, sep);
  if (alpha <= 0.01) return;

  ctx.save();
  const floorStartY = clamp(horizonY - 2, height * 0.45, height * 0.84);
  const floorBottomY = height + 30;
  const vanishX = centerX - lx * 70;
  const vanishY = floorStartY - 120 - ly * 24;
  const spanHalf = isMobile ? width * 0.85 : width * 0.58;

  // Batched perspective rays (single stroke instead of 14 per-frame gradient allocations).
  ctx.strokeStyle = rgba(ACCENT_RGB[0], ACCENT_RGB[1], ACCENT_RGB[2], alpha * 0.65);
  ctx.lineWidth = 0.8;
  ctx.beginPath();
  const rays = 12;
  for (let i = 0; i <= rays; i += 1) {
    const t = i / rays - 0.5;
    const bx = vanishX + t * spanHalf * 2.1;
    const topX = lerp(vanishX, bx, clamp((floorStartY - vanishY) / (floorBottomY - vanishY), 0, 1));
    ctx.moveTo(topX, floorStartY);
    ctx.lineTo(bx, floorBottomY);
  }
  ctx.stroke();

  const rows = 5;
  ctx.strokeStyle = rgba(ACCENT_RGB[0], ACCENT_RGB[1], ACCENT_RGB[2], alpha * 0.45);
  ctx.beginPath();
  for (let r = 1; r <= rows; r += 1) {
    const p = (r / rows) * (r / rows);
    const ry = lerp(floorStartY, height * 0.98, p);
    const halfW = spanHalf * (0.48 + p * 0.58);
    ctx.moveTo(centerX - halfW, ry);
    ctx.lineTo(centerX + halfW, ry);
  }
  ctx.stroke();
  ctx.restore();
}

function drawSpatialTicks(ctx, x, y, w, h, alpha, lx, ly) {
  if (alpha <= 0.01) return;
  const ox = -lx * 6;
  const oy = -ly * 4;
  const len = 14;

  ctx.save();
  ctx.strokeStyle = rgba(ACCENT_RGB[0], ACCENT_RGB[1], ACCENT_RGB[2], 0.36 * alpha);
  ctx.lineWidth = 1;
  ctx.beginPath();
  const corners = [
    [x + ox, y + oy, 1, 1],
    [x + w + ox, y + oy, -1, 1],
    [x + ox, y + h + oy, 1, -1],
    [x + w + ox, y + h + oy, -1, -1],
  ];
  for (const [cx, cy, dx, dy] of corners) {
    ctx.moveTo(cx, cy + dy * len);
    ctx.lineTo(cx, cy);
    ctx.lineTo(cx + dx * len, cy);
  }
  ctx.stroke();
  ctx.restore();
}

function drawAmbientMotes(ctx, width, height, lx, ly, time, sep, isMobile) {
  const minX = isMobile ? 0 : lerp(width * 0.38, width * 0.06, sep);
  const spanX = width - minX;

  for (let i = 0; i < MOTES.length; i += 1) {
    const m = MOTES[i];
    const wrappedX = (((m.x + Math.sin(time * 0.18 + m.phase) * 0.015) % 1) + 1) % 1;
    const px = minX + wrappedX * spanX - lx * 12 * m.size;
    const py = ((((m.y - time * m.speed) % 1) + 1) % 1) * height - ly * 8 * m.size;
    const twinkle = 0.45 + 0.55 * Math.sin(time * 1.4 + m.phase);
    const edgeFade = Math.sin(clamp((px - minX) / Math.max(1, spanX), 0, 1) * Math.PI);
    const alpha = twinkle * edgeFade * (m.isAccent ? 0.48 : 0.22);
    if (alpha <= 0.03) continue;

    ctx.fillStyle = m.isAccent
      ? rgba(ACCENT_RGB[0], ACCENT_RGB[1], ACCENT_RGB[2], alpha)
      : rgba(215, 232, 255, alpha);
    ctx.beginPath();
    ctx.arc(px, py, m.size, 0, Math.PI * 2);
    ctx.fill();
  }
}

function drawGlyphBackdrop(ctx, lay, time) {
  const { chamber, cx, cy, fontSize, glyphW, scale, sep, isHovered, isDimmed } = lay;
  const sp = chamber.sprites;
  const dim = isDimmed ? 0.30 : 1;
  const boost = isHovered ? 1.4 : 1;

  ctx.save();
  ctx.globalAlpha = dim;

  if (sep > 0.22 && sp) {
    drawChamberPedestal(ctx, cx, cy, glyphW, scale, sp, chamber.index, sep, isHovered, time);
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

  if (chamber.dotText && sp) {
    const startX = cx - glyphW * 0.5;
    const dotX = startX + (sp.mainW + sp.dotW * 0.5) * scale;
    const dotY = cy - fontSize * 0.11;
    const pulse = 0.88 + Math.sin(time * 2.0) * 0.12;
    const radius = fontSize * 0.9;
    const halo = ctx.createRadialGradient(dotX, dotY, 0, dotX, dotY, radius);
    halo.addColorStop(0, rgba(CYAN_RGB[0], CYAN_RGB[1], CYAN_RGB[2], 0.45 * pulse * boost));
    halo.addColorStop(0.3, rgba(ACCENT_RGB[0], ACCENT_RGB[1], ACCENT_RGB[2], 0.18 * pulse));
    halo.addColorStop(1, 'rgba(95, 153, 255, 0)');
    ctx.fillStyle = halo;
    ctx.beginPath();
    ctx.arc(dotX, dotY, radius, 0, Math.PI * 2);
    ctx.fill();
  }

  ctx.restore();
}

function drawChamberPedestal(ctx, cx, cy, glyphW, scale, sp, index, sep, isHovered, time) {
  const rx = Math.max(58, glyphW * 0.74);
  const ry = Math.max(12, rx * 0.21);
  const py = cy + 16;
  const pulse = 0.78 + Math.sin(time * 2.2 + index * 1.1) * 0.22;

  ctx.save();

  ctx.fillStyle = rgba(ACCENT_RGB[0], ACCENT_RGB[1], ACCENT_RGB[2], (isHovered ? 0.18 : 0.08) * sep);
  ctx.beginPath();
  ctx.ellipse(cx, py, rx * 0.94, ry * 0.94, 0, 0, Math.PI * 2);
  ctx.fill();

  ctx.save();
  ctx.beginPath();
  ctx.ellipse(cx, py, rx * 0.94, ry * 0.94, 0, 0, Math.PI * 2);
  ctx.clip();
  ctx.translate(cx, cy + 14);
  ctx.scale(1, -0.28);
  ctx.globalAlpha = (isHovered ? 0.24 : 0.13) * sep;
  const dw = sp.cw * scale;
  const dh = sp.ch * scale;
  ctx.drawImage(sp.reflection, -dw * 0.5, -sp.baseY * scale, dw, dh);
  ctx.restore();

  ctx.strokeStyle = isHovered
    ? rgba(CYAN_RGB[0], CYAN_RGB[1], CYAN_RGB[2], 0.72 * sep)
    : rgba(ACCENT_RGB[0], ACCENT_RGB[1], ACCENT_RGB[2], 0.28 * sep);
  ctx.lineWidth = isHovered ? 1.2 : 0.85;
  ctx.beginPath();
  ctx.ellipse(cx, py, rx, ry, 0, 0, Math.PI * 2);
  ctx.stroke();

  const arcStart = time * (isHovered ? 1.2 : 0.45) + index * 1.3;
  ctx.strokeStyle = rgba(CYAN_RGB[0], CYAN_RGB[1], CYAN_RGB[2], (isHovered ? 0.9 : 0.5) * pulse * sep);
  ctx.lineWidth = isHovered ? 1.6 : 1.1;
  ctx.beginPath();
  ctx.ellipse(cx, py, rx, ry, 0, arcStart, arcStart + Math.PI * 0.42);
  ctx.stroke();

  ctx.restore();
}
