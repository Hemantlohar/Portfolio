import React, { useEffect, useRef } from 'react';

const VERTEX_SHADER = `
  attribute vec2 aPosition;
  void main() {
    gl_Position = vec4(aPosition, 0.0, 1.0);
  }
`;

// Real-time raymarched bright liquid chrome twisted Mobius ribbon.
// GLSL ES 1.00 compatible (WebGL1) with high-key studio softbox reflections.
const FRAGMENT_SHADER = `
  #ifdef GL_FRAGMENT_PRECISION_HIGH
    precision highp float;
  #else
    precision mediump float;
  #endif

  uniform vec2 uResolution;
  uniform float uTime;
  uniform vec2 uPointer;
  uniform float uFocus;
  uniform vec3 uAccent;

  float sdRoundBox2D(vec2 p, vec2 b, float r) {
    vec2 q = abs(p) - b + vec2(r);
    return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r;
  }

  mat2 rot2(float a) {
    float c = cos(a);
    float s = sin(a);
    return mat2(c, -s, s, c);
  }

  float mapSculpture(vec3 p) {
    // Gentle luxury floating tilt + pointer & active-row choreography.
    p.xz = rot2(uTime * 0.22 + uPointer.x * 0.58 + uFocus * 0.62) * p.xz;
    p.yz = rot2(0.40 + sin(uTime * 0.26) * 0.14 + uPointer.y * 0.36 + uFocus * 0.16) * p.yz;
    p.xy = rot2(sin(uTime * 0.18 + uFocus * 0.4) * 0.11) * p.xy;

    // Slight organic flow along the ribbon perimeter.
    float angle = atan(p.z, p.x);
    float majorR = 0.96 + 0.13 * sin(angle * 3.0 + uTime * 0.55 + uFocus * 0.7);
    float waveY = 0.25 * sin(angle * 2.0 - uTime * 0.48 + uFocus * 0.45);

    float radial = length(p.xz) - majorR;
    float vertical = p.y - waveY;

    // Continuous 1.5-turn Mobius twist producing sleek sculptural folds.
    float twist = angle * 1.5 + uTime * 0.38 + uFocus * 0.52 + 0.28 * sin(angle * 2.0 - uTime * 0.32);
    vec2 cross = rot2(twist) * vec2(radial, vertical);

    // Subtle organic breathing along ribbon width & thickness.
    float ribbonW = 0.27 + 0.075 * cos(angle * 2.0 + uTime * 0.40);
    float ribbonT = 0.058 + 0.015 * sin(angle * 3.0 - uTime * 0.35);

    // Safe Lipschitz factor prevents ray overshoot along curved twist folds.
    return sdRoundBox2D(cross, vec2(ribbonW, ribbonT), 0.048) * 0.56;
  }

  vec3 calcNormal(vec3 p) {
    vec2 e = vec2(0.0022, -0.0022);
    return normalize(
      e.xyy * mapSculpture(p + e.xyy) +
      e.yyx * mapSculpture(p + e.yyx) +
      e.yxy * mapSculpture(p + e.yxy) +
      e.xxx * mapSculpture(p + e.xxx)
    );
  }

  float calcAO(vec3 p, vec3 n) {
    float occ = 0.0;
    float sca = 1.0;
    for (int i = 1; i <= 4; i++) {
      float h = 0.04 + 0.10 * float(i);
      float d = mapSculpture(p + n * h);
      occ += (h - d) * sca;
      sca *= 0.62;
    }
    return clamp(1.0 - 1.1 * occ, 0.38, 1.0);
  }

  // High-key darkroom studio softboxes for bright liquid silver/mercury reflections.
  vec3 studioChromeEnv(vec3 r, vec3 accent) {
    // Cool brushed-silver base (reads clearly against #000).
    vec3 col = vec3(0.09, 0.11, 0.15);

    // Broad overhead studio softbox (primary liquid silver wrap).
    float keyBand = smoothstep(0.05, 0.86, r.y * 0.86 + r.x * 0.34);
    float keyCore = smoothstep(0.62, 0.96, r.y * 0.84 + r.x * 0.42);
    col += vec3(0.92, 0.95, 1.00) * keyBand * 1.18;
    col += vec3(1.00, 1.00, 1.00) * keyCore * 1.25;

    // Crisp automotive horizon chrome band sweeping around the twist.
    float hz = (r.y + 0.06 + 0.18 * sin(r.x * 2.3)) * 5.2;
    float horizon = exp(-(hz * hz));
    col += vec3(0.94, 0.97, 1.00) * horizon * 1.12;

    // Secondary crisp silver edge strip on the lower curve.
    float st = (r.y + 0.48) * 7.2;
    float strip = exp(-(st * st)) * smoothstep(-0.6, 0.8, r.x + 0.25);
    col += mix(vec3(0.86, 0.91, 1.00), accent, 0.35) * strip * 0.85;

    // Controlled negative-fill groove so bright metal keeps deep sculptural contrast.
    float dv = (r.y - 0.18 - 0.12 * r.x) * 7.4;
    float darkValley = exp(-(dv * dv));
    col *= 1.0 - darkValley * 0.56;

    // Active category chromatic rim bounce.
    float bounce = smoothstep(-0.05, 0.92, -r.y * 0.62 - r.x * 0.52);
    float rim = smoothstep(0.02, 0.86, r.x * 0.78 - r.y * 0.26);
    col += accent * (bounce * 0.64 + rim * 0.48);

    return col;
  }

  void main() {
    vec2 uv = (gl_FragCoord.xy - 0.5 * uResolution.xy) / min(uResolution.x, uResolution.y);

    vec3 ro = vec3(0.0, 0.05, 4.18);
    vec3 rd = normalize(vec3(uv, -1.42));

    float t = 0.0;
    float hit = 0.0;
    vec3 p = ro;

    for (int i = 0; i < 52; i++) {
      p = ro + rd * t;
      float d = mapSculpture(p);
      if (d < 0.0022) {
        hit = 1.0;
        break;
      }
      t += d;
      if (t > 9.5) {
        break;
      }
    }

    if (hit < 0.5) {
      gl_FragColor = vec4(0.0);
      return;
    }

    vec3 n = calcNormal(p);
    vec3 v = -rd;
    vec3 refl = reflect(rd, n);
    float ndv = max(dot(n, v), 0.0);
    float fresnel = pow(1.0 - ndv, 2.7);
    float ao = calcAO(p, n);

    // Subtle chromatic dispersion across grazing liquid-metal edges.
    vec3 reflR = normalize(refl + vec3(0.020, 0.008, 0.0));
    vec3 reflB = normalize(refl - vec3(0.020, 0.010, 0.0));
    vec3 envCol = vec3(
      studioChromeEnv(reflR, uAccent).r,
      studioChromeEnv(refl, uAccent).g,
      studioChromeEnv(reflB, uAccent).b
    );

    // Crisp dual specular lights for gleaming mercury peaks.
    vec3 l1 = normalize(vec3(0.62, 0.86, 0.72));
    vec3 l2 = normalize(vec3(-0.78, -0.32, 0.55));
    float spec1 = pow(max(dot(reflect(-l1, n), v), 0.0), 44.0);
    float spec2 = pow(max(dot(reflect(-l2, n), v), 0.0), 24.0);

    vec3 color = envCol * (0.64 + 0.72 * fresnel) * ao;
    color += vec3(1.00, 1.00, 1.00) * spec1 * 1.15;
    color += uAccent * spec2 * 0.58;

    // Bright silver-tinted Fresnel rim tracing every curved fold.
    color += mix(vec3(0.88, 0.93, 1.00), uAccent, 0.35) * pow(1.0 - ndv, 3.8) * 0.78;

    // Filmic tone curve preserves bright chrome sheen without clipping muddy.
    color = color / (color + vec3(0.72));
    color = pow(max(color, 0.0), vec3(0.86));

    gl_FragColor = vec4(color, 1.0);
  }
`;

