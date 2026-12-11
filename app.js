{
/* ================= icons (24px grid, stroke) ================= */
const P = {
  bolt: 'M13 2L4 14h7l-1 8 9-12h-7z',
  bike: 'M5.5 17.5a3 3 0 1 0 0-.01M17 16a5 5 0 1 0 0-.01M5.5 17.5L10 7h3M10 7l7 9',
  cog: 'M12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6zM12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9L7 7M17 17l2.1 2.1M4.9 19.1L7 17M17 7l2.1-2.1',
  rocket: 'M12 2c3 2.5 4.5 6 4.5 10l-2 4h-5l-2-4C7.5 8 9 4.5 12 2zM12 9.5v.01M9.5 16L7 20l3-1.5M14.5 16L17 20l-3-1.5',
  hammer: 'M4 6h11v5H4zM15 7.5h4M9.5 11v10M7 21h5',
  fan: 'M12 12V3M12 12l7.8 4.5M12 12l-7.8 4.5M12 14a2 2 0 1 0 0-4',
  globe: 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18',
  home: 'M3 11l9-7 9 7v9a1 1 0 0 1-1 1h-5v-6h-6v6H4a1 1 0 0 1-1-1z',
  map: 'M9 4L3 6v14l6-2 6 2 6-2V4l-6 2-6-2zM9 4v14M15 6v14',
  cal: 'M4 6h16v14H4zM4 10h16M8 3v5M16 3v5M8 14h3M13 14h3M8 17h3',
  bulb: 'M9 18h6M10 21h4M12 3a6 6 0 0 0-4 10.5c.8.8 1 1.5 1 2.5h6c0-1 .2-1.7 1-2.5A6 6 0 0 0 12 3z',
  person: 'M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4 21c0-4 4-6 8-6s8 2 8 6',
  info: 'M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20zM12 11v6M12 7.5v.5',
  heart: 'M12 20s-7-4.5-9-9a4.5 4.5 0 0 1 9-3 4.5 4.5 0 0 1 9 3c-2 4.5-9 9-9 9z',
  back: 'M15 5l-7 7 7 7M8 12h12',
  access: 'M12 6.5a1.75 1.75 0 1 0 0-3.5 1.75 1.75 0 0 0 0 3.5zM5 9l7 1.5L19 9M12 10.5V15l-3 6M12 15l3 6',
  speaker: 'M4 9h4l5-4v14l-5-4H4zM16.5 8.5a5 5 0 0 1 0 7M19 6a8.5 8.5 0 0 1 0 12',
  stop: 'M7 7h10v10H7z',
  x: 'M6 6l12 12M18 6L6 18',
  clock: 'M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20zM12 6v6l4 2',
  pin: 'M12 22s7-6.5 7-12a7 7 0 0 0-14 0c0 5.5 7 12 7 12zM12 12.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z',
  stamp: 'M12 2l2.6 5.3 5.9.9-4.3 4.1 1 5.8L12 15.4 6.8 18.1l1-5.8L3.5 8.2l5.9-.9z',
  ticket: 'M3 8a2 2 0 0 0 0 4v4h18v-4a2 2 0 0 1 0-4V4H3zM14 4v16',
  chev: 'M9 5l7 7-7 7',
  chevl: 'M15 5l-7 7 7 7',
  up: 'M5 15l7-7 7 7', down: 'M5 9l7 7 7-7',
  check: 'M4 12.5l5 5L20 6.5',
  eye: 'M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12zM12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6z',
  lift: 'M5 3h14v18H5zM12 3v18M8.5 9l-1.5 2h3zM15.5 13l-1.5-2h3z',
  cup: 'M4 8h13v6a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5zM17 10h1.5a2.5 2.5 0 0 1 0 5H17M8 3v2M12 3v2',
  bag: 'M5 8h14l-1 13H6zM9 8V6a3 3 0 0 1 6 0v2',
  wc: 'M7 7a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3zM17 7a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3zM5 9h4l-.5 6H8v5M6 20v-5H5.5zM15 9h4l1.5 7H18v4M16 20v-4h-2z',
  moon: 'M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z',
  hand: 'M9 11V5a1.5 1.5 0 0 1 3 0v5M12 10V3.5a1.5 1.5 0 0 1 3 0V10M15 10V5a1.5 1.5 0 0 1 3 0v8c0 4.5-3 8-7 8-3 0-4.5-1.5-6-4l-2.5-4.5a1.5 1.5 0 0 1 2.5-1.5L7 13V7a1.5 1.5 0 0 1 3 0',
  lock: 'M6 11h12v10H6zM8.5 11V7.5a3.5 3.5 0 0 1 7 0V11',
  wifi: 'M2 9a15 15 0 0 1 20 0M5.5 12.5a10 10 0 0 1 13 0M9 16a5 5 0 0 1 6 0M12 19.5v.5',
  aid: 'M4 6h16v14H4zM9 6V4h6v2M12 9.5v7M8.5 13h7',
  users: 'M9 11a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7zM2.5 20c0-3.5 3-5.5 6.5-5.5s6.5 2 6.5 5.5M16 4.5a3.5 3.5 0 0 1 0 6.5M18 14.5c2 .6 3.5 2.4 3.5 5.5',
  flask: 'M9 3h6M10 3v6L4.5 18.5A1.7 1.7 0 0 0 6 21h12a1.7 1.7 0 0 0 1.5-2.5L14 9V3M7 15h10',
  shield: 'M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z',
  gift: 'M4 10h16v11H4zM3 7h18v3H3zM12 7v14M12 7S10.5 3 8 3.5 7.5 7 12 7zM12 7s1.5-4 4-3.5S16.5 7 12 7z',
  rain: 'M7 16a5 5 0 1 1 1-9.9A6 6 0 0 1 19 8a4 4 0 0 1 0 8zM9 19l-1 2M13 19l-1 2M17 19l-1 2',
  qr: 'M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h2v2h-2zM18 18h2v2h-2zM14 18h2v2h-2zM18 14h2v2h-2z'
};
const ic = (n, cls = '') => `<svg viewBox="0 0 24 24" class="${cls}" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${P[n]}"/></svg>`;

/* ================= illustrations (400 x 300) ================= */
const W = '#fff';
const bgdeco = `<circle cx="340" cy="40" r="150" fill="#fff" opacity=".09"/><circle cx="40" cy="300" r="110" fill="#000" opacity=".07"/>`;
const ground = `<rect x="0" y="272" width="400" height="28" fill="#000" opacity=".1"/>`;
function spiral(cx, cy, turns, a, b) { let d = ''; for (let i = 0; i <= turns * 60; i++) { const t = i / 60 * 2 * Math.PI, r = a + b * t; d += (i ? 'L' : 'M') + (cx + r * Math.cos(t)).toFixed(1) + ' ' + (cy + r * Math.sin(t)).toFixed(1); } return d; }
function helix(x0, x1, cy, amp, ph) { let d = ''; for (let x = x0; x <= x1; x += 4) { const y = cy + amp * Math.sin((x - x0) / 38 + ph); d += (x === x0 ? 'M' : 'L') + x + ' ' + y.toFixed(1); } return d; }
const ILL = {
  engine: () => `${bgdeco}${ground}<rect x="55" y="250" width="290" height="22" rx="4" fill="${W}"/>
    <rect x="85" y="150" width="70" height="100" rx="8" fill="${W}" opacity=".9"/><rect x="85" y="170" width="70" height="8" fill="#000" opacity=".15"/>
    <rect x="116" y="96" width="8" height="58" fill="${W}"/><rect x="186" y="96" width="26" height="154" fill="${W}" opacity=".75"/>
    <rect x="70" y="76" width="270" height="24" rx="12" fill="${W}"/><circle cx="199" cy="88" r="9" fill="#000" opacity=".25"/>
    <path d="M326 98 L300 196" stroke="${W}" stroke-width="10" stroke-linecap="round"/>
    <circle cx="300" cy="200" r="58" stroke="${W}" stroke-width="12" fill="none"/>${[0, 45, 90, 135].map(a => `<line x1="${300 + 56 * Math.cos(a * Math.PI / 180)}" y1="${200 + 56 * Math.sin(a * Math.PI / 180)}" x2="${300 - 56 * Math.cos(a * Math.PI / 180)}" y2="${200 - 56 * Math.sin(a * Math.PI / 180)}" stroke="${W}" stroke-width="6"/>`).join('')}<circle cx="300" cy="200" r="12" fill="${W}"/>
    <path d="M199 60 L178 40 M199 60 L220 40" stroke="${W}" stroke-width="5"/><circle cx="176" cy="38" r="10" fill="${W}"/><circle cx="222" cy="38" r="10" fill="${W}"/><rect x="196" y="40" width="6" height="36" fill="${W}"/>`,
  ring: () => { let coils = ''; for (let i = 0; i < 16; i++) { const a = (110 + i * 9) * Math.PI / 180; coils += `<line x1="${150 + 62 * Math.cos(a)}" y1="${150 + 62 * Math.sin(a)}" x2="${150 + 108 * Math.cos(a)}" y2="${150 + 108 * Math.sin(a)}" stroke="#E7A266" stroke-width="5"/>`; const b = (-70 + i * 9) * Math.PI / 180; coils += `<line x1="${150 + 62 * Math.cos(b)}" y1="${150 + 62 * Math.sin(b)}" x2="${150 + 108 * Math.cos(b)}" y2="${150 + 108 * Math.sin(b)}" stroke="#E7A266" stroke-width="5"/>`; }
    return `${bgdeco}<circle cx="150" cy="150" r="85" stroke="${W}" stroke-width="40" fill="none"/>${coils}
    <path d="M240 120 C 290 90, 300 120, 310 140" stroke="${W}" stroke-width="5" fill="none"/><path d="M240 180 C 290 210, 300 200, 312 196" stroke="${W}" stroke-width="5" fill="none"/>
    <circle cx="330" cy="170" r="50" fill="${W}"/><circle cx="330" cy="170" r="42" fill="none" stroke="#000" stroke-opacity=".15" stroke-width="3"/><path d="M330 132 L340 170 L330 208 L320 170Z" fill="#B3261E"/><circle cx="330" cy="170" r="6" fill="#222"/>`; },
  pf: () => `${bgdeco}${ground}<circle cx="150" cy="166" r="104" stroke="${W}" stroke-width="10" fill="none"/>${Array.from({ length: 12 }, (_, i) => { const a = i * Math.PI / 6; return `<line x1="150" y1="166" x2="${150 + 100 * Math.cos(a)}" y2="${166 + 100 * Math.sin(a)}" stroke="${W}" stroke-width="3" opacity=".8"/>`; }).join('')}
    <circle cx="150" cy="166" r="10" fill="${W}"/><circle cx="335" cy="240" r="30" stroke="${W}" stroke-width="8" fill="none"/>
    <path d="M150 62 C 230 62, 300 140, 335 240" stroke="${W}" stroke-width="11" fill="none" stroke-linecap="round"/><path d="M150 62 L150 166" stroke="${W}" stroke-width="8"/>
    <path d="M120 54 L182 54" stroke="${W}" stroke-width="8" stroke-linecap="round"/><ellipse cx="190" cy="66" rx="24" ry="9" fill="${W}"/>`,
  motor: () => `${bgdeco}<circle cx="200" cy="150" r="118" fill="${W}" opacity=".95"/>${Array.from({ length: 18 }, (_, i) => { const a = i * 20 * Math.PI / 180; return `<rect x="-11" y="-30" width="22" height="42" rx="5" fill="#E7A266" transform="translate(${200 + 82 * Math.cos(a)} ${150 + 82 * Math.sin(a)}) rotate(${i * 20 + 90})"/>`; }).join('')}
    <circle cx="200" cy="150" r="54" fill="#5A6170"/><circle cx="200" cy="150" r="54" fill="none" stroke="#fff" stroke-opacity=".5" stroke-width="3" stroke-dasharray="10 8"/><circle cx="200" cy="150" r="14" fill="${W}"/>
    <path d="M200 150 L318 150 A118 118 0 0 0 200 32Z" fill="#000" opacity=".22"/>`,
  rocket: () => `${bgdeco}${ground}<path d="M200 22 C 222 50, 228 80, 228 100 L172 100 C 172 80, 178 50, 200 22Z" fill="${W}"/>
    <rect x="172" y="100" width="56" height="150" fill="${W}" opacity=".95"/><rect x="172" y="140" width="56" height="8" fill="#000" opacity=".25"/><rect x="172" y="200" width="56" height="8" fill="#000" opacity=".25"/>
    <path d="M172 210 L140 262 L172 250Z M228 210 L260 262 L228 250Z" fill="${W}"/><path d="M182 250 L218 250 L210 272 L190 272Z" fill="${W}" opacity=".8"/>
    <path d="M190 272 C 194 290, 206 290, 210 272Z" fill="#FFC94D"/><circle cx="200" cy="120" r="11" fill="#000" opacity=".25"/>`,
  hammer: () => `${bgdeco}${ground}<path d="M70 272 L130 40 L160 40 L120 272Z M330 272 L270 40 L240 40 L280 272Z" fill="${W}" opacity=".85"/>
    <rect x="120" y="30" width="160" height="22" rx="4" fill="${W}"/><rect x="170" y="52" width="60" height="70" rx="8" fill="${W}"/><rect x="194" y="122" width="12" height="50" fill="${W}"/>
    <rect x="160" y="172" width="80" height="44" rx="4" fill="${W}"/><path d="M150 272 L165 240 L235 240 L250 272Z" fill="${W}" opacity=".9"/><ellipse cx="200" cy="236" rx="10" ry="12" fill="#FFF3D6"/>`,
  blade: () => `${bgdeco}<rect x="34" y="150" width="26" height="150" fill="${W}" opacity=".6"/><circle cx="47" cy="150" r="22" fill="${W}"/>
    <path d="M60 140 C 150 112, 270 70, 388 52 C 300 92, 170 150, 64 166Z" fill="${W}" opacity=".95"/><path d="M60 140 C 150 118, 270 76, 388 52" stroke="#000" stroke-opacity=".15" stroke-width="4" fill="none"/>
    <path d="M36 140 C 20 110, 10 70, 8 30 C 26 70, 40 110, 52 132Z" fill="${W}" opacity=".7"/>`,
  weather: () => `${bgdeco}${ground}<path d="M80 108 L160 88 L240 108Z" fill="${W}"/><rect x="90" y="108" width="140" height="110" fill="${W}" opacity=".95"/>${[124, 140, 156, 172, 188, 204].map(y => `<line x1="98" x2="222" y1="${y}" y2="${y}" stroke="#000" stroke-opacity=".16" stroke-width="5"/>`).join('')}
    <path d="M100 218 L96 272 M220 218 L224 272" stroke="${W}" stroke-width="8"/><rect x="306" y="80" width="8" height="192" fill="${W}"/>
    <path d="M270 80 L350 80 M310 58 L310 102" stroke="${W}" stroke-width="5"/><circle cx="266" cy="80" r="12" fill="${W}"/><circle cx="354" cy="80" r="12" fill="${W}"/><circle cx="310" cy="54" r="12" fill="${W}"/>
    <circle cx="160" cy="54" r="22" fill="#FFF3B0"/>`,
  ammonite: () => `${bgdeco}<circle cx="200" cy="150" r="118" fill="${W}" opacity=".95"/><path d="${spiral(200, 150, 4.2, 3, 4.4)}" stroke="#000" stroke-opacity=".3" stroke-width="7" fill="none"/>${Array.from({ length: 26 }, (_, i) => { const a = i * 0.52, r1 = 70 + i * .5, r2 = 116; return `<line x1="${200 + r1 * Math.cos(a)}" y1="${150 + r1 * Math.sin(a)}" x2="${200 + r2 * Math.cos(a)}" y2="${150 + r2 * Math.sin(a)}" stroke="#000" stroke-opacity=".12" stroke-width="3"/>`; }).join('')}`,
  orbit: () => `${bgdeco}<circle cx="200" cy="150" r="72" fill="${W}"/><path d="M150 120 C 190 140, 230 110, 260 130" stroke="#000" stroke-opacity=".15" stroke-width="10" fill="none"/>
    <ellipse cx="200" cy="150" rx="170" ry="54" stroke="${W}" stroke-width="5" fill="none" transform="rotate(-18 200 150)" stroke-dasharray="2 12" stroke-linecap="round"/><circle cx="352" cy="102" r="14" fill="#FFC94D"/><circle cx="60" cy="60" r="4" fill="${W}"/><circle cx="330" cy="250" r="3" fill="${W}"/><circle cx="90" cy="240" r="5" fill="${W}"/>`,
  helix: () => `${bgdeco}${Array.from({ length: 16 }, (_, i) => { const x = 50 + i * 20, y1 = 150 + 70 * Math.sin(i * 20 / 38), y2 = 150 + 70 * Math.sin(i * 20 / 38 + Math.PI); return `<line x1="${x}" x2="${x}" y1="${y1}" y2="${y2}" stroke="${W}" stroke-width="5" opacity=".55"/>`; }).join('')}
    <path d="${helix(50, 350, 150, 70, 0)}" stroke="${W}" stroke-width="12" fill="none" stroke-linecap="round"/><path d="${helix(50, 350, 150, 70, Math.PI)}" stroke="#FFC94D" stroke-width="12" fill="none" stroke-linecap="round"/>`,
  atom: () => `${bgdeco}${[0, 60, 120].map(r => `<ellipse cx="200" cy="150" rx="140" ry="46" fill="none" stroke="${W}" stroke-width="7" transform="rotate(${r} 200 150)"/>`).join('')}<circle cx="200" cy="150" r="24" fill="#FFC94D"/>`,
  shield: () => `${bgdeco}<path d="M200 40 L300 78 V150 C300 214 256 250 200 266 C144 250 100 214 100 150 V78Z" fill="${W}"/><path d="M160 150 L190 180 L245 120" stroke="#000" stroke-opacity=".3" stroke-width="14" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`,
  flask: () => `${bgdeco}<path d="M170 40 H230 M178 40 V120 L110 240 C102 256 112 270 130 270 H270 C288 270 298 256 290 240 L222 120 V40" fill="${W}" stroke="${W}" stroke-width="8"/><path d="M134 200 H266 L286 244 C290 256 282 262 270 262 H130 C118 262 110 256 114 244Z" fill="#FFC94D"/><circle cx="180" cy="228" r="10" fill="#fff"/><circle cx="220" cy="214" r="7" fill="#fff"/>`,
  leaf: () => `${bgdeco}<path d="M90 250 C 90 120, 180 50, 330 50 C 330 190, 240 260, 110 250Z" fill="${W}"/><path d="M100 248 C 170 180, 230 120, 300 74" stroke="#000" stroke-opacity=".2" stroke-width="7" fill="none"/>`,
  star: () => `${bgdeco}<path d="M200 30 L232 112 L320 116 L252 172 L276 258 L200 210 L124 258 L148 172 L80 116 L168 112Z" fill="${W}"/><text x="200" y="178" text-anchor="middle" font-family="Lexend" font-weight="700" font-size="46" fill="#000" opacity=".35">100</text>`,
  coaster: () => `${bgdeco}${ground}<path d="M20 70 C 110 70, 120 250, 210 250 C 280 250, 280 140, 330 140 C 370 140, 380 200, 400 220" stroke="${W}" stroke-width="10" fill="none"/>${[60, 100, 140, 290, 330].map(x => `<line x1="${x}" x2="${x}" y1="${x < 200 ? 90 + (x - 60) * 1.2 : 150}" y2="272" stroke="${W}" stroke-width="4" opacity=".55"/>`).join('')}<rect x="44" y="44" width="50" height="26" rx="6" fill="#FFC94D"/><circle cx="56" cy="72" r="7" fill="${W}"/><circle cx="82" cy="72" r="7" fill="${W}"/>`,
  globe: () => `${bgdeco}<circle cx="200" cy="150" r="120" fill="#8D6E63"/><circle cx="200" cy="150" r="111" fill="#E65100"/><circle cx="200" cy="150" r="64" fill="#FFB300"/><circle cx="200" cy="150" r="31" fill="#FFF176"/><circle cx="200" cy="150" r="120" fill="none" stroke="#fff" stroke-width="4" opacity=".7"/>`,
  wave: () => `${bgdeco}<path d="${helix(40, 360, 150, 60, 0)}" stroke="${W}" stroke-width="12" fill="none" stroke-linecap="round"/><path d="${helix(40, 360, 150, 30, 1)}" stroke="#FFC94D" stroke-width="7" fill="none" stroke-linecap="round" opacity=".9"/>`
};
const ill = (n, label = '') => `<svg class="ill" viewBox="0 0 400 300" preserveAspectRatio="xMidYMid meet" role="img" aria-label="${label}">${(ILL[n] || ILL.star)()}</svg>`;

/* ================= state ================= */
const $ = s => document.querySelector(s);
const stage = $('#stage'), view = $('#view'), sheet = $('#sheet');
const S = { cur: 'attract', stack: [], stamps: new Set(), set: { text: 1, hc: false, reach: false, audio: false, lang: 'en' },
  map: { floor: 'g', sel: null, way: false }, won: { tab: 'today', age: 'any', free: false }, tl: 0, sci: 'all',
  sup: { tab: 'give', sel: 'donate', vsel: 0 }, about: 'visit', lvl: 'simple', quiz: {}, layer: null, seen: new Set(), coaster: { h: 20, fr: false, run: false } };
const t0 = Date.now(), base = new Date(); base.setHours(11, 40, 0, 0);
const now = () => new Date(base.getTime() + (Date.now() - t0));
const mins = () => { const d = now(); return d.getHours() * 60 + d.getMinutes(); };
const hm = m => `${String(Math.floor(m / 60)).padStart(2, '0')}:${String(m % 60).padStart(2, '0')}`;
const dayName = off => { const d = new Date(base); d.setDate(d.getDate() + off); return d.toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'short' }); };
const todayHours = () => HOURS[(now().getDay() + 6) % 7];
const short = s => s.split(' (')[0];
const AREA_OF = { 'Discovery Lab': ['f2', 'lab'], 'Planetarium': ['f2', 'planetarium'], 'Little Scientists': ['g', 'learnzone'], 'Engineering Yard': ['out', 'yard'], 'Our Living Planet': ['f1', 'planet'], 'Fossil Hall': ['f1', 'fossil'], 'Whole museum': ['g', 'welcome'], 'Floor 2 and Yard': ['f2', 'space'] };
const floorOfObj = id => Object.values(GALLERIES).find(g => g.objects.includes(id));
const galleryIdOf = id => Object.keys(GALLERIES).find(k => GALLERIES[k].objects.includes(id));

