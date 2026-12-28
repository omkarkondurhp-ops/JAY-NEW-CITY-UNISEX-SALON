import React, { useEffect, useState } from 'react';
import { SALON_INFO, SALON_LOGO_SRC } from '../data/salonData';

interface TransparentLogoProps {
  className?: string;
  imgClassName?: string;
  alt?: string;
  eager?: boolean;
}

const cutoutCache = new Map<string, string>();
const inflightCache = new Map<string, Promise<string>>();

/**
 * Dual-zone HTML5 canvas cutout processor for the official JAY NEW CITY Unisex Salon logo:
 * 1. If the source is a vertical poster with corner frames (like 901×1600), automatically
 *    isolates the central horizontal logo band so the corner gold arcs are excluded.
 * 2. Zone 1 (Portrait region): Flood-fills from all 4 borders to remove the outer dark
 *    rectangle while strictly keeping enclosed dark hair bun, beard, and moustache solid.
 * 3. Zone 2 (Typography region): Also removes trapped black holes inside the lettering.
 * 4. Harmonizes the cyan end of the bottom underline bar strictly into Royal Blue / Gold
 *    so zero sky-blue appears anywhere in the strict 4-color palette.
 * 5. Tightly trims all empty transparent padding.
 */
function processLogoToTransparentDataUrl(src: string): Promise<string> {
  if (cutoutCache.has(src)) {
    return Promise.resolve(cutoutCache.get(src)!);
  }
  if (inflightCache.has(src)) {
    return inflightCache.get(src)!;
  }

  const promise = new Promise<string>((resolve) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => {
      try {
        const natW = img.naturalWidth;
        const natH = img.naturalHeight;
        if (!natW || !natH) {
          resolve(src);
          return;
        }

        // Step 1: Isolate central horizontal logo band if image is tall portrait poster
        let cropX = 0;
        let cropY = 0;
        let cropW = natW;
        let cropH = natH;

        if (natH > natW * 1.15) {
          const probe = document.createElement('canvas');
          const pScale = Math.min(1, 320 / natW);
          const pw = Math.round(natW * pScale);
          const ph = Math.round(natH * pScale);
          probe.width = pw;
          probe.height = ph;
          const pCtx = probe.getContext('2d');

          if (pCtx) {
            pCtx.drawImage(img, 0, 0, pw, ph);
            const pData = pCtx.getImageData(0, 0, pw, ph).data;

            // Count bright pixels per row inside the central horizontal window [10%..94%]
            const rowBright = new Int32Array(ph);
            const xMin = Math.floor(pw * 0.08);
            const xMax = Math.ceil(pw * 0.94);

            for (let y = 0; y < ph; y++) {
              let count = 0;
              for (let x = xMin; x < xMax; x++) {
                const idx = (y * pw + x) * 4;
                const r = pData[idx];
                const g = pData[idx + 1];
                const b = pData[idx + 2];
                const lum = 0.2126 * r + 0.7152 * g + 0.0722 * b;
                if (lum > 42) count++;
              }
              rowBright[y] = count;
            }

            // Start from vertical center and expand up/down until hitting dark gap separating corner arcs
            const midY = Math.floor(ph * 0.5);
            const gapThreshold = Math.max(2, Math.floor((xMax - xMin) * 0.01));

            // Find nearest active row to middle
            let anchor = midY;
            if (rowBright[anchor] <= gapThreshold) {
              for (let offset = 1; offset < ph * 0.2; offset++) {
                if (midY - offset >= 0 && rowBright[midY - offset] > gapThreshold) {
                  anchor = midY - offset;
                  break;
                }
                if (midY + offset < ph && rowBright[midY + offset] > gapThreshold) {
                  anchor = midY + offset;
                  break;
                }
              }
            }

            let topRow = anchor;
            let quietRun = 0;
            while (topRow > Math.floor(ph * 0.22)) {
              if (rowBright[topRow] <= gapThreshold) {
                quietRun++;
                if (quietRun >= 4) break;
              } else {
                quietRun = 0;
              }
              topRow--;
            }

            let bottomRow = anchor;
            quietRun = 0;
            while (bottomRow < Math.ceil(ph * 0.78)) {
              if (rowBright[bottomRow] <= gapThreshold) {
                quietRun++;
                if (quietRun >= 4) break;
              } else {
                quietRun = 0;
              }
              bottomRow++;
            }

            // Add comfortable safety margin around the detected central band
            const padRow = Math.round(ph * 0.028);
            const syProbe = Math.max(0, topRow - padRow);
            const eyProbe = Math.min(ph, bottomRow + padRow);

            cropX = Math.floor(natW * 0.04);
            cropW = Math.ceil(natW * 0.92);
            cropY = Math.floor(syProbe / pScale);
            cropH = Math.ceil((eyProbe - syProbe) / pScale);
          } else {
            cropX = Math.floor(natW * 0.08);
            cropW = Math.ceil(natW * 0.86);
            cropY = Math.floor(natH * 0.39);
            cropH = Math.ceil(natH * 0.22);
          }
        }

        // Work at crisp high resolution
        const maxWorkW = 920;
        const scale = Math.min(1, maxWorkW / cropW);
        const w = Math.max(1, Math.round(cropW * scale));
        const h = Math.max(1, Math.round(cropH * scale));

        const canvas = document.createElement('canvas');
        canvas.width = w;
        canvas.height = h;
        const ctx = canvas.getContext('2d', { willReadFrequently: true });
        if (!ctx) {
          resolve(src);
          return;
        }

        ctx.drawImage(img, cropX, cropY, cropW, cropH, 0, 0, w, h);
        const imageData = ctx.getImageData(0, 0, w, h);
        const data = imageData.data;

        const isDarkBg = (idx: number, lumMax = 40, chromaMax = 28): boolean => {
          const r = data[idx];
          const g = data[idx + 1];
          const b = data[idx + 2];
          const a = data[idx + 3];
          if (a < 20) return true;
          const lum = 0.2126 * r + 0.7152 * g + 0.0722 * b;
          const maxC = Math.max(r, g, b);
          const minC = Math.min(r, g, b);
          const chroma = maxC - minC;
          return lum <= lumMax && chroma <= chromaMax;
        };

        // Step 2: Border edge flood-fill (removes outer black rectangle while protecting
        // enclosed portrait features: hair bun, beard, moustache)
        const visited = new Uint8Array(w * h);
        const queue = new Int32Array(w * h);
        let qHead = 0;
        let qTail = 0;

        const pushIfBg = (x: number, y: number) => {
          if (x < 0 || x >= w || y < 0 || y >= h) return;
          const pos = y * w + x;
          if (visited[pos]) return;
          const idx = pos * 4;
          if (isDarkBg(idx, 44, 30)) {
            visited[pos] = 1;
            queue[qTail++] = pos;
          }
        };

        for (let x = 0; x < w; x++) {
          pushIfBg(x, 0);
          pushIfBg(x, h - 1);
        }
        for (let y = 0; y < h; y++) {
          pushIfBg(0, y);
          pushIfBg(w - 1, y);
        }

        while (qHead < qTail) {
          const pos = queue[qHead++];
          const x = pos % w;
          const y = (pos - x) / w;
          data[pos * 4 + 3] = 0;

          if (x > 0) pushIfBg(x - 1, y);
          if (x + 1 < w) pushIfBg(x + 1, y);
          if (y > 0) pushIfBg(x, y - 1);
          if (y + 1 < h) pushIfBg(x, y + 1);
        }

        // First measure actual visible horizontal span to split Zone 1 (portrait) vs Zone 2 (lettering)
        let visMinX = w;
        let visMaxX = 0;
        let visMinY = h;
        let visMaxY = 0;
        for (let y = 0; y < h; y++) {
          for (let x = 0; x < w; x++) {
            const a = data[(y * w + x) * 4 + 3];
            if (a > 24) {
              if (x < visMinX) visMinX = x;
              if (x > visMaxX) visMaxX = x;
              if (y < visMinY) visMinY = y;
              if (y > visMaxY) visMaxY = y;
            }
          }
        }

        if (visMaxX <= visMinX || visMaxY <= visMinY) {
          resolve(src);
          return;
        }

        const contentW = visMaxX - visMinX;
        const contentH = visMaxY - visMinY;

        // Zone boundary: portrait occupies roughly left 24% of the lockup; typography occupies right 76%
        const textZoneStartX = Math.floor(visMinX + contentW * 0.255);

        // Step 3: Clear trapped black holes inside the typography zone (Zone 2)
        for (let y = visMinY; y <= visMaxY; y++) {
          for (let x = textZoneStartX; x <= visMaxX; x++) {
            const pos = y * w + x;
            const idx = pos * 4;
            if (data[idx + 3] === 0) continue;

            const r = data[idx];
            const g = data[idx + 1];
            const b = data[idx + 2];
            const lum = 0.2126 * r + 0.7152 * g + 0.0722 * b;
            const chroma = Math.max(r, g, b) - Math.min(r, g, b);

            if (lum < 34 && chroma < 24) {
              data[idx + 3] = 0;
            } else if (lum < 56 && chroma < 22) {
              // Soft anti-aliased edge feathering to remove dark halo fringes around letters
              const alphaFactor = Math.max(0, Math.min(1, (lum - 30) / 26));
              data[idx + 3] = Math.round(data[idx + 3] * alphaFactor * alphaFactor);
            }
          }
        }

        // Step 4: Soft anti-alias cleanup on pixels directly touching transparent background
        const alphaCopy = new Uint8Array(w * h);
        for (let i = 0; i < w * h; i++) alphaCopy[i] = data[i * 4 + 3];

        for (let y = Math.max(1, visMinY); y < Math.min(h - 1, visMaxY); y++) {
          for (let x = Math.max(1, visMinX); x < Math.min(w - 1, visMaxX); x++) {
            const pos = y * w + x;
            if (alphaCopy[pos] === 0) continue;
            const touchesBg =
              alphaCopy[pos - 1] === 0 ||
              alphaCopy[pos + 1] === 0 ||
              alphaCopy[pos - w] === 0 ||
              alphaCopy[pos + w] === 0;
            if (!touchesBg) continue;

            const idx = pos * 4;
            const r = data[idx];
            const g = data[idx + 1];
            const b = data[idx + 2];
            const lum = 0.2126 * r + 0.7152 * g + 0.0722 * b;
            if (lum < 52 && x >= textZoneStartX) {
              data[idx + 3] = Math.round(data[idx + 3] * (lum / 52));
            } else if (lum < 30 && x < textZoneStartX) {
              // Subtle fringe removal around outer portrait silhouette only
              data[idx + 3] = Math.round(data[idx + 3] * 0.45);
            }
          }
        }

        // Step 5: Palette harmony pass on the horizontal underline bar beneath typography
        // (shifts cyan pixels strictly in the bottom underline band to Royal Blue #0B3B91 -> Gold #F5C928)
        const underlineTop = Math.floor(visMinY + contentH * 0.84);
        for (let y = underlineTop; y <= visMaxY; y++) {
          for (let x = textZoneStartX; x <= visMaxX; x++) {
            const idx = (y * w + x) * 4;
            if (data[idx + 3] < 20) continue;
            const r = data[idx];
            const g = data[idx + 1];
            const b = data[idx + 2];
            // Target bright cyan/sky-blue hues in the underline bar only
            if (b > 140 && g > 100 && r < 95) {
              const t = Math.max(0, Math.min(1, (x - textZoneStartX) / Math.max(1, visMaxX - textZoneStartX)));
              // Smooth Luxury Gold -> Royal Blue bar
              data[idx] = Math.round(245 * (1 - t) + 11 * t);
              data[idx + 1] = Math.round(201 * (1 - t) + 59 * t);
              data[idx + 2] = Math.round(40 * (1 - t) + 145 * t);
            }
          }
        }

        ctx.putImageData(imageData, 0, 0);

        // Step 6: Tightly trim transparent padding
        let tMinX = w;
        let tMaxX = 0;
        let tMinY = h;
        let tMaxY = 0;
        for (let y = 0; y < h; y++) {
          for (let x = 0; x < w; x++) {
            if (data[(y * w + x) * 4 + 3] > 28) {
              if (x < tMinX) tMinX = x;
              if (x > tMaxX) tMaxX = x;
              if (y < tMinY) tMinY = y;
              if (y > tMaxY) tMaxY = y;
            }
          }
        }

        const pad = 6;
        const outX = Math.max(0, tMinX - pad);
        const outY = Math.max(0, tMinY - pad);
        const outW = Math.min(w - outX, tMaxX - tMinX + 1 + pad * 2);
        const outH = Math.min(h - outY, tMaxY - tMinY + 1 + pad * 2);

        const outCanvas = document.createElement('canvas');
        outCanvas.width = Math.max(1, outW);
        outCanvas.height = Math.max(1, outH);
        const outCtx = outCanvas.getContext('2d');
        if (!outCtx) {
          resolve(src);
          return;
        }
        outCtx.drawImage(canvas, outX, outY, outW, outH, 0, 0, outW, outH);
        const dataUrl = outCanvas.toDataURL('image/png');
        cutoutCache.set(src, dataUrl);
        resolve(dataUrl);
      } catch {
        resolve(src);
      }
    };
    img.onerror = () => resolve(src);
    img.src = src;
  });

  inflightCache.set(src, promise);
  return promise;
}

