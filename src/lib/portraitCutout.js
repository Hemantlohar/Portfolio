/**
 * Removes a solid white studio backdrop from a portrait image using an
 * outer-edge flood fill so interior whites (such as a shirt collar) stay intact.
 * Returns a transparent PNG data URL, or null if processing is unavailable.
 */
export function createPortraitCutout(src, maxWidth = 720) {
  if (typeof document === 'undefined' || !src) {
    return Promise.resolve(null);
  }

  return new Promise((resolve) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';

    img.onload = () => {
      try {
        const naturalW = img.naturalWidth || img.width;
        const naturalH = img.naturalHeight || img.height;
        if (!naturalW || !naturalH) {
          resolve(null);
          return;
        }

        const scale = Math.min(1, maxWidth / naturalW);
        const w = Math.max(1, Math.round(naturalW * scale));
        const h = Math.max(1, Math.round(naturalH * scale));

        const canvas = document.createElement('canvas');
        canvas.width = w;
        canvas.height = h;

        const ctx = canvas.getContext('2d', { willReadFrequently: true });
        if (!ctx) {
          resolve(null);
          return;
        }

        ctx.drawImage(img, 0, 0, w, h);
        const imgData = ctx.getImageData(0, 0, w, h);
        const data = imgData.data;
        const total = w * h;
        const visited = new Uint8Array(total);
        const removed = new Uint8Array(total);
        const queue = new Int32Array(total);
        let head = 0;
        let tail = 0;

        const isNearWhite = (idx) => {
          const p = idx * 4;
          const r = data[p];
          const g = data[p + 1];
          const b = data[p + 2];
          const min = Math.min(r, g, b);
          const max = Math.max(r, g, b);
          return min > 236 && max - min < 18;
        };

        // Keep the lower-center shirt collar zone sealed so outer white fill
        // cannot leak into the bright right collar edge.
        const isProtectedCollar = (x, y) =>
          y >= h * 0.555 && x >= w * 0.34 && x <= w * 0.64;

        const enqueue = (x, y) => {
          if (x < 0 || x >= w || y < 0 || y >= h) return;
          if (isProtectedCollar(x, y)) return;
          const idx = y * w + x;
          if (visited[idx]) return;
          visited[idx] = 1;
          if (isNearWhite(idx)) {
            removed[idx] = 1;
            queue[tail] = idx;
            tail += 1;
          }
        };

        // Seed only outer edges so enclosed white shirt collar stays preserved.
        for (let x = 0; x < w; x += 1) {
          enqueue(x, 0);
          enqueue(x, h - 1);
        }
        for (let y = 0; y < h; y += 1) {
          enqueue(0, y);
          enqueue(w - 1, y);
        }

        while (head < tail) {
          const idx = queue[head];
          head += 1;
          const x = idx % w;
          const y = (idx - x) / w;
          enqueue(x + 1, y);
          enqueue(x - 1, y);
          enqueue(x, y + 1);
          enqueue(x, y - 1);
        }

        // Apply transparency to flood-filled background and softly feather fringes.
        for (let y = 0; y < h; y += 1) {
          for (let x = 0; x < w; x += 1) {
            const idx = y * w + x;
            const p = idx * 4;
            if (removed[idx]) {
              data[p + 3] = 0;
              continue;
            }

            const touchesBg =
              (x > 0 && removed[idx - 1]) ||
              (x < w - 1 && removed[idx + 1]) ||
              (y > 0 && removed[idx - w]) ||
              (y < h - 1 && removed[idx + w]);

            if (touchesBg) {
              const r = data[p];
              const g = data[p + 1];
              const b = data[p + 2];
              const lum = (r + g + b) / 3;
              const sat = Math.max(r, g, b) - Math.min(r, g, b);
              if (sat < 38 && lum > 155) {
                const alphaFactor = Math.max(0, Math.min(1, (226 - lum) / 72));
                data[p + 3] = Math.round(data[p + 3] * alphaFactor);
              }
            }
          }
        }

        ctx.putImageData(imgData, 0, 0);
        resolve(canvas.toDataURL('image/png'));
      } catch {
        resolve(null);
      }
    };

    img.onerror = () => resolve(null);
    img.src = src;
  });
}
