/* Props drawn as line art to sit beside the card's own pieces. Each returns an SVG string. */
window.PROPS = (() => {
  const T = Math.PI * 2, r1 = (n) => Math.round(n * 10) / 10;
  const ring = (n, f) => Array.from({ length: n }, (_, i) => f(i / n * 360, i)).join("");

  // Kankotri: a letter that unrolls from its top rod
  const kankotri = (ganesh) => `<svg viewBox="0 0 300 400">
    <g class="k-paper"><path d="M28 24H272V372H28Z" fill="#fff6e3"/><path d="M28 24H272V372H28Z" fill="none" stroke="#a8232b" stroke-width="7"/><path d="M39 34H261V362H39Z" fill="none" stroke="#c99a3a" stroke-width="2"/>
      ${ring(4, (a, i) => `<g transform="translate(${i % 2 ? 250 : 50} ${i > 1 ? 350 : 46}) rotate(${[0, 90, 270, 180][i]})"><path d="M0 0C22 0 26 8 26 22M0 0C0 22 8 26 22 26M4 4L16 16" fill="none" stroke="#c99a3a" stroke-width="2"/></g>`)}
      <g transform="translate(112 52) scale(1.36)"><svg x="0" y="0" width="56" height="62" viewBox="${ganesh.vb.join(" ")}">${ganesh.g.map((d) => `<path d="${d}" fill="#b01f22"/>`).join("")}</svg></g>
      <g class="k-lines" fill="none" stroke="#9c6b1f" stroke-width="3" stroke-linecap="round">${[152, 186, 200, 230, 262, 276, 318].map((y, i) => { const w = [60, 70, 70, 30, 60, 60, 54][i]; let d = `M${150 - w} ${y}`; for (let x = 150 - w; x < 150 + w - 8; x += 11) d += `q3 ${-7 - (x * 7 % 5)} 6 0t5 0`; return `<path pathLength="1" d="${d}"${i % 6 ? ' stroke="none"' : ""}/>`; }).join("")}</g>
      <defs>${[["kcP", 74, 158, 152, 54], ["kcW", 110, 214, 80, 24], ["kcY", 86, 238, 128, 54]].map(([id, x, y, w, h]) => `<clipPath id="${id}"><rect class="${id}" x="${x}" y="${y}" width="0" height="${h}" data-w="${w}"/></clipPath>`).join("")}</defs>
      <g clip-path="url(#kcP)"><svg x="75" y="160" width="150" height="48.700" viewBox="${window.VEC.priya.vb.join(" ")}">${window.VEC.priya.g.map((d) => `<path d="${d}" fill="#7b2430"/>`).join("")}</svg></g>
      <g clip-path="url(#kcW)"><text x="150" y="232" text-anchor="middle" font-family="Cinzel,serif" font-size="17" font-weight="600" fill="#9c6b1f">with</text></g>
      <g clip-path="url(#kcY)"><svg x="88" y="240" width="124" height="48.100" viewBox="${window.VEC.yash.vb.join(" ")}">${window.VEC.yash.g.map((d) => `<path d="${d}" fill="#7b2430"/>`).join("")}</svg></g>
      <g fill="#c4232c"><circle cx="66" cy="332" r="9"/><circle cx="234" cy="332" r="9"/></g></g>
    ${["k-top", "k-bot"].map((c, i) => `<g class="${c}" transform="translate(0 ${i ? 372 : 24})"><g><rect x="10" y="-12" width="280" height="24" rx="12" fill="#a8232b"/><rect x="22" y="-9" width="256" height="6" rx="3" fill="#d6535a"/><circle cx="8" r="12" fill="#e2b04a"/><circle cx="292" r="12" fill="#e2b04a"/>${i ? [30, 270].map((x) => `<path d="M${x} 10v22" stroke="#e2b04a" stroke-width="3"/><path d="M${x - 8} 32h16l4 26h-24z" fill="#a8232b"/><path d="M${x - 8} 32h16" stroke="#e2b04a" stroke-width="5"/>`).join("") : ""}</g></g>`).join("")}</svg>`;

  // Mehendi: many strokes in drawing order, from the centre out
  const mandala = () => {
    const s = []; const P = (d, w = 3) => s.push(`<path pathLength="1" d="${d}" stroke-width="${w}"/>`);
    const at = (r, a) => [r1(200 + r * Math.cos(a)), r1(200 + r * Math.sin(a))];
    const circ = (r, w) => P(`M${200 + r} 200A${r} ${r} 0 1 1 ${200 - r} 200A${r} ${r} 0 1 1 ${200 + r} 200`, w);
    const petals = (n, r0, r, wd, w, off = 0) => { for (let i = 0; i < n; i++) { const a = (i + off) / n * T, [x0, y0] = at(r0, a - wd * .4), [x1, y1] = at(r0, a + wd * .4), [tx, ty] = at(r, a), [c0, d0] = at((r0 + r) / 2, a - wd), [c1, d1] = at((r0 + r) / 2, a + wd); P(`M${x0} ${y0}Q${c0} ${d0} ${tx} ${ty}Q${c1} ${d1} ${x1} ${y1}`, w); } };
    const dots = (n, r, q, off = 0) => { for (let i = 0; i < n; i++) { const [x, y] = at(r, (i + off) / n * T); P(`M${x} ${y}h.1`, q); } };
    circ(9, 7); circ(20, 3); petals(8, 20, 48, .36, 3); dots(8, 34, 5); petals(8, 34, 58, .3, 2.5, .5); circ(64, 3.5); circ(71, 2); dots(24, 79, 5);
    for (let i = 0; i < 12; i++) { const a = i / 12 * T, [x, y] = at(88, a), [x2, y2] = at(124, a + .06), [q, z] = at(112, a - .2), [m, n] = at(104, a + .2); P(`M${x} ${y}C${q} ${z} ${x2} ${y2} ${at(118, a + .13).join(" ")}C${m} ${n} ${at(100, a + .06).join(" ")} ${at(107, a + .02).join(" ")}`, 3); }
    circ(130, 3); circ(137, 2); petals(16, 137, 170, .17, 3); dots(16, 151, 5.5); petals(16, 148, 164, .06, 2, .0); dots(16, 160, 6, .5); petals(16, 160, 186, .1, 2.5, .5); dots(32, 188, 4, .25);
    return `<svg viewBox="0 0 400 400"><circle cx="200" cy="200" r="199" fill="#8d5a22"/><circle cx="200" cy="200" r="196" fill="#e9c069"/><circle cx="200" cy="200" r="191" fill="#fdf1d6"/><g class="m" fill="none" stroke="#7a2e12" stroke-linecap="round" stroke-linejoin="round">${s.join("")}</g></svg>`;
  };

  // Havan kund with layered flames
  const flame = (c, d, f) => `<g class="fl-${c}"><path class="flick" style="transform-box:fill-box;transform-origin:50% 100%;animation-duration:${d}s" d="${f}"/></g>`;
  const havan = () => `<svg viewBox="0 0 400 420"><g class="fire"><ellipse cx="200" cy="225" rx="150" ry="120" fill="#ffdf7a" opacity=".28"/>
    <g fill="#e2471c">${flame("a", .55, "M110 292C70 220 132 196 122 128C168 156 160 190 176 176C196 150 178 92 214 44C216 112 262 128 256 176C272 168 274 148 270 130C318 184 326 236 288 292Z")}</g>
    <g fill="#f9912a">${flame("b", .42, "M134 292C108 236 152 214 154 166C180 190 178 214 194 200C206 176 200 140 216 108C222 160 254 176 246 212C258 206 262 196 260 184C290 228 286 262 266 292Z")}</g>
    <g fill="#ffdd62">${flame("c", .34, "M162 292C146 252 176 240 180 206C196 222 196 236 206 226C212 208 210 192 216 178C224 214 246 226 236 292Z")}</g></g>
    <g stroke="#6e2a17" stroke-width="10" stroke-linecap="round"><path d="M130 288L262 262M270 290L142 262"/></g>
    <path d="M92 286H308L330 316H70Z" fill="#c9562c"/><path d="M70 316H330V336H70Z" fill="#e2753f"/><path d="M50 336H350V362H50Z" fill="#c9562c"/><path d="M30 362H370V396H30Z" fill="#a83f20"/>
    <path d="${Array.from({ length: 13 }, (_, i) => `M${62 + i * 23} 349l8 -7l8 7l-8 7z`).join("")}" fill="#fff1cf"/><path d="${Array.from({ length: 11 }, (_, i) => `M${48 + i * 30} 390q0 -20 0 -20q12 4 12 20z M${48 + i * 30} 390q0 -20 0 -20q-12 4 -12 20z`).join("")}" fill="#ffc558"/>
    <path d="M196 306v18M190 312q0 12 10 12t10 -12" fill="none" stroke="#fff1cf" stroke-width="3" stroke-linecap="round"/></svg>`;

  // Marigold toran
  const toran = () => { let s = ""; const f = (x, y, r, c) => `<circle cx="${r1(x)}" cy="${r1(y)}" r="${r}" fill="${c}"/><circle cx="${r1(x)}" cy="${r1(y)}" r="${r * .55}" fill="${c === "#f39a1d" ? "#ffb73d" : "#ffd65a"}"/>`;
    for (let k = 0; k < 6; k++) { let g = ""; for (let i = 0; i <= 12; i++) { const t = i / 12; g += f(k * 160 + t * 160, 16 + 62 * 4 * t * (1 - t), 10, i % 2 ? "#f39a1d" : "#f6c026"); } s += g; }
    for (let k = 0; k <= 6; k++) { let g = `<path d="M${k * 160 - 13} 14q13 -8 26 0q6 34 -13 62q-19 -28 -13 -62z" fill="#3f7a3a"/><path d="M${k * 160} 12v58" stroke="#9cc36a" stroke-width="2"/>`; for (let i = 0; i < 6; i++) g += f(k * 160, 84 + i * 17, 9, i % 2 ? "#f39a1d" : "#f6c026"); s += `<g class="swing" style="transform-origin:${k * 160}px 8px;--t:${2.6 + k % 3 * .5}s">${g}</g>`; }
    return `<svg viewBox="0 0 960 200">${s}</svg>`; };

  const dhol = () => `<svg viewBox="0 0 360 240"><path d="M40 60C-10 -40 120 -10 180 6S370 -40 322 60" fill="none" stroke="#b3202c" stroke-width="13" stroke-linecap="round"/>
    <path d="M62 40C130 14 230 14 298 40C322 90 322 150 298 200C230 226 130 226 62 200Z" fill="#a4481f"/><path d="M62 40C130 14 230 14 298 40C304 52 309 66 311 80C230 56 130 56 49 80C51 66 56 52 62 40Z" fill="#c86a34"/>
    <path d="${Array.from({ length: 7 }, (_, i) => `M${72 + i * 31} ${36 - (i % 6 ? 6 : 0)}L${88 + i * 31} ${206 + (i % 6 ? 4 : 0)}L${103 + i * 31} ${32}`).join("")}" fill="none" stroke="#ffe3a4" stroke-width="4.500" stroke-linejoin="round"/>
    <path d="M150 21Q180 18 210 21V219Q180 222 150 219Z" fill="#b3202c"/><path d="M150 21V219M210 21V219" stroke="#f4bd4e" stroke-width="5"/><path d="${[60, 95, 130, 165].map((y) => `M180 ${y - 12}l10 12l-10 12l-10 -12z`).join("")}" fill="#ffd976"/>
    ${[[60, "l"], [300, "r"]].map(([x, c]) => `<g class="skin-${c}"><ellipse cx="${x}" cy="120" rx="29" ry="84" fill="#f4bd4e"/><ellipse cx="${x}" cy="120" rx="22" ry="74" fill="#fff0d2"/><ellipse cx="${x}" cy="120" rx="10" ry="32" fill="#4a2a20"/></g>`).join("")}
    ${[110, 250].map((x) => `<g class="swing" style="transform-origin:${x}px 214px;--t:1.300s"><path d="M${x} 212v10" stroke="#f4bd4e" stroke-width="4"/><circle cx="${x}" cy="224" r="7" fill="#e4572e"/></g>`).join("")}</svg>`;

  const lights = () => { let s = ""; [[0, 60], [1, 150]].forEach(([k, y0]) => { let d = ""; for (let j = 0; j < 3; j++) { const x = j * 320; d += `M${x} ${y0 - 40}Q${x + 160} ${y0 + 80} ${x + 320} ${y0 - 40}`; for (let i = 1; i < 10; i++) { const t = i / 10, X = x + 320 * t, Y = y0 - 40 + 240 * t * (1 - t) * .5 * 2; s += `<circle class="tw" style="--t:${1 + (i * 7 + j * 3 + k) % 5 * .4}s" cx="${r1(X)}" cy="${r1(Y + 7)}" r="7" fill="${["#ffd76a", "#ff9d6b", "#ffeeb8"][(i + j) % 3]}"/>`; } } s = `<path d="${d}" fill="none" stroke="#caa15a" stroke-width="2"/>` + s; });
    return `<svg viewBox="0 0 960 220">${s}</svg>`; };

  const rangoli = () => `<svg viewBox="0 0 400 400">${[["#c22e3a", 190, 16, 34], ["#f6a821", 150, 16, 30], ["#fff4dc", 112, 12, 26], ["#d64f7a", 76, 8, 26]].map(([c, r, n, w]) => ring(n, (a) => `<path transform="rotate(${a} 200 200)" d="M200 ${200 - r}C${200 + w} ${200 - r + 34} ${200 + w * .7} ${200 - r + 62} 200 ${200 - r + 78}C${200 - w * .7} ${200 - r + 62} ${200 - w} ${200 - r + 34} 200 ${200 - r}Z" fill="${c}"/>`)).join("")}<circle cx="200" cy="200" r="24" fill="#f6a821"/></svg>`;

  // Lotus that opens and closes: every petal turns about the heart of the flower (--r = its open angle)
  const lotus = () => { const P = (r, w, l, c, c2) => `<g class="lp" style="--r:${r}deg"><path d="M0 0C${-w} ${-l * .3} ${-w} ${-l * .72} 0 ${-l}C${w} ${-l * .72} ${w} ${-l * .3} 0 0Z" fill="${c}" stroke="#b9476f" stroke-width=".9"/><path d="M0 ${-l * .1}C${-w * .4} ${-l * .35} ${-w * .4} ${-l * .6} 0 ${-l * .78}C${w * .4} ${-l * .6} ${w * .4} ${-l * .35} 0 ${-l * .1}Z" fill="${c2}"/></g>`;
    return `<svg viewBox="-62 -52 124 72"><path d="M0 4C-22 -4 -46 0 -56 11C-38 19 -14 17 0 4C14 17 38 19 56 11C46 0 22 -4 0 4Z" fill="#5f8f52" stroke="#3f6b3c" stroke-width=".8"/>${[-82, 82, -58, 58, -30, 30].map((r) => P(r, 13, 48, "#dd6d94", "#e98bab")).join("")}${P(0, 13, 49, "#dd6d94", "#e98bab")}${[-70, 70, -42, 42, -15, 15].map((r) => P(r, 12, 40, "#f19ab8", "#f8bccf")).join("")}<circle cy="-10" r="8" fill="#f6c443"/>${[-54, 54, -25, 25, 0].map((r) => P(r, 11, 30, "#fbcfdc", "#fff0f3")).join("")}</svg>`; };
  // Sangeet night: a crystal chandelier, velvet curtains, a swagged top, light beams and a lit dance floor
  // Gold vine ornament for the cover: a lotus with curling leaves and buds on both sides
  const orn = (low) => { const leaf = (x, y, r, s = 1) => `<path transform="translate(${x} ${y}) rotate(${r}) scale(${s})" d="M0 0C5 -7 14 -8 21 -2C14 3 6 4 0 0Z" fill="#7f9a55" stroke="#56713a" stroke-width=".7"/>`, bd = (x, y, r, s = 1) => `<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})"><path d="M0 0C-6 -5 -5 -13 0 -18C5 -13 6 -5 0 0Z" fill="#e98bab" stroke="#b9476f" stroke-width=".8"/><path d="M0 0C-2.500 -5 -2.500 -10 0 -14C2.500 -10 2.500 -5 0 0Z" fill="#fbcfdc"/><path d="M-4 -3Q0 3 4 -3L0 2Z" fill="#56713a"/></g>`;
    const half = low ? `<path d="M10 2C34 20 58 20 78 6S118 -12 134 2C143 11 134 20 126 15C121 11 125 5 130 7" />` : `<path d="M34 4C58 -14 80 -12 98 2S138 20 158 6C170 -4 162 -16 152 -12C146 -9 148 -2 154 -3" /><path d="M98 2C108 -8 112 -16 108 -26" />`;
    const ex = low ? leaf(30, 13, 32, .8) + leaf(56, 16, -42, .8) + leaf(88, 0, 34, .8) + leaf(108, -5, -36, .7) + bd(134, 0, 18, .8) : leaf(50, -6, 34, .9) + leaf(70, -11, -38, .9) + leaf(112, 11, 40, .9) + leaf(126, 14, -36, .9) + bd(108, -25, 8, .95) + bd(163, -4, 48, .8);
    const g = (m) => `<g transform="scale(${m} 1)"><g fill="none" stroke="#b98f3d" stroke-width="1.800" stroke-linecap="round">${half}</g>${ex}</g>`;
    return `<svg viewBox="${low ? "-150 -24 300 50" : "-180 -48 360 74"}">${g(1)}${g(-1)}${low ? `<path d="M0 -14L8 2L0 18L-8 2Z" fill="#c5661d"/><path d="M0 -8L4 2L0 12L-4 2Z" fill="#f6d27a"/>` : ""}</svg>${low ? "" : `<i class="lotus">${lotus()}</i>`}`; };
  const diya = () => `<svg viewBox="0 0 70 56"><ellipse cx="35" cy="26" rx="34" ry="25" fill="#ffb43a" opacity=".22"/><path d="M4 30C10 52 60 52 66 30Z" fill="#c4572a"/><path d="M4 30C20 37 50 37 66 30C50 25 20 25 4 30Z" fill="#7b2430"/><path d="M8 35C18 42 52 42 62 35" fill="none" stroke="#f3cf76" stroke-width="2" stroke-dasharray="3 3"/><g class="flick" style="transform-origin:35px 30px"><path d="M35 31C25 24 33 14 35 3C37 14 45 24 35 31Z" fill="#ffae2b"/><path d="M35 30C30 25 34 19 35 13C36 19 40 25 35 30Z" fill="#fff3c4"/></g></svg>`;
  const fan = () => `<svg viewBox="0 0 400 260">${Array.from({ length: 13 }, (_, i) => { const L = 232 - Math.abs(i - 6) * 3; return `<g class="fe"><path d="M200 250V${250 - L + 30}" stroke="#8fae4e" stroke-width="2.500"/><path d="M200 ${262 - L}C176 ${275 - L} 178 ${318 - L} 200 250C222 ${318 - L} 224 ${275 - L} 200 ${262 - L}Z" fill="#2f7d5b" opacity=".62"/><ellipse cx="200" cy="${276 - L}" rx="18" ry="23" fill="#7fae3c"/><ellipse cx="200" cy="${278 - L}" rx="13" ry="17" fill="#e0a93a"/><ellipse cx="200" cy="${280 - L}" rx="9.500" ry="12" fill="#1fa3b5"/><path d="M200 ${270 - L}c7 0 7 12 0 18c-7 -6 -7 -18 0 -18z" fill="#1d3f94"/></g>`; }).join("")}</svg>`;
  const pole = `<svg viewBox="0 0 20 600" preserveAspectRatio="none"><rect x="4" width="12" height="600" rx="5" fill="#c98f35"/><rect x="6" width="3" height="600" fill="#f2cd77"/></svg>`;
  const lawn = (a, b, c) => `<svg viewBox="0 0 960 160" preserveAspectRatio="none"><path d="M0 40Q240 -14 480 14T960 40V161H0Z" fill="${a}"/><path d="M0 74Q300 26 560 54T960 70V161H0Z" fill="${b}"/>${Array.from({ length: 60 }, (_, i) => { const x = (i * 163) % 950 + 5, y = 66 + (i * 37) % 80; return `<path d="M${x} ${y}q-3 -8 -6 -10M${x} ${y}q0 -9 1 -13M${x} ${y}q3 -7 7 -9" stroke="${i % 2 ? a : c}" stroke-width="1.800" fill="none"/>`; }).join("")}</svg>`;
  // legs that the painting hides behind the railing
  const pealegs = `<svg style="position:absolute;left:0;top:0;width:100%;height:100%;overflow:visible;z-index:-1" viewBox="0 0 242 139" preserveAspectRatio="none"><g fill="none" stroke="#a88a4c" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M168 98L164 118L167 137M167 137l12 1M167 137l-8 1M167 137l7 -3"/><path d="M184 97L183 118L187 137M187 137l12 1M187 137l-8 1M187 137l7 -3"/></g></svg>`;
  return { pole, lawn, pealegs, lotus, orn, diya, fan, kankotri, mandala, havan, toran, dhol, lights, rangoli };
})();