/* ================= speech ================= */
function speak(text) { try { speechSynthesis.cancel(); if (!text) return; const u = new SpeechSynthesisUtterance(text); u.lang = 'en-GB'; u.rate = .95; speechSynthesis.speak(u); } catch (e) { } }
function hush() { try { speechSynthesis.cancel(); } catch (e) { } }

/* ================= navigation ================= */
function go(r, push = true) { hush(); closeSheet(); if (push && S.cur !== r && S.cur !== 'attract') S.stack.push(S.cur); if (S.stack.length > 40) S.stack.shift(); S.cur = r; try { history.replaceState(null, '', '#' + r); } catch (e) { } render(); }
function back() { if (!S.stack.length) return; go(S.stack.pop(), false); }
const SECTION = { home: 'home', map: 'map', gallery: 'map', object: 'map', whatson: 'whatson', learn: 'learn', theme: 'learn', scientists: 'sci', scientist: 'sci', about: 'about', support: 'support' };

function crumbs() {
  const [s, a, b] = S.cur.split('-'); const H = { l: 'Home', r: 'home' }; let c = [H];
  if (s === 'map') c.push({ l: 'Map', r: 'map-g' }, { l: FLOORS[a || 'g'].short === 'Outdoor' ? 'Engineering Yard (outdoors)' : FLOORS[a || 'g'].short + ' floor'.replace('Floor 1 floor', 'Floor 1') });
  if (s === 'gallery') { const g = GALLERIES[a]; c.push({ l: 'Map', r: 'map-' + g.floor }, { l: g.name }); }
  if (s === 'object') { const gk = galleryIdOf(a), g = GALLERIES[gk]; c.push({ l: 'Map', r: 'map-' + g.floor }, { l: g.name.replace(' gallery', ''), r: 'gallery-' + gk }, { l: short(OBJECTS[a].name) }); }
  if (s === 'whatson') c.push({ l: 'What’s On & opening hours' });
  if (s === 'about') c.push({ l: 'About the museum', r: 'about-visit' }, { l: { visit: 'Visiting today', history: 'Our history', research: 'Our research' }[a || 'visit'] });
  if (s === 'scientists') c.push({ l: 'Scientists' });
  if (s === 'scientist') c.push({ l: 'Scientists', r: 'scientists' }, { l: SCIENTISTS[a].name });
  if (s === 'learn') c.push({ l: 'Learn & play' });
  if (s === 'theme') c.push({ l: 'Learn & play', r: 'learn' }, { l: THEMES[a].name });
  if (s === 'support') c.push({ l: 'Support us' }, { l: (a || 'give') === 'give' ? 'Ways to give' : 'Volunteering' });
  return c.map(x => x.l.replace('Floor 1 floor', 'Floor 1').replace('Floor 2 floor', 'Floor 2'));
}
function crumbObjs() {
  const labels = crumbs(); const [s, a] = S.cur.split('-');
  const routes = { home: [], map: ['home', 'map-g'], gallery: ['home', 'map-' + (GALLERIES[a] || {}).floor], object: ['home', 'map-' + (floorOfObj(a) || {}).floor, 'gallery-' + galleryIdOf(a)], whatson: ['home'], about: ['home', 'about-visit'], scientists: ['home'], scientist: ['home', 'scientists'], learn: ['home'], theme: ['home', 'learn'], support: ['home', 'support-give'] }[s] || [];
  return labels.map((l, i) => ({ l, r: i < labels.length - 1 ? routes[i] : null }));
}