export const TransparentLogo: React.FC<TransparentLogoProps> = ({
  className = '',
  imgClassName = 'h-12 w-auto object-contain',
  alt = `${SALON_INFO.name} Official Logo`,
  eager = true,
}) => {
  const [cutoutUrl, setCutoutUrl] = useState<string | null>(() => cutoutCache.get(SALON_LOGO_SRC) ?? null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    let active = true;
    processLogoToTransparentDataUrl(SALON_LOGO_SRC).then((url) => {
      if (active) setCutoutUrl(url);
    });
    return () => {
      active = false;
    };
  }, []);

  if (failed) {
    return (
      <div className={`inline-flex flex-col items-start leading-none ${className}`}>
        <span className="font-display text-2xl text-gold-foil tracking-wider">JAY NEW CITY</span>
        <span className="font-mono-index text-[10px] tracking-[0.26em] text-white/80 uppercase">
          Unisex Salon
        </span>
      </div>
    );
  }

  return (
    <div className={`inline-flex items-center select-none ${className}`}>
      {cutoutUrl ? (
        <img
          src={cutoutUrl}
          alt={alt}
          loading={eager ? 'eager' : 'lazy'}
          referrerPolicy="no-referrer"
          draggable={false}
          onError={() => setFailed(true)}
          className={`block bg-transparent drop-shadow-[0_6px_18px_rgba(0,0,0,0.45)] ${imgClassName}`}
        />
      ) : (
        <div
          className={`opacity-0 ${imgClassName}`}
          aria-hidden="true"
        />
      )}
    </div>
  );
};
