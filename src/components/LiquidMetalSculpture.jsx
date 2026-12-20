import React, { useEffect, useRef } from 'react';

const VERTEX_SHADER = `
  attribute vec2 aPosition;
  void main() {
    gl_Position = vec4(aPosition, 0.0, 1.0);
  }
`;

// Real-time raymarched liquid chrome twisted Mobius ribbon.
// GLSL ES 1.00 compatible (WebGL1) with studio softbox chrome reflections.
const FRAGMENT_SHADER = `
  #ifdef GL_FRAGMENT_PRECISION_HIGH
    precision highp float;
  #else
    precision mediump float;
  #endif

  uniform vec2 uResolution;
  uniform float uTime;
  uniform vec2 uPointer;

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
    // Gentle luxury floating tilt + subtle pointer response.
    p.xz = rot2(uTime * 0.20 + uPointer.x * 0.55) * p.xz;
    p.yz = rot2(0.42 + sin(uTime * 0.27) * 0.14 + uPointer.y * 0.36) * p.yz;
    p.xy = rot2(sin(uTime * 0.18) * 0.10) * p.xy;

    // Slight organic flow along the ribbon perimeter.
    float angle = atan(p.z, p.x);
    float majorR = 0.96 + 0.13 * sin(angle * 3.0 + uTime * 0.55);
    float waveY = 0.25 * sin(angle * 2.0 - uTime * 0.48);

    float radial = length(p.xz) - majorR;
    float vertical = p.y - waveY;

    // Continuous 1.5-turn Mobius twist producing sleek sculptural folds.
    float twist = angle * 1.5 + uTime * 0.36 + 0.30 * sin(angle * 2.0 - uTime * 0.32);
    vec2 cross = rot2(twist) * vec2(radial, vertical);

    // Subtle organic breathing along ribbon width & thickness.
    float ribbonW = 0.26 + 0.075 * cos(angle * 2.0 + uTime * 0.40);
    float ribbonT = 0.056 + 0.014 * sin(angle * 3.0 - uTime * 0.35);

    // Safe Lipschitz factor prevents ray overshoot along curved twist folds.
    return sdRoundBox2D(cross, vec2(ribbonW, ribbonT), 0.046) * 0.56;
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
      sca *= 0.65;
    }
    return clamp(1.0 - 1.35 * occ, 0.25, 1.0);
  }

  // Procedural luxury darkroom studio softboxes for liquid mercury reflections.
  vec3 studioChromeEnv(vec3 r) {
    // Deep velvet obsidian base.
    vec3 col = vec3(0.025, 0.035, 0.062);

    // Curved overhead key softbox (primary crisp white chrome band).
    float keyBand = smoothstep(0.32, 0.92, r.y * 0.85 + r.x * 0.38);
    float keyCore = smoothstep(0.76, 0.985, r.y * 0.82 + r.x * 0.45);
    col += vec3(0.84, 0.89, 0.97) * keyBand * 0.72;
    col += vec3(1.00, 1.00, 1.00) * keyCore * 0.95;

    // Razor horizontal horizon reflector strip (automotive chrome banding).
    float hz = (r.y + 0.08 + 0.16 * sin(r.x * 2.4)) * 7.2;
    float horizon = exp(-(hz * hz));
    col += vec3(0.88, 0.93, 1.00) * horizon * 0.82;

    // Fine secondary overhead strip.
    float st = (r.y - 0.56) * 9.5;
    float strip = exp(-(st * st)) * smoothstep(-0.3, 0.7, -r.x);
    col += vec3(0.95, 0.98, 1.00) * strip * 0.75;

    // Deep obsidian negative-fill band between highlights for strong metal contrast.
    float dv = (r.y - 0.18 - 0.12 * r.x) * 6.5;
    float darkValley = exp(-(dv * dv));
    col *= 1.0 - darkValley * 0.62;

    // Restrained electric-blue studio bounce matching portfolio palette.
    float blueBounce = smoothstep(0.15, 0.95, -r.y * 0.65 - r.x * 0.55);
    float blueRim = smoothstep(0.10, 0.85, r.x * 0.72 - r.y * 0.32);
    col += vec3(0.37, 0.60, 1.00) * (blueBounce * 0.46 + blueRim * 0.34);

    return col;
  }

  void main() {
    vec2 uv = (gl_FragCoord.xy - 0.5 * uResolution.xy) / min(uResolution.x, uResolution.y);

    vec3 ro = vec3(0.0, 0.05, 4.30);
    vec3 rd = normalize(vec3(uv, -1.40));

    float t = 0.0;
    float hit = 0.0;
    vec3 p = ro;

    for (int i = 0; i < 72; i++) {
      p = ro + rd * t;
      float d = mapSculpture(p);
      if (d < 0.0016) {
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
    float fresnel = pow(1.0 - ndv, 3.2);
    float ao = calcAO(p, n);

    // Subtle chromatic dispersion across grazing liquid-metal reflections.
    vec3 reflR = normalize(refl + vec3(0.018, 0.008, 0.0));
    vec3 reflB = normalize(refl - vec3(0.018, 0.010, 0.0));
    vec3 envCol = vec3(
      studioChromeEnv(reflR).r,
      studioChromeEnv(refl).g,
      studioChromeEnv(reflB).b
    );

    // Crisp dual specular lights for sculpted luxury gleam.
    vec3 l1 = normalize(vec3(0.65, 0.85, 0.72));
    vec3 l2 = normalize(vec3(-0.78, -0.35, 0.55));
    float spec1 = pow(max(dot(reflect(-l1, n), v), 0.0), 52.0);
    float spec2 = pow(max(dot(reflect(-l2, n), v), 0.0), 28.0);

    vec3 color = envCol * (0.42 + 0.85 * fresnel) * ao;
    color += vec3(1.00, 1.00, 1.00) * spec1 * 0.92;
    color += vec3(0.45, 0.68, 1.00) * spec2 * 0.42;

    // Luminous silver-blue Fresnel rim tracing every curved fold.
    color += vec3(0.76, 0.87, 1.00) * pow(1.0 - ndv, 4.4) * 0.55;

    // Gentle filmic tone curve keeps highlights silky without clipping harsh.
    color = color / (color + vec3(0.95));
    color = pow(max(color, 0.0), vec3(0.92));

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

function drawCanvasFallback(ctx, width, height, time, px, py) {
  ctx.clearRect(0, 0, width, height);
  const cx = width * 0.5;
  const cy = height * 0.5;
  const scale = Math.min(width, height) * 0.31;
  const segments = 150;

  ctx.save();
  ctx.translate(cx, cy);

  for (let pass = 0; pass < 2; pass += 1) {
    for (let i = 0; i < segments; i += 1) {
      const a0 = (i / segments) * Math.PI * 2;
      const a1 = ((i + 1.25) / segments) * Math.PI * 2;
      const zMid = Math.sin(a0 + time * 0.22 + px * 0.5);
      if (pass === 0 && zMid > 0) continue;
      if (pass === 1 && zMid <= 0) continue;

      const x0 = Math.cos(a0 + time * 0.22) * scale * 1.18;
      const y0 = Math.sin(a0 * 2 - time * 0.4) * scale * 0.38 + py * 14;
      const x1 = Math.cos(a1 + time * 0.22) * scale * 1.18;
      const y1 = Math.sin(a1 * 2 - time * 0.4) * scale * 0.38 + py * 14;

      const twist = Math.cos(a0 * 1.5 + time * 0.36);
      const thickness = 8 + Math.abs(twist) * 26;
      const sheen = 0.5 + 0.5 * Math.sin(a0 * 2.5 + time * 0.8 + px);

      ctx.strokeStyle =
        sheen > 0.72
          ? `rgba(240, 246, 255, ${0.55 + sheen * 0.4})`
          : `rgba(95, 145, 225, ${0.22 + sheen * 0.38})`;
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

export default function LiquidMetalSculpture() {
  const wrapRef = useRef(null);
  const canvasRef = useRef(null);

  useEffect(() => {
    const wrap = wrapRef.current;
    const canvas = canvasRef.current;
    if (!wrap || !canvas) return undefined;

    const motionMQ = window.matchMedia('(prefers-reduced-motion: reduce)');
    let reducedMotion = motionMQ.matches;
    let inView = true;
    let rafId = 0;

    const pointer = { tx: 0, ty: 0, x: 0, y: 0 };
    const startTime = performance.now();

    const gl =
      canvas.getContext('webgl', { alpha: true, antialias: true, premultipliedAlpha: true }) ||
      canvas.getContext('experimental-webgl', { alpha: true, antialias: true });

    let program = null;
    let buffer = null;
    let uResolution = null;
    let uTime = null;
    let uPointer = null;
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
          gl.clearColor(0, 0, 0, 0);
        }
      }
    }

    if (!useWebGL) {
      fallbackCtx = canvas.getContext('2d');
    }

    const resize = () => {
      const rect = wrap.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 1.75);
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

      if (useWebGL) {
        gl.clear(gl.COLOR_BUFFER_BIT);
        gl.uniform2f(uResolution, canvas.width, canvas.height);
        gl.uniform1f(uTime, elapsed);
        gl.uniform2f(uPointer, pointer.x, pointer.y);
        gl.drawArrays(gl.TRIANGLES, 0, 6);
      } else if (fallbackCtx) {
        drawCanvasFallback(
          fallbackCtx,
          canvas.width,
          canvas.height,
          elapsed,
          pointer.x,
          pointer.y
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

    const hostSection = wrap.closest('.skills-section') || wrap;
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

  return (
    <div ref={wrapRef} className="liquid-metal-wrap" aria-hidden="true">
      <div className="liquid-metal-halo" />
      <canvas ref={canvasRef} className="liquid-metal-canvas" />
    </div>
  );
}