function chrome() {
  const sec = SECTION[S.cur.split('-')[0]];
  document.querySelectorAll('#dock [data-go]').forEach(b => b.setAttribute('aria-current', b.dataset.sec === sec ? 'page' : 'false'));
  $('#dock .back').disabled = !S.stack.length;
  const cs = crumbObjs();
  $('#crumbs').innerHTML = `<span class="here">${ic('pin')}You are here:</span>` + cs.map((c, i) => (i ? '<span class="sep">›</span>' : '') + (c.r ? `<button data-go="${c.r}">${c.l}</button>` : `<span class="cur">${c.l}</span>`)).join('');
  $('#stampn').textContent = `${S.stamps.size} of 8 stamps`;
}

function render() {
  const [s, a, b] = S.cur.split('-');
  $('#attract').classList.toggle('on', s === 'attract');
  if (s === 'attract') { return; }
  const fn = { home: vHome, map: vMap, gallery: vGallery, object: vObject, whatson: vWhatsOn, about: vAbout, scientists: vScientists, scientist: vScientist, learn: vLearn, theme: vTheme, support: vSupport }[s] || vHome;
  view.innerHTML = `<div class="page">${fn(a, b)}</div>`;
  chrome(); after(s, a, b); paginate();
  if (S.set.audio) { const h = view.querySelector('h1'); const p = view.querySelector('.head p, .ghead p, .story p'); speak((h ? h.textContent + '. ' : '') + (p ? p.textContent : '')); }
}

/* paging for overflowing text (no swipe on toughened glass) */
function paginate() {
  view.querySelectorAll('.scrollbox').forEach(box => {
    const old = box.nextElementSibling; if (old && old.classList.contains('pager')) old.remove();
    if (box.scrollHeight > box.clientHeight + 4) {
      const p = document.createElement('div'); p.className = 'pager';
      p.innerHTML = `<button class="btn alt" data-pg="-1">${ic('up')}Previous</button><button class="btn alt" data-pg="1">${ic('down')}More</button>`;
      p.addEventListener('click', e => { const t = e.target.closest('[data-pg]'); if (t) box.scrollBy({ top: +t.dataset.pg * box.clientHeight * .85, behavior: 'smooth' }); });
      const upd = () => { p.children[0].disabled = box.scrollTop < 4; p.children[1].disabled = box.scrollTop + box.clientHeight >= box.scrollHeight - 4; };
      box.addEventListener('scroll', upd); box.after(p); upd();
    }
  });
}

/* ================= screens ================= */
function vHome() {
  const m = mins(), [d, h] = todayHours();
  const next = EVENTS.filter(e => e.day === 0 && e.t + e.dur > m).slice(0, 3);
  const greet = m < 720 ? 'Good morning' : m < 1080 ? 'Good afternoon' : 'Good evening';
  const T = [['map-g', 'map', 'brand', 'Map & galleries', 'Find galleries, objects, food and toilets'], ['whatson', 'cal', 'g', 'What’s On', 'Shows, talks and opening hours'], ['learn', 'bulb', 'f1', 'Learn & play', 'Games and experiments to try'],
  ['scientists', 'person', 'f2', 'Scientists', 'The people behind the discoveries'], ['about-visit', 'info', 'out', 'About the museum', 'Visitor help and our 100 year history'], ['support-give', 'heart', 'brand', 'Support us', 'Donate, join or volunteer']];
  return `<div class="home"><section class="card welcome"><div><h1>${greet}. Welcome to Aston Science Museum</h1></div>
    <div class="open">${ic('clock')}<span>Open today ${h.replace(' to ', ' to ')}. Entry is free.</span></div>
    <p style="opacity:.85">Touch a button to start exploring. The buttons along the bottom take you anywhere, at any time.</p>
    <div class="nx"><h3>Happening next</h3>${next.map(e => `<button class="nxi c-${e.floor}" data-ev="${e.id}"><b>${hm(e.t)}</b><span>${e.title}<small>${e.area} · ${e.age} · ${e.price}</small></span>${ic('chev')}</button>`).join('') || '<p>No more events today.</p>'}</div></section>
    <div class="tiles">${T.map(([r, i, c, t, d]) => `<button class="card tile c-${c}" data-go="${r}"><span class="ic">${ic(i)}</span>${ic('chev', 'go')}<h2>${t}</h2><p>${d}</p></button>`).join('')}
    <button class="card passport" data-go="map-g"><span class="disp" style="font-size:1.15em;font-weight:600">Explorer passport</span><span class="slots">${Array.from({ length: 8 }, (_, i) => `<span class="slot ${i < S.stamps.size ? 'got' : ''}">${i < S.stamps.size ? ic('stamp') : ''}</span>`).join('')}</span><span class="muted" style="flex:1">Find objects to collect stamps</span>${ic('chev', 'go')}</button></div></div>`;
}