function compileShader(gl, type, source) {
  const shader = gl.createShader(type);
  if (!shader) return null;
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    gl.deleteShader(shader);
    return null;
  }
  return shader;
}

function drawCanvasFallback(ctx, width, height, time, px, py, focus, accent) {
  ctx.clearRect(0, 0, width, height);
  const cx = width * 0.5;
  const cy = height * 0.5;
  const scale = Math.min(width, height) * 0.31;
  const segments = 150;
  const r = Math.round(accent[0] * 255);
  const g = Math.round(accent[1] * 255);
  const b = Math.round(accent[2] * 255);

  ctx.save();
  ctx.translate(cx, cy);

  for (let pass = 0; pass < 2; pass += 1) {
    for (let i = 0; i < segments; i += 1) {
      const a0 = (i / segments) * Math.PI * 2;
      const a1 = ((i + 1.25) / segments) * Math.PI * 2;
      const zMid = Math.sin(a0 + time * 0.22 + px * 0.5 + focus * 0.5);
      if (pass === 0 && zMid > 0) continue;
      if (pass === 1 && zMid <= 0) continue;

      const x0 = Math.cos(a0 + time * 0.22 + focus * 0.4) * scale * 1.18;
      const y0 = Math.sin(a0 * 2 - time * 0.4) * scale * 0.38 + py * 14;
      const x1 = Math.cos(a1 + time * 0.22 + focus * 0.4) * scale * 1.18;
      const y1 = Math.sin(a1 * 2 - time * 0.4) * scale * 0.38 + py * 14;

      const twist = Math.cos(a0 * 1.5 + time * 0.36 + focus * 0.4);
      const thickness = 8 + Math.abs(twist) * 26;
      const sheen = 0.5 + 0.5 * Math.sin(a0 * 2.5 + time * 0.8 + px);

      ctx.strokeStyle =
        sheen > 0.65
          ? `rgba(244, 248, 255, ${0.65 + sheen * 0.32})`
          : `rgba(${r}, ${g}, ${b}, ${0.32 + sheen * 0.45})`;
      ctx.lineWidth = thickness;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(x0, y0);
      ctx.lineTo(x1, y1);
      ctx.stroke();
    }
  }

  ctx.restore();
}

