/* NEON LEGENDS — retratos y héroes realistas con proporciones humanas.
   Sprites de cuerpo completo, grid lógico 48x54, contorno de 1 px y escalado nítido. */
(function () {
  'use strict';

  const TAU = Math.PI * 2;
  const PIX_W = 48;
  const PIX_H = 54;
  const OUTLINE = '#0b0f1c';
  const BG_W = 80;
  const BG_H = 100;

  // Paleta de la forma demoníaca roja de Samil (se activa con awakened).
  const DEMON = {
    wing: '#ff5347', wingHi: '#ffb199', wingShade: '#a51729', wingDark: '#5d0b19', wingLine: '#ffdfc4',
    armor: '#ff6a55', armorLight: '#ffd2b8', armorMid: '#c42030', armorDark: '#4d0a17', gem: '#ff3b30',
    trim: '#ff5a3c', aura: '#ff3b30', aura2: '#ffb37a', hairTip: '#ff5a4a', hairTipDark: '#7c1222'
  };

  const hexCache = new Map();
  function hexToRgb(hex) {
    if (hexCache.has(hex)) return hexCache.get(hex);
    let h = String(hex || '#000000').trim();
    if (h[0] === '#') h = h.slice(1);
    if (h.length === 3) h = h[0] + h[0] + h[1] + h[1] + h[2] + h[2];
    const n = parseInt(h.slice(0, 6), 16);
    const rgb = Number.isFinite(n) ? [(n >> 16) & 255, (n >> 8) & 255, n & 255] : [0, 0, 0];
    hexCache.set(hex, rgb);
    return rgb;
  }

  function rgbToHex(r, g, b) {
    const c = (v) => clamp(Math.round(v), 0, 255).toString(16).padStart(2, '0');
    return '#' + c(r) + c(g) + c(b);
  }

  function mixHex(a, b, t) {
    const A = hexToRgb(a), B = hexToRgb(b);
    return rgbToHex(A[0] + (B[0] - A[0]) * t, A[1] + (B[1] - A[1]) * t, A[2] + (B[2] - A[2]) * t);
  }

  // Admite #rgb, #rrggbb, #rrggbbaa, rgb() y rgba().
  function parseColor(c) {
    if (!c) return [0, 0, 0, 0];
    const s = String(c).trim();
    const m = s.match(/^rgba?\(([^)]+)\)$/i);
    if (m) {
      const p = m[1].split(',').map(v => parseFloat(v));
      return [clamp(p[0] || 0, 0, 255), clamp(p[1] || 0, 0, 255), clamp(p[2] || 0, 0, 255), p.length > 3 ? clamp(p[3], 0, 1) : 1];
    }
    if (s[0] === '#' && s.length === 9) {
      const [r, g, b] = hexToRgb(s.slice(0, 7));
      return [r, g, b, parseInt(s.slice(7, 9), 16) / 255];
    }
    const [r, g, b] = hexToRgb(s);
    return [r, g, b, 1];
  }

  function clamp(v, a, b) { return Math.max(a, Math.min(b, v)); }

  function seeded(key) {
    let h = 2166136261;
    const s = String(key);
    for (let i = 0; i < s.length; i++) {
      h ^= s.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return function () {
      h ^= h << 13; h ^= h >>> 17; h ^= h << 5;
      return ((h >>> 0) % 10000) / 10000;
    };
  }

  function getCfg(id) {
    const art = window.NeonArt && window.NeonArt.HERO_ART;
    return (art && (art[id] || art.goku)) || {
      name: id, aura: '#8ce8ff', aura2: '#ffffff', skin: '#f2c4a0', skinShade: '#c99472',
      hair: '#2b2f42', hairHi: '#5b6584', eye: '#3c5a80', outfit: '#34415e', outfitDark: '#1d263c',
      outfit2: '#e6ecf5', trim: '#ffd66b', hairStyle: 'messy', outfitStyle: 'uniform',
      accessory: 'none', weapon: 'fists', scars: []
    };
  }

  /* ---------- pixel buffer ---------- */
  function makeBuf(w, h) {
    const data = new Array(w * h).fill(null);
    const b = {
      w, h, data,
      clipX0: 0, clipX1: w - 1, clipY0: 0, clipY1: h - 1,
      set(x, y, c) {
        x = Math.round(x); y = Math.round(y);
        if (!c) return;
        if (x < b.clipX0 || x > b.clipX1 || y < b.clipY0 || y > b.clipY1) return;
        if (x < 0 || y < 0 || x >= w || y >= h) return;
        data[y * w + x] = c;
      },
      get(x, y) {
        if (x < 0 || y < 0 || x >= w || y >= h) return null;
        return data[y * w + x];
      },
      rect(x, y, ww, hh, c) {
        for (let j = 0; j < hh; j++) for (let i = 0; i < ww; i++) b.set(x + i, y + j, c);
      },
      ellipse(cx, cy, rx, ry, c) {
        const x0 = Math.floor(cx - rx), x1 = Math.ceil(cx + rx);
        const y0 = Math.floor(cy - ry), y1 = Math.ceil(cy + ry);
        for (let y = y0; y <= y1; y++) {
          for (let x = x0; x <= x1; x++) {
            const dx = (x + 0.5 - cx) / rx, dy = (y + 0.5 - cy) / ry;
            if (dx * dx + dy * dy <= 1) b.set(x, y, c);
          }
        }
      },
      poly(pts, c) {
        let minX = Infinity, maxX = -Infinity, minY = Infinity, maxY = -Infinity;
        for (const [x, y] of pts) {
          minX = Math.min(minX, x); maxX = Math.max(maxX, x);
          minY = Math.min(minY, y); maxY = Math.max(maxY, y);
        }
        const inside = (px, py) => {
          let hit = false;
          for (let i = 0, j = pts.length - 1; i < pts.length; j = i++) {
            const xi = pts[i][0], yi = pts[i][1], xj = pts[j][0], yj = pts[j][1];
            if (((yi > py) !== (yj > py)) && (px < (xj - xi) * (py - yi) / (yj - yi) + xi)) hit = !hit;
          }
          return hit;
        };
        for (let y = Math.floor(minY); y <= Math.ceil(maxY); y++) {
          for (let x = Math.floor(minX); x <= Math.ceil(maxX); x++) {
            if (inside(x + 0.5, y + 0.5)) b.set(x, y, c);
          }
        }
      },
      line(x1, y1, x2, y2, c, thick) {
        const t = thick || 1;
        let x = Math.round(x1), y = Math.round(y1);
        const dx = Math.abs(Math.round(x2) - x), dy = Math.abs(Math.round(y2) - y);
        const sx = x < Math.round(x2) ? 1 : -1, sy = y < Math.round(y2) ? 1 : -1;
        let err = dx - dy;
        let guard = 0;
        while (guard++ < 200) {
          b.rect(x, y, t, t, c);
          if (x === Math.round(x2) && y === Math.round(y2)) break;
          const e2 = 2 * err;
          if (e2 > -dy) { err -= dy; x += sx; }
          if (e2 < dx) { err += dx; y += sy; }
        }
      },
      clip(x0, x1, fn) {
        const s = [b.clipX0, b.clipX1, b.clipY0, b.clipY1];
        if (x0 != null) b.clipX0 = x0;
        if (x1 != null) b.clipX1 = x1;
        fn();
        [b.clipX0, b.clipX1, b.clipY0, b.clipY1] = s;
      }
    };
    return b;
  }

  /* Bordes suavizados: contorno teñido según el color vecino, luz de borde
     interior y un halo translúcido de 1 px que actúa como antialiasing. */
  function outlineBuffer(src, cfg, awakened) {
    const w = src.w, h = src.h;
    const out = src.data.slice();
    const demon = !!awakened && !!(cfg && cfg.divine);
    const rim = demon ? DEMON.aura2 : ((cfg && cfg.aura2) || '#ffffff');
    const shade = demon ? '#2b060c' : OUTLINE;

    // 1. Contorno teñido con el color medio de los vecinos (contorno más suave).
    for (let y = 0; y < h; y++) {
      for (let x = 0; x < w; x++) {
        const i = y * w + x;
        if (src.data[i]) continue;
        let r = 0, g = 0, b = 0, n = 0;
        const neigh = [[-1, 0], [1, 0], [0, -1], [0, 1]];
        for (const [dx, dy] of neigh) {
          const nx = x + dx, ny = y + dy;
          if (nx < 0 || ny < 0 || nx >= w || ny >= h) continue;
          const c = src.data[ny * w + nx];
          if (!c) continue;
          const rgb = parseColor(c);
          r += rgb[0]; g += rgb[1]; b += rgb[2]; n++;
        }
        if (n) out[i] = mixHex(shade, rgbToHex(r / n, g / n, b / n), demon ? 0.34 : 0.24);
      }
    }

    // 2. Luz de borde interior en la silueta (arriba/izquierda) para dar volumen.
    for (let y = 1; y < h; y++) {
      for (let x = 1; x < w; x++) {
        const i = y * w + x;
        const c = src.data[i];
        if (!c) continue;
        const topOpen = !src.data[i - w];
        const leftOpen = !src.data[i - 1];
        if (!(topOpen || leftOpen)) continue;
        const rgb = parseColor(c);
        if (rgb[3] < 0.5) continue;
        const edge = (topOpen && leftOpen) ? 0.2 : 0.12;
        out[i] = mixHex(c, rim, edge);
      }
    }

    // 3. Halo exterior translúcido (antialiasing) alrededor del contorno.
    const halo = new Array(w * h).fill(null);
    for (let y = 0; y < h; y++) {
      for (let x = 0; x < w; x++) {
        const i = y * w + x;
        if (out[i]) continue;
        let r = 0, g = 0, b = 0, n = 0, diag = 0;
        const neigh = [[-1, 0], [1, 0], [0, -1], [0, 1]];
        for (const [dx, dy] of neigh) {
          const nx = x + dx, ny = y + dy;
          if (nx < 0 || ny < 0 || nx >= w || ny >= h) continue;
          const c = out[ny * w + nx];
          if (!c) continue;
          const rgb = parseColor(c);
          r += rgb[0]; g += rgb[1]; b += rgb[2]; n++;
        }
        if (!n) {
          // esquinas: refuerzo sutil solo si hay dos diagonales
          for (const [dx, dy] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) {
            const nx = x + dx, ny = y + dy;
            if (nx < 0 || ny < 0 || nx >= w || ny >= h) continue;
            const c = out[ny * w + nx];
            if (!c) continue;
            const rgb = parseColor(c);
            r += rgb[0]; g += rgb[1]; b += rgb[2]; diag++;
          }
          if (diag < 2) continue;
        }
        const base = n ? rgbToHex(r / n, g / n, b / n) : rgbToHex(r / (diag || 1), g / (diag || 1), b / (diag || 1));
        const soft = mixHex(shade, base, demon ? 0.42 : 0.3);
        const rgb = parseColor(soft);
        const alpha = n ? Math.min(0.5, 0.24 + n * 0.08) : 0.16;
        halo[i] = `rgba(${rgb[0]},${rgb[1]},${rgb[2]},${alpha.toFixed(2)})`;
      }
    }
    for (let i = 0; i < out.length; i++) if (!out[i] && halo[i]) out[i] = halo[i];
    return out;
  }

  /* ---------- cabello posterior / silueta ---------- */
  function hairBack(p, cfg, awakened) {
    const h = cfg.hair, hi = cfg.hairHi, style = cfg.hairStyle;
    const sh = mixHex(h, '#000000', 0.28);
    switch (style) {
      case 'spiky':
        p.poly([[13, 9], [5, 6], [11, 12]], h);
        p.poly([[12, 13], [4, 14], [11, 18]], sh);
        p.poly([[13, 17], [7, 21], [14, 21]], h);
        break;
      case 'blondSpiky':
        p.poly([[13, 8], [5, 4], [11, 11]], h);
        p.poly([[12, 12], [3, 12], [10, 17]], h);
        p.poly([[13, 17], [6, 21], [14, 21]], sh);
        break;
      case 'whiteSpiky':
        p.poly([[14, 7], [10, 1], [17, 6]], h);
        p.poly([[18, 5], [21, 0], [23, 7]], h);
        p.poly([[13, 11], [5, 7], [11, 14]], h);
        p.poly([[12, 15], [5, 17], [12, 20]], sh);
        break;
      case 'burgundy':
        p.poly([[13, 7], [6, 4], [11, 11]], h);
        p.poly([[12, 12], [5, 13], [11, 18]], h);
        p.poly([[13, 18], [8, 22], [15, 21]], sh);
        break;
      case 'undercut':
        p.rect(11, 13, 3, 6, sh);
        break;
      case 'strawhat':
        p.poly([[13, 10], [6, 8], [11, 14]], h);
        p.poly([[12, 14], [6, 17], [13, 19]], sh);
        p.poly([[14, 18], [9, 22], [15, 22]], h);
        break;
      case 'buns':
        p.ellipse(10.5, 6, 4.2, 4.2, h);
        p.ellipse(9, 5, 1.6, 1.4, hi);
        p.rect(10, 10, 4, 8, h);
        p.rect(9, 16, 5, 4, sh);
        break;
      case 'silverSlick':
        p.poly([[13, 8], [7, 10], [10, 14], [12, 19], [16, 18], [16, 9]], h);
        p.rect(10, 12, 2, 1, hi);
        break;
      case 'longStraight':
      case 'iceLong':
      case 'divineLong':
      case 'pinkLong':
      case 'nezukoLong': {
        const len = style === 'nezukoLong' ? 47 : style === 'divineLong' ? 43 : style === 'iceLong' ? 42 : style === 'longStraight' ? 39 : 38;
        p.poly([[15, 6], [21, 7], [23, 18], [21, 28], [20, len - 5], [17, len + 1], [12, len - 2], [8, len - 9], [10, 25], [7, 17], [10, 9]], h);
        p.poly([[12, len - 10], [16, len - 4], [14, len - 1], [10, len - 7]], sh);
        p.rect(9, 15, 2, len - 24, hi);
        p.rect(13, 19, 1, len - 30, hi);
        if (style === 'divineLong') {
          const trimC = awakened ? DEMON.trim : cfg.trim;
          p.rect(8, len - 9, 2, 8, trimC);
          p.rect(18, len - 11, 2, 8, trimC);
          p.rect(11, len - 2, 3, 1, awakened ? DEMON.wingHi : cfg.aura2);
          p.rect(6, 22, 1, 3, awakened ? DEMON.aura : cfg.aura2);
          if (awakened) {
            // mechones teñidos de carmesí en la forma demoníaca
            p.rect(9, len - 20, 1, 10, DEMON.hairTipDark);
            p.rect(13, len - 17, 1, 8, DEMON.hairTip);
            p.rect(16, len - 14, 1, 5, DEMON.wingShade);
            p.rect(11, len - 4, 2, 1, '#ffe0c2');
          }
        } else if (style === 'iceLong') {
          p.rect(8, len - 8, 2, 7, cfg.trim);
          p.rect(17, len - 9, 2, 6, cfg.trim);
          p.rect(12, len - 2, 4, 1, '#e8fbff');
          p.rect(7, 27, 1, 2, cfg.aura2);
        } else if (style === 'nezukoLong') {
          p.rect(9, len - 9, 3, 8, cfg.trim);
          p.rect(15, len - 7, 2, 6, mixHex(cfg.trim, cfg.aura, 0.5));
          p.rect(10, len - 1, 4, 1, cfg.hairHi);
        } else if (style === 'pinkLong') {
          p.rect(8, len - 6, 2, 5, cfg.trim);
          p.rect(16, len - 7, 2, 5, cfg.trim);
        } else {
          p.rect(8, len - 5, 2, 4, cfg.trim);
          p.rect(16, len - 6, 2, 5, cfg.trim);
        }
        break;
      }
      case 'blackBob':
        p.poly([[13, 7], [9, 10], [7, 17], [9, 24], [15, 26], [19, 22], [19, 11]], h);
        p.rect(9, 12, 2, 9, hi);
        break;
      case 'ponytail':
        p.poly([[12, 5], [15, 8], [12, 15], [8, 19], [6, 28], [8, 37], [5, 39], [2, 33], [2, 23], [6, 14], [9, 8]], h);
        p.poly([[5, 24], [7, 21], [7, 31], [5, 35]], sh);
        p.rect(7, 15, 2, 9, hi);
        p.rect(10, 6, 4, 3, cfg.outfit2);
        p.rect(11, 6, 2, 1, cfg.trim);
        break;
      case 'twintails':
        p.poly([[13, 6], [16, 10], [12, 18], [8, 23], [6, 33], [3, 37], [2, 30], [5, 21], [8, 12]], h);
        p.poly([[11, 13], [13, 18], [10, 27], [7, 38], [4, 43], [2, 39], [2, 32], [5, 24], [8, 17]], h);
        p.poly([[4, 26], [6, 23], [6, 33], [4, 36]], hi);
        p.poly([[3, 34], [5, 29], [5, 38], [3, 40]], hi);
        p.rect(9, 8, 4, 3, cfg.outfit2);
        p.rect(8, 15, 4, 3, cfg.outfit2);
        p.rect(10, 8, 2, 1, cfg.trim);
        p.rect(9, 15, 2, 1, cfg.trim);
        break;
      case 'curly': {
        const blobs = [[12, 6, 5.5, 5.5], [8, 11, 5.5, 5.5], [11, 17, 5, 5], [7, 20, 4, 4], [16, 5, 4, 4], [15, 11, 4, 4], [9, 25, 3.5, 3.5]];
        for (const [cx, cy, rx, ry] of blobs) p.ellipse(cx, cy, rx, ry, h);
        p.rect(9, 6, 2, 2, hi); p.rect(6, 12, 2, 2, hi); p.rect(12, 16, 2, 1, hi); p.rect(14, 4, 2, 1, hi);
        break;
      }
      case 'messy':
        p.poly([[13, 8], [5, 5], [11, 12]], h);
        p.poly([[12, 12], [3, 13], [10, 18]], sh);
        p.poly([[13, 17], [5, 21], [14, 21]], h);
        p.poly([[14, 21], [10, 25], [16, 23]], sh);
        break;
      default:
        p.poly([[13, 8], [6, 6], [11, 13]], h);
        p.poly([[12, 14], [6, 17], [13, 19]], sh);
    }
  }

  /* ---------- piernas y botas ---------- */
  function drawLegs(p, cfg, id, awakened) {
    const style = cfg.outfitStyle;
    const bare = style === 'dress' || style === 'battleDress' || style === 'mage' || style === 'kimono';
    const luffy = id === 'luffy';
    const leg = luffy ? cfg.outfit2 : (bare ? cfg.skin : (awakened && style === 'divineArmor' ? '#4d0a17' : cfg.outfitDark));
    const legShade = luffy ? mixHex(cfg.outfit2, '#000000', 0.28) : (bare ? cfg.skinShade : mixHex(leg, '#000000', 0.25));
    let boot = style === 'heroSuit' ? cfg.trim : (style === 'divineArmor' ? (awakened ? '#8a1423' : '#e8c879') : '#1a1e2c');
    if (luffy) boot = '#b8874c';
    if (style === 'iceCoat') boot = '#bfe8f7';
    if (style === 'mage') boot = cfg.outfit2;
    const bootDark = mixHex(boot, '#000000', 0.35);
    const bootHi = mixHex(boot, '#ffffff', 0.28);
    const shoeStyle = luffy || bare || style === 'mage';
    if (luffy) {
      // pantalón corto azul y sandalias
      p.rect(18, 37, 5, 5, legShade);
      p.rect(18, 37, 3, 4, leg);
      p.rect(24, 37, 5, 5, leg);
      p.rect(25, 37, 3, 4, leg);
      p.rect(18, 42, 4, 5, cfg.skinShade);
      p.rect(19, 42, 2, 5, cfg.skin);
      p.rect(24, 42, 4, 5, cfg.skin);
      p.rect(25, 42, 2, 5, cfg.skinShade);
      p.rect(17, 48, 6, 2, boot); p.rect(24, 48, 8, 2, boot);
      p.rect(17, 47, 6, 1, bootHi); p.rect(24, 47, 8, 1, bootHi);
      p.rect(22, 46, 1, 4, bootDark);
      return;
    }
    // pierna trasera
    p.rect(18, 37, 5, 9, legShade);
    p.rect(19, 38, 3, 7, leg);
    // pierna delantera
    p.rect(24, 37, 5, 9, leg);
    p.rect(24, 37, 1, 9, legShade);
    p.rect(26, 38, 2, 6, mixHex(leg, '#ffffff', 0.12));
    // botas
    p.rect(17, 46, 7, 4, bootDark);
    p.rect(17, 45, 6, 4, boot);
    p.rect(18, 45, 3, 1, bootHi);
    p.rect(24, 46, 9, 4, bootDark);
    p.rect(24, 45, 8, 4, boot);
    p.rect(25, 45, 4, 1, bootHi);
    if (style === 'ninja' || style === 'divineArmor') {
      const stripe = awakened ? '#ff8a6a' : cfg.trim;
      p.rect(19, 44, 4, 2, stripe);
      p.rect(25, 44, 4, 2, stripe);
    }
    if (style === 'kimono' || style === 'mage') {
      p.rect(25, 45, 2, 1, cfg.trim);
      p.rect(18, 45, 2, 1, cfg.trim);
    }
    if (style === 'suit') {
      p.rect(25, 47, 2, 1, bootHi);
      p.rect(31, 47, 1, 1, bootHi);
    }
    if (!shoeStyle && style === 'heroSuit') {
      p.rect(28, 46, 4, 1, cfg.aura);
    }
  }

  /* ---------- torso y ropa ---------- */
  function drawTorso(p, cfg, awakened, id) {
    const o = cfg.outfit, od = cfg.outfitDark, o2 = cfg.outfit2, tr = cfg.trim, aura = cfg.aura;
    const style = cfg.outfitStyle;

    // cuello
    p.rect(21, 24, 6, 3, cfg.skinShade);
    p.rect(22, 24, 4, 2, cfg.skin);
    // brazo lejano insinuado
    p.rect(15, 28, 4, 9, od);
    p.rect(15, 28, 1, 8, mixHex(od, '#000000', 0.2));
    p.rect(15, 36, 3, 3, cfg.skinShade);

    // base del torso
    p.rect(18, 26, 12, 12, o);
    p.rect(17, 27, 2, 10, od);
    p.rect(18, 37, 12, 1, od);
    p.rect(27, 28, 2, 8, mixHex(o, '#ffffff', 0.12));

    if (style === 'gi') {
      p.rect(19, 26, 2, 5, o2);
      p.rect(26, 26, 2, 5, o2);
      p.poly([[22, 27], [26, 27], [24, 33]], o2);
      p.rect(18, 33, 12, 3, o2);
      p.rect(18, 34, 12, 1, mixHex(o2, '#ffffff', 0.25));
      p.rect(23, 34, 3, 2, tr);
    } else if (style === 'jacket') {
      p.rect(18, 27, 3, 5, o2);
      p.rect(27, 27, 2, 5, o2);
      p.rect(21, 26, 6, 2, od);
      p.rect(22, 26, 4, 1, o2);
      p.rect(24, 28, 1, 9, od);
      p.rect(18, 35, 12, 2, o2);
      p.rect(23, 35, 3, 2, tr);
    } else if (style === 'uniform') {
      p.rect(21, 26, 7, 3, od);
      p.rect(22, 26, 5, 1, tr);
      p.rect(25, 29, 1, 8, od);
      p.rect(26, 30, 1, 1, tr); p.rect(26, 32, 1, 1, tr); p.rect(26, 34, 1, 1, tr);
      p.rect(18, 35, 12, 2, od);
      p.rect(23, 35, 3, 2, tr);
    } else if (style === 'haori') {
      const hc = o2, hd = cfg.haoriDark || od;
      p.rect(17, 26, 5, 12, hc);
      p.rect(27, 26, 3, 12, hc);
      p.rect(22, 26, 5, 12, o);
      p.rect(21, 26, 7, 2, tr);
      p.rect(24, 29, 2, 7, od);
      p.rect(18, 36, 11, 2, od);
      if (id === 'tanjiro') {
        for (let yy = 27; yy < 37; yy += 4) {
          for (let xx = 17; xx < 22; xx += 2) {
            if (((xx - 17) / 2 + Math.floor((yy - 27) / 4)) % 2 === 0) p.rect(xx, yy, 2, 2, hd);
          }
        }
        p.rect(27, 29, 2, 2, hd); p.rect(28, 33, 2, 2, hd);
      } else if (id === 'zenitsu') {
        p.rect(18, 28, 2, 2, tr); p.rect(19, 32, 2, 2, tr); p.rect(28, 30, 1, 1, '#fff3d0'); p.rect(28, 34, 1, 2, '#fff3d0');
      } else if (id === 'kanao') {
        p.rect(18, 29, 2, 2, cfg.trim); p.rect(20, 33, 2, 2, '#ff9ecb'); p.rect(28, 31, 2, 2, '#ff9ecb'); p.rect(28, 35, 1, 1, cfg.trim);
      }
    } else if (style === 'survey') {
      p.rect(21, 26, 7, 2, '#f0efe8');
      p.rect(19, 28, 2, 8, od); p.rect(27, 28, 2, 8, od);
      p.rect(21, 30, 2, 3, '#f0efe8'); p.rect(26, 30, 2, 3, '#f0efe8');
      p.rect(18, 34, 12, 2, od);
      p.rect(22, 34, 4, 2, tr);
      p.rect(20, 29, 1, 5, mixHex(o, '#ffffff', 0.25));
    } else if (style === 'vest') {
      p.rect(18, 26, 4, 12, o);
      p.rect(27, 26, 2, 10, o);
      p.rect(22, 26, 5, 10, cfg.skin);
      p.rect(22, 26, 1, 10, cfg.skinShade);
      p.rect(23, 28, 4, 1, cfg.skinShade);
      p.rect(24, 31, 3, 1, cfg.skinShade);
      p.rect(24, 34, 3, 1, cfg.skinShade);
      p.rect(18, 35, 11, 2, o2);
      if (id === 'luffy') {
        p.rect(18, 34, 12, 3, tr);
        p.rect(24, 35, 2, 1, mixHex(tr, '#000000', 0.25));
      } else if (id === 'inosuke') {
        p.rect(17, 26, 2, 11, '#e8dcc0'); p.rect(27, 26, 2, 11, '#e8dcc0');
        p.rect(18, 36, 12, 2, '#c9b58e');
        p.rect(21, 27, 1, 7, cfg.skinShade);
      } else if (id === 'usopp') {
        p.rect(20, 27, 2, 9, o2); p.rect(26, 27, 2, 9, o2);
        p.rect(23, 27, 4, 4, o);
        p.rect(24, 31, 2, 2, tr);
      }
    } else if (style === 'dress') {
      p.rect(18, 26, 12, 9, o);
      p.rect(21, 26, 7, 1, tr);
      p.rect(19, 27, 2, 7, od);
      p.rect(23, 34, 3, 4, tr); p.rect(22, 34, 5, 1, tr);
      p.poly([[17, 34], [30, 34], [34, 44], [13, 44]], o);
      p.rect(16, 41, 16, 1, od);
      p.rect(13, 43, 22, 1, tr);
      if (id === 'anya') {
        p.rect(20, 36, 8, 6, o2);
        p.rect(23, 35, 2, 7, tr);
        p.rect(13, 44, 22, 1, '#f4e9df');
      } else {
        p.rect(18, 38, 2, 4, tr); p.rect(28, 39, 2, 3, tr);
      }
    } else if (style === 'coat') {
      p.poly([[18, 27], [22, 27], [19, 46], [10, 48], [8, 43], [13, 35], [16, 29]], od);
      p.poly([[18, 28], [20, 29], [16, 44], [11, 45], [14, 36]], o);
      p.rect(11, 45, 7, 1, tr);
      p.rect(18, 26, 12, 12, o);
      p.rect(22, 27, 5, 8, o2);
      p.rect(24, 28, 2, 7, od);
      p.rect(18, 26, 3, 12, od);
      p.rect(27, 27, 1, 9, tr);
      p.rect(18, 34, 12, 2, od);
      p.rect(24, 34, 2, 2, tr);
      p.rect(20, 29, 2, 1, tr);
    } else if (style === 'iceCoat') {
      p.poly([[18, 27], [22, 27], [20, 47], [11, 49], [7, 44], [13, 35]], od);
      p.poly([[18, 29], [20, 30], [17, 45], [11, 46], [13, 38]], o);
      p.rect(11, 46, 7, 1, tr);
      p.rect(18, 26, 12, 12, o);
      p.rect(22, 27, 5, 8, o2);
      p.rect(27, 27, 1, 10, tr);
      p.rect(18, 26, 3, 6, od);
      p.rect(18, 34, 12, 2, tr);
      p.rect(24, 34, 2, 2, cfg.aura2);
      p.rect(23, 30, 1, 3, tr); p.rect(22, 31, 3, 1, tr);
      p.rect(20, 38, 2, 1, tr); p.rect(15, 42, 2, 2, tr);
    } else if (style === 'divineArmor') {
      // Forma base: armadura celestial dorada. Forma despierta: armadura demoníaca carmesí.
      const gold = awakened ? DEMON.armor : '#f4dc9a';
      const dark = awakened ? DEMON.armorDark : '#9c6f27';
      const core = awakened ? DEMON.gem : aura;
      p.rect(20, 27, 9, 8, awakened ? '#7a1120' : '#f9e9b6');
      p.rect(22, 28, 6, 6, gold);
      p.rect(24, 29, 3, 4, core);
      p.rect(25, 30, 1, 2, awakened ? '#ffe0b0' : '#8a4a20');
      p.rect(18, 27, 2, 9, awakened ? '#2a0710' : od);
      p.rect(19, 25, 3, 4, gold);
      p.rect(28, 26, 2, 4, gold);
      p.rect(18, 35, 12, 2, gold);
      p.rect(24, 35, 2, 2, dark);
      p.rect(17, 38, 5, 5, gold);
      p.rect(23, 38, 5, 5, gold);
      p.rect(29, 38, 3, 4, gold);
      p.rect(18, 40, 3, 1, dark);
      p.rect(24, 40, 3, 1, dark);
      p.rect(17, 42, 5, 1, dark);
      p.rect(23, 42, 5, 1, dark);
      p.rect(29, 41, 3, 1, dark);
      if (awakened) {
        p.rect(20, 28, 1, 2, DEMON.armorLight);
        p.rect(27, 36, 2, 1, '#ffb347');
        p.rect(19, 39, 2, 1, DEMON.gem);
        p.rect(29, 25, 2, 2, '#ff8a6a');
        p.rect(17, 24, 2, 2, '#ff8a6a');
        p.rect(22, 26, 2, 1, '#ffd2b8');
      }
    } else if (style === 'scarf') {
      p.rect(21, 26, 7, 2, '#f0efe8');
      p.rect(19, 28, 2, 9, od); p.rect(27, 28, 2, 8, od);
      p.rect(18, 34, 12, 2, od);
      p.rect(23, 34, 2, 2, tr);
      p.rect(21, 30, 2, 3, tr);
      p.rect(26, 30, 2, 3, tr);
    } else if (style === 'hoodie') {
      p.rect(18, 26, 12, 12, o);
      p.rect(16, 25, 7, 3, od);
      p.rect(21, 26, 7, 2, od);
      p.rect(23, 29, 5, 2, o2);
      p.rect(22, 29, 1, 9, o2);
      p.rect(26, 29, 1, 9, o2);
      p.rect(18, 36, 12, 2, od);
      p.rect(24, 35, 2, 2, tr);
      p.rect(27, 27, 2, 2, tr);
    } else if (style === 'ninja') {
      p.rect(18, 26, 12, 11, o);
      p.rect(22, 26, 6, 2, o2);
      p.rect(27, 27, 2, 9, o2);
      p.rect(18, 31, 12, 3, o2);
      p.rect(23, 31, 3, 3, tr);
      p.rect(18, 35, 12, 2, od);
      p.poly([[17, 36], [30, 36], [29, 41], [25, 39], [23, 42], [20, 39], [17, 41]], od);
      p.rect(21, 37, 5, 3, o);
      p.rect(20, 28, 2, 1, tr);
    } else if (style === 'kimono') {
      p.rect(18, 26, 12, 11, o);
      p.poly([[21, 26], [24, 26], [29, 33], [27, 35], [21, 29]], o2);
      p.poly([[27, 26], [29, 26], [24, 35], [22, 34], [26, 29]], od);
      p.rect(18, 32, 12, 4, od);
      p.rect(18, 34, 12, 1, tr);
      p.rect(24, 31, 2, 5, tr);
      p.poly([[17, 36], [30, 36], [33, 44], [14, 44]], o);
      p.rect(14, 43, 19, 1, od);
      p.rect(24, 36, 1, 8, od);
      if (id === 'kitsune') {
        p.rect(18, 38, 2, 2, o2); p.rect(28, 39, 2, 2, o2); p.rect(21, 40, 1, 2, tr); p.rect(26, 37, 1, 2, tr);
      } else if (id === 'nezuko') {
        p.rect(19, 38, 2, 2, tr); p.rect(27, 40, 2, 2, tr); p.rect(22, 41, 1, 1, cfg.aura);
      } else {
        p.rect(18, 38, 2, 2, tr); p.rect(27, 37, 1, 3, o2);
      }
    } else if (style === 'armor') {
      p.rect(18, 26, 12, 12, o);
      p.rect(18, 27, 2, 10, od);
      p.rect(20, 27, 9, 7, o2);
      p.rect(22, 28, 6, 2, tr);
      p.rect(24, 29, 3, 4, tr);
      p.rect(25, 30, 1, 2, aura);
      p.rect(27, 27, 2, 9, tr);
      p.rect(18, 34, 12, 2, od);
      p.rect(24, 34, 2, 2, tr);
      p.rect(16, 25, 5, 4, o2);
      p.rect(17, 26, 3, 1, tr);
      p.rect(28, 26, 3, 4, tr);
      p.rect(16, 37, 5, 6, o2);
      p.rect(22, 37, 5, 7, o2);
      p.rect(28, 37, 3, 5, o2);
      p.rect(16, 42, 5, 1, tr);
      p.rect(22, 43, 5, 1, tr);
      p.rect(28, 41, 3, 1, tr);
      p.rect(18, 38, 1, 4, tr);
      p.rect(24, 38, 1, 5, tr);
    } else if (style === 'robe') {
      p.rect(18, 26, 12, 12, o);
      p.rect(18, 27, 2, 10, od);
      if (id === 'zoro') {
        p.rect(22, 26, 6, 7, cfg.skin);
        p.rect(22, 26, 1, 7, cfg.skinShade);
        p.rect(24, 29, 3, 1, cfg.skinShade);
        p.rect(21, 26, 2, 8, o);
        p.rect(28, 26, 2, 8, o);
        p.rect(18, 33, 12, 4, o2);
        p.rect(18, 35, 12, 1, tr);
        p.rect(24, 33, 2, 4, tr);
      } else {
        p.poly([[21, 26], [25, 26], [28, 33], [26, 35], [20, 28]], o2);
        p.rect(21, 26, 7, 2, o2);
        p.rect(18, 34, 12, 2, o2);
        p.rect(24, 34, 2, 2, tr);
      }
      p.poly([[17, 36], [30, 36], [32, 43], [16, 43]], o);
      p.rect(16, 42, 17, 1, od);
      p.rect(23, 37, 1, 6, od);
    } else if (style === 'suit') {
      p.poly([[22, 26], [26, 26], [25, 33], [23, 33]], '#f1f4f8');
      p.rect(24, 27, 1, 6, tr);
      p.rect(21, 26, 2, 2, od);
      p.rect(27, 26, 2, 2, od);
      p.rect(18, 34, 12, 2, od);
      p.rect(24, 34, 2, 2, tr);
      p.rect(20, 29, 1, 1, tr);
    } else if (style === 'heroSuit') {
      p.rect(20, 27, 9, 7, o2);
      p.rect(22, 28, 6, 2, tr);
      p.rect(24, 30, 3, 3, tr);
      p.rect(25, 31, 1, 1, aura);
      p.rect(18, 34, 12, 2, od);
      p.rect(24, 34, 2, 2, tr);
      if (id === 'shoto') {
        p.rect(20, 27, 4, 7, cfg.hair2 || '#c93f3f');
        p.rect(20, 28, 2, 2, tr);
      } else if (id === 'deku') {
        p.rect(26, 27, 3, 7, o2);
        p.rect(20, 30, 5, 1, tr);
      } else if (id === 'bakugo') {
        p.poly([[21, 27], [28, 35], [27, 37], [20, 29]], od);
        p.rect(21, 27, 4, 1, tr);
      } else if (id === 'momo') {
        p.rect(18, 35, 12, 2, tr);
        p.rect(20, 26, 2, 5, o2); p.rect(27, 26, 2, 5, o2);
      } else if (id === 'ochaco') {
        p.rect(19, 30, 2, 2, tr); p.rect(26, 30, 2, 2, tr);
        p.rect(18, 35, 12, 2, tr);
      }
    } else if (style === 'mage') {
      p.rect(22, 26, 6, 2, o2);
      p.rect(23, 28, 4, 2, tr);
      p.rect(24, 28, 2, 2, cfg.aura2);
      p.rect(18, 33, 12, 2, tr);
      p.rect(24, 33, 2, 3, aura);
      p.poly([[17, 35], [30, 35], [35, 45], [11, 45]], o);
      p.rect(11, 44, 25, 1, tr);
      p.rect(16, 39, 1, 5, od); p.rect(27, 38, 1, 6, od);
      p.rect(18, 38, 1, 1, aura); p.rect(25, 41, 1, 1, cfg.aura2); p.rect(30, 37, 1, 1, tr);
    } else if (style === 'battleDress') {
      p.rect(18, 26, 12, 9, o);
      p.rect(21, 26, 7, 1, tr);
      p.rect(19, 27, 2, 6, od);
      p.rect(23, 27, 4, 3, o2);
      p.rect(24, 28, 2, 1, tr);
      p.rect(18, 32, 12, 2, o2);
      p.rect(24, 32, 2, 2, tr);
      p.poly([[17, 34], [30, 34], [35, 43], [12, 43]], o);
      p.poly([[17, 35], [30, 35], [32, 40], [15, 40]], o2);
      p.rect(12, 42, 23, 1, tr);
      p.rect(16, 39, 19, 1, od);
      p.rect(23, 35, 2, 7, tr);
    } else {
      p.rect(18, 34, 12, 2, od);
      p.rect(23, 34, 3, 2, tr);
    }
  }

  function drawArm(p, cfg, awakened) {
    const o = cfg.outfit, od = cfg.outfitDark, o2 = cfg.outfit2, tr = cfg.trim;
    const style = cfg.outfitStyle;
    const skinArm = style === 'vest' && cfg.name !== 'Usopp';
    const armC = skinArm ? cfg.skin : o;
    const armD = skinArm ? cfg.skinShade : od;
    // brazo superior y antebrazo
    p.rect(24, 28, 4, 6, armC);
    p.rect(24, 28, 1, 6, armD);
    p.rect(26, 32, 5, 4, armC);
    p.rect(26, 35, 5, 1, armD);
    if (style === 'ninja' || style === 'hoodie') {
      p.rect(27, 32, 4, 3, o2);
      p.rect(28, 33, 2, 1, tr);
    } else if (style === 'suit') {
      p.rect(28, 34, 3, 2, '#f1f4f8');
    } else if (style === 'gi') {
      p.rect(27, 33, 4, 2, o2);
    } else if (style === 'armor' || style === 'heroSuit' || style === 'divineArmor') {
      const metal = style === 'divineArmor'
        ? (awakened ? DEMON.armorMid : (cfg.divine && cfg.name === 'Samil' ? '#ffe6a3' : tr))
        : (style === 'heroSuit' ? o2 : tr);
      p.rect(26, 32, 5, 3, metal);
      p.rect(27, 33, 2, 1, awakened ? '#ffd0b5' : cfg.aura);
    } else if (style === 'haori' || style === 'kimono' || style === 'robe' || style === 'mage') {
      p.rect(26, 32, 5, 3, o2);
    } else if (style === 'battleDress' || style === 'dress') {
      if (cfg.accessory === 'none') p.rect(27, 33, 4, 2, tr);
    }
    // mano
    const glove = style === 'heroSuit' ? tr : (style === 'divineArmor' ? (awakened ? '#d93a3a' : '#ffe6a3') : (style === 'ninja' || style === 'hoodie' ? o2 : cfg.skin));
    const gloveShade = style === 'heroSuit' || style === 'divineArmor' ? mixHex(glove, '#000000', 0.22) : cfg.skinShade;
    p.rect(29, 35, 4, 4, glove);
    p.rect(29, 38, 4, 1, gloveShade);
    p.rect(32, 36, 1, 2, gloveShade);
  }

  /* ---------- identidad visible por personaje ---------- */
  function redesignSignature(id) {
    const signatures = {
      goku: 'crest', naruto: 'headband-knot', gojo: 'nimbus-slit', tanjiro: 'scar-stripe', levi: 'precision-cut',
      nubesita: 'cloud-crown', aurelin: 'dawn-sword', serenea: 'storm-voice', lumina: 'mist-veil', cielor: 'altitude-crest', zephira: 'west-ribbon',
      luffy: 'straw-crown', anya: 'rose-buns', zero: 'void-slit', yuki: 'ice-fringe', samil: 'halo-crown',
      mikasa: 'scarf-guard', killua: 'lightning-cut', sakura: 'petal-clip', nezuko: 'bamboo-guard', astraea: 'sun-crown',
      ichigo: 'split-lock', erza: 'red-plate', kitsune: 'fox-mask', zoro: 'bandana-v', sanji: 'smoke-wave',
      hinata: 'lavender-fan', inosuke: 'boar-fang', zenitsu: 'gold-fang', yuji: 'pink-seam', megumi: 'shadow-part',
      nobara: 'nail-arc', broly: 'power-spike', toji: 'hunter-scar', kakashi: 'leaf-mask', allmight: 'symbol-crest',
      tanjiro2: 'checkered-soul', shoto: 'split-twin', bakugo: 'grenade-spike', denji: 'chain-heart', makima: 'control-braid',
      power: 'blood-bangs', kyojuro: 'sun-braid', rengoku: 'sun-braid', deku: 'green-freckles',
      ter: 'gentle-wings', micael: 'solar-shield', uriel: 'sun-blade', gabriela: 'wind-ribbon', rafaela: 'hope-veil',
      cael: 'ice-comet', belzeth: 'abyss-crown', lilith: 'violet-curl', asmodeo: 'ember-horns', mammon: 'gold-crown', onyx: 'night-blade',
      nocthys: 'eclipse-veil', aurelia: 'golden-diadem', scarlet: 'scarlet-tassel', nyx: 'void-buns'
    };
    return signatures[id] || 'legacy';
  }

  function drawIdentityMarks(p, cfg, id, awakened) {
    const sig = redesignSignature(id);
    const demon = !!awakened && !!cfg.divine;
    const accent = demon ? DEMON.trim : cfg.trim;
    const glow = demon ? DEMON.aura : cfg.aura;
    const dark = mixHex(cfg.outfitDark, '#000000', 0.18);

    // Siluetas exclusivas y cortes propios: una firma visible sin añadir bocas.
    if (sig === 'solar-shield') {
      // Micael: escudo de hombro, cruz luminosa y filo de armadura celeste.
      p.poly([[14, 24], [19, 21], [23, 24], [21, 30], [16, 31], [12, 28]], cfg.outfitDark);
      p.poly([[16, 25], [19, 23], [21, 25], [20, 28], [16, 29], [14, 27]], cfg.outfit2);
      p.rect(18, 24, 2, 5, accent); p.rect(16, 26, 6, 2, accent);
      p.rect(29, 27, 3, 8, cfg.outfitDark); p.rect(30, 29, 1, 4, glow);
      p.rect(20, 31, 8, 2, cfg.trim);
    } else if (sig === 'sun-blade') {
      p.poly([[16, 7], [18, 1], [20, 8]], accent); p.rect(13, 24, 2, 3, glow);
    } else if (sig === 'wind-ribbon') {
      p.poly([[9, 16], [4, 18], [8, 21], [13, 20]], cfg.aura2); p.rect(7, 19, 7, 1, accent);
    } else if (sig === 'hope-veil') {
      p.poly([[14, 8], [8, 20], [12, 26], [14, 16]], cfg.hairHi); p.poly([[31, 8], [35, 20], [32, 26], [30, 16]], cfg.hairHi);
    } else if (sig === 'ice-comet') {
      p.rect(30, 6, 1, 8, cfg.aura2); p.rect(28, 8, 5, 1, cfg.aura2); p.rect(31, 5, 2, 2, accent);
    } else if (sig === 'abyss-crown') {
      p.poly([[20, 7], [18, 1], [23, 5]], dark); p.poly([[27, 7], [30, 1], [29, 8]], dark); p.rect(21, 3, 1, 3, accent);
    } else if (sig === 'violet-curl') {
      p.ellipse(13, 8, 4, 3, cfg.hairHi); p.ellipse(31, 8, 4, 3, cfg.hairHi); p.rect(12, 11, 2, 9, cfg.hair);
    } else if (sig === 'ember-horns') {
      p.poly([[19, 8], [15, 2], [21, 6]], accent); p.poly([[27, 8], [31, 2], [29, 6]], accent);
      p.rect(17, 4, 2, 2, glow); p.rect(29, 4, 2, 2, glow);
    } else if (sig === 'gold-crown') {
      p.poly([[18, 8], [19, 3], [22, 7], [24, 2], [27, 7], [30, 3], [29, 9]], accent);
      p.rect(20, 7, 8, 2, cfg.outfit2);
    } else if (sig === 'night-blade') {
      p.poly([[31, 7], [35, 2], [34, 12]], dark); p.rect(32, 10, 1, 8, accent); p.rect(10, 23, 4, 2, cfg.outfitDark);
    } else if (sig === 'eclipse-veil') {
      p.poly([[12, 7], [8, 14], [13, 24], [16, 15]], cfg.hair); p.rect(14, 8, 2, 12, cfg.hairHi);
      p.ellipse(31, 20, 5, 2, cfg.aura2); p.rect(30, 19, 3, 1, accent);
    } else if (sig === 'golden-diadem') {
      p.poly([[18, 8], [20, 3], [23, 7], [24, 1], [27, 7], [30, 3], [29, 9]], accent);
      p.rect(20, 7, 8, 1, cfg.aura2); p.poly([[15, 26], [19, 23], [21, 27], [17, 30]], cfg.outfit2);
    } else if (sig === 'scarlet-tassel') {
      p.poly([[31, 9], [35, 8], [39, 13], [34, 15]], cfg.hairHi); p.rect(34, 14, 2, 8, accent);
      p.rect(32, 21, 4, 2, cfg.hair); p.rect(16, 24, 1, 7, glow);
    } else if (sig === 'void-buns') {
      p.ellipse(14, 7, 5, 4, cfg.hair); p.ellipse(34, 7, 5, 4, cfg.hair);
      p.ellipse(13, 7, 2, 2, cfg.hairHi); p.ellipse(35, 7, 2, 2, cfg.hairHi);
      p.rect(22, 11, 4, 1, cfg.aura2); p.rect(29, 24, 3, 7, cfg.outfitDark);
    } else if (sig === 'gentle-wings') {
      // Ter: pares de alas-curvas pequeñas, suaves y centradas en su capa de sanador.
      p.poly([[14, 9], [8, 7], [4, 13], [10, 16], [14, 14]], cfg.aura2);
      p.poly([[30, 9], [36, 7], [40, 13], [34, 16], [30, 14]], cfg.aura2);
      p.poly([[11, 13], [6, 15], [10, 20]], accent); p.poly([[33, 13], [38, 15], [34, 20]], accent);
      p.rect(17, 26, 12, 2, mixHex(cfg.outfit, accent, 0.18));
    } else if (sig === 'halo-crown') {
      // Samil: halo de corona con puntas angulares y gemas en los extremos.
      p.rect(16, 4, 16, 2, accent); p.poly([[17, 4], [18, 1], [20, 4]], cfg.aura2);
      p.poly([[22, 4], [24, 0], [26, 4]], cfg.aura2); p.poly([[28, 4], [30, 1], [31, 4]], cfg.aura2);
      p.rect(18, 5, 2, 2, glow); p.rect(28, 5, 2, 2, glow); p.rect(23, 5, 2, 1, accent);
    } else {
      // Marcado angular genérico que cambia silueta y volumen por personaje.
      const seed = [...String(id)].reduce((n, ch) => n + ch.charCodeAt(0), 0);
      const side = seed % 2 ? 11 : 30;
      p.rect(side, 8 + (seed % 5), 3, 2, mixHex(accent, cfg.hair, 0.35));
    }

    // Pechera y hombros con geometría propia, sin alterar los límites de animación.
    p.rect(16, 27, 2, 7, dark);
    p.rect(30, 27, 2, 7, mixHex(cfg.outfit, '#ffffff', 0.14));
    p.poly([[20, 27], [24, 29], [28, 27], [27, 31], [21, 31]], mixHex(cfg.outfit, accent, 0.28));
    p.rect(22, 32, 4, 1, accent);
  }

  /* ---------- cabeza y rostro ---------- */
  function drawHead(p, cfg, id, awakened) {
    const demon = !!awakened && !!cfg.divine;
    const skin = cfg.skin, shade = cfg.skinShade;
    // cráneo y perfil
    p.rect(17, 9, 14, 3, skin);
    p.rect(14, 12, 18, 8, skin);
    p.rect(31, 16, 2, 4, skin);
    p.rect(33, 18, 1, 2, skin); // nariz
    p.rect(16, 20, 15, 3, skin);
    p.rect(18, 23, 11, 2, skin);
    p.rect(20, 25, 8, 1, skin);
    p.rect(32, 20, 1, 1, shade);
    // sombra de mandíbula y oreja
    p.rect(17, 24, 3, 1, shade);
    p.rect(19, 23, 9, 1, mixHex(skin, shade, 0.45));
    p.rect(14, 16, 2, 4, shade);
    p.rect(15, 17, 1, 2, skin);
    // mejilla cálida
    p.rect(23, 20, 2, 1, mixHex(skin, '#ef8c8c', 0.35));
    p.rect(29, 20, 1, 1, mixHex(skin, '#ef8c8c', 0.3));

    const covered = cfg.accessory === 'blindfold' || cfg.accessory === 'boarMask';
    if (!covered) {
      const angry = ['zoro', 'levi', 'bakugo', 'inosuke', 'sanji', 'rowan'].includes(id);
      if (angry || demon) {
        p.rect(24, 13, 2, 1, demon ? '#3a1a1e' : cfg.hair);
        p.rect(26, 12, 4, 1, demon ? '#4a2024' : cfg.hair);
      } else {
        p.rect(25, 12, 5, 1, mixHex(cfg.hair, '#000000', 0.08));
      }
      const eyeC = demon ? DEMON.gem : cfg.eye;
      p.rect(25, 14, 5, 1, '#171a28');
      p.rect(29, 15, 1, 2, '#171a28');
      p.rect(25, 15, 4, 4, '#fbf6ee');
      p.rect(26, 15, 3, 4, eyeC);
      p.rect(27, 16, 2, 2, demon ? '#3a0508' : '#121522');
      p.rect(26, 16, 1, 1, demon ? '#ffe0b0' : '#ffffff');
      p.rect(28, 18, 1, 1, demon ? '#ffb36b' : mixHex(cfg.eye, '#ffffff', 0.45));
      p.rect(25, 19, 4, 1, shade);
    }
    // rostro limpio: ojos y cejas expresivos, sin boca ni hoyuelo

    // marcas
    if ((cfg.scars || []).includes('cheek')) {
      p.rect(24, 20, 1, 2, '#b3685a');
      p.rect(23, 20, 2, 1, '#b3685a');
    }
    if ((cfg.scars || []).includes('whiskers')) {
      for (let i = 0; i < 3; i++) p.rect(22, 18 + i * 2, 3, 1, mixHex(shade, '#6a3a2a', 0.5));
    }
    if ((cfg.scars || []).includes('forehead')) {
      p.rect(29, 11, 2, 3, '#a33a32');
      p.rect(28, 12, 1, 2, '#c05a48');
    }
  }

  /* ---------- cabello frontal ---------- */
  function hairCapBase(p, cfg) {
    const h = cfg.hair, hi = cfg.hairHi;
    p.rect(16, 6, 13, 3, h);
    p.rect(13, 8, 17, 4, h);
    p.rect(11, 11, 8, 6, h);
    p.rect(16, 11, 10, 2, h);
    p.rect(26, 10, 4, 2, h);
    p.rect(28, 11, 2, 2, h);
    p.rect(17, 7, 7, 1, hi);
    p.rect(14, 9, 4, 1, hi);
    p.rect(12, 12, 2, 3, hi);
  }

  function drawHairFront(p, cfg, awakened, id) {
    const h = cfg.hair, hi = cfg.hairHi, style = cfg.hairStyle;
    const sh = mixHex(h, '#000000', 0.24);

    if (style === 'twoTone') {
      const h2 = cfg.hair2 || '#c93f3f';
      hairCapBase(p, cfg);
      // mitad delantera roja
      p.clip(24, 47, () => {
        p.rect(16, 6, 13, 3, h2);
        p.rect(13, 8, 17, 4, h2);
        p.rect(26, 10, 4, 2, h2);
        p.rect(28, 11, 2, 2, h2);
      });
      p.poly([[20, 6], [24, 1], [25, 8]], h);
      p.poly([[25, 6], [29, 2], [30, 9]], h2);
      p.poly([[13, 8], [8, 5], [13, 12]], h);
      p.poly([[28, 9], [33, 7], [31, 12]], h2);
      p.rect(22, 7, 2, 1, hi);
      p.rect(27, 8, 2, 1, mixHex(h2, '#ffffff', 0.3));
      p.rect(12, 12, 3, 4, h);
      return;
    }

    hairCapBase(p, cfg);
    switch (style) {
      case 'spiky':
        p.poly([[15, 8], [18, 2], [21, 9]], h);
        p.poly([[20, 7], [24, 2], [27, 9]], h);
        p.poly([[26, 8], [32, 4], [30, 11]], h);
        p.poly([[13, 9], [7, 4], [12, 13]], h);
        p.poly([[28, 11], [33, 9], [31, 14]], h);
        p.rect(19, 5, 2, 1, hi); p.rect(25, 6, 2, 1, hi); p.rect(10, 9, 2, 2, hi);
        p.rect(29, 12, 2, 3, h); p.rect(15, 13, 2, 4, h);
        break;
      case 'blondSpiky':
        p.poly([[14, 9], [16, 3], [20, 9]], h);
        p.poly([[19, 8], [22, 2], [26, 8]], h);
        p.poly([[25, 8], [30, 2], [31, 10]], h);
        p.poly([[13, 10], [6, 5], [12, 13]], h);
        p.poly([[29, 10], [34, 8], [32, 14]], h);
        p.rect(18, 5, 2, 1, hi); p.rect(24, 5, 2, 1, hi); p.rect(9, 9, 2, 2, hi);
        p.rect(30, 12, 2, 4, h); p.rect(15, 13, 2, 4, h);
        break;
      case 'whiteSpiky':
        p.poly([[14, 9], [12, 2], [19, 8]], h);
        p.poly([[19, 7], [23, 1], [26, 8]], h);
        p.poly([[25, 8], [31, 2], [31, 10]], h);
        p.poly([[13, 10], [7, 6], [12, 13]], h);
        p.poly([[30, 10], [35, 9], [32, 14]], h);
        p.rect(16, 5, 2, 2, hi); p.rect(23, 4, 2, 2, hi); p.rect(28, 6, 2, 2, hi);
        p.rect(30, 12, 2, 3, h);
        break;
      case 'burgundy':
        p.poly([[15, 8], [18, 3], [21, 9]], h);
        p.poly([[21, 7], [25, 3], [27, 9]], h);
        p.poly([[13, 9], [7, 5], [12, 13]], h);
        p.poly([[27, 10], [32, 7], [31, 13]], h);
        p.rect(18, 5, 2, 1, hi); p.rect(24, 6, 2, 1, hi); p.rect(10, 9, 2, 2, hi);
        p.rect(29, 12, 2, 4, h); p.rect(14, 13, 2, 5, h);
        break;
      case 'undercut':
        p.rect(12, 12, 5, 4, cfg.skinShade);
        p.rect(13, 14, 3, 2, mixHex(cfg.skinShade, h, 0.3));
        p.poly([[17, 7], [22, 2], [24, 8]], h);
        p.poly([[24, 7], [30, 3], [30, 10]], h);
        p.poly([[27, 10], [33, 8], [31, 13]], h);
        p.rect(19, 5, 2, 1, hi); p.rect(26, 6, 2, 1, hi);
        break;
      case 'strawhat':
        p.poly([[13, 10], [7, 6], [12, 14]], h);
        p.poly([[27, 11], [32, 9], [31, 14]], h);
        p.rect(14, 13, 3, 4, h); p.rect(16, 15, 2, 2, sh);
        break;
      case 'buns':
        p.ellipse(28, 5, 4, 4, h);
        p.ellipse(27, 4, 1.4, 1.2, hi);
        p.rect(15, 7, 12, 2, h);
        p.rect(13, 9, 14, 2, h);
        p.rect(27, 11, 3, 3, h);
        p.rect(29, 13, 2, 4, h);
        break;
      case 'silverSlick':
        p.poly([[14, 8], [19, 5], [27, 4], [32, 8], [29, 9], [21, 8], [16, 11]], h);
        p.poly([[27, 9], [33, 10], [30, 14]], h);
        p.rect(19, 6, 8, 1, hi);
        p.rect(12, 12, 3, 3, h);
        p.rect(15, 12, 2, 4, h);
        break;
      case 'blackBob':
        p.rect(13, 8, 16, 3, h);
        p.rect(14, 11, 15, 3, h);
        p.rect(27, 12, 3, 3, h);
        p.rect(12, 13, 5, 8, h);
        p.rect(15, 14, 2, 6, sh);
        p.rect(17, 8, 8, 1, hi);
        break;
      case 'longStraight':
      case 'iceLong':
      case 'divineLong':
      case 'pinkLong':
      case 'nezukoLong':
        p.poly([[15, 8], [20, 3], [25, 8]], h);
        p.poly([[26, 8], [31, 4], [31, 11]], h);
        p.poly([[12, 9], [6, 6], [12, 13]], h);
        p.rect(30, 12, 2, 9, h);
        p.rect(31, 14, 1, 3, hi);
        p.rect(18, 5, 2, 1, hi); p.rect(25, 6, 2, 1, hi); p.rect(10, 9, 2, 2, hi);
        p.rect(28, 11, 2, 4, h);
        if (style === 'divineLong') {
          p.rect(30, 20, 2, 3, awakened ? DEMON.trim : cfg.trim);
          p.rect(26, 8, 3, 1, awakened ? DEMON.wingHi : cfg.aura2);
          if (awakened) {
            p.rect(18, 5, 2, 1, '#ffe0c2');
            p.rect(30, 12, 2, 3, DEMON.hairTipDark);
            p.rect(31, 14, 1, 3, DEMON.hairTip);
          }
        } else if (style === 'iceLong') {
          p.rect(31, 19, 1, 4, cfg.trim);
          p.rect(25, 7, 2, 1, '#e8fbff');
        } else if (style === 'nezukoLong') {
          p.rect(30, 19, 2, 4, cfg.trim);
        } else if (style === 'pinkLong') {
          p.rect(31, 20, 1, 3, cfg.trim);
        }
        break;
      case 'ponytail':
        p.poly([[15, 8], [19, 4], [23, 8]], h);
        p.poly([[24, 8], [31, 5], [30, 11]], h);
        p.poly([[13, 9], [8, 6], [12, 13]], h);
        p.rect(29, 11, 2, 4, h);
        p.rect(18, 5, 2, 1, hi); p.rect(26, 7, 2, 1, hi);
        break;
      case 'twintails':
        p.poly([[15, 8], [19, 3], [24, 8]], h);
        p.poly([[25, 8], [31, 5], [30, 11]], h);
        p.poly([[13, 9], [8, 5], [12, 13]], h);
        p.rect(30, 11, 2, 5, h);
        p.rect(18, 5, 2, 1, hi); p.rect(26, 7, 2, 1, hi); p.rect(10, 8, 2, 2, hi);
        break;
      case 'curly': {
        const curls = [[18, 5, 5, 4], [25, 6, 5, 4], [29, 9, 3, 3], [13, 9, 4, 4], [16, 11, 4, 2], [26, 11, 4, 2]];
        for (const [cx, cy, rx, ry] of curls) p.ellipse(cx, cy, rx, ry, h);
        p.rect(17, 4, 2, 2, hi); p.rect(24, 5, 2, 2, hi); p.rect(11, 8, 2, 1, hi);
        p.rect(10, 13, 3, 4, h);
        break;
      }
      case 'messy':
        p.poly([[14, 8], [16, 2], [20, 8]], h);
        p.poly([[20, 7], [22, 3], [25, 8]], h);
        p.poly([[25, 8], [31, 3], [31, 11]], h);
        p.poly([[13, 9], [6, 6], [12, 13]], h);
        p.poly([[29, 11], [34, 9], [31, 14]], h);
        p.rect(17, 5, 2, 1, hi); p.rect(24, 5, 2, 1, hi); p.rect(29, 7, 2, 1, hi);
        p.rect(31, 12, 2, 3, h); p.rect(14, 13, 2, 4, h);
        break;
      default:
        p.rect(28, 11, 2, 4, h);
    }
  }

  /* ---------- accesorios ---------- */
  function drawAccessory(p, cfg, awakened, id) {
    const acc = cfg.accessory, tr = cfg.trim, o2 = cfg.outfit2, o = cfg.outfit;
    switch (acc) {
      case 'blindfold': {
        p.rect(14, 13, 20, 5, '#1b2137');
        p.rect(14, 14, 20, 1, '#3a4564');
        p.rect(15, 16, 17, 1, '#111524');
        p.poly([[14, 14], [8, 16], [9, 19], [14, 17]], '#1b2137');
        p.rect(31, 14, 2, 3, '#111524');
        break;
      }
      case 'headband': {
        p.rect(14, 10, 18, 3, o2);
        p.rect(14, 11, 18, 1, mixHex(o2, '#ffffff', 0.25));
        p.rect(22, 10, 7, 3, '#cfd6e2');
        p.rect(23, 11, 5, 1, '#7f8da3');
        p.rect(25, 10, 1, 3, '#aeb8c8');
        p.poly([[14, 12], [8, 14], [7, 18], [10, 16], [13, 15]], o2);
        p.rect(10, 15, 2, 1, tr);
        break;
      }
      case 'earrings': {
        p.rect(14, 19, 2, 4, '#f4efe2');
        p.rect(14, 20, 2, 2, '#d94b45');
        p.rect(14, 19, 2, 1, '#b9a67c');
        p.rect(11, 21, 2, 2, '#f4efe2');
        break;
      }
      case 'cravat': {
        p.rect(21, 25, 7, 3, '#f0efe8');
        p.rect(22, 28, 5, 2, '#e4e2da');
        p.rect(24, 26, 1, 3, '#c9c6bc');
        p.rect(21, 25, 7, 1, '#ffffff');
        break;
      }
      case 'strawhat': {
        p.poly([[4, 10], [11, 8], [24, 7], [36, 8], [38, 10], [34, 12], [24, 11], [10, 12]], '#e8c15a');
        p.rect(15, 3, 16, 6, '#e8c15a');
        p.rect(17, 2, 12, 2, '#f3d677');
        p.rect(16, 7, 15, 2, '#b83232');
        p.rect(15, 8, 17, 1, '#8e241d');
        p.rect(6, 10, 8, 1, '#f3d677');
        p.rect(24, 9, 8, 1, '#c99a3a');
        break;
      }
      case 'horns': {
        p.poly([[20, 5], [19, 1], [23, 5]], '#2c2538');
        p.poly([[27, 5], [29, 1], [31, 6]], '#2c2538');
        p.rect(21, 2, 1, 2, '#63507a');
        p.rect(28, 2, 1, 2, '#63507a');
        break;
      }
      case 'visor': {
        p.rect(23, 13, 12, 4, '#182033');
        p.rect(24, 14, 10, 2, tr);
        p.rect(27, 14, 5, 1, '#e6fbff');
        p.rect(35, 14, 2, 2, '#5c6b8a');
        p.rect(19, 14, 4, 1, '#3b4661');
        break;
      }
      case 'snowflake': {
        p.rect(27, 6, 1, 5, '#d8fbff');
        p.rect(25, 8, 5, 1, '#d8fbff');
        p.rect(26, 7, 1, 1, tr); p.rect(28, 9, 1, 1, tr);
        p.rect(26, 9, 1, 1, tr); p.rect(28, 7, 1, 1, tr);
        break;
      }
      case 'halo': {
        const c1 = awakened ? DEMON.trim : '#ffcf5c';
        const c2 = awakened ? DEMON.wingHi : '#fff0b8';
        // anillo pixelado flotando sobre la cabeza (dorado o carmesí)
        p.rect(17, 2, 14, 1, c1);
        p.rect(19, 1, 10, 1, c2);
        p.rect(19, 4, 10, 1, mixHex(c1, '#c9972e', 0.45));
        p.rect(16, 3, 1, 1, c1); p.rect(31, 3, 1, 1, c1);
        p.rect(18, 5, 2, 1, c1); p.rect(28, 5, 2, 1, c1);
        if (awakened) {
          // Cuernos demoníacos y ascuas flotantes del halo rojo
          p.poly([[15, 8], [11, 0], [19, 7]], '#2a0810');
          p.poly([[32, 8], [36, 0], [28, 7]], '#2a0810');
          p.rect(13, 2, 1, 5, '#8a1c2b');
          p.rect(34, 2, 1, 5, '#8a1c2b');
          p.rect(14, 3, 2, 1, '#ff8a6a');
          p.rect(32, 3, 2, 1, '#ff8a6a');
          p.rect(14, 3, 2, 1, DEMON.wingHi);
          p.rect(32, 3, 2, 1, DEMON.wingHi);
          p.rect(16, 1, 1, 1, DEMON.gem); p.rect(31, 1, 1, 1, DEMON.gem);
        }
        break;
      }
      case 'scarf': {
        p.rect(17, 21, 16, 4, '#c93b4b');
        p.rect(18, 22, 14, 1, '#e86575');
        p.rect(17, 24, 13, 2, '#9e2b38');
        p.poly([[17, 25], [10, 27], [7, 32], [11, 33], [15, 29], [20, 27]], '#c93b4b');
        p.rect(9, 29, 3, 1, '#e86575');
        break;
      }
      case 'diamond': {
        p.poly([[25, 7], [28, 10], [25, 13], [22, 10]], '#ff9ecb');
        p.poly([[25, 8], [27, 10], [25, 11], [23, 10]], '#ffd0e4');
        break;
      }
      case 'bamboo': {
        p.rect(27, 19, 9, 4, '#7fc98a');
        p.rect(28, 19, 6, 1, '#a8e3ae');
        p.rect(29, 22, 6, 1, '#4f8f5c');
        p.rect(30, 19, 1, 4, '#3f7a4a');
        p.rect(33, 19, 1, 4, '#3f7a4a');
        p.rect(35, 20, 1, 2, '#2f5f3a');
        break;
      }
      case 'crown': {
        p.poly([[18, 9], [19, 3], [23, 7], [25, 2], [27, 7], [31, 3], [32, 9]], '#ffd66b');
        p.rect(18, 8, 15, 2, '#e8ae3f');
        p.rect(22, 6, 1, 2, '#ff7d7d'); p.rect(25, 5, 1, 2, '#8ce8ff'); p.rect(29, 6, 1, 2, '#8ce8ff');
        p.rect(24, 2, 2, 2, '#fff5c4');
        break;
      }
      case 'ribbon': {
        p.poly([[22, 7], [16, 3], [15, 8], [21, 10]], tr);
        p.poly([[27, 7], [33, 3], [34, 8], [28, 10]], tr);
        p.rect(23, 7, 4, 3, mixHex(tr, '#ffffff', 0.25));
        p.rect(24, 8, 2, 1, '#ff8fb0');
        p.rect(16, 7, 3, 1, mixHex(tr, '#000000', 0.18));
        p.rect(29, 7, 3, 1, mixHex(tr, '#000000', 0.18));
        break;
      }
      case 'foxEars': {
        p.poly([[13, 9], [14, 1], [21, 7]], cfg.hair);
        p.poly([[27, 7], [34, 1], [35, 9]], cfg.hair);
        p.poly([[15, 8], [15, 3], [19, 7]], tr);
        p.poly([[30, 7], [33, 3], [33, 8]], tr);
        p.rect(15, 3, 1, 2, cfg.aura2); p.rect(32, 3, 1, 2, cfg.aura2);
        break;
      }
      case 'glasses': {
        p.rect(24, 14, 8, 1, '#dfe8f5'); p.rect(24, 18, 8, 1, '#dfe8f5');
        p.rect(24, 14, 1, 5, '#dfe8f5'); p.rect(31, 14, 1, 5, '#dfe8f5');
        p.rect(25, 15, 6, 3, '#bfe9ff44');
        break;
      }
      case 'eyepatch': {
        p.rect(24, 13, 8, 6, '#14161f');
        p.rect(26, 14, 3, 3, '#232838');
        p.rect(14, 13, 18, 1, '#14161f');
        break;
      }
      case 'bandana': {
        p.rect(12, 5, 20, 6, cfg.trim);
        p.rect(13, 6, 17, 1, mixHex(cfg.trim, '#ffffff', 0.25));
        p.poly([[12, 8], [6, 9], [4, 13], [9, 11], [13, 12]], cfg.trim);
        p.rect(5, 12, 3, 1, mixHex(cfg.trim, '#000000', 0.25));
        break;
      }
      case 'boarMask': {
        p.poly([[12, 9], [16, 5], [22, 8], [27, 8], [33, 5], [36, 10], [37, 19], [34, 26], [29, 29], [20, 29], [15, 26], [11, 19]], '#6f7d90');
        p.poly([[12, 9], [6, 5], [14, 13]], '#8d9bb0');
        p.poly([[36, 9], [41, 5], [34, 13]], '#8d9bb0');
        p.rect(15, 14, 5, 4, '#3b4454'); p.rect(26, 14, 5, 4, '#3b4454');
        p.rect(16, 15, 2, 2, '#ffd66b'); p.rect(27, 15, 2, 2, '#ffd66b');
        p.rect(18, 21, 13, 6, '#c98c7d');
        p.rect(20, 22, 2, 2, '#5b3330'); p.rect(27, 22, 2, 2, '#5b3330');
        p.rect(22, 25, 5, 1, '#7b4a45');
        p.poly([[14, 26], [16, 26], [18, 32], [13, 29]], '#f4ecd8');
        p.poly([[33, 26], [31, 26], [30, 32], [35, 29]], '#f4ecd8');
        p.rect(21, 9, 2, 16, '#8d9bb0');
        p.rect(22, 10, 3, 3, '#aab8cc');
        break;
      }
      case 'butterfly': {
        p.poly([[29, 7], [35, 4], [36, 9], [31, 10]], '#ff9ecb');
        p.poly([[29, 9], [35, 12], [32, 15], [28, 12]], '#b8f3ff');
        p.rect(28, 6, 2, 7, '#f3e8ff');
        p.rect(30, 4, 2, 1, '#ffd0e8'); p.rect(35, 5, 1, 1, '#ffd0e8');
        break;
      }
      case 'cap': {
        p.poly([[13, 10], [15, 4], [24, 2], [31, 5], [32, 10]], '#3f5a3a');
        p.poly([[16, 6], [24, 4], [29, 6], [24, 8], [18, 9]], '#567a4e');
        p.poly([[31, 9], [39, 10], [38, 12], [30, 12]], '#263a25');
        p.rect(22, 4, 3, 2, '#f0d08a');
        break;
      }
      case 'goggles': {
        p.rect(14, 5, 18, 4, '#3b2c21');
        p.ellipse(20, 7, 3.2, 3.2, '#ffcf5c');
        p.ellipse(28, 7, 3.2, 3.2, '#ffcf5c');
        p.ellipse(20, 7, 2, 2, '#8ce8ff');
        p.ellipse(28, 7, 2, 2, '#8ce8ff');
        p.rect(19, 5, 1, 1, '#ffffff'); p.rect(27, 5, 1, 1, '#ffffff');
        p.rect(23, 6, 2, 2, '#3b2c21');
        break;
      }
      default:
        break;
    }
  }

  /* ---------- capa, alas y cabello trasero ---------- */
  function drawBack(p, cfg, awakened, id) {
    const tr = cfg.trim;
    if (cfg.divine) {
      // Forma base: alas blancas de ángel. Forma despierta: alas demoníacas rojas.
      const wing = awakened ? DEMON.wing : '#f4f8ff';
      const shade = awakened ? DEMON.wingShade : '#d8e4f4';
      const lineC = awakened ? DEMON.wingLine : '#e7d7a6';
      // ala superior
      p.poly([[18, 27], [14, 17], [10, 8], [6, 10], [8, 16], [3, 19], [8, 23], [4, 28], [11, 28], [15, 33]], wing);
      p.poly([[15, 33], [11, 28], [4, 28], [8, 23], [3, 19], [7, 15], [10, 22], [14, 29]], shade);
      if (awakened) {
        p.poly([[11, 22], [7, 16], [8, 13], [13, 21], [14, 26]], DEMON.wingHi);
        p.poly([[7, 23], [4, 20], [6, 18], [10, 24]], '#ff8a6a');
        p.poly([[10, 29], [6, 26], [11, 27]], DEMON.wingDark);
      }
      p.line(9, 13, 13, 23, lineC, 1);
      p.line(6, 21, 12, 27, lineC, 1);
      p.line(10, 10, 14, 16, lineC, 1);
      // ala inferior
      p.poly([[18, 31], [12, 25], [8, 28], [10, 33], [6, 36], [12, 36], [16, 40], [20, 35]], wing);
      if (awakened) p.poly([[12, 29], [9, 28], [11, 32], [15, 36], [13, 32]], DEMON.wingHi);
      p.line(10, 29, 14, 35, lineC, 1);
      p.line(8, 34, 13, 36, lineC, 1);
      if (awakened) {
        // llamas carmesí en las puntas de las alas
        p.poly([[7, 10], [5, 2], [10, 8]], '#ffcf69');
        p.poly([[3, 21], [1, 13], [6, 18]], DEMON.gem);
        p.poly([[6, 36], [2, 43], [9, 37]], '#ff8a5a');
        p.rect(11, 24, 2, 2, DEMON.armorLight);
        p.rect(5, 14, 1, 2, '#ffd0a0');
        p.rect(8, 40, 1, 2, DEMON.gem);
        p.rect(9, 6, 1, 2, '#ffe0b0');
      }
    }
    if (cfg.cape) {
      const c = cfg.cape, cd = cfg.capeDark || cfg.outfitDark;
      p.poly([[17, 26], [23, 27], [20, 38], [15, 47], [8, 50], [4, 47], [8, 38], [12, 30]], cd);
      p.poly([[17, 27], [21, 28], [18, 38], [14, 45], [9, 47], [6, 45], [10, 38], [13, 31]], c);
      p.line(7, 46, 14, 44, tr, 1);
      p.rect(11, 32, 1, 7, mixHex(c, '#ffffff', 0.25));
    }
    hairBack(p, cfg, awakened);
  }

  /* ---------- armas ---------- */
  function drawWeapon(p, cfg, awakened, id) {
    const steel = '#e8f0fa', steelHi = '#ffffff', steelLo = '#9fb0c8';
    const handle = '#2b2f45', gold = cfg.trim, aura = cfg.aura, aura2 = cfg.aura2;
    switch (cfg.weapon) {
      case 'claws': {
        p.line(31, 34, 36, 28, steel, 1);
        p.line(30, 35, 36, 30, steelHi, 1);
        p.line(31, 37, 37, 32, steel, 1);
        p.rect(29, 35, 4, 2, '#c9d4df');
        p.rect(33, 25, 1, 1, aura2); p.rect(36, 23, 1, 1, aura2); p.rect(34, 21, 1, 1, aura);
        break;
      }
      case 'sword': {
        p.line(33, 32, 43, 8, steel, 3);
        p.line(34, 31, 43, 9, steelHi, 1);
        p.line(32, 33, 41, 10, steelLo, 1);
        p.rect(44, 6, 1, 2, steelHi);
        p.rect(30, 32, 6, 2, gold);
        p.rect(32, 34, 2, 2, gold);
        p.line(29, 39, 32, 34, handle, 2);
        p.rect(28, 39, 2, 2, gold);
        break;
      }
      case 'katana': {
        p.line(33, 33, 41, 12, steel, 2);
        p.line(34, 33, 42, 12, steelHi, 1);
        p.line(39, 17, 44, 9, steel, 1);
        p.line(40, 16, 44, 9, steelHi, 1);
        p.rect(30, 33, 6, 2, gold);
        p.line(29, 39, 32, 34, handle, 2);
        p.rect(30, 36, 1, 1, gold); p.rect(31, 37, 1, 1, gold);
        p.rect(28, 39, 2, 2, gold);
        break;
      }
      case 'dualBlades': {
        const jag = id === 'inosuke';
        p.line(33, 31, 43, 7, steel, 2);
        p.line(34, 31, 44, 8, steelHi, 1);
        p.line(33, 35, 44, 15, steel, 2);
        p.line(34, 35, 45, 16, steelHi, 1);
        if (jag) {
          p.rect(38, 21, 2, 1, cfg.outfit2); p.rect(36, 27, 2, 1, cfg.outfit2);
          p.rect(39, 25, 2, 1, cfg.outfit2); p.rect(37, 31, 2, 1, cfg.outfit2);
          p.rect(40, 23, 2, 1, cfg.trim); p.rect(38, 29, 2, 1, cfg.trim);
        }
        p.rect(30, 31, 5, 2, gold);
        p.rect(31, 35, 5, 2, gold);
        p.line(29, 39, 32, 34, handle, 2);
        p.rect(28, 39, 2, 2, gold);
        break;
      }
      case 'voidBlade': {
        p.line(32, 33, 43, 7, '#342c55', 3);
        p.line(33, 33, 44, 7, cfg.trim, 1);
        p.line(34, 34, 43, 10, aura, 1);
        p.rect(44, 5, 1, 3, cfg.trim);
        p.line(30, 33, 35, 34, '#241c3d', 2);
        p.line(29, 39, 32, 34, handle, 2);
        p.rect(28, 39, 2, 2, cfg.trim);
        p.rect(40, 15, 1, 2, aura2); p.rect(45, 18, 1, 1, aura2); p.rect(38, 22, 1, 1, aura);
        break;
      }
      case 'greatBlade': {
        p.poly([[31, 33], [35, 32], [45, 4], [41, 2], [36, 8], [30, 28]], '#2b2f3d');
        p.poly([[32, 32], [35, 31], [43, 5], [40, 4], [34, 12], [31, 28]], '#e4ecf5');
        p.poly([[34, 30], [36, 29], [41, 10], [39, 10], [34, 17]], '#ffffff');
        p.rect(41, 3, 2, 3, '#ff9a4d');
        p.rect(30, 26, 2, 3, '#ff9a4d');
        p.rect(27, 32, 8, 3, '#2a2f3d');
        p.rect(29, 33, 4, 1, '#ff9a4d');
        p.line(26, 38, 31, 33, '#e5e9f0', 2);
        p.rect(25, 39, 2, 2, '#ff9a4d');
        break;
      }
      case 'staff': {
        p.line(27, 49, 35, 10, gold, 2);
        p.line(28, 48, 35, 12, mixHex(gold, '#ffffff', 0.45), 1);
        p.rect(26, 48, 3, 2, bounceSafe(cfg.outfitDark));
        p.ellipse(36, 7, 4.5, 4.5, cfg.outfit2);
        p.ellipse(36, 7, 3.2, 3.2, aura);
        p.ellipse(35, 6, 1.3, 1.3, '#ffffff');
        p.rect(31, 4, 1, 1, aura2); p.rect(40, 10, 1, 1, gold);
        if (id === 'yuki') {
          p.rect(35, 2, 1, 4, '#e8fbff'); p.rect(33, 4, 5, 1, '#e8fbff');
          p.rect(38, 11, 1, 3, '#e8fbff'); p.rect(37, 12, 3, 1, '#e8fbff');
        } else if (id === 'astraea') {
          p.rect(35, 1, 2, 1, '#fff5c4'); p.rect(30, 7, 1, 1, '#ffe08a'); p.rect(41, 6, 1, 1, '#ffe08a');
          p.rect(36, 12, 1, 1, '#fff5c4');
        }
        break;
      }
      case 'divineSpear': {
        const g = awakened ? DEMON.trim : cfg.trim;
        p.line(27, 48, 36, 12, g, 2);
        p.line(28, 48, 36, 14, awakened ? DEMON.armorLight : '#fff7dc', 1);
        if (awakened) {
          // Lanza infernal: hoja carmesí, guarda oscura y ascuas rojas.
          p.poly([[36, 1], [40, 8], [36, 14], [32, 8]], DEMON.gem);
          p.poly([[36, 3], [38, 8], [36, 12], [34, 8]], '#ffd0a0');
          p.poly([[30, 12], [35, 9], [33, 16], [29, 15]], DEMON.wingDark);
          p.poly([[41, 10], [37, 8], [39, 15], [42, 14]], DEMON.wingDark);
          p.rect(36, 6, 1, 3, '#fff0d0');
          p.rect(36, 11, 1, 2, '#ffb347');
          p.rect(26, 48, 3, 2, DEMON.armorDark);
          p.rect(39, 2, 1, 2, '#ffcf69'); p.rect(32, 4, 1, 2, '#ff3b30');
          p.rect(31, 20, 1, 1, DEMON.gem); p.rect(37, 24, 1, 1, '#ffcf69');
          p.rect(30, 14, 1, 2, '#ff8a6a');
        } else {
          p.poly([[36, 1], [40, 8], [36, 14], [32, 8]], g);
          p.poly([[36, 3], [38, 8], [36, 12], [34, 8]], '#fff7dc');
          p.poly([[30, 12], [35, 9], [33, 16], [29, 15]], g);
          p.poly([[41, 10], [37, 8], [39, 15], [42, 14]], g);
          p.rect(36, 6, 1, 3, aura);
          p.rect(26, 48, 3, 2, cfg.outfitDark);
        }
        p.rect(30, 18, 1, 1, awakened ? DEMON.aura2 : aura2); p.rect(38, 30, 1, 1, awakened ? DEMON.aura2 : aura2);
        break;
      }
      case 'fan': {
        p.rect(29, 37, 2, 6, '#4d3525');
        p.rect(30, 37, 1, 5, gold);
        p.poly([[30, 38], [34, 23], [41, 19], [45, 26], [43, 34], [37, 37]], cfg.outfit2);
        p.poly([[31, 36], [35, 25], [41, 22], [43, 27], [42, 32], [37, 35]], cfg.outfit);
        p.line(31, 37, 36, 24, gold, 1);
        p.line(32, 37, 40, 21, gold, 1);
        p.line(33, 37, 43, 25, gold, 1);
        p.line(34, 37, 44, 29, gold, 1);
        p.rect(37, 28, 2, 2, '#ffe08a'); p.rect(38, 29, 1, 1, '#d94f5f');
        p.rect(40, 15, 1, 2, aura2); p.rect(39, 16, 3, 1, aura2);
        break;
      }
      case 'hammer': {
        p.rect(32, 14, 2, 30, '#8a5a3d');
        p.rect(32, 14, 1, 28, '#b48a5e');
        p.rect(26, 6, 17, 9, '#8794a6');
        p.rect(27, 4, 15, 10, '#c9d4df');
        p.rect(28, 6, 12, 3, '#f1f6ff');
        p.rect(29, 11, 10, 2, gold);
        p.rect(33, 12, 3, 2, aura);
        p.rect(26, 10, 2, 5, '#5b6678'); p.rect(41, 10, 2, 5, '#5b6678');
        if (id === 'nobara') {
          p.rect(30, 5, 1, 4, '#3a4254'); p.rect(37, 4, 1, 5, '#3a4254');
          p.rect(40, 3, 1, 2, '#3a4254');
        } else {
          p.rect(25, 3, 1, 1, aura); p.rect(42, 8, 2, 1, aura2); p.rect(36, 16, 1, 2, aura);
          p.rect(31, 13, 1, 1, aura2);
        }
        break;
      }
      case 'bow': {
        p.line(31, 20, 36, 25, gold, 2);
        p.line(36, 25, 37, 32, gold, 2);
        p.line(37, 32, 34, 40, gold, 2);
        p.line(34, 40, 30, 43, gold, 2);
        p.line(31, 21, 30, 42, '#f4f7ff', 1);
        p.rect(31, 21, 2, 1, cfg.outfit2); p.rect(30, 42, 2, 2, cfg.outfit2);
        p.line(29, 30, 43, 30, '#d9c37a', 1);
        p.poly([[43, 28], [45, 30], [43, 32], [41, 30]], steel);
        p.rect(29, 29, 2, 3, gold);
        p.rect(36, 27, 1, 1, cfg.aura2); p.rect(33, 34, 1, 1, cfg.aura);
        break;
      }
      case 'shield': {
        p.poly([[28, 25], [41, 23], [43, 31], [41, 41], [35, 47], [28, 43], [25, 34]], '#3e4758');
        p.poly([[29, 27], [39, 25], [41, 31], [39, 39], [35, 43], [29, 40], [27, 34]], cfg.outfit2);
        p.rect(31, 28, 8, 4, gold);
        p.rect(34, 30, 2, 9, '#fff3c4');
        p.rect(30, 33, 10, 2, '#fff3c4');
        p.rect(34, 32, 2, 2, aura);
        p.rect(29, 39, 3, 1, gold); p.rect(38, 37, 2, 2, gold);
        break;
      }
      case 'gauntlets': {
        p.rect(23, 27, 5, 3, cfg.outfit2);
        p.rect(24, 27, 3, 1, cfg.trim);
        p.rect(26, 29, 8, 9, '#2a313c');
        p.rect(28, 30, 6, 7, cfg.outfit2);
        p.rect(29, 31, 4, 2, cfg.trim);
        p.rect(30, 34, 2, 2, '#1a1f28');
        p.rect(33, 29, 8, 8, '#1a1f28');
        p.rect(34, 30, 6, 6, '#3b4554');
        p.rect(36, 31, 4, 4, '#ffcf5c');
        p.rect(37, 32, 2, 2, '#ff8b4a');
        p.rect(41, 27, 2, 1, '#ffcf5c'); p.rect(42, 30, 2, 1, cfg.trim); p.rect(40, 37, 2, 1, '#ff8b4a');
        break;
      }
      case 'orb': {
        p.ellipse(38, 25, 7, 7, cfg.outfit2);
        p.ellipse(38, 25, 5.2, 5.2, aura);
        p.ellipse(38, 25, 2.6, 2.6, '#ffe0ff');
        p.rect(36, 22, 2, 2, '#ffffff');
        p.rect(31, 23, 1, 2, gold); p.rect(44, 26, 1, 2, gold);
        p.rect(35, 17, 2, 1, gold); p.rect(40, 33, 2, 1, gold);
        p.rect(45, 19, 1, 1, aura2); p.rect(31, 31, 1, 1, aura2); p.rect(43, 15, 1, 1, '#ffffff');
        p.rect(33, 31, 1, 1, aura); p.rect(35, 29, 1, 1, aura2);
        break;
      }
      case 'kunai': {
        p.poly([[32, 33], [43, 27], [45, 29], [35, 37], [31, 36]], '#dce7f2');
        p.poly([[33, 34], [42, 29], [43, 30], [35, 36]], '#ffffff');
        p.rect(30, 37, 4, 3, '#2b3146');
        p.rect(29, 39, 4, 4, '#2b3146');
        p.rect(32, 36, 2, 3, cfg.trim);
        p.rect(36, 32, 1, 1, aura);
        break;
      }
      case 'fists':
      default: {
        p.rect(30, 36, 2, 1, mixHex(cfg.skin, '#ffffff', 0.35));
        if (cfg.outfitStyle === 'gi') p.rect(29, 35, 3, 1, cfg.outfit2);
        p.rect(34, 34, 1, 1, aura2);
        break;
      }
    }
  }

  function bounceSafe(c) { return c || '#20263a'; }

  /* ---------- construcción y caché ---------- */
  function buildSprite(id, awakenedOpt) {
    const cfg = getCfg(id);
    const awakened = !!awakenedOpt && !!cfg.divine;
    const p = makeBuf(PIX_W, PIX_H);
    drawBack(p, cfg, awakened, id);
    drawLegs(p, cfg, id, awakened);
    drawTorso(p, cfg, awakened, id);
    drawHead(p, cfg, id, awakened);
    drawHairFront(p, cfg, awakened, id);
    drawAccessory(p, cfg, awakened, id);
    drawArm(p, cfg, awakened);
    drawWeapon(p, cfg, awakened, id);
    drawIdentityMarks(p, cfg, id, awakened);
    return { pixels: outlineBuffer(p, cfg, awakened), cfg, awakened };
  }

  function pixelsToCanvas(pixels, w, h) {
    if (typeof document === 'undefined' || !document.createElement) return null;
    const c = document.createElement('canvas');
    c.width = w; c.height = h;
    const g = c.getContext && c.getContext('2d');
    if (!g) return null;
    const img = g.createImageData(w, h);
    const d = img.data;
    for (let i = 0; i < pixels.length; i++) {
      const col = pixels[i];
      if (!col) continue;
      const [r, gg, b, a] = parseColor(col);
      d[i * 4] = r; d[i * 4 + 1] = gg; d[i * 4 + 2] = b; d[i * 4 + 3] = Math.round(a * 255);
    }
    g.putImageData(img, 0, 0);
    return c;
  }

  function drawPixels(ctx, pixels, w, h, ox, oy, size) {
    for (let y = 0; y < h; y++) {
      for (let x = 0; x < w; x++) {
        const col = pixels[y * w + x];
        if (!col) continue;
        ctx.fillStyle = col;
        ctx.fillRect(ox + x * size, oy + y * size, size, size);
      }
    }
  }

  const spriteCache = new Map();
  function getSprite(id, awakened) {
    const key = id + (awakened ? '|aw' : '');
    if (spriteCache.has(key)) return spriteCache.get(key);
    const built = buildSprite(id, awakened);
    const canvas = pixelsToCanvas(built.pixels, PIX_W, PIX_H);
    const entry = { canvas, pixels: built.pixels, cfg: built.cfg, awakened: built.awakened };
    spriteCache.set(key, entry);
    return entry;
  }

  function hexToRgba(hex, a) {
    const [r, g, b] = hexToRgb(hex);
    return `rgba(${r},${g},${b},${a})`;
  }

  /* ---------- fondos de retrato realista ---------- */
  const bgCache = new Map();
  function getPortraitBg(id, awakened) {
    const key = id + (awakened ? '|aw' : '');
    if (bgCache.has(key)) return bgCache.get(key);
    const cfg = getCfg(id);
    const demon = !!awakened && !!cfg.divine;
    const w = BG_W, h = BG_H;
    const data = new Array(w * h);
    const top = demon ? '#1c0810' : '#0a1022';
    const mid = demon ? '#3d101f' : '#16203f';
    const bot = demon ? '#090409' : '#070a15';
    const aura = demon ? DEMON.aura : cfg.aura;
    const aura2 = demon ? DEMON.aura2 : cfg.aura2;
    const trim = demon ? DEMON.trim : cfg.trim;
    const rnd = seeded('bg-' + key);

    for (let y = 0; y < h; y++) {
      for (let x = 0; x < w; x++) {
        let c;
        if (y < 34) c = mixHex(top, mid, (y / 34) * 0.72);
        else if (y < 78) c = mixHex(mixHex(top, mid, 0.72), mid, ((y - 34) / 44) * 0.42);
        else c = mixHex(mid, bot, (y - 78) / 22);
        // bandas suaves con dithering ordenado
        const fy = y % 8;
        if (fy === 0) c = mixHex(c, '#000000', 0.08);
        if (fy === 1 && (x + y) % 2 === 0) c = mixHex(c, '#ffffff', 0.025);
        data[y * w + x] = c;
      }
    }

    const cx = 40, cy = 47;
    for (let y = 0; y < h; y++) {
      for (let x = 0; x < w; x++) {
        const dx = x + 0.5 - cx, dy = y + 0.5 - cy;
        const d = Math.sqrt(dx * dx + dy * dy * 1.02) / 43;
        let c = data[y * w + x];
        if (d < 1) {
          let a = (1 - d); a = a * a * 0.42;
          if (d > 0.58 && ((x + y) & 1)) a *= 0.68;
          c = mixHex(c, aura, a);
        }
        const d2 = Math.sqrt(dx * dx + (dy - 2) * (dy - 2)) / 25;
        if (d2 < 1) {
          let a2 = (1 - d2); a2 = a2 * a2 * 0.3;
          if (((x * 3 + y * 5) & 7) < 2) a2 *= 0.6;
          c = mixHex(c, aura2, a2);
        }
        data[y * w + x] = c;
      }
    }
    // anillo
    for (let y = 0; y < h; y++) {
      for (let x = 0; x < w; x++) {
        const dx = x + 0.5 - cx, dy = y + 0.5 - cy;
        const dr = Math.sqrt(dx * dx + dy * dy);
        if (dr > 26.2 && dr < 27.2 && ((x + y * 2) % 7 < 3)) {
          data[y * w + x] = mixHex(data[y * w + x], trim, 0.42);
        }
      }
    }
    // estrellas y motas de luz
    for (let i = 0; i < 30; i++) {
      const sx = Math.floor(rnd() * w), sy = Math.floor(rnd() * (h - 14));
      const bright = 0.28 + rnd() * 0.58;
      const col = i % 4 === 0 ? trim : (i % 3 === 0 ? '#ffffff' : aura2);
      data[sy * w + sx] = mixHex(data[sy * w + sx], col, bright);
      if (i % 7 === 0 && sx > 1 && sx < w - 2 && sy > 1) {
        const col2 = mixHex(data[sy * w + sx], col, 0.4);
        data[(sy - 1) * w + sx] = col2;
        data[(sy + 1) * w + sx] = col2;
        data[sy * w + sx - 1] = col2;
        data[sy * w + sx + 1] = col2;
      }
    }
    // plataforma / suelo
    for (let y = 82; y < 94; y++) {
      for (let x = 8; x < 72; x++) {
        const dx = (x + 0.5 - 40) / 27;
        const dy = (y + 0.5 - 88) / 7;
        if (dx * dx + dy * dy <= 1) {
          let c = mixHex(data[y * w + x], '#0a0e1c', 0.45);
          c = mixHex(c, aura, 0.18);
          if (y === 83 && Math.abs(x - 40) < 20) c = mixHex(c, trim, 0.42);
          else if (y === 88 && ((x + y) & 1)) c = mixHex(c, '#000000', 0.25);
          else if (y === 90 && Math.abs(x - 40) < 12) c = mixHex(c, aura, 0.24);
          data[y * w + x] = c;
        }
      }
    }
    const canvas = pixelsToCanvas(data, w, h);
    bgCache.set(key, canvas);
    return canvas;
  }

  /* ---------- retrato humano realista, pintado y anatómico ---------- */
  function realisticHair(ctx, cfg, cx, cy, s, aw, id) {
    const rnd = seeded('hair-' + id);
    ctx.save();
    ctx.fillStyle = aw ? DEMON.hairTip : cfg.hair;
    ctx.beginPath();
    ctx.moveTo(cx - 53*s, cy - 30*s);
    ctx.bezierCurveTo(cx - 62*s, cy - 92*s, cx - 34*s, cy - 125*s, cx, cy - 132*s);
    ctx.bezierCurveTo(cx + 46*s, cy - 124*s, cx + 66*s, cy - 82*s, cx + 55*s, cy - 24*s);
    ctx.bezierCurveTo(cx + 42*s, cy - 48*s, cx + 31*s, cy - 82*s, cx - 8*s, cy - 98*s);
    ctx.bezierCurveTo(cx - 38*s, cy - 82*s, cx - 45*s, cy - 48*s, cx - 53*s, cy - 30*s);
    ctx.closePath(); ctx.fill();

    ctx.fillStyle = cfg.hairHi || cfg.hair;
    ctx.globalAlpha = 0.62;
    for (let i = 0; i < 7; i++) {
      const lx = cx - 38*s + i*12*s;
      ctx.beginPath();
      ctx.moveTo(lx, cy - 112*s);
      ctx.quadraticCurveTo(lx + (rnd()-0.5)*24*s, cy - 70*s, lx + 8*s, cy - 28*s);
      ctx.quadraticCurveTo(lx - 6*s, cy - 58*s, lx - 12*s, cy - 104*s);
      ctx.fill();
    }
    ctx.restore();
  }

  function drawPortrait(ctx, w, h, id, opts) {
    opts = opts || {};
    const cfg = getCfg(id), aw = !!opts.awakened && !!cfg.divine;
    const aura = aw ? DEMON.aura : cfg.aura, aura2 = aw ? DEMON.aura2 : cfg.aura2;
    const s = Math.min(w / 320, h / 400);
    const cx = w * 0.5, cy = h * 0.69;
    ctx.imageSmoothingEnabled = true;

    const bg = ctx.createRadialGradient(cx, h*.38, 10*s, cx, h*.42, w*.58);
    bg.addColorStop(0, aw ? '#7a385c' : '#7588bd');
    bg.addColorStop(.52, aw ? '#3a1832' : '#303f78');
    bg.addColorStop(1, '#090d1c');
    ctx.fillStyle = bg; ctx.fillRect(0,0,w,h);

    ctx.save(); ctx.globalAlpha = .28; ctx.strokeStyle = aura2; ctx.lineWidth = Math.max(1,2*s);
    for (let i=0;i<9;i++) { ctx.beginPath(); ctx.arc(cx,cy, (58+i*19)*s, -2.2, .5); ctx.stroke(); }
    ctx.restore();

    ctx.save(); ctx.globalAlpha=.5;
    const halo = ctx.createRadialGradient(cx, cy-95*s, 5*s, cx, cy-95*s, 115*s);
    halo.addColorStop(0,hexToRgba(aura,.42)); halo.addColorStop(1,hexToRgba(aura,0));
    ctx.fillStyle=halo; ctx.beginPath(); ctx.arc(cx,cy-95*s,115*s,0,TAU); ctx.fill(); ctx.restore();

    ctx.save(); ctx.translate(cx,cy); ctx.scale(s,s);
    ctx.fillStyle = cfg.outfitDark || '#1a2038';
    ctx.beginPath(); ctx.moveTo(-92,-5); ctx.bezierCurveTo(-78,48,-48,62,-38,98); ctx.lineTo(38,98); ctx.bezierCurveTo(48,62,78,48,92,-5); ctx.bezierCurveTo(48,-20,34,-32,0,-34); ctx.bezierCurveTo(-34,-32,-48,-20,-92,-5); ctx.fill();

    ctx.fillStyle = cfg.outfit || '#65749a';
    ctx.beginPath(); ctx.moveTo(-68,4); ctx.quadraticCurveTo(-42,28,-34,86); ctx.lineTo(34,86); ctx.quadraticCurveTo(42,28,68,4); ctx.bezierCurveTo(35,-10,20,-16,0,-18); ctx.bezierCurveTo(-20,-16,-35,-10,-68,4); ctx.fill();

    ctx.fillStyle = cfg.trim || '#d9c8a1';
    ctx.beginPath(); ctx.moveTo(-18,-15); ctx.lineTo(18,-15); ctx.lineTo(30,45); ctx.lineTo(0,72); ctx.lineTo(-30,45); ctx.closePath(); ctx.fill();
    ctx.fillStyle=cfg.outfit2||'#e4edf4'; ctx.beginPath(); ctx.moveTo(-10,-12); ctx.lineTo(10,-12); ctx.lineTo(16,18); ctx.lineTo(0,30); ctx.lineTo(-16,18); ctx.closePath(); ctx.fill();

    realisticHair(ctx,cfg,0,-92,1,aw,id);

    ctx.fillStyle=cfg.skinShade||'#b77f65';
    ctx.beginPath(); ctx.ellipse(-8,-58,51,66,-.03,0,TAU); ctx.fill();
    const skin=ctx.createRadialGradient(-17,-82,4,0,-55,74);
    skin.addColorStop(0,'#fff0de'); skin.addColorStop(.38,cfg.skin||'#d8a487'); skin.addColorStop(1,cfg.skinShade||'#a96f58');
    ctx.fillStyle=skin;
    ctx.beginPath(); ctx.moveTo(-49,-82); ctx.bezierCurveTo(-49,-18,-36,5,0,12); ctx.bezierCurveTo(36,5,49,-18,49,-82); ctx.bezierCurveTo(45,-120,27,-136,0,-140); ctx.bezierCurveTo(-28,-136,-45,-120,-49,-82); ctx.fill();

    ctx.fillStyle=cfg.hair||'#202436';
    ctx.beginPath(); ctx.moveTo(-50,-91); ctx.bezierCurveTo(-44,-132,-20,-148,16,-143); ctx.bezierCurveTo(43,-138,54,-113,49,-80); ctx.quadraticCurveTo(29,-102,0,-105); ctx.quadraticCurveTo(-28,-102,-50,-91); ctx.fill();

    ctx.strokeStyle='#6f3f37'; ctx.lineWidth=1.4; ctx.globalAlpha=.75;
    ctx.beginPath(); ctx.moveTo(-34,-62); ctx.quadraticCurveTo(-20,-68,-8,-62); ctx.moveTo(8,-62); ctx.quadraticCurveTo(22,-68,34,-62); ctx.stroke(); ctx.globalAlpha=1;
    ctx.fillStyle=cfg.eye||'#314d63';
    ctx.beginPath(); ctx.ellipse(-21,-57,8,4.2,0,0,TAU);ctx.ellipse(21,-57,8,4.2,0,0,TAU);ctx.fill();
    ctx.fillStyle='#10131d'; ctx.beginPath();ctx.arc(-20,-57,2.2,0,TAU);ctx.arc(20,-57,2.2,0,TAU);ctx.fill();
    ctx.fillStyle='rgba(255,255,255,.8)'; ctx.beginPath();ctx.arc(-22,-59,1,0,TAU);ctx.arc(18,-59,1,0,TAU);ctx.fill();

    ctx.strokeStyle='#9a6257'; ctx.lineWidth=1.7;
    ctx.beginPath();ctx.moveTo(-13,-48);ctx.quadraticCurveTo(-7,-42,-1,-49);ctx.quadraticCurveTo(1,-43,7,-49);ctx.stroke();
    ctx.beginPath();ctx.moveTo(-18,-28);ctx.quadraticCurveTo(0,-18,18,-28);ctx.stroke();

    if (cfg.scars && cfg.scars.length) { ctx.strokeStyle='rgba(103,45,48,.72)';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(-38,-39);ctx.lineTo(-22,-24);ctx.stroke(); }
    if (cfg.accessory==='bandana'||cfg.accessory==='leaf') {ctx.fillStyle=aura2;ctx.fillRect(-50,-104,100,7);}
    ctx.restore();

    const vig=ctx.createRadialGradient(cx,cy,Math.min(w,h)*.12,cx,cy,Math.max(w,h)*.62);
    vig.addColorStop(.55,'rgba(0,0,0,0)');vig.addColorStop(1,'rgba(4,7,18,.62)');ctx.fillStyle=vig;ctx.fillRect(0,0,w,h);
  }

  /* ---------- sprite de combate / aventura, proporciones humanas ---------- */
  function drawRealisticChibi(ctx, cfg, id, sc, aw, t, phase, attack, action) {
    const aura=aw?DEMON.aura:cfg.aura, aura2=aw?DEMON.aura2:cfg.aura2;
    ctx.save();
    ctx.translate(0, attack>0 ? Math.sin(attack*Math.PI)*-5*sc : 0);

    // piernas y botas: silueta adulta, no chibi
    ctx.fillStyle=cfg.outfitDark||'#19223a';
    ctx.beginPath();ctx.moveTo(-13*sc,-34*sc);ctx.lineTo(-2*sc,-34*sc);ctx.lineTo(-5*sc,-8*sc);ctx.lineTo(-18*sc,-8*sc);ctx.closePath();ctx.fill();
    ctx.beginPath();ctx.moveTo(2*sc,-34*sc);ctx.lineTo(13*sc,-34*sc);ctx.lineTo(18*sc,-8*sc);ctx.lineTo(5*sc,-8*sc);ctx.closePath();ctx.fill();
    ctx.fillStyle='#111521';ctx.beginPath();ctx.ellipse(-12*sc,-5*sc,9*sc,3*sc,0,0,TAU);ctx.fill();ctx.beginPath();ctx.ellipse(12*sc,-5*sc,9*sc,3*sc,0,0,TAU);ctx.fill();

    // torso y vestimenta
    ctx.fillStyle=cfg.outfit||'#53627a';
    ctx.beginPath();ctx.moveTo(-20*sc,-66*sc);ctx.quadraticCurveTo(-24*sc,-42*sc,-16*sc,-30*sc);ctx.lineTo(16*sc,-30*sc);ctx.quadraticCurveTo(24*sc,-42*sc,20*sc,-66*sc);ctx.quadraticCurveTo(0,-74*sc,-20*sc,-66*sc);ctx.fill();
    ctx.fillStyle=cfg.outfit2||'#dde6ef';ctx.beginPath();ctx.moveTo(-7*sc,-68*sc);ctx.lineTo(7*sc,-68*sc);ctx.lineTo(11*sc,-34*sc);ctx.lineTo(0,-29*sc);ctx.lineTo(-11*sc,-34*sc);ctx.closePath();ctx.fill();

    // brazos con pose dinámica
    ctx.strokeStyle=cfg.skin||'#d5a181';ctx.lineCap='round';ctx.lineWidth=8*sc;
    ctx.beginPath();ctx.moveTo(-18*sc,-60*sc);ctx.quadraticCurveTo(-31*sc,-48*sc,-29*sc,-30*sc);ctx.stroke();
    ctx.beginPath();ctx.moveTo(18*sc,-60*sc);ctx.quadraticCurveTo((27+attack*18)*sc,-48*sc,(31+attack*26)*sc,-58*sc);ctx.stroke();

    // cuello y cabeza
    ctx.fillStyle=cfg.skinShade||'#aa745d';ctx.fillRect(-6*sc,-76*sc,12*sc,12*sc);
    ctx.fillStyle=cfg.skin||'#dda989';
    ctx.beginPath();ctx.ellipse(0,-88*sc,15*sc,19*sc,0,0,TAU);ctx.fill();
    ctx.fillStyle=cfg.hair||'#202436';
    ctx.beginPath();ctx.moveTo(-15*sc,-96*sc);ctx.bezierCurveTo(-13*sc,-112*sc,12*sc,-114*sc,15*sc,-96*sc);ctx.quadraticCurveTo(5*sc,-102*sc,-15*sc,-96*sc);ctx.fill();
    ctx.fillStyle=cfg.eye||'#314d63';ctx.beginPath();ctx.ellipse(-5*sc,-88*sc,2*sc,1*sc,0,0,TAU);ctx.ellipse(5*sc,-88*sc,2*sc,1*sc,0,0,TAU);ctx.fill();

    if(cfg.scars&&cfg.scars.length){ctx.strokeStyle='rgba(116,51,55,.8)';ctx.lineWidth=1*sc;ctx.beginPath();ctx.moveTo(-11*sc,-82*sc);ctx.lineTo(-5*sc,-78*sc);ctx.stroke();}
    ctx.restore();
  }

  function drawChibi(ctx, id, x, y, scale, t, facing, opts) {
    opts = opts || {};
    const cfg = getCfg(id);
    const awakened = !!opts.awakened && !!cfg.divine;
    const entry = getSprite(id, awakened);
    const sc = scale || 1;
    const psize = Math.max(1, Math.round(3.6 * sc));
    const flip = facing || 1;
    const bob = Math.sin(t * 3.2 + (opts.phase || 0)) * 1.0;
    const phase = opts.phase || 0;
    const aura = awakened ? DEMON.aura : cfg.aura;
    const aura2 = awakened ? DEMON.aura2 : cfg.aura2;
    const attack = opts.attack != null ? clamp(opts.attack, 0, 1) : 0;
    const action = opts.action || 'basic';

    ctx.save();
    // sombra en el suelo
    ctx.globalAlpha = 0.34;
    ctx.fillStyle = '#04070e';
    ctx.beginPath();
    ctx.ellipse(x, y - 2 * sc, 20 * sc, 4.6 * sc, 0, 0, TAU);
    ctx.fill();
    ctx.globalAlpha = 1;

    // aura suave detrás
    if (opts.aura || awakened) {
      const cy = y - 28 * sc;
      const g = ctx.createRadialGradient(x, cy, 0, x, cy, (awakened ? 50 : 42) * sc);
      g.addColorStop(0, hexToRgba(aura, awakened ? 0.42 : 0.34));
      g.addColorStop(0.55, hexToRgba(aura, awakened ? 0.16 : 0.12));
      g.addColorStop(1, hexToRgba(aura, 0));
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.ellipse(x, cy, (awakened ? 40 : 34) * sc, 42 * sc, 0, 0, TAU);
      ctx.fill();
    }

    ctx.translate(Math.round(x), Math.round(y + bob * sc));
    ctx.scale(flip, 1);
    ctx.imageSmoothingEnabled = false;

    // Alas demoníacas animadas detrás del sprite (forma despierta de Samil).
    if (awakened) {
      const beat = Math.sin(t * 5.4 + phase) * 0.16;
      const flare = attack > 0 ? Math.sin(attack * Math.PI) * 0.32 : 0;
      const spread = 1 + beat + flare;
      const wingY = -27 * sc;
      ctx.save();
      ctx.globalCompositeOperation = 'lighter';
      ctx.globalAlpha = 0.55 + 0.18 * Math.sin(t * 4.2 + phase);
      for (const dir of [-1, 1]) {
        ctx.save();
        ctx.scale(dir, 1);
        const wg = ctx.createLinearGradient(0, wingY, 44 * sc * spread, wingY - 26 * sc);
        wg.addColorStop(0, 'rgba(255,59,48,.62)');
        wg.addColorStop(0.5, 'rgba(255,110,80,.36)');
        wg.addColorStop(1, 'rgba(120,0,20,0)');
        ctx.fillStyle = wg;
        const tipY = wingY - (30 - 4 * Math.sin(t * 5 + phase)) * sc;
        ctx.beginPath();
        ctx.moveTo(6 * sc, wingY + 2 * sc);
        ctx.quadraticCurveTo(24 * sc * spread, wingY - 22 * sc, 43 * sc * spread, tipY);
        ctx.quadraticCurveTo(36 * sc * spread, wingY - 8 * sc, 34 * sc * spread, wingY + 4 * sc);
        ctx.quadraticCurveTo(26 * sc, wingY + 14 * sc, 6 * sc, wingY + 10 * sc);
        ctx.closePath();
        ctx.fill();
        ctx.strokeStyle = 'rgba(255,205,165,.5)';
        ctx.lineWidth = Math.max(1, 1.2 * sc);
        ctx.stroke();
        ctx.restore();
      }
      ctx.restore();
    }

    // Figura humana suavizada en combate (sin cuadrícula ni escalado de píxel).
    ctx.save();
    ctx.imageSmoothingEnabled = true;
    ctx.shadowColor = hexToRgba(aura, awakened ? 0.75 : 0.55);
    ctx.shadowBlur = Math.max(3, psize * (awakened ? 2.1 : 1.2));
    drawRealisticChibi(ctx, cfg, id, sc, awakened, t, phase, attack, action);
    ctx.restore();

    if (awakened) {
      // Golpes animados: zarpazos carmesí y alas que se abren al atacar.
      if (attack > 0) {
        const ap = attack;
        const ease = Math.sin(ap * Math.PI);
        const isUlt = action === 'ult';
        const isSkill = action === 'skill';
        const reach = (isUlt ? 78 : isSkill ? 62 : 44) * sc;
        ctx.save();
        ctx.globalCompositeOperation = 'lighter';
        ctx.translate(3 * sc, -25 * sc);
        ctx.rotate(-0.65 + ap * 1.75);
        const slashes = isUlt ? 5 : isSkill ? 4 : 3;
        for (let i = 0; i < slashes; i++) {
          const r = reach * (0.55 + i * 0.11);
          const alpha = clamp((1 - ap * 0.55) * (1 - i * 0.12), 0, 1);
          ctx.strokeStyle = i % 2 ? `rgba(255,205,165,${alpha})` : `rgba(255,66,52,${alpha})`;
          ctx.lineWidth = Math.max(1.5, (isUlt ? 6 : isSkill ? 5 : 4) * sc * (1 - i * 0.12));
          ctx.beginPath();
          ctx.arc(0, 0, r, -0.95, 0.15 + (isSkill || isUlt ? 0.5 : 0));
          ctx.stroke();
        }
        // destello de lanza / garra
        ctx.fillStyle = `rgba(255,220,180,${0.6 * ease})`;
        ctx.fillRect(reach * 0.55, -1.5 * sc, reach * 0.5, Math.max(2, 2.4 * sc));
        ctx.restore();
      }
      // ascuas y plumas carmesí girando alrededor
      const embers = attack > 0 ? 12 : 8;
      for (let i = 0; i < embers; i++) {
        const ang = t * (1.5 + (opts.attack ? 2.2 : 0)) + phase + i * 0.85;
        const ex = Math.round(Math.cos(ang) * (18 + (i % 3) * 3) * sc / 4 * 4);
        const ey = Math.round((-27 + Math.sin(ang * 1.3) * (15 + (i % 2) * 4)) * sc);
        const sz = Math.max(2, Math.round(psize * 0.72));
        ctx.fillStyle = i % 3 === 0 ? '#ffcf69' : (i % 2 ? DEMON.gem : '#ff8a5a');
        ctx.globalAlpha = (0.62 + 0.28 * Math.sin(t * 4 + i)) * (1 - attack * 0.25);
        ctx.fillRect(ex, ey, sz, sz);
      }
      ctx.globalAlpha = 1;
    }
    ctx.restore();
  }

  window.NeonPixel = {
    drawPortrait, drawChibi,
    buildSprite, getSprite,
    _internal: { makeBuf, outlineBuffer, mixHex, getCfg }
  };
})();