function planSvg(fl) {
  const fc = `var(--${fl})`; const sel = S.map.sel;
  const wrap = (name, max = 15) => { const w = name.split(' '); const L = []; let cur = ''; w.forEach(x => { if ((cur + ' ' + x).trim().length > max) { L.push(cur.trim()); cur = x; } else cur += ' ' + x; }); L.push(cur.trim()); return L; };
  const icoOf = a => a.facility === 'kiosk' || a.facility === 'cafe' ? 'cup' : a.facility === 'shop' ? 'bag' : /Lift/.test(a.name) ? 'lift' : /Quiet/.test(a.name) ? 'moon' : null;
  const areas = AREAS[fl].map(a => {
    const L = wrap(a.name), fill = a.kind === 'gallery' ? fc : a.kind === 'facility' ? `var(--${fl}-t)` : 'var(--card)';
    const tc = a.kind === 'gallery' ? '#fff' : 'var(--ink)'; const i = icoOf(a);
    return `<g class="area ${sel === a.id ? 'sel' : ''}" data-area="${a.id}" role="button" aria-label="${a.name}"><polygon points="${a.pts}" fill="${fill}" ${a.kind !== 'gallery' ? `style="stroke:var(--line)"` : ''}/>
      ${i ? `<svg x="${a.label[0] - 20}" y="${a.label[1] - 30 - L.length * 13}" width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="${tc}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="${P[i]}"/></svg>` : ''}
      <text x="${a.label[0]}" y="${a.label[1] - (L.length - 1) * 13 + (i ? 18 : 8)}" text-anchor="middle" fill="${tc}">${L.map((l, k) => `<tspan x="${a.label[0]}" dy="${k ? 27 : 0}">${l}</tspan>`).join('')}</text></g>`;
  }).join('');
  let extra = '';
  if (fl === 'g') extra += `<g transform="translate(${KIOSK.x} ${KIOSK.y})"><circle r="30" fill="var(--brand)" opacity=".2"><animate attributeName="r" values="18;40;18" dur="2s" repeatCount="indefinite"/></circle><circle r="16" fill="var(--brand)" stroke="#fff" stroke-width="5"/><rect x="26" y="-17" width="160" height="34" rx="17" fill="var(--brand)"/><text x="106" y="8" text-anchor="middle" font-size="21" font-weight="700" fill="var(--brand-ink)" font-family="Lexend">You are here</text></g>`;
  (MARKS[fl] || []).forEach(m => { extra += `<g class="lm" transform="translate(${m.x} ${m.y})"><circle r="26" style="stroke:${fl === 'g' || fl === 'out' ? '#fff' : fc};fill:${fc}"/><svg x="-15" y="-15" width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="${P[m.ico]}"/></svg><text y="50" text-anchor="middle" fill="#fff">${m.l}</text></g>`; });
  const arr = ARRIVE[fl] && AREAS[fl].find(x => x.id === ARRIVE[fl].area);
  if (S.map.way && sel) {
    const a = AREAS[fl].find(x => x.id === sel);
    if (fl === 'g' && a) extra += `<path class="route" d="M${KIOSK.x} ${KIOSK.y - 18} L${KIOSK.x} 370 L${a.label[0]} 370 L${a.label[0]} ${a.label[1] + 30}"/>`;
    else if (a && arr && a.id !== arr.id) { const sx = arr.label[0], ty = a.label[1] < 430 ? a.label[1] + 40 : a.label[1] - 40; extra += `<path class="route" d="M${sx} 430 L${a.label[0]} 430 L${a.label[0]} ${ty}"/>`; }
  }
  if (arr) { const w = ARRIVE[fl].l.length * 13 + 30; extra += `<g class="startpin lm" transform="translate(${arr.label[0]} 430)"><circle r="14" fill="var(--brand)" stroke="#fff" stroke-width="4"/><rect x="${-w / 2}" y="${ARRIVE[fl].below ? 24 : -58}" width="${w}" height="32" rx="16" fill="var(--brand)"/><text y="${ARRIVE[fl].below ? 47 : -35}" text-anchor="middle" fill="#fff">${ARRIVE[fl].l}</text></g>`; }
  const ground = fl === 'out' ? `<rect x="20" y="30" width="960" height="580" rx="30" fill="var(--out-t)" stroke="var(--out)" stroke-width="4" stroke-dasharray="14 10"/>` : `<rect x="20" y="30" width="960" height="580" rx="16" fill="var(--bg)" stroke="var(--ink)" stroke-width="6"/>`;
  return `<svg viewBox="0 0 1000 640" role="group" aria-label="Floor plan">${ground}${areas}${extra}</svg>`;
}
function vMap(fl = 'g', sel) {
  if (fl !== S.map.floor) { S.map.floor = fl; S.map.sel = null; S.map.way = false; }
  if (sel && sel !== S.map.sel) { S.map.sel = sel; S.map.way = false; }
  const F = FLOORS[fl];
  const order = ['f2', 'f1', 'g', 'out'];
  const a = S.map.sel && AREAS[fl].find(x => x.id === S.map.sel);
  let info;
  if (!a) info = `<span class="kick c-${fl}">${F.short === 'Outdoor' ? 'Outdoors' : F.short + ' floor'}</span><h2>${F.name}</h2><p class="muted">${F.theme}</p><p>${F.intro}</p>
      <div class="look c-${fl}">${ic('hand')}<span>Tap any area on the plan to find out more and get directions.</span></div>
      <div class="acts"><p class="note">${ic('lift')}Step-free: lifts serve every floor and the Yard.</p></div>`;
  else {
    const fac = a.facility && FACILITIES[a.facility];
    const steps = waySteps(fl, a);
    info = `<span class="kick c-${fl}">${a.kind === 'gallery' ? 'Gallery' : a.kind === 'facility' ? 'Food & shopping' : 'Area'} · ${F.short === 'Outdoor' ? 'Outdoors' : F.short.replace('Ground', 'Ground floor')}</span><h2>${a.name}</h2>
      ${fac ? `<div class="openbadge">Open now · ${fac.hours}</div><ul>${fac.lines.map(l => `<li>${l}</li>`).join('')}</ul><p class="note">${ic('access')}${fac.access}</p>` : `<p>${a.blurb}</p>`}
      ${S.map.way ? `<div class="look c-${fl}">${ic('pin')}<div><b>How to get there</b><ol style="margin:.3em 0 0;padding-left:1.1em">${steps.map(s => `<li>${s}</li>`).join('')}</ol></div></div>` : ''}
      <div class="acts">${a.gallery ? `<button class="btn pri c-${fl}" data-go="gallery-${a.gallery}">${ic('eye')}Explore the objects</button>` : ''}
      <button class="btn alt" data-way="1">${ic('pin')}${S.map.way ? 'Hide directions' : 'Show me the way'}</button></div>`;
  }
  return `<div class="mapwrap"><nav class="card lift" aria-label="Choose a floor"><h3>Choose a floor</h3>${order.map(k => `<button class="c-${k}" data-go="map-${k}" aria-pressed="${k === fl}"><b>${{ f2: '2', f1: '1', g: 'G', out: '☀' }[k]}</b><span>${FLOORS[k].short === 'Outdoor' ? 'Outdoor Yard' : FLOORS[k].short.replace('Ground', 'Ground floor')}<br><span class="muted" style="font-weight:400">${FLOORS[k].name}</span></span></button>`).join('')}</nav>
    <section class="card plan c-${fl}"><div class="ptitle"><span class="dot"></span><h2>${F.short === 'Outdoor' ? 'Engineering Yard (outdoors)' : F.short.replace('Ground', 'Ground floor')}: ${F.name}</h2></div>
    <div class="quick"><span class="lab">${ic('pin')}Quick find:</span>${(QUICK[fl] || []).map(([id, l, i]) => `<button class="chip" data-area="${id}" aria-pressed="${S.map.sel === id}">${ic(i)}${l}</button>`).join('')}</div>${planSvg(fl)}
    <div class="legend"><span><i style="background:var(--${fl})"></i>Gallery with objects to explore</span><span><i style="background:var(--${fl}-t);border:2px solid var(--line)"></i>Food and shopping</span><span><i style="background:var(--card);border:2px solid var(--line)"></i>Other areas</span>${MARKS[fl] ? '<span><i style="background:var(--' + fl + ');border-radius:50%;border:2px solid #fff;box-shadow:0 0 0 2px var(--' + fl + ')"></i>Highlight object</span>' : ''}${fl === 'g' ? '<span><i style="background:var(--brand);border-radius:50%"></i>This kiosk</span>' : '<span><i style="background:var(--brand);border-radius:50%"></i>' + ARRIVE[fl].l + ' (this kiosk is on the Ground floor)</span>'}</div></section>
    <aside class="card info c-${fl}">${info}</aside></div>`;
}
function waySteps(fl, a) {
  if (fl === 'g') return [`Turn so the Welcome Desk is in front of you.`, a.label[0] > 600 ? `Walk past the lifts on your right.` : a.label[0] < 330 ? `Turn left at the Welcome Desk.` : `Walk straight ahead.`, `${a.name} is ${a.label[1] < 370 ? 'ahead of you' : 'next to you'}, follow the dashed line on the map.`];
  if (fl === 'out') return ['Walk straight ahead through the Power & Motion gallery.', 'Go through the glass doors at the back marked Engineering Yard.', `${a.name} is in front of you.`];
  return ['Go to the lifts, to the right of the Welcome Desk.', `Take a lift to ${FLOORS[fl].short}.`, `Turn left out of the lift. ${a.name} is signposted in ${fl === 'f1' ? 'teal' : 'violet'}.`];
}

function vGallery(id) {
  const g = GALLERIES[id], F = FLOORS[g.floor];
  return `<header class="ghead c-${g.floor}"><div><span class="kick c-${g.floor}">${F.short === 'Outdoor' ? 'Outdoors' : F.short.replace('Ground', 'Ground floor')} · ${F.theme}</span><h1>${g.name}</h1><p style="margin-top:12px;max-width:62ch">${F.intro}</p></div>
    <div class="row"><button class="btn alt" data-go="map-${g.floor}-${id === 'power' ? 'power' : 'yard'}">${ic('map')}See it on the map</button></div></header>
    <div class="grid4">${g.objects.map(o => { const O = OBJECTS[o]; return `<button class="card ocard c-${g.floor}" data-go="object-${o}"><div class="plate">${ill(O.ill, O.name)}${S.stamps.has(o) ? `<span class="stampmark" title="Stamp collected">${ic('stamp')}</span>` : ''}</div><div class="meta"><span class="muted">${O.date}</span><h3>${O.name}</h3><span class="muted" style="font-size:.85em">${O.spot}</span><span class="foot">${S.stamps.has(o) ? 'Stamp collected' : 'Tap to explore'}${ic('chev')}</span></div></button>`; }).join('')}</div>`;
}
function vObject(id) {
  const O = OBJECTS[id], gk = galleryIdOf(id), g = GALLERIES[gk], fl = g.floor, i = g.objects.indexOf(id), n = g.objects.length;
  const sc = O.scientist && SCIENTISTS[O.scientist], th = THEMES[O.theme];
  return `<div class="detail c-${fl}"><div class="left"><div class="plate">${ill(O.ill, O.name)}</div>
      <div class="row"><button class="btn alt" data-go="object-${g.objects[(i + n - 1) % n]}">${ic('chevl')}Previous</button><span class="muted" style="flex:1;text-align:center;font-weight:700">Object ${i + 1} of ${n}</span><button class="btn alt" data-go="object-${g.objects[(i + 1) % n]}">Next${ic('chev')}</button></div></div>
    <div class="right"><div class="row" style="align-items:flex-start"><div style="flex:1"><span class="kick c-${fl}">${g.name} · ${O.date}</span><h1>${O.name}</h1></div><button class="btn alt listen" data-say="obj" aria-pressed="false">${ic('speaker')}Listen</button></div>
      <div class="facts">${O.facts.map(([k, v]) => `<div><small>${k}</small><b>${v}</b></div>`).join('')}</div>
      <div class="story scrollbox">${O.story.map(p => `<p>${p}</p>`).join('')}<div class="look">${ic('eye')}<span><b>Look closer:</b> ${O.look}</span></div></div>
      <div class="links"><button class="lnk c-${fl}" data-go="map-${fl}-${gk === 'power' ? 'power' : 'yard'}"><i>${ic('pin')}</i><span>Find it<small>${O.spot}</small></span></button>
      ${sc ? `<button class="lnk c-${sc.floor}" data-go="scientist-${O.scientist}"><i>${ic('person')}</i><span>Meet ${sc.name}<small>The scientist behind it</small></span></button>` : ''}
      ${th ? `<button class="lnk c-${th.colour}" data-go="theme-${O.theme}-1"><i>${ic('bulb')}</i><span>Try it yourself<small>${th.name}</small></span></button>` : ''}</div></div></div>`;
}

function evStatus(e) { if (e.day) return { c: '', t: dayName(e.day) }; const m = mins(); if (m >= e.t + e.dur) return { c: 'past', t: 'Finished' }; if (m >= e.t) return { c: 'live', t: 'On now' }; const d = e.t - m; return { c: '', t: d < 60 ? `Starts in ${d} min` : `In ${Math.floor(d / 60)} h ${d % 60 ? d % 60 + ' min' : ''}` }; }
function vWhatsOn() {
  const W = S.won, d = (now().getDay() + 6) % 7;
  const list = EVENTS.filter(e => (W.tab === 'today' ? e.day === 0 : W.tab === 'week' ? e.day >= 1 && e.day <= 7 : e.day > 7))
    .filter(e => W.age === 'any' || e.ages.includes('all') || e.ages.includes(W.age)).filter(e => !W.free || e.price === 'Free');
  const ages = [['any', 'Everyone'], ['under5', 'Under 5s'], ['child', '5 to 11'], ['teen', '12 to 17'], ['adult', 'Adults']];
  return `<div class="won"><aside class="card hours"><h2 class="disp" style="font-size:1.4em">Opening hours</h2><div class="today"><span>Today, ${now().toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long' })}</span><b>${todayHours()[1]}</b><span>Last entry 30 minutes before closing</span></div>
      <div>${HOURS.map((h, i) => `<div class="hrow ${i === d ? 'now' : ''}"><span>${h[0]}${h[2] ? `<small>${h[2]}</small>` : ''}</span><span>${h[1]}</span></div>`).join('')}</div>
      <p class="note">${ic('rain')}The Engineering Yard closes at dusk and in high winds.</p></aside>
    <section class="events"><div class="head"><div class="grow"><h1>What’s On</h1></div><div class="tabs" role="tablist">${[['today', 'Today'], ['week', 'Next 7 days'], ['later', 'Coming soon']].map(([k, l]) => `<button role="tab" aria-selected="${W.tab === k}" data-won-tab="${k}">${l}</button>`).join('')}</div></div>
      <div class="filters"><div class="agegrp"><span class="lab">${ic('users')}Who is it for?</span>${ages.map(([k, l]) => `<button class="chip" aria-pressed="${W.age === k}" data-won-age="${k}">${l}</button>`).join('')}</div><button class="chip" aria-pressed="${W.free}" data-won-free="1">${W.free ? ic('check') : ''}Free only</button></div>
      <div class="elist scrollbox">${list.map(e => { const s = evStatus(e); return `<button class="card ev c-${e.floor} ${s.c}" data-ev="${e.id}"><span class="tm">${hm(e.t)}<small>${e.dur} min</small></span><span><h3>${e.title}</h3><span class="tags"><span class="tag"><span class="dot"></span>${e.area}</span><span class="tag">${e.age}</span><span class="tag ${e.price === 'Free' ? 'free' : 'paid'}">${e.price === 'Free' ? 'Free' : e.price + ' ticket'}</span><span class="tag">${e.type}</span></span></span><span class="st ${s.c}">${s.t}</span></button>`; }).join('') || `<div class="empty card">No events match. Try choosing “Everyone” or turning off “Free only”.</div>`}</div></section></div>`;
}
function openEvent(id) {
  const e = EVENTS.find(x => x.id === id), s = evStatus(e), [fl, ar] = AREA_OF[e.area] || [e.floor, null];
  openSheet(`<div class="bar"><div style="flex:1"><span class="kick c-${e.floor}">${e.type}</span><h2>${e.title}</h2></div><button class="btn alt" data-close="1" aria-label="Close">${ic('x')}Close</button></div>
    <div class="facts" style="grid-template-columns:repeat(4,1fr)"><div><small>When</small><b>${e.day ? dayName(e.day) : 'Today'}, ${hm(e.t)}</b><br><span class="muted">${e.dur} minutes · ${s.t}</span></div><div class="c-${e.floor}"><small>Where</small><b><span class="dot"></span> ${e.area}</b><br><span class="muted">${FLOORS[e.floor].short === 'Outdoor' ? 'Outdoors' : FLOORS[e.floor].short.replace('Ground', 'Ground floor')}</span></div><div><small>Who for</small><b>${e.age}</b></div><div><small>Price</small><b>${e.price === 'Free' ? 'Free, just turn up' : e.price + ' per person'}</b></div></div>
    <p>${e.desc}</p><p class="note">${ic('access')}${e.access}</p>
    ${e.book ? `<div class="qr"><svg viewBox="-1 -1 ${QR.book.n + 2} ${QR.book.n + 2}"><path d="${QR.book.d}" fill="#000"/></svg><div><b>How to book</b><p style="margin:.3em 0">Buy tickets at the Welcome Desk on the Ground floor, or scan this code to book on your phone.</p><p class="note">${ic('lock')}For your safety this screen never asks for payment or personal details.</p></div></div>` : ''}
    <div class="row"><button class="btn pri c-${e.floor}" data-go="map-${fl}${ar ? '-' + ar : ''}">${ic('map')}Show me on the map</button></div>`);
}

const VISIT = [
  { ic: 'access', c: 'brand', t: 'Accessibility & quiet spaces', d: 'Wheelchairs, sensory backpacks, hearing loops and a Quiet Room.', more: ['Free wheelchair and walking-stool loan at the Welcome Desk', 'Sensory backpacks with ear defenders and fidget tools', 'Hearing loops in the Planetarium and talk spaces', 'British Sign Language tours every Saturday at 11:00', 'A Quiet Room on Floor 1 for anyone who needs a break', 'Assistance dogs are always welcome'], go: ['map-f1-quiet', 'Show the Quiet Room'] },
  { ic: 'wc', c: 'g', t: 'Toilets & baby change', d: 'On every floor, next to the lifts.', more: ['Accessible toilets on every floor', 'Baby change on Ground floor and Floor 1', 'A Changing Places toilet with hoist on the Ground floor'], go: ['map-g-lifts', 'Show the nearest toilets'] },
  { ic: 'cup', c: 'g', t: 'Food, drink & picnics', d: 'Particle Café, the Yard Kiosk, and free picnic tables.', more: ['Particle Café, Ground floor, 10:00 to 16:30', 'Yard Kiosk, outdoors, 11:00 to 15:30 in good weather', 'Bring your own lunch to the Science Garden picnic area', 'Free drinking water at every lift lobby'], go: ['map-g-cafe', 'Show the café'] },
  { ic: 'wifi', c: 'f1', t: 'Photos & free Wi-Fi', d: 'Join “ASM-Guest”. Photos without flash are welcome.', more: ['Free Wi-Fi: join the network ASM-Guest, no password needed', 'Take photos for personal use, without flash', 'Please do not photograph other people’s children'], go: null },
  { ic: 'aid', c: 'f2', t: 'Help, first aid & lost property', d: 'Ask anyone wearing a red lanyard.', more: ['Our team wear red lanyards and are happy to help', 'First aid is available from the Welcome Desk', 'Lost a child or an item? Go to the Welcome Desk straight away', 'Children under 12 must be with an adult'], go: ['map-g-welcome', 'Show the Welcome Desk'] },
  { ic: 'shield', c: 'out', t: 'Who we are', d: 'A free museum for everyone since 1926.', more: ['Our mission: to spark curiosity about science in everyone who visits', 'Entry is free, funded by donations, members and grants', 'We are also a research centre working with local universities', 'Registered charity in England and Wales'], go: ['about-history', 'Explore our history'] }
];
function vAbout(tab = 'visit') {
  S.about = tab;
  const tabs = `<div class="tabs" role="tablist">${[['visit', 'Visiting today'], ['history', 'Our history'], ['research', 'Our research']].map(([k, l]) => `<button role="tab" aria-selected="${tab === k}" data-go="about-${k}">${l}</button>`).join('')}</div>`;
  if (tab === 'visit') return `<div class="head"><div class="grow"><h1>About the museum</h1><p>Everything you need for your visit today.</p></div>${tabs}</div>
    <div class="igrid">${VISIT.map((v, i) => `<button class="card icard c-${v.c}" data-visit="${i}"><span class="ic">${ic(v.ic)}</span><h3>${v.t}</h3><p>${v.d}</p><span class="more">Find out more${ic('chev')}</span></button>`).join('')}</div>`;
  if (tab === 'history') {
    const M = TIMELINE[S.tl];
    return `<div class="head"><div class="grow"><h1>100 years of science</h1><p>Tap a year, or use the arrows, to travel through our history.</p></div>${tabs}</div>
    <div class="tl"><section class="card tlview c-brand"><div class="plate" style="--c:var(--brand)">${ill(M.em, M.t)}</div><div><div class="yr">${M.y}</div><h2>${M.t}</h2><p>${M.d}</p><button class="btn alt listen" data-say="tl" aria-pressed="false">${ic('speaker')}Listen</button></div></section>
      <div class="track" role="tablist">${TIMELINE.map((t, i) => `<button data-tl="${i}" aria-current="${i === S.tl}" aria-label="${t.y}: ${t.t}"><span>${t.y}</span><i></i></button>`).join('')}</div>
      <div class="tlnav"><button class="btn alt" data-tl="${S.tl - 1}" ${S.tl ? '' : 'disabled'}>${ic('chevl')}Earlier</button><span class="grow">Milestone ${S.tl + 1} of ${TIMELINE.length}</span><button class="btn alt" data-tl="${S.tl + 1}" ${S.tl < TIMELINE.length - 1 ? '' : 'disabled'}>Later${ic('chev')}</button></div></div>`;
  }
  const R = [['leaf', 'f1', 'Urban heat', 'Using 130 years of our weather station records to understand how Birmingham is warming.'], ['flask', 'f2', 'Materials for clean energy', 'Testing lighter wind turbine blades made from recycled plastics.'], ['users', 'g', 'How families learn', 'Studying which exhibits spark conversations between children and adults. Thank you for helping.']];
  return `<div class="head"><div class="grow"><h1>Our research</h1><p>Behind the galleries, our scientists work on questions that matter to the region.</p></div>${tabs}</div>
    <div class="igrid" style="grid-template-rows:1fr">${R.map(([i, c, t, d]) => `<div class="card icard c-${c}"><span class="ic">${ic(i)}</span><h3>${t}</h3><p style="font-size:1em">${d}</p></div>`).join('')}</div>
    <div class="look c-brand">${ic('info')}<span>Meet our researchers at the free “Meet a Researcher” talks. <button class="btn alt" style="min-height:64px;margin-left:12px" data-go="whatson">See What’s On</button></span></div>`;
}

function vScientists() {
  const f = S.sci, list = Object.entries(SCIENTISTS).filter(([, s]) => f === 'all' || s.floor === f);
  return `<div class="head"><div class="grow"><h1>Inspiring scientists</h1><p>Meet the people behind the objects and ideas in our galleries.</p></div><div class="filters"><span class="lab">Show:</span>${[['all', 'Everyone'], ['g', 'Ground'], ['f1', 'Floor 1'], ['f2', 'Floor 2'], ['out', 'Yard']].map(([k, l]) => `<button class="chip" data-sci="${k}" aria-pressed="${f === k}">${k !== 'all' ? `<span class="dot c-${k}"></span>` : ''}${l}</button>`).join('')}</div></div>
    <div class="sgrid">${list.map(([k, s]) => `<button class="card scard c-${s.floor}" data-go="scientist-${k}"><div class="plate">${ill(s.em, s.name)}</div><div><span class="muted" style="font-size:.8em">${s.years} · ${s.field}</span><h3>${s.name}</h3><p>${s.one}</p></div></button>`).join('')}</div>`;
}
function vScientist(id) {
  const s = SCIENTISTS[id], keys = Object.keys(SCIENTISTS), i = keys.indexOf(id), n = keys.length, O = s.object && OBJECTS[s.object], th = THEMES[s.theme];
  return `<div class="detail c-${s.floor}"><div class="left"><div class="plate medal">${ill(s.em, s.name)}</div>
      <div class="row"><button class="btn alt" data-go="scientist-${keys[(i + n - 1) % n]}">${ic('chevl')}Previous</button><span class="muted" style="flex:1;text-align:center;font-weight:700">${i + 1} of ${n} scientists</span><button class="btn alt" data-go="scientist-${keys[(i + 1) % n]}">Next${ic('chev')}</button></div></div>
    <div class="right"><div class="row" style="align-items:flex-start"><div style="flex:1"><span class="kick c-${s.floor}">${s.field} · ${s.years}</span><h1>${s.name}</h1><p class="muted" style="margin-top:8px">${s.one}</p></div><button class="btn alt listen" data-say="sci" aria-pressed="false">${ic('speaker')}Listen</button></div>
      ${s.quote ? `<div class="quote">“${s.quote}”</div>` : ''}
      <div class="story scrollbox">${s.story.map(p => `<p>${p}</p>`).join('')}<div class="look">${ic('stamp')}<span><b>Why they inspire us:</b> ${s.inspire}</span></div></div>
      <div class="links">${O ? `<button class="lnk c-${s.floor}" data-go="object-${s.object}"><i>${ic('eye')}</i><span>See their work<small>${short(O.name)}</small></span></button>` : `<button class="lnk c-${s.floor}" data-go="map-${s.floor}"><i>${ic('map')}</i><span>Where to find out more<small>${FLOORS[s.floor].name}</small></span></button>`}
      ${th ? `<button class="lnk c-${th.colour}" data-go="${th.ready ? `theme-${s.theme}-1` : 'learn'}"><i>${ic('bulb')}</i><span>Try it yourself<small>${th.name}</small></span></button>` : ''}</div></div></div>`;
}

function vLearn() {
  return `<div class="head"><div class="grow"><h1>Learn & play</h1><p>Short, hands-on activities about the big ideas in our galleries. Each takes about 5 minutes.</p></div></div>
    <div class="lgrid">${Object.entries(THEMES).map(([k, t]) => `<button class="card lcard c-${t.colour} ${t.ready ? '' : 'locked'}" ${t.ready ? `data-go="theme-${k}-1"` : `data-soon="${k}"`}><div class="plate">${ill(t.em, t.name)}</div><div class="meta"><span class="muted" style="font-size:.8em">${FLOORS[t.floor].name} · ${t.ready ? '4 steps · about 5 minutes' : 'Coming soon'}</span><h2>${t.name}</h2><p>${t.intro}</p>${t.ready ? `<span class="start">Start${ic('chev')}</span>` : `<span class="soon">${ic('clock')}Coming in 2027. Tap for details</span>`}</div></button>`).join('')}</div>`;
}
const STEPS = ['The big idea', 'Try it', 'Quiz', 'Find it in the museum'];
function vTheme(id, st = '1') {
  const t = THEMES[id], k = +st; S.seen.add(id + k);
  const stepper = `<div class="steps c-${t.colour}">${STEPS.map((s, i) => `<button data-go="theme-${id}-${i + 1}" ${i + 1 === k ? 'aria-current="step"' : ''} class="${S.seen.has(id + (i + 1)) && i + 1 !== k ? 'done' : ''}"><b>${S.seen.has(id + (i + 1)) && i + 1 !== k ? '✓' : i + 1}</b>${s}</button>`).join('')}</div>`;
  let body = '';
  if (k === 1) body = `<div class="stage2 c-${t.colour}"><section class="card"><span class="kick c-${t.colour}">${t.name}</span><h1 style="font-size:1.9em">The big idea</h1>
      <div class="row"><div class="lvl" role="group" aria-label="Choose a reading level"><button data-lvl="simple" aria-pressed="${S.lvl === 'simple'}">Explain it simply</button><button data-lvl="deep" aria-pressed="${S.lvl === 'deep'}">Tell me more</button></div><button class="btn alt listen" data-say="big" aria-pressed="false" style="min-height:78px">${ic('speaker')}Listen</button></div>
      <div class="story scrollbox">${t.big[S.lvl].map(p => `<p>${p}</p>`).join('')}</div></section>
      <section class="card" style="padding:0;overflow:hidden"><div class="plate" style="height:100%;border-radius:0">${ill(t.em, t.name)}</div></section></div>`;
  if (k === 2) body = id === 'forces' ? tryForces(t) : tryPlanet(t);
  if (k === 3) body = quiz(id, t);
  if (k === 4) body = `<div class="stage2 c-${t.colour}"><section class="card"><span class="kick c-${t.colour}">${t.name}</span><h1 style="font-size:1.9em">See it for real</h1><p>Now find these objects in the museum. Each one shows the science you just explored, and earns a stamp in your Explorer passport.</p>
      <div class="look">${ic('stamp')}<span>You have ${S.stamps.size} of 8 stamps.</span></div><button class="btn pri" style="align-self:flex-start" data-go="learn">${ic('bulb')}Choose another activity</button></section>
      <section class="card"><h2 class="disp" style="font-size:1.3em">Objects to find</h2>${t.find.map(o => { const O = OBJECTS[o], fl = floorOfObj(o).floor; return `<button class="lnk c-${fl}" data-go="object-${o}"><i>${ic('eye')}</i><span>${O.name}<small>${FLOORS[fl].name} · ${O.spot}</small></span></button>`; }).join('')}</section></div>`;
  return `${stepper}${body}<div class="lfoot"><button class="btn alt" data-go="${k > 1 ? `theme-${id}-${k - 1}` : 'learn'}">${ic('chevl')}${k > 1 ? 'Previous step' : 'All activities'}</button>${k < 4 ? `<button class="btn pri c-${t.colour}" data-go="theme-${id}-${k + 1}">Next: ${STEPS[k]}${ic('chev')}</button>` : `<button class="btn pri c-${t.colour}" data-go="learn">Finish${ic('check')}</button>`}</div>`;
}
const CH = { 10: 260, 20: 175, 40: 60 };
function trackPath(h) { const y = CH[h]; return `M30 ${y} C 190 ${y}, 200 380, 380 380 L 690 380`; }
function tryForces(t) {
  const C = S.coaster;
  return `<div class="stage2 c-${t.colour}" style="grid-template-columns:1.3fr 1fr"><section class="card" style="padding:20px"><svg id="coast" viewBox="0 0 720 420" style="flex:1;width:100%">
      <line x1="20" y1="404" x2="710" y2="404" stroke="var(--line)" stroke-width="6"/>${[10, 20, 40].map(h => `<line x1="20" x2="70" y1="${CH[h]}" y2="${CH[h]}" stroke="var(--line)" stroke-width="2" stroke-dasharray="6 6"/><text x="74" y="${CH[h] - 8}" font-size="20" fill="var(--ink2)" font-weight="700">${h} m</text>`).join('')}
      <path id="trk" d="${trackPath(C.h)}" stroke="var(--ink)" stroke-width="10" fill="none" stroke-linecap="round"/>
      <g id="cart"><rect x="-26" y="-34" width="52" height="28" rx="7" fill="var(--c)"/><circle cx="-14" cy="-6" r="7" fill="var(--ink)"/><circle cx="14" cy="-6" r="7" fill="var(--ink)"/></g></svg></section>
    <section class="card" style="gap:14px"><h1 style="font-size:1.5em">Rollercoaster lab</h1><p style="margin:0">Choose a hill, then let the cart go. Watch its energy change.</p>
      <div class="row" style="gap:12px"><b style="width:120px">Hill</b>${[10, 20, 40].map(h => `<button class="chip" data-h="${h}" aria-pressed="${C.h === h}">${h} m</button>`).join('')}</div>
      <div class="row" style="gap:12px"><b style="width:120px">Friction</b><button class="chip" data-fr="0" aria-pressed="${!C.fr}">Off</button><button class="chip" data-fr="1" aria-pressed="${C.fr}">On (real world)</button></div>
      <div class="bars"><div class="barr"><span>Stored energy</span><span class="b"><i id="b1" style="width:100%"></i></span><span id="v1">100%</span></div><div class="barr"><span>Movement energy</span><span class="b"><i id="b2"></i></span><span id="v2">0%</span></div><div class="barr"><span>Heat and sound</span><span class="b"><i id="b3" style="background:var(--bad)"></i></span><span id="v3">0%</span></div></div>
      <div class="row" style="margin-top:auto;flex-wrap:nowrap;align-items:stretch"><div id="res" class="result" style="flex:1;font-size:.9em" aria-live="polite">Press Release to let the cart go.</div><button class="btn pri" id="go">${ic('chev')}Release</button></div></section></div>`;
}
function runCoaster() {
  const C = S.coaster; if (C.run) return; C.run = true;
  const path = $('#trk'), cart = $('#cart'), L = path.getTotalLength(), y0 = CH[C.h], yb = 380, T = 2600 * Math.sqrt(C.h / 20) ** .3, st = performance.now();
  const ease = x => x < .55 ? (x / .55) ** 2 * .55 : .55 + (x - .55);
  const frame = tm => {
    const p = Math.min(1, (tm - st) / T), q = Math.min(1, ease(p)), pt = path.getPointAtLength(q * L), pt2 = path.getPointAtLength(Math.min(L, q * L + 1));
    const ang = Math.atan2(pt2.y - pt.y, pt2.x - pt.x) * 180 / Math.PI; cart.setAttribute('transform', `translate(${pt.x} ${pt.y}) rotate(${ang})`);
    const drop = Math.min(1, (pt.y - y0) / (yb - y0)), heat = C.fr ? .16 * q : 0, mov = Math.max(0, drop - heat), sto = 1 - drop;
    [[sto, 1], [mov, 2], [heat, 3]].forEach(([v, i]) => { const b = $('#b' + i); if (!b) return; b.style.width = (v * 100).toFixed(0) + '%'; $('#v' + i).textContent = (v * 100).toFixed(0) + '%'; });
    if (p < 1 && $('#cart')) requestAnimationFrame(frame); else { C.run = false; const v = Math.sqrt(2 * 9.81 * C.h) * (C.fr ? .92 : 1) * 3.6, kmh = Math.round(v); const cmp = kmh < 55 ? 'as fast as a car in town' : kmh < 80 ? 'as fast as a car on a main road' : 'almost motorway speed'; const r = $('#res'); if (r) r.innerHTML = `Top speed <b>${kmh} km/h</b>, ${cmp}. ${C.fr ? 'Friction turned some energy into heat.' : 'Now try with friction on.'}`; }
  };
  requestAnimationFrame(frame);
}
function tryPlanet(t) {
  const L = t.layers, sel = L.find(l => l.id === S.layer), R = { crust: 290, mantle: 274, outer: 150, inner: 72 }, col = { crust: '#8D6E63', mantle: '#E65100', outer: '#FFB300', inner: '#FFF176' };
  return `<div class="stage2 c-${t.colour}" style="grid-template-columns:1fr 1.1fr"><section class="card" style="align-items:center;justify-content:center"><svg class="earth" viewBox="0 -30 620 660" style="width:100%;max-height:600px">
      ${L.map(l => `<circle class="ly ${S.layer && S.layer !== l.id ? 'dim' : ''}" data-layer="${l.id}" cx="310" cy="310" r="${R[l.id]}" fill="${col[l.id]}" stroke="${S.layer === l.id ? 'var(--ink)' : '#fff'}" stroke-width="${S.layer === l.id ? 8 : 3}" role="button" aria-label="${l.n}"/>`).join('')}
      ${L.map(l => `<text x="310" y="${310 - R[l.id] + (l.id === 'inner' ? 80 : l.id === 'crust' ? -10 : 44)}" text-anchor="middle" font-size="24" font-weight="700" fill="${l.id === 'crust' ? 'var(--ink)' : '#1a1a1a'}" pointer-events="none">${l.n}</text>`).join('')}</svg></section>
    <section class="card" style="gap:14px"><h1 style="font-size:1.5em">Journey to the centre of the Earth</h1><p style="margin:0">Tap a layer to dig deeper.</p>
      <div class="layers">${L.map(l => `<button class="chip" data-layer="${l.id}" aria-pressed="${S.layer === l.id}"><i style="background:${col[l.id]}"></i>${l.n}</button>`).join('')}</div>
      ${sel ? `<div class="facts" style="grid-template-columns:1fr 1fr 1fr"><div><small>Depth</small><b>${sel.depth}</b></div><div><small>Temperature</small><b>${sel.temp}</b></div><div><small>Made of</small><b>${sel.state}</b></div></div><div class="look">${ic('eye')}<span><b>Amazing fact:</b> ${sel.fact}</span></div>` : `<div class="look">${ic('hand')}<span>Start with the crust, the layer you are standing on.</span></div>`}
      <p class="note" style="margin-top:auto">Layers explored: ${L.filter(l => S.seen.has('layer' + l.id)).length} of ${L.length}. Picture not to scale.</p></section></div>`;
}
function quiz(id, t) {
  const Q = S.quiz[id] || (S.quiz[id] = { i: 0, pick: null, score: 0 });
  if (Q.i >= t.quiz.length) return `<div class="stage2 c-${t.colour}"><section class="card" style="justify-content:center"><span class="kick c-${t.colour}">Quiz complete</span><h1 style="font-size:2.4em">You scored ${Q.score} out of ${t.quiz.length}</h1><p>${Q.score === t.quiz.length ? 'Perfect! You are a real scientist.' : 'Great effort. Every scientist learns by getting things wrong first.'}</p><button class="btn alt" data-qreset="${id}" style="align-self:flex-start">Try the quiz again</button></section><section class="card" style="padding:0;overflow:hidden"><div class="plate" style="height:100%;border-radius:0">${ill('star', 'Well done')}</div></section></div>`;
  const q = t.quiz[Q.i], done = Q.pick !== null;
  return `<div class="stage2 c-${t.colour}" style="grid-template-columns:1.2fr 1fr"><section class="card"><span class="kick c-${t.colour}">Question ${Q.i + 1} of ${t.quiz.length}</span><h1 style="font-size:1.6em">${q.q}</h1>
      <div class="qopts">${q.a.map((a, i) => `<button class="qopt ${done && i === q.c ? 'right' : done && i === Q.pick ? 'wrong' : ''}" data-qa="${i}" ${done ? 'disabled' : ''}><i>${'ABC'[i]}</i>${a}${done && i === q.c ? ic('check') : done && i === Q.pick ? ic('x') : ''}</button>`).join('')}</div></section>
    <section class="card">${done ? `<div class="feedback ${Q.pick === q.c ? 'ok' : 'no'}" aria-live="polite">${ic(Q.pick === q.c ? 'check' : 'x')}<span>${Q.pick === q.c ? 'Correct!' : 'Not quite.'} ${q.why}</span></div><button class="btn pri" data-qnext="${id}" style="margin-top:auto">${Q.i + 1 < t.quiz.length ? 'Next question' : 'See my score'}${ic('chev')}</button>` : `<div class="look">${ic('hand')}<span>Tap the answer you think is right. There is no time limit.</span></div><p class="muted">Score so far: ${Q.score}</p>`}</section></div>`;
}

function vSupport(tab = 'give') {
  S.sup.tab = tab; const G = SUPPORT.give, V = SUPPORT.vol;
  const tabs = `<div class="tabs" role="tablist"><button role="tab" aria-selected="${tab === 'give'}" data-go="support-give">Ways to give</button><button role="tab" aria-selected="${tab === 'vol'}" data-go="support-vol">Volunteering</button></div>`;
  const qr = k => `<div class="qr"><svg viewBox="-1 -1 ${QR[k].n + 2} ${QR[k].n + 2}"><path d="${QR[k].d}" fill="#000"/></svg><div><b>Scan with your phone</b><p style="margin:.3em 0">Opens our secure website. You can also ask at the Welcome Desk.</p></div></div>`;
  if (tab === 'give') { const g = G.find(x => x.id === S.sup.sel) || G[0];
    return `<div class="head"><div class="grow"><h1>Support your museum</h1><p>Entry is free for everyone, thanks to people like you.</p></div>${tabs}</div>
    <div class="sup"><div class="glist">${G.map(x => `<button class="card gcard" data-give="${x.id}" aria-pressed="${x.id === g.id}"><span class="ic" style="width:60px;height:60px;border-radius:14px;background:var(--brand);color:#fff;display:grid;place-items:center">${ic({ donate: 'heart', member: 'users', adopt: 'gift', giftaid: 'shield' }[x.id])}</span><h3>${x.t}</h3><p>${x.d}</p></button>`).join('')}</div>
      <section class="card gdet"><h2>${g.t}</h2><ul style="margin:0;padding-left:1.1em">${g.more.map(m => `<li>${m}</li>`).join('')}</ul>${g.qr ? qr(g.id) : ''}<p class="note" style="margin-top:auto">${ic('lock')}For your safety this screen never takes payment or personal details.</p></section></div>`; }
  const v = V[S.sup.vsel];
  return `<div class="head"><div class="grow"><h1>Volunteer with us</h1><p>Share your time, meet new people and learn new skills. No science degree needed.</p></div>${tabs}</div>
    <div class="sup"><div class="glist">${V.map((x, i) => `<button class="card gcard" data-vol="${i}" aria-pressed="${i === S.sup.vsel}"><h3>${x.t}</h3><p>${x.time} · Age ${x.age}</p></button>`).join('')}</div>
      <section class="card gdet"><span class="kick c-brand">${v.time} · Age ${v.age}</span><h2>${v.t}</h2><p>${v.d}</p><p>All volunteers get training, a uniform, travel expenses and a free café drink every shift.</p>${qr('volunteer')}</section></div>`;
}

/* ================= sheets ================= */
function openSheet(html) { sheet.innerHTML = `<div class="box" role="dialog" aria-modal="true">${html}</div>`; sheet.classList.add('on'); }
function closeSheet() { sheet.classList.remove('on'); sheet.innerHTML = ''; clearInterval(S.cd); }
function openAccess() {
  const st = S.set, opt = (k, v, l) => `<button class="chip" data-set="${k}" data-v="${v}" aria-pressed="${String(st[k]) === String(v)}">${l}</button>`;
  openSheet(`<div class="bar"><h2>Make the guide easier to use</h2><button class="btn alt" data-close="1">${ic('check')}Done</button></div>
    <div class="facts" style="grid-template-columns:1fr 1fr;gap:20px">
      <div><small>Text size</small><div class="row" style="margin-top:8px">${opt('text', 1, 'Standard')}${opt('text', 2, 'Large')}${opt('text', 3, 'Extra large')}</div></div>
      <div><small>Colours</small><div class="row" style="margin-top:8px">${opt('hc', false, 'Standard')}${opt('hc', true, 'High contrast')}</div><p class="muted" style="font-size:.75em;margin:8px 0 0">High contrast is easier to read in bright sunlight.</p></div>
      <div><small>Reach</small><div class="row" style="margin-top:8px">${opt('reach', false, 'Standard')}${opt('reach', true, 'Lower the screen')}</div><p class="muted" style="font-size:.75em;margin:8px 0 0">Moves everything down for wheelchair users and children. Buttons stay full size.</p></div>
      <div><small>Read pages aloud</small><div class="row" style="margin-top:8px">${opt('audio', false, 'Off')}${opt('audio', true, 'On')}</div><p class="muted" style="font-size:.75em;margin:8px 0 0">Use the headphone socket below the screen, or listen through the speaker.</p></div></div>
    <div><small>Language</small><div class="row langs" style="margin-top:8px">${LANGS.map(([k, n]) => `<button class="chip" lang="${k}" data-set="lang" data-v="${k}" aria-pressed="${st.lang === k}">${n}</button>`).join('')}</div><p class="muted" style="font-size:.75em;margin:8px 0 0">Language names are shown in their own language. In this prototype the menu changes language; the full guide would translate every page and recorded narration.</p></div>
    <p class="note">${ic('info')}Settings reset when you leave, so the next visitor starts fresh.</p>`);
}
/* language: the menu is translated to demonstrate the idea (Welsh, Polish, Urdu and Chinese reflect visitors to a Birmingham museum) */
const LANGS = [['en', 'English'], ['cy', 'Cymraeg'], ['pl', 'Polski'], ['ur', 'اردو'], ['zh', '中文']];
const DOCK_T = {
  en: { back: 'Back', home: 'Home', map: 'Map', whatson: 'What’s On', learn: 'Learn & play', sci: 'Scientists', about: 'About', support: 'Support us', acc: 'Text size, access & language' },
  cy: { back: 'Yn ôl', home: 'Hafan', map: 'Map', whatson: 'Beth sydd ymlaen', learn: 'Dysgu a chwarae', sci: 'Gwyddonwyr', about: 'Amdanom ni', support: 'Ein cefnogi', acc: 'Maint testun, hygyrchedd ac iaith' },
  pl: { back: 'Wstecz', home: 'Start', map: 'Mapa', whatson: 'Wydarzenia', learn: 'Nauka i zabawa', sci: 'Naukowcy', about: 'O muzeum', support: 'Wesprzyj nas', acc: 'Tekst, dostępność i język' },
  ur: { back: 'واپس', home: 'ہوم', map: 'نقشہ', whatson: 'آج کیا ہے', learn: 'سیکھیں اور کھیلیں', sci: 'سائنسدان', about: 'تعارف', support: 'ہماری مدد کریں', acc: 'متن، رسائی اور زبان' },
  zh: { back: '返回', home: '首页', map: '地图', whatson: '今日活动', learn: '学习与游戏', sci: '科学家', about: '关于我们', support: '支持我们', acc: '字号、无障碍与语言' }
};
function applyLang() { const T = DOCK_T[S.set.lang] || DOCK_T.en; document.querySelectorAll('#dock .dl').forEach(x => { x.textContent = T[x.dataset.k]; x.lang = S.set.lang; x.dir = S.set.lang === 'ur' ? 'rtl' : 'ltr'; }); }
function applySet() { applyLang(); const r = document.documentElement; r.classList.toggle('hc', S.set.hc); r.classList.toggle('t2', S.set.text == 2); r.classList.toggle('t3', S.set.text == 3); r.classList.toggle('reach', S.set.reach); }
function toast(html) { const t = $('#toast'); t.innerHTML = html; t.classList.add('on'); clearTimeout(S.tt); S.tt = setTimeout(() => t.classList.remove('on'), 2600); }

/* ================= after-render hooks ================= */
function after(s, a, b) {
  if (s === 'object' && !S.stamps.has(a)) { S.stamps.add(a); chrome(); setTimeout(() => toast(`${ic('stamp')}Stamp collected! ${S.stamps.size} of 8 in your Explorer passport`), 400); }
  if (s === 'theme' && b === '2' && a === 'forces') { const C = S.coaster, p = $('#trk'), pt = p.getPointAtLength(0); $('#cart').setAttribute('transform', `translate(${pt.x} ${pt.y})`); }
}

/* ================= events ================= */
let last = Date.now();
stage.addEventListener('pointerdown', () => { last = Date.now(); }, true);
stage.addEventListener('click', e => {
  const t = e.target.closest('button,[data-area],[data-layer]'); if (!t) { if (S.cur === 'attract') go('home', false); return; }
  const d = t.dataset;
  if (S.cur === 'attract' && !d.go) { go('home', false); return; }
  if (d.go) return go(d.go);
  if (d.close) return closeSheet();
  if (t.classList.contains('back')) return back();
  if (t.classList.contains('acc')) return openAccess();
  if (d.ev) return openEvent(d.ev);
  if (d.area) { S.map.sel = S.map.sel === d.area ? null : d.area; S.map.way = false; return go(`map-${S.map.floor}${S.map.sel ? '-' + S.map.sel : ''}`, false); }
  if (d.way) { S.map.way = !S.map.way; return render(); }
  if (d.wonTab) { S.won.tab = d.wonTab; return render(); }
  if (d.wonAge) { S.won.age = d.wonAge; return render(); }
  if (d.wonFree) { S.won.free = !S.won.free; return render(); }
  if (d.visit) { const v = VISIT[+d.visit]; return openSheet(`<div class="bar c-${v.c}"><div style="flex:1"><span class="kick c-${v.c}">Visiting today</span><h2>${v.t}</h2></div><button class="btn alt" data-close="1">${ic('x')}Close</button></div><ul style="margin:0;padding-left:1.1em">${v.more.map(m => `<li style="margin-bottom:.4em">${m}</li>`).join('')}</ul>${v.go ? `<div class="row"><button class="btn pri c-${v.c}" data-go="${v.go[0]}">${ic(v.go[0].startsWith('map') ? 'map' : 'clock')}${v.go[1]}</button></div>` : ''}`); }
  if (d.tl !== undefined) { S.tl = Math.max(0, Math.min(TIMELINE.length - 1, +d.tl)); return render(); }
  if (d.sci) { S.sci = d.sci; return render(); }
  if (d.soon) { const th = THEMES[d.soon]; return openSheet(`<div class="bar"><div style="flex:1"><span class="kick c-${th.colour}">Coming soon</span><h2>${th.name}</h2></div><button class="btn alt" data-close="1">${ic('x')}Close</button></div><p>${th.intro}</p><p>${th.soon}</p><div class="row"><button class="btn pri c-${th.colour}" data-go="whatson">${ic('cal')}See today’s shows</button><button class="btn alt" data-go="map-${th.floor}">${ic('map')}Show ${FLOORS[th.floor].short} on the map</button></div>`); }
  if (d.lvl) { S.lvl = d.lvl; return render(); }
  if (d.h) { S.coaster.h = +d.h; return render(); }
  if (d.fr) { S.coaster.fr = d.fr === '1'; return render(); }
  if (t.id === 'go') return runCoaster();
  if (d.layer) { S.layer = d.layer; S.seen.add('layer' + d.layer); return render(); }
  if (d.qa !== undefined) { const [, id] = S.cur.split('-'), Q = S.quiz[id], q = THEMES[id].quiz[Q.i]; Q.pick = +d.qa; if (Q.pick === q.c) Q.score++; return render(); }
  if (d.qnext) { const Q = S.quiz[d.qnext]; Q.i++; Q.pick = null; return render(); }
  if (d.qreset) { S.quiz[d.qreset] = { i: 0, pick: null, score: 0 }; return render(); }
  if (d.give) { S.sup.sel = d.give; return render(); }
  if (d.vol !== undefined) { S.sup.vsel = +d.vol; return render(); }
  if (d.set) { const v = d.v === 'true' ? true : d.v === 'false' ? false : isNaN(+d.v) ? d.v : +d.v; S.set[d.set] = v; applySet(); openAccess(); render(); return; }
  if (d.say) { if (t.getAttribute('aria-pressed') === 'true') { hush(); t.setAttribute('aria-pressed', 'false'); return; } const txt = [...view.querySelectorAll('h1,.facts,.story p,.story .look,.tlview p,.quote')].map(x => x.textContent).join('. '); speak(txt); t.setAttribute('aria-pressed', 'true'); return; }
  if (d.idle === 'stay') { closeSheet(); last = Date.now(); return; }
  if (d.idle === 'reset') return reset();
});
sheet.addEventListener('click', e => { if (e.target === sheet) closeSheet(); });

/* idle timeout: privacy + hygiene for a shared public screen */
function reset() { closeSheet(); hush(); S.stack = []; S.stamps.clear(); S.seen.clear(); S.quiz = {}; S.set = { text: 1, hc: false, reach: false, audio: false, lang: 'en' }; S.map = { floor: 'g', sel: null, way: false }; S.won = { tab: 'today', age: 'any', free: false }; S.tl = 0; S.layer = null; applySet(); S.cur = 'attract'; try { history.replaceState(null, '', '#attract'); } catch (e) { } render(); }
setInterval(() => {
  const c = now(); $('#clk').textContent = hm(c.getHours() * 60 + c.getMinutes()); $('#opn').textContent = 'Open until ' + (todayHours()[1].split(' to ')[1] || 'closed');
  if (S.cur === 'attract' || sheet.querySelector('[data-idle]')) return;
  if (Date.now() - last > 90000) {
    let n = 20; openSheet(`<div class="bar"><h2>Are you still exploring?</h2></div><p>To protect your privacy, the guide will clear what you have looked at and start again in</p><div class="countdown" id="cdn">20 seconds</div><div class="row"><button class="btn pri" data-idle="stay">${ic('hand')}Yes, I’m still here</button><button class="btn alt" data-idle="reset">Finish and start again</button></div>`);
    S.cd = setInterval(() => { n--; const el = $('#cdn'); if (el) el.textContent = n + ' seconds'; if (n <= 0) reset(); }, 1000);
  }
}, 1000);

/* attract screen */
const FACTS = ['Did you know? Our beam engine is 238 years old and still runs.', 'Did you know? The Black Arrow rocket put a satellite in orbit that is still there today.', 'Did you know? The Earth’s core is as hot as the surface of the Sun.', 'Did you know? Volunteers have read our weather station every day since 1893.'];
let fi = 0; setInterval(() => { fi = (fi + 1) % FACTS.length; const f = $('#fact'); if (f) f.textContent = FACTS[fi]; }, 6000);
$('#attract').addEventListener('click', () => { last = Date.now(); go('home', false); });
$('#floors').innerHTML = ['f2', 'f1', 'g', 'out'].map(k => `<div class="fl c-${k}"><b>${{ f2: '2', f1: '1', g: 'G', out: '☀' }[k]}</b><span>${FLOORS[k].name}<small>${FLOORS[k].theme}</small></span></div>`).join('');

/* fit the 1920x1080 kiosk stage to any window */
function fit() { const s = Math.min(innerWidth / 1920, innerHeight / 1080); stage.style.transform = `translate(${(innerWidth - 1920 * s) / 2}px,${(innerHeight - 1080 * s) / 2}px) scale(${s})`; }
addEventListener('resize', fit); fit();
function fromHash() { const h = location.hash.slice(1); if (h && h !== S.cur) { S.cur = h; render(); } }
addEventListener('hashchange', fromHash);
const h0 = location.hash.slice(1); S.cur = h0 || 'attract'; render();
}
