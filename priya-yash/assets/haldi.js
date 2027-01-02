/* Haldi ceremony objects, drawn whole like ritual.js. Every function returns an SVG string. */
window.HALDI = (() => {
  const f = (n) => Math.round(n * 10) / 10, rep = (n, g) => Array.from({ length: n }, (_, i) => g(i)).join("");
  const G = `<defs><linearGradient id="hbr" x1="0" x2="1"><stop offset="0" stop-color="#a4681d"/><stop offset=".35" stop-color="#f6d889"/><stop offset=".7" stop-color="#cf9436"/><stop offset="1" stop-color="#855118"/></linearGradient>
    <linearGradient id="hwd" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#b0733a"/><stop offset="1" stop-color="#7a4520"/></linearGradient>
    <radialGradient id="hpaste" cx=".45" cy=".4" r=".7"><stop offset="0" stop-color="#ffd24a"/><stop offset=".6" stop-color="#f3b21f"/><stop offset="1" stop-color="#d98a12"/></radialGradient></defs>`;
  const mari = (x, y, r, c) => `<g transform="translate(${f(x)} ${f(y)})"><circle r="${r}" fill="${c}"/>${rep(8, (i) => `<circle cx="${f(Math.cos(i * .785) * r * .78)}" cy="${f(Math.sin(i * .785) * r * .78)}" r="${f(r * .38)}" fill="${c}"/>`)}<circle r="${f(r * .42)}" fill="#ffd561" opacity=".8"/></g>`;

  // One hanging genda-phool string: marigolds, a leaf pair now and then, a small red tassel at the end. 30 wide, L long.
  const strand = (L, seed = 0) => { const n = Math.floor((L - 34) / 19); let s = `<path d="M15 0V${L - 30}" stroke="#7a4715" stroke-width="1.200"/>`;
    for (let i = 0; i <= n; i++) { const y = 8 + i * 19; if (i % 5 === 2) s += `<path d="M15 ${y}C4 ${y - 2} 0 ${y + 6} -2 ${y + 12}C8 ${y + 10} 12 ${y + 6} 15 ${y}ZM15 ${y}C26 ${y - 2} 30 ${y + 6} 32 ${y + 12}C22 ${y + 10} 18 ${y + 6} 15 ${y}Z" fill="#4f8a3f" stroke="#2f5f2a" stroke-width=".8"/>`;
      s += mari(15 + ((i + seed) % 2 ? .8 : -.8), y, 9.5, (i + seed) % 3 ? "#f39a1d" : "#f6c02a"); }
    const e = 8 + n * 19 + 10; s += `<circle cx="15" cy="${e + 2}" r="4" fill="#c4232c"/><path d="M11 ${e + 4}L8 ${e + 22}M15 ${e + 5}V${e + 24}M19 ${e + 4}L22 ${e + 22}" stroke="#c4232c" stroke-width="2.200" stroke-linecap="round"/>`;
    return `<svg viewBox="-4 -2 38 ${L + 4}">${s}</svg>`; };

  // Ivory cloth backdrop hung from a brass rod: soft pleats, maroon and gold border, scalloped hem with marigold dots. 600 x 530.
  const drape = () => { const pl = rep(12, (i) => `<rect x="${24 + i * 46}" y="18" width="23" height="470" fill="#000" opacity=".025"/>`);
    const hem = rep(13, (i) => `<path d="M${30 + i * 41.500} 488Q${51 + i * 41.500} 512 ${72 + i * 41.500} 488" fill="#fbf1dc" stroke="#b8892e" stroke-width="1.500"/>`) + rep(13, (i) => mari(51 + i * 41.500, 502, 5.500, i % 2 ? "#f6c02a" : "#e8701c"));
    return `<svg viewBox="0 0 600 530">${G}<path d="M30 14H570V488H30Z" fill="#fbf3e1"/>${pl}
      <path d="M30 14H570V488H30Z" fill="none" stroke="#7b2430" stroke-width="12"/><path d="M42 26H558V476H42Z" fill="none" stroke="#c9963f" stroke-width="2"/>
      <path d="M30 14H570V488H30Z" fill="none" stroke="#c9963f" stroke-width="2"/>${rep(27, (i) => `<path d="M${36 + i * 20} 20l4 -4l4 4l-4 4z" fill="#e6b85a"/>`)}${hem}
      <rect x="6" y="4" width="588" height="12" rx="6" fill="url(#hbr)" stroke="#7a4715"/><circle cx="8" cy="10" r="10" fill="url(#hbr)" stroke="#7a4715"/><circle cx="592" cy="10" r="10" fill="url(#hbr)" stroke="#7a4715"/></svg>`; };

  // Low wooden patla with a red cloth and gold border. 300 x 130.
  const patla = () => `<svg viewBox="0 0 300 130">${G}<ellipse cx="150" cy="122" rx="140" ry="8" fill="#0002"/>
    <g stroke="#5a3214" stroke-width="1.500"><path d="M36 64H264L256 116H246L240 80H60L54 116H44Z" fill="url(#hwd)"/><path d="M60 80Q150 96 240 80" fill="none" stroke="#e2ad63"/></g>
    <path d="M16 40Q150 30 284 40L276 74Q150 66 24 74Z" fill="#b3202a" stroke="#7a1a22" stroke-width="1.500"/><path d="M24 74Q150 66 276 74L270 96Q150 88 30 96Z" fill="#c4232c"/>
    <path d="M30 96Q150 88 270 96" stroke="#e6b85a" stroke-width="5" fill="none"/>${rep(11, (i) => `<circle cx="${40 + i * 22}" cy="${86 - Math.sin(i / 10 * 3.14) * 4}" r="2.500" fill="#f6d889"/>`)}</svg>`;

  // Brass urli of haldi paste with rose petals, marigold heads and two mango leaves. 180 x 130.
  const urli = () => `<svg viewBox="0 0 180 130">${G}<ellipse cx="90" cy="120" rx="80" ry="8" fill="#0002"/>
    ${[-38, 38].map((a, i) => `<g transform="translate(${i ? 150 : 30} 52) rotate(${a})"><path d="M0 0C-10 -12 -8 -30 0 -40C8 -30 10 -12 0 0Z" fill="#4f8a3f" stroke="#2f5f2a"/><path d="M0 -4V-36" stroke="#a9cc7c"/></g>`).join("")}
    <g stroke="#7a4715" stroke-width="1.500"><path d="M10 56Q90 136 170 56Z" fill="url(#hbr)"/><path d="M62 110H118L124 122H56Z" fill="url(#hbr)"/></g>
    <ellipse cx="90" cy="56" rx="80" ry="16" fill="url(#hbr)" stroke="#7a4715" stroke-width="1.500"/><ellipse class="paste" cx="90" cy="57" rx="70" ry="11.500" fill="url(#hpaste)"/>
    <path d="M52 57q10 -5 20 0t20 0t20 0" stroke="#e08f14" stroke-width="1.600" fill="none" opacity=".7"/>
    ${[[62, 53, "#d6365a"], [112, 59, "#d6365a"], [100, 52, "#e4587a"]].map(([x, y, c]) => `<ellipse cx="${x}" cy="${y}" rx="5" ry="3" fill="${c}" transform="rotate(25 ${x} ${y})"/>`).join("")}${mari(78, 60, 6, "#e8701c")}${mari(124, 55, 5.500, "#f6c02a")}</svg>`;

  // Marigold petals scattered on the ground
  const petals = () => { let s = "", r = 7; const rnd = () => ((r = (r * 9301 + 49297) % 233280) / 233280);
    for (let i = 0; i < 46; i++) { const x = f(rnd() * 600), y = f(10 + rnd() * 60), c = ["#f39a1d", "#f6c02a", "#e8701c", "#d6365a"][i % 4]; s += `<ellipse cx="${x}" cy="${y}" rx="4" ry="2.400" fill="${c}" transform="rotate(${f(rnd() * 180)} ${x} ${y})"/>`; }
    return `<svg viewBox="0 0 600 80">${s}</svg>`; };

  return { strand, drape, patla, urli, petals };
})();
