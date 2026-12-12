// Procedural SVG illustrations for every product type.
// Each product is drawn from its type + variant, then tinted by the chosen colorway,
// so the showcase needs no image files at all.

let uid = 0;

export const METALS = {
  gold: ['#f6e2a6', '#c99a45', '#76561f'],
  silver: ['#f7f8f9', '#b9bec4', '#686e75'],
  rose: ['#f8d8c9', '#d39a83', '#8a5444'],
  onyx: ['#66666b', '#2c2b30', '#0d0d10'],
};

export const STONES = {
  emerald: ['#9cebc6', '#1f8a5c', '#0a432e'],
  sapphire: ['#b3ccff', '#2d55c4', '#122866'],
  ruby: ['#ffb1bd', '#c2203f', '#590a19'],
  pearl: ['#ffffff', '#efe6da', '#bfae98'],
  onyx: ['#77767c', '#26252a', '#050506'],
  citrine: ['#fff0b3', '#e3a321', '#865405'],
  moonstone: ['#ffffff', '#cfdbe8', '#8295ad'],
  smoke: ['#b9b2a8', '#5d554c', '#231f1b'],
};

export function shade(hex, amt) {
  const n = parseInt(hex.slice(1), 16);
  let r = n >> 16, g = (n >> 8) & 255, b = n & 255;
  const t = amt < 0 ? 0 : 255;
  const p = Math.abs(amt);
  r = Math.round((t - r) * p + r);
  g = Math.round((t - g) * p + g);
  b = Math.round((t - b) * p + b);
  return '#' + ((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1);
}

export function isDark(hex) {
  const n = parseInt(hex.slice(1), 16);
  const r = n >> 16, g = (n >> 8) & 255, b = n & 255;
  return (r * 299 + g * 587 + b * 114) / 1000 < 110;
}

const pts = (n, cx, cy, r, rot = 0) =>
  Array.from({ length: n }, (_, i) => {
    const a = rot + (i * 2 * Math.PI) / n;
    return `${(cx + r * Math.cos(a)).toFixed(1)},${(cy + r * Math.sin(a)).toFixed(1)}`;
  }).join(' ');

function gem(c, cx, cy, r, shape = 'round') {
  if (shape === 'pearl') {
    return `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${c.s}"/>
      <ellipse cx="${cx - r * 0.35}" cy="${cy - r * 0.4}" rx="${r * 0.28}" ry="${r * 0.16}" fill="#fff" opacity=".8" transform="rotate(-30 ${cx - r * 0.35} ${cy - r * 0.4})"/>`;
  }
  if (shape === 'emerald') {
    const w = r * 0.85, h = r * 1.1, k = r * 0.3;
    const outer = `${cx - w + k},${cy - h} ${cx + w - k},${cy - h} ${cx + w},${cy - h + k} ${cx + w},${cy + h - k} ${cx + w - k},${cy + h} ${cx - w + k},${cy + h} ${cx - w},${cy + h - k} ${cx - w},${cy - h + k}`;
    const iw = w * 0.55, ih = h * 0.62, ik = k * 0.55;
    const inner = `${cx - iw + ik},${cy - ih} ${cx + iw - ik},${cy - ih} ${cx + iw},${cy - ih + ik} ${cx + iw},${cy + ih - ik} ${cx + iw - ik},${cy + ih} ${cx - iw + ik},${cy + ih} ${cx - iw},${cy + ih - ik} ${cx - iw},${cy - ih + ik}`;
    return `<polygon points="${outer}" fill="${c.s}" stroke="${c.m}" stroke-width="${r * 0.16}"/>
      <polygon points="${inner}" fill="none" stroke="#fff" stroke-opacity=".45" stroke-width="1.4"/>
      <line x1="${cx - w}" y1="${cy - h}" x2="${cx - iw}" y2="${cy - ih}" stroke="#fff" stroke-opacity=".25"/>
      <line x1="${cx + w}" y1="${cy + h}" x2="${cx + iw}" y2="${cy + ih}" stroke="#fff" stroke-opacity=".25"/>
      <rect x="${cx - iw * 0.8}" y="${cy - ih * 0.85}" width="${iw * 0.5}" height="${ih * 0.5}" fill="#fff" opacity=".35"/>`;
  }
  const inner = pts(8, cx, cy, r * 0.55, Math.PI / 8);
  const spokes = Array.from({ length: 8 }, (_, i) => {
    const a = Math.PI / 8 + (i * Math.PI) / 4;
    return `<line x1="${cx + r * 0.55 * Math.cos(a)}" y1="${cy + r * 0.55 * Math.sin(a)}" x2="${cx + r * Math.cos(a)}" y2="${cy + r * Math.sin(a)}"/>`;
  }).join('');
  return `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${c.s}" stroke="${c.m}" stroke-width="${Math.max(2, r * 0.16)}"/>
    <g stroke="#fff" stroke-opacity=".28" stroke-width="1">${spokes}</g>
    <polygon points="${inner}" fill="none" stroke="#fff" stroke-opacity=".5" stroke-width="1.2"/>
    <ellipse cx="${cx - r * 0.32}" cy="${cy - r * 0.38}" rx="${r * 0.24}" ry="${r * 0.13}" fill="#fff" opacity=".75" transform="rotate(-30 ${cx - r * 0.32} ${cy - r * 0.38})"/>`;
}

const arcTop = (cx, cy, rx, ry) => `M${cx - rx} ${cy} A${rx} ${ry} 0 0 1 ${cx + rx} ${cy}`;
const arcBottom = (cx, cy, rx, ry) => `M${cx + rx} ${cy} A${rx} ${ry} 0 0 1 ${cx - rx} ${cy}`;

const DRAW = {
  ring(c) {
    const band = `
      <ellipse cx="200" cy="238" rx="88" ry="80" fill="none" stroke="${c.m}" stroke-width="17"/>
      <ellipse cx="200" cy="238" rx="80" ry="72" fill="none" stroke="#000" stroke-opacity=".16" stroke-width="2"/>
      <path d="M128 280 A88 80 0 0 1 150 176" fill="none" stroke="#fff" stroke-opacity=".55" stroke-width="3" stroke-linecap="round"/>`;
    if (c.v === 2) {
      return band + `
        <ellipse cx="200" cy="162" rx="58" ry="38" fill="${c.m}"/>
        <ellipse cx="200" cy="158" rx="46" ry="28" fill="none" stroke="#000" stroke-opacity=".22" stroke-width="2"/>
        <text x="200" y="171" text-anchor="middle" font-family="Fraunces, Georgia, serif" font-size="34" font-style="italic" fill="#000" fill-opacity=".22">O</text>
        <path d="M160 150 Q180 136 206 134" fill="none" stroke="#fff" stroke-opacity=".6" stroke-width="3" stroke-linecap="round"/>`;
    }
    const prongs = `<g stroke="${c.m}" stroke-width="6" stroke-linecap="round">
      <line x1="176" y1="170" x2="170" y2="138"/><line x1="224" y1="170" x2="230" y2="138"/></g>`;
    return band + prongs + gem(c, 200, 135, 34, c.v === 1 ? 'emerald' : 'round');
  },

  earrings(c) {
    return [138, 262].map((x) => {
      let drop;
      if (c.v === 0) {
        drop = `<line x1="${x}" y1="100" x2="${x}" y2="140" stroke="${c.m}" stroke-width="4"/>
          <circle cx="${x}" cy="192" r="52" fill="none" stroke="${c.m}" stroke-width="10"/>
          <path d="M${x - 44} 166 A52 52 0 0 1 ${x - 18} 146" fill="none" stroke="#fff" stroke-opacity=".6" stroke-width="2.5" stroke-linecap="round"/>`;
      } else if (c.v === 1) {
        drop = `<line x1="${x}" y1="100" x2="${x}" y2="168" stroke="${c.m}" stroke-width="3"/>
          <path d="M${x} 168 C${x + 42} 222 ${x + 40} 290 ${x} 292 C${x - 40} 290 ${x - 42} 222 ${x} 168 Z" fill="${c.s}" stroke="${c.m}" stroke-width="5"/>
          <path d="M${x} 186 C${x + 24} 226 ${x + 22} 272 ${x} 274 C${x - 22} 272 ${x - 24} 226 ${x} 186 Z" fill="none" stroke="#fff" stroke-opacity=".35" stroke-width="1.2"/>
          <ellipse cx="${x - 12}" cy="232" rx="6" ry="14" fill="#fff" opacity=".55"/>`;
      } else {
        drop = `<line x1="${x}" y1="100" x2="${x}" y2="186" stroke="${c.m}" stroke-width="4"/>
          <circle cx="${x}" cy="186" r="6" fill="${c.m}"/>
          ${gem({ ...c, s: c.pearl }, x, 230, 38, 'pearl')}`;
      }
      return `<circle cx="${x}" cy="96" r="12" fill="${c.m}"/>${drop}`;
    }).join('');
  },

  necklace(c) {
    const chain = `
      <path d="M60 50 C80 270 320 270 340 50" fill="none" stroke="${c.m}" stroke-width="2"/>
      <path d="M60 50 C80 270 320 270 340 50" fill="none" stroke="${c.m}" stroke-width="6" stroke-dasharray="7 4" stroke-linecap="round"/>`;
    let pendant;
    if (c.v === 0) {
      pendant = `<circle cx="200" cy="222" r="7" fill="none" stroke="${c.m}" stroke-width="4"/>` + gem(c, 200, 266, 34);
    } else if (c.v === 1) {
      pendant = `<circle cx="200" cy="222" r="6" fill="none" stroke="${c.m}" stroke-width="4"/>
        <path d="M200 228 A54 54 0 1 0 200 336 A66 66 0 0 1 200 228 Z" fill="${c.m}"/>
        <path d="M178 246 A40 40 0 0 0 176 312" fill="none" stroke="#fff" stroke-opacity=".5" stroke-width="3" stroke-linecap="round"/>
        ${gem(c, 204, 334, 9)}`;
    } else {
      pendant = `<circle cx="200" cy="222" r="6" fill="none" stroke="${c.m}" stroke-width="4"/>
        <rect x="190" y="228" width="20" height="112" rx="3" fill="${c.m}"/>
        <line x1="195" y1="236" x2="195" y2="332" stroke="#fff" stroke-opacity=".55" stroke-width="2"/>
        ${gem(c, 200, 262, 6)}${gem(c, 200, 284, 6)}${gem(c, 200, 306, 6)}`;
    }
    return chain + pendant;
  },

  bracelet(c) {
    const cx = 200, cy = 220, rx = 128, ry = 62;
    if (c.v === 1) {
      const stones = [];
      const n = 26;
      for (let i = 0; i < n; i++) {
        const a = (i / n) * Math.PI * 2;
        const x = cx + rx * Math.cos(a), y = cy + ry * Math.sin(a);
        const front = Math.sin(a) > 0;
        stones.push({ y, s: `<g opacity="${front ? 1 : 0.7}">${gem(c, +x.toFixed(1), +y.toFixed(1), front ? 11 : 7)}</g>` });
      }
      stones.sort((a, b) => a.y - b.y);
      return `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="none" stroke="${c.m}" stroke-width="5"/>` + stones.map((s) => s.s).join('');
    }
    if (c.v === 2) {
      return `<path d="${arcTop(cx, cy, rx, ry)}" fill="none" stroke="${c.m}" stroke-width="18" stroke-dasharray="30 7" stroke-linecap="round" opacity=".75"/>
        <path d="${arcBottom(cx, cy, rx, ry)}" fill="none" stroke="${c.m}" stroke-width="22" stroke-dasharray="34 8" stroke-linecap="round"/>
        <path d="${arcBottom(cx, cy, rx, ry)}" fill="none" stroke="#000" stroke-opacity=".2" stroke-width="5" stroke-dasharray="34 8" stroke-linecap="round"/>
        <rect x="186" y="${cy + ry - 14}" width="28" height="28" rx="6" fill="${c.m}" stroke="#000" stroke-opacity=".2"/>`;
    }
    return `<path d="${arcTop(cx, cy, rx, ry)}" fill="none" stroke="${c.m}" stroke-width="24" opacity=".7"/>
      <path d="${arcBottom(cx, cy, rx, ry)}" fill="none" stroke="${c.m}" stroke-width="34"/>
      <path d="${arcBottom(cx, cy, rx - 2, ry - 6)}" fill="none" stroke="#fff" stroke-opacity=".45" stroke-width="3"/>
      <path d="${arcBottom(cx, cy, rx + 4, ry + 8)}" fill="none" stroke="#000" stroke-opacity=".18" stroke-width="2" stroke-dasharray="2 6"/>
      ${gem(c, cx, cy + ry + 2, 13)}`;
  },

  watch(c) {
    const strap = `
      <rect x="160" y="24" width="80" height="130" rx="10" fill="${c.p}"/>
      <rect x="160" y="246" width="80" height="120" rx="10" fill="${c.p}"/>
      <rect x="168" y="30" width="64" height="118" rx="6" fill="none" stroke="#fff" stroke-opacity=".3" stroke-dasharray="4 4"/>
      <rect x="168" y="252" width="64" height="108" rx="6" fill="none" stroke="#fff" stroke-opacity=".3" stroke-dasharray="4 4"/>
      <circle cx="200" cy="305" r="4" fill="#000" opacity=".35"/><circle cx="200" cy="325" r="4" fill="#000" opacity=".35"/><circle cx="200" cy="345" r="4" fill="#000" opacity=".35"/>`;
    const ticks = Array.from({ length: 12 }, (_, i) => {
      const a = (i * Math.PI) / 6, major = i % 3 === 0;
      const r1 = major ? 44 : 50, r2 = 57;
      return `<line x1="${200 + r1 * Math.cos(a)}" y1="${200 + r1 * Math.sin(a)}" x2="${200 + r2 * Math.cos(a)}" y2="${200 + r2 * Math.sin(a)}" stroke-width="${major ? 4 : 2}"/>`;
    }).join('');
    const hands = `<g stroke="${c.metal[0]}" stroke-linecap="round">${ticks}
        <line x1="200" y1="200" x2="${200 + 30 * Math.cos(-2.6)}" y2="${200 + 30 * Math.sin(-2.6)}" stroke-width="5"/>
        <line x1="200" y1="200" x2="${200 + 48 * Math.cos(-0.7)}" y2="${200 + 48 * Math.sin(-0.7)}" stroke-width="3"/>
        <line x1="200" y1="210" x2="${200 + 52 * Math.cos(1.2)}" y2="${200 + 52 * Math.sin(1.2)}" stroke="${c.stoneHex === '#efe6da' ? '#b0453a' : '#fff'}" stroke-width="1.2"/>
      </g><circle cx="200" cy="200" r="5" fill="${c.m}"/>
      <text x="200" y="178" text-anchor="middle" font-family="Manrope, sans-serif" font-size="7" letter-spacing="2.5" fill="${c.metal[0]}" opacity=".85">ORVELLE</text>`;
    if (c.v === 1) {
      return strap + `<rect x="122" y="122" width="156" height="156" rx="26" fill="${c.m}"/>
        <rect x="278" y="190" width="12" height="20" rx="3" fill="${c.m}"/>
        <rect x="136" y="136" width="128" height="128" rx="16" fill="${c.s}"/>
        <path d="M134 160 Q136 136 160 134" fill="none" stroke="#fff" stroke-opacity=".5" stroke-width="3" stroke-linecap="round"/>` + hands;
    }
    return strap + `<circle cx="200" cy="200" r="80" fill="${c.m}"/>
      <rect x="278" y="190" width="14" height="20" rx="3" fill="${c.m}"/>
      <circle cx="200" cy="200" r="70" fill="#000" opacity=".18"/>
      <circle cx="200" cy="200" r="64" fill="${c.s}"/>
      <path d="M134 176 A70 70 0 0 1 176 132" fill="none" stroke="#fff" stroke-opacity=".5" stroke-width="3" stroke-linecap="round"/>` + hands;
  },

  sunglasses(c) {
    let lens;
    if (c.v === 1) lens = 'M-68 -14 C-60 -56 40 -54 70 -48 C76 0 50 46 0 46 C-44 46 -70 22 -68 -14 Z';
    else if (c.v === 2) lens = 'M-48 -46 H48 Q66 -46 66 -28 V28 Q66 46 48 46 H-48 Q-66 46 -66 28 V-28 Q-66 -46 -48 -46 Z';
    else lens = 'M-62 0 A62 62 0 1 0 62 0 A62 62 0 1 0 -62 0 Z';
    const one = (tx, flip) => `<g transform="translate(${tx} 200)${flip ? ' scale(-1 1)' : ''}">
        <path d="${lens}" fill="${c.s}" opacity=".9"/>
        <path d="${lens}" fill="none" stroke="${c.p}" stroke-width="10"/>
        <path d="M-34 -18 L-8 -34" stroke="#fff" stroke-opacity=".45" stroke-width="6" stroke-linecap="round"/>
        <path d="M-30 0 L-18 -8" stroke="#fff" stroke-opacity=".35" stroke-width="4" stroke-linecap="round"/>
      </g>`;
    return `<path d="M60 176 L18 160 M340 176 L382 160" stroke="${c.pd}" stroke-width="9" stroke-linecap="round"/>
      ${one(126, false)}${one(274, true)}
      <path d="M186 188 Q200 172 214 188" fill="none" stroke="${c.p}" stroke-width="9" stroke-linecap="round"/>
      <circle cx="70" cy="172" r="4" fill="${c.m}"/><circle cx="330" cy="172" r="4" fill="${c.m}"/>`;
  },

  bag(c) {
    const clip = `<clipPath id="${c.id}c">`;
    if (c.v === 1) {
      return `<path d="M118 182 C106 30 294 30 282 182" fill="none" stroke="${c.m}" stroke-width="7" stroke-dasharray="10 5" stroke-linecap="round"/>
        ${clip}<rect x="92" y="176" width="216" height="164" rx="22"/></clipPath>
        <rect x="92" y="176" width="216" height="164" rx="22" fill="${c.p}"/>
        <g clip-path="url(#${c.id}c)" stroke="#000" stroke-opacity=".14" stroke-width="2">
          ${Array.from({ length: 12 }, (_, i) => `<line x1="${40 + i * 34}" y1="170" x2="${-60 + i * 34}" y2="350"/><line x1="${-60 + i * 34}" y1="170" x2="${40 + i * 34}" y2="350"/>`).join('')}
        </g>
        <path d="M92 198 Q92 176 114 176 H286 Q308 176 308 198 V250 Q200 276 92 250 Z" fill="${c.pd}" opacity=".55"/>
        <circle cx="200" cy="258" r="15" fill="${c.m}"/><circle cx="200" cy="258" r="7" fill="none" stroke="#000" stroke-opacity=".25" stroke-width="2"/>
        <circle cx="118" cy="182" r="6" fill="none" stroke="${c.m}" stroke-width="4"/><circle cx="282" cy="182" r="6" fill="none" stroke="${c.m}" stroke-width="4"/>`;
    }
    if (c.v === 2) {
      return `<rect x="66" y="160" width="268" height="150" rx="14" fill="${c.p}"/>
        <path d="M66 170 L200 258 L334 170 Z" fill="${c.pd}" opacity=".6"/>
        <path d="M80 176 L200 252 L320 176" fill="none" stroke="#fff" stroke-opacity=".22" stroke-dasharray="4 4"/>
        <rect x="66" y="152" width="268" height="12" rx="6" fill="${c.m}"/>
        ${gem(c, 200, 258, 14)}`;
    }
    return `<path d="M150 178 C150 82 250 82 250 178" fill="none" stroke="${c.pd}" stroke-width="13" stroke-linecap="round"/>
      <circle cx="150" cy="176" r="8" fill="none" stroke="${c.m}" stroke-width="4"/><circle cx="250" cy="176" r="8" fill="none" stroke="${c.m}" stroke-width="4"/>
      <path d="M104 178 H296 L314 334 Q315 346 302 346 H98 Q85 346 86 334 Z" fill="${c.p}"/>
      <path d="M104 178 H296 L290 256 Q200 286 110 256 Z" fill="${c.pd}" opacity=".6"/>
      <path d="M114 188 H286 L281 248 Q200 274 119 248 Z" fill="none" stroke="#fff" stroke-opacity=".25" stroke-dasharray="4 4"/>
      <rect x="186" y="254" width="28" height="20" rx="4" fill="${c.m}"/>
      <rect x="194" y="260" width="12" height="8" rx="2" fill="#000" opacity=".25"/>`;
  },

  scarf(c) {
    let pattern;
    if (c.v === 0) {
      pattern = `<pattern id="${c.id}pt" width="20" height="20" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <rect width="7" height="20" fill="${c.stoneHex}" opacity=".75"/><rect x="11" width="2" height="20" fill="${c.metal[1]}" opacity=".8"/></pattern>`;
    } else if (c.v === 1) {
      pattern = `<pattern id="${c.id}pt" width="26" height="26" patternUnits="userSpaceOnUse">
          <circle cx="6" cy="6" r="2.5" fill="${c.metal[0]}"/><path d="M19 15 l1.6 3.4 3.4 1.6 -3.4 1.6 -1.6 3.4 -1.6 -3.4 -3.4 -1.6 3.4 -1.6 Z" fill="${c.stoneHex}"/></pattern>`;
    } else {
      pattern = `<pattern id="${c.id}pt" width="210" height="210" patternUnits="userSpaceOnUse" x="95" y="95">
          <rect x="12" y="12" width="186" height="186" fill="none" stroke="${c.stoneHex}" stroke-width="8"/>
          <rect x="28" y="28" width="154" height="154" fill="none" stroke="${c.metal[1]}" stroke-width="2"/>
          <circle cx="105" cy="105" r="50" fill="none" stroke="${c.stoneHex}" stroke-width="5"/>
          <polygon points="${pts(16, 105, 105, 36, 0).split(' ').map((p, i) => (i % 2 ? pts(16, 105, 105, 16, 0).split(' ')[i] : p)).join(' ')}" fill="${c.metal[1]}"/>
          <circle cx="28" cy="28" r="7" fill="${c.stoneHex}"/><circle cx="182" cy="28" r="7" fill="${c.stoneHex}"/><circle cx="28" cy="182" r="7" fill="${c.stoneHex}"/><circle cx="182" cy="182" r="7" fill="${c.stoneHex}"/></pattern>`;
    }
    const fringe = Array.from({ length: 30 }, (_, i) => `<line x1="${99 + i * 7}" y1="305" x2="${99 + i * 7}" y2="322"/>`).join('');
    return `<defs>${pattern}</defs>
      <g transform="rotate(-6 200 200)">
        <g stroke="${c.prim}" stroke-width="2">${fringe}</g>
        <rect x="95" y="95" width="210" height="210" fill="${c.p}"/>
        <rect x="95" y="95" width="210" height="210" fill="url(#${c.id}pt)"/>
        <path d="M95 95 L305 305 L95 305 Z" fill="#000" opacity=".1"/>
        <path d="M95 95 L305 305" stroke="#fff" stroke-opacity=".25" stroke-width="2"/>
      </g>`;
  },

  hairclip(c) {
    let body;
    if (c.v === 1) {
      const spots = [[100, 192, 10], [132, 206, 7], [162, 190, 12], [198, 210, 8], [228, 192, 10], [262, 208, 9], [294, 194, 8], [314, 206, 5]];
      body = `<rect x="70" y="176" width="260" height="48" rx="24" fill="${c.p}"/>
        ${spots.map(([x, y, r]) => `<ellipse cx="${x}" cy="${y}" rx="${r * 1.4}" ry="${r}" fill="${c.pd}" opacity=".6"/>`).join('')}
        <rect x="70" y="176" width="260" height="48" rx="24" fill="none" stroke="#fff" stroke-opacity=".2" stroke-width="2"/>
        <rect x="300" y="190" width="22" height="20" rx="4" fill="${c.m}"/>`;
    } else if (c.v === 2) {
      body = `<rect x="70" y="186" width="260" height="28" rx="6" fill="${c.m}"/>
        <rect x="70" y="186" width="260" height="6" rx="3" fill="#fff" opacity=".35"/>
        <rect x="96" y="194" width="40" height="12" fill="#000" opacity=".15"/><rect x="264" y="194" width="40" height="12" fill="#000" opacity=".15"/>
        ${gem(c, 200, 200, 30, 'emerald')}`;
    } else {
      body = `<rect x="70" y="186" width="260" height="28" rx="14" fill="${c.m}"/>
        ${Array.from({ length: 7 }, (_, i) => gem({ ...c, s: c.pearl }, 98 + i * 34, 200, 17, 'pearl')).join('')}`;
    }
    return `<g transform="rotate(-14 200 200)">
      <path d="M84 232 L316 232" stroke="${c.m}" stroke-width="4" stroke-linecap="round" opacity=".7"/>${body}</g>`;
  },

  cufflinks(c) {
    const one = (x, y, rot) => {
      const face = c.v === 1
        ? `<circle r="46" fill="${c.m}"/><circle r="34" fill="${c.s}"/><circle r="34" fill="none" stroke="#000" stroke-opacity=".25" stroke-width="2"/>
           <path d="M-30 -14 A34 34 0 0 1 -12 -32" stroke="#fff" stroke-opacity=".6" stroke-width="3" fill="none" stroke-linecap="round"/>`
        : `<rect x="-46" y="-46" width="92" height="92" rx="12" fill="${c.m}"/><rect x="-33" y="-33" width="66" height="66" rx="5" fill="${c.s}"/>
           <path d="M-33 -33 L33 33 M33 -33 L-33 33" stroke="#fff" stroke-opacity=".18" stroke-width="1.5"/>
           <rect x="-26" y="-26" width="18" height="18" fill="#fff" opacity=".25"/>`;
      return `<g transform="translate(${x} ${y}) rotate(${rot})">
        <rect x="-5" y="40" width="10" height="34" fill="${c.metal[2]}"/>
        <rect x="-28" y="70" width="56" height="13" rx="6.5" fill="${c.m}"/>
        ${face}</g>`;
    };
    return one(140, 170, -8) + one(262, 205, 10);
  },
};

export function renderArt(product, cwIndex = 0) {
  const cw = product.colorways[cwIndex] ?? product.colorways[0];
  const id = 'ov' + ++uid;
  const metal = METALS[cw.metal] || METALS.gold;
  const stone = STONES[cw.stone] || STONES.pearl;
  const prim = cw.primary || '#7a4b35';
  const bg = cw.bg;
  const dark = isDark(bg);
  const c = {
    id,
    v: product.variant,
    m: `url(#${id}m)`,
    s: `url(#${id}s)`,
    p: `url(#${id}p)`,
    pearl: `url(#${id}pl)`,
    pd: shade(prim, -0.35),
    prim,
    metal,
    stoneHex: stone[1],
  };
  const body = DRAW[product.type](c);
  return `<svg viewBox="0 0 400 400" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${product.name}, ${cw.name}">
  <defs>
    <linearGradient id="${id}m" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${metal[0]}"/><stop offset=".5" stop-color="${metal[1]}"/><stop offset="1" stop-color="${metal[2]}"/></linearGradient>
    <radialGradient id="${id}s" cx=".35" cy=".3" r=".85"><stop offset="0" stop-color="${stone[0]}"/><stop offset=".55" stop-color="${stone[1]}"/><stop offset="1" stop-color="${stone[2]}"/></radialGradient>
    <radialGradient id="${id}pl" cx=".35" cy=".3" r=".85"><stop offset="0" stop-color="#fff"/><stop offset=".6" stop-color="#efe6da"/><stop offset="1" stop-color="#b8a68e"/></radialGradient>
    <linearGradient id="${id}p" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${shade(prim, 0.18)}"/><stop offset="1" stop-color="${shade(prim, -0.22)}"/></linearGradient>
    <radialGradient id="${id}sh"><stop offset="0" stop-color="#000" stop-opacity="${dark ? 0.55 : 0.2}"/><stop offset="1" stop-color="#000" stop-opacity="0"/></radialGradient>
    <radialGradient id="${id}bg" cx=".5" cy=".38" r=".75"><stop offset="0" stop-color="${shade(bg, dark ? 0.1 : 0.4)}"/><stop offset="1" stop-color="${bg}"/></radialGradient>
  </defs>
  <rect width="400" height="400" fill="url(#${id}bg)"/>
  <ellipse cx="200" cy="362" rx="140" ry="14" fill="url(#${id}sh)"/>
  ${body}
</svg>`;
}

export function swatchStyle(cw) {
  const metal = (METALS[cw.metal] || METALS.gold)[1];
  const accent = cw.primary || (STONES[cw.stone] || STONES.pearl)[1];
  return `background: linear-gradient(135deg, ${metal} 0 50%, ${accent} 50% 100%)`;
}