export default function LiquidMetalSculpture({
  focusIndex = 0,
  accentColor = [0.37, 0.60, 1.0],
}) {
  const wrapRef = useRef(null);
  const canvasRef = useRef(null);
  const targetRef = useRef({
    focus: focusIndex,
    accent: accentColor,
  });

  useEffect(() => {
    targetRef.current.focus = focusIndex;
    targetRef.current.accent = accentColor;
  }, [focusIndex, accentColor]);

  useEffect(() => {
    const wrap = wrapRef.current;
    const canvas = canvasRef.current;
    if (!wrap || !canvas) return undefined;

    const motionMQ = window.matchMedia('(prefers-reduced-motion: reduce)');
    let reducedMotion = motionMQ.matches;
    let inView = true;
    let rafId = 0;

    const pointer = { tx: 0, ty: 0, x: 0, y: 0 };
    const mood = {
      focus: targetRef.current.focus,
      accent: [...targetRef.current.accent],
    };
    const startTime = performance.now();

    const gl =
      canvas.getContext('webgl', { alpha: true, antialias: true, premultipliedAlpha: true }) ||
      canvas.getContext('experimental-webgl', { alpha: true, antialias: true });

    let program = null;
    let buffer = null;
    let uResolution = null;
    let uTime = null;
    let uPointer = null;
    let uFocus = null;
    let uAccent = null;
    let useWebGL = false;
    let fallbackCtx = null;

    if (gl) {
      const vs = compileShader(gl, gl.VERTEX_SHADER, VERTEX_SHADER);
      const fs = compileShader(gl, gl.FRAGMENT_SHADER, FRAGMENT_SHADER);
      if (vs && fs) {
        program = gl.createProgram();
        gl.attachShader(program, vs);
        gl.attachShader(program, fs);
        gl.linkProgram(program);
        gl.deleteShader(vs);
        gl.deleteShader(fs);

        if (gl.getProgramParameter(program, gl.LINK_STATUS)) {
          useWebGL = true;
          gl.useProgram(program);

          buffer = gl.createBuffer();
          gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
          gl.bufferData(
            gl.ARRAY_BUFFER,
            new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]),
            gl.STATIC_DRAW
          );

          const aPosition = gl.getAttribLocation(program, 'aPosition');
          gl.enableVertexAttribArray(aPosition);
          gl.vertexAttribPointer(aPosition, 2, gl.FLOAT, false, 0, 0);

          uResolution = gl.getUniformLocation(program, 'uResolution');
          uTime = gl.getUniformLocation(program, 'uTime');
          uPointer = gl.getUniformLocation(program, 'uPointer');
          uFocus = gl.getUniformLocation(program, 'uFocus');
          uAccent = gl.getUniformLocation(program, 'uAccent');
          gl.clearColor(0, 0, 0, 0);
        }
      }
    }

    if (!useWebGL) {
      fallbackCtx = canvas.getContext('2d');
    }

    const resize = () => {
      const rect = wrap.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 1.35);
      const w = Math.max(1, Math.round(rect.width * dpr));
      const h = Math.max(1, Math.round(rect.height * dpr));
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
      }
      if (useWebGL) {
        gl.viewport(0, 0, w, h);
      }
    };
    resize();

    const renderFrame = (now) => {
      const elapsed = reducedMotion ? 1.2 : (now - startTime) * 0.001;
      const smooth = reducedMotion ? 1 : 0.075;
      pointer.x += (pointer.tx - pointer.x) * smooth;
      pointer.y += (pointer.ty - pointer.y) * smooth;

      mood.focus += (targetRef.current.focus - mood.focus) * smooth;
      mood.accent[0] += (targetRef.current.accent[0] - mood.accent[0]) * smooth;
      mood.accent[1] += (targetRef.current.accent[1] - mood.accent[1]) * smooth;
      mood.accent[2] += (targetRef.current.accent[2] - mood.accent[2]) * smooth;

      if (useWebGL) {
        gl.clear(gl.COLOR_BUFFER_BIT);
        gl.uniform2f(uResolution, canvas.width, canvas.height);
        gl.uniform1f(uTime, elapsed);
        gl.uniform2f(uPointer, pointer.x, pointer.y);
        gl.uniform1f(uFocus, mood.focus);
        gl.uniform3f(uAccent, mood.accent[0], mood.accent[1], mood.accent[2]);
        gl.drawArrays(gl.TRIANGLES, 0, 6);
      } else if (fallbackCtx) {
        drawCanvasFallback(
          fallbackCtx,
          canvas.width,
          canvas.height,
          elapsed,
          pointer.x,
          pointer.y,
          mood.focus,
          mood.accent
        );
      }
    };

    const tick = (now) => {
      if (!inView && !reducedMotion) {
        rafId = 0;
        return;
      }
      renderFrame(now);
      rafId = reducedMotion ? 0 : requestAnimationFrame(tick);
    };

    const ensureLoop = () => {
      if (reducedMotion) {
        renderFrame(performance.now());
      } else if (!rafId && inView) {
        rafId = requestAnimationFrame(tick);
      }
    };

    const handlePointerMove = (e) => {
      const rect = wrap.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return;
      const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1;
      pointer.tx = Math.max(-1, Math.min(1, nx));
      pointer.ty = Math.max(-1, Math.min(1, ny));
      if (reducedMotion) renderFrame(performance.now());
    };

    const handlePointerLeave = () => {
      pointer.tx = 0;
      pointer.ty = 0;
      if (reducedMotion) renderFrame(performance.now());
    };

    const handleMotionChange = () => {
      reducedMotion = motionMQ.matches;
      ensureLoop();
    };

    const handleResize = () => {
      resize();
      renderFrame(performance.now());
    };

    const observer = new IntersectionObserver(
      (entries) => {
        inView = entries.some((entry) => entry.isIntersecting);
        if (inView) ensureLoop();
      },
      { threshold: 0.01 }
    );
    observer.observe(wrap);

    const hostSection = wrap.closest('.skills-band, .skills-section') || wrap;
    hostSection.addEventListener('pointermove', handlePointerMove, { passive: true });
    hostSection.addEventListener('pointerleave', handlePointerLeave);
    window.addEventListener('resize', handleResize);
    if (motionMQ.addEventListener) {
      motionMQ.addEventListener('change', handleMotionChange);
    }

    ensureLoop();

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      observer.disconnect();
      hostSection.removeEventListener('pointermove', handlePointerMove);
      hostSection.removeEventListener('pointerleave', handlePointerLeave);
      window.removeEventListener('resize', handleResize);
      if (motionMQ.removeEventListener) {
        motionMQ.removeEventListener('change', handleMotionChange);
      }
      if (useWebGL) {
        if (buffer) gl.deleteBuffer(buffer);
        if (program) gl.deleteProgram(program);
      }
    };
  }, []);

  const glowRgb = `${Math.round(accentColor[0] * 255)}, ${Math.round(
    accentColor[1] * 255
  )}, ${Math.round(accentColor[2] * 255)}`;

  return (
    <div ref={wrapRef} className="liquid-metal-wrap" aria-hidden="true">
      <div
        className="liquid-metal-halo"
        style={{
          background: `radial-gradient(circle at 52% 48%, rgba(${glowRgb}, 0.24), transparent 58%), radial-gradient(circle at 42% 36%, rgba(255, 255, 255, 0.10), transparent 46%)`,
        }}
      />
      <canvas ref={canvasRef} className="liquid-metal-canvas" />
    </div>
  );
}
