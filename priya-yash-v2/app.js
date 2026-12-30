/* Priya & Yash. Wording lives in data.js; the card's lettering and art live in assets. */
/* ---- Studio SAMPLE mark (HariKrishna AI Studios). Remove this whole block only after the invite is paid for. ---- */
(() => {
  const t = (s, y, sz, ls) => `<text x="160" y="${y}" font-family="Cinzel,Georgia,serif" font-size="${sz}" font-weight="700" letter-spacing="${ls}" text-anchor="middle" fill="rgba(123,36,48,.17)" stroke="rgba(255,250,240,.2)" stroke-width="1">${s}</text>`;
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="320" height="230"><g transform="rotate(-28 160 115)">${t("SAMPLE", 112, 54, 8)}${t("HariKrishna AI Studios · 94088 77393", 140, 12.5, 1)}</g></svg>`;
  const bg = `url("data:image/svg+xml,${encodeURIComponent(svg)}") 0 0/320px 230px repeat`, css = `position:fixed!important;inset:0!important;z-index:2147483647!important;pointer-events:none!important;display:block!important;visibility:visible!important;opacity:1!important;transform:none!important`;
  let host, inner;
  const make = () => { host = document.createElement("div"); host.setAttribute("aria-hidden", "true"); host.style.cssText = css; const r = host.attachShadow({ mode: "closed" }); inner = document.createElement("div"); inner.style.cssText = `position:absolute;inset:0;background:${bg}`; r.append(inner); document.documentElement.append(host); };
  const keep = () => { if (!host || !host.isConnected) return make(); const c = getComputedStyle(host); if (c.display === "none" || c.visibility !== "visible" || c.opacity !== "1" || c.position !== "fixed" || c.transform !== "none" || +c.zIndex < 2147483647) { host.remove(); make(); } };
  const mo = new MutationObserver(() => { keep(); mo.observe(host, { attributes: true }); });
  // keep() only rebuilds when something really hid it, so it never wakes itself
  make(); mo.observe(document.documentElement, { childList: true }); mo.observe(host, { attributes: true }); setInterval(keep, 800);
})();
(() => {
  const D = window.INVITE, V = window.VEC, PC = window.PIECES, S = window.SFX, A = window.PROPS, K = window.RITUAL;
  const $ = (q, r = document) => r.querySelector(q), $$ = (q, r = document) => [...r.querySelectorAll(q)];
  const PEA = { w: 340, h: 287, cols: 8, rows: 6, idle: [0, 8], open: [8, 22], shiver: [22, 32], close: [32, 44] }, PEAS = [], PEAV = new IntersectionObserver((es) => es.forEach((e) => (e.target._vis = e.isIntersecting)));
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
  const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const guest = (new URLSearchParams(location.search).get("to") || D.defaultGuest).slice(0, 60);
  gsap.registerPlugin(ScrollTrigger); ScrollTrigger.config({ ignoreMobileResize: true });
  $$("[data-guest]").forEach((e) => (e.textContent = guest));
  { const E = D.events, days = [...new Set(E.map((e) => e.day))]; $("#when").innerHTML = `<b>${days.join("<i></i>")}</b><span>January 2027<em>, Ahmedabad</em></span>`; }
  $("#invitees").innerHTML = D.invitees.map(esc).join("<br>");

  const RAAG = [587.330, 659.260, 739.990, 880, 1108.730];   // Hamsadhwani, same as the music
  // ---------- Lettering and line art ----------
  function vec(key, color) {
    const v = V[key];
    return `<svg viewBox="${v.vb.join(" ")}" aria-hidden="true">${v.g.map((d, i) => { const c = color || (Array.isArray(v.c) ? v.c[i] : v.c); return `<path class="g" pathLength="1" d="${d}" fill="${c}" stroke="${c}" stroke-width="0"/>`; }).join("")}</svg>`;
  }
  const names = (amp = "&amp;", cls = "") => `<div class="names ${cls}" role="img" aria-label="Priya and Yash"><span data-word="priya"></span><i>${amp}</i><span data-word="yash"></span></div>`;
  const mono = `<svg viewBox="262 68 200 200" aria-hidden="true">${["ring", "ringtext", "Y", "P"].map((k) => `<g class="mo-${k}">${V[k].g.map((d, i) => `<path class="g" pathLength="1" d="${d}" fill="${V[k].c[i]}" stroke="${V[k].c[i]}" stroke-width="0"/>`).join("")}</g>`).join("")}</svg><img src="assets/img/flowers.webp" alt="" style="left:31.5%;top:26%;width:75%;height:77.500%">`;

  $("#blessIn").innerHTML = `<div class="ganesh">${vec("ganesh")}</div><p class="shlok">${D.blessing.shlok.map(esc).join("<br>")}</p>
    <p class="top">${D.blessing.top.map(esc).join("<br>")}</p><p class="hosts">${esc(D.blessing.hosts)}</p><p>${D.blessing.ask.map(esc).join("<br>")}</p>
    ${names("with")}<p class="small">${esc(D.blessing.son)}</p><div class="rule"></div><p class="small">${D.blessing.joy.map(esc).join("<br>")}</p><p class="small gap">${D.blessing.grace.map(esc).join("<br>")}</p><div class="rule"></div>`;

  const mapIcon = `<svg width="15" height="20" viewBox="0 0 15 20" aria-hidden="true"><path fill="currentColor" fill-rule="evenodd" d="M7.500 0A7.500 7.500 0 0 0 0 7.500C0 13 7.500 20 7.500 20S15 13 15 7.500A7.500 7.500 0 0 0 7.500 0zm0 10a2.700 2.700 0 1 1 0-5.400 2.700 2.700 0 0 1 0 5.400z"/></svg>`;
  const cal = (e) => "https://calendar.google.com/calendar/render?" + new URLSearchParams({ action: "TEMPLATE", text: `Priya & Yash: ${e.sub || e.name}`, dates: `${e.start}/${e.end}`, ctz: "Asia/Kolkata", location: [e.venue, ...e.address].join(" "), details: `${e.rows.map((r) => r.slice(0, 2).filter(Boolean).join(": ")).join("\n")}\n${e.map}` });
  $("#events").innerHTML = D.events.map((e) => `<section class="ev" id="${e.id}" data-id="${e.id}"><div class="head"><h2 class="script" data-word="${e.title}" aria-label="${esc(e.name)}"></h2>${e.sub ? `<h3>${esc(e.sub)}</h3>` : ""}</div><div class="stage"></div>
    <div class="panel"><div class="mono">${mono}</div><p class="verse">${e.verse.map((l) => `<span>${esc(l)}</span>`).join("")}</p>
    <div class="date"><div class="mon">January</div><span>${esc(e.weekday)}</span><b><i>${esc(e.day)}</i></b><span>2027</span></div>
    <ul class="rows" style="margin:0;padding:0">${e.rows.map((r) => `<li><span style="white-space:nowrap">${esc(r[0])}${r[1] ? "&nbsp;:" : ""}</span>${r[1] ? ` <span style="white-space:nowrap">${esc(r[1])}</span>` : ""}${r[2] ? `<em>${r[2].map(esc).join("<br>")}</em>` : ""}</li>`).join("")}</ul><div class="rule"></div>
    <div class="venue">Venue:<strong>${esc(e.venue)}</strong>${e.address.map(esc).join("<br>")}</div>
    <div class="acts"><a href="${esc(e.map)}" target="_blank" rel="noopener">${mapIcon}Open map</a><a href="${esc(cal(e))}" target="_blank" rel="noopener">Add to calendar</a></div></div></section>`).join("");
  $("#famIn").innerHTML = `<div class="mono">${mono}</div>${names()}<div class="rule"></div><h2 class="script" data-word="joy" aria-label="Sharing the joy"></h2>` +
    D.family.map((g) => `<div class="grp${g.big ? " big" : ""}">${g.rows.map((r) => Array.isArray(r) ? `<p class="two"><span>${esc(r[0])}</span><span>${esc(r[1])}</span></p>` : `<p${r ? "" : ' class="e"'}>${esc(r)}</p>`).join("")}</div>`).join('<div class="rule"></div>');
  const byDay = {}; D.events.forEach((e) => (byDay[e.day] ||= []).push(e));
  $("#days").innerHTML = Object.entries(byDay).map(([d, es]) => `<li><div><b>${d}</b><small>${es[0].weekday}</small></div><div>${es.map((e) => `<a href="#${e.id}">${esc(e.sub && e.id !== "grahshanti" ? e.sub : e.id === "grahshanti" ? "Grahshanti & Mameru" : e.name)}<span>${esc(e.rows.find((r) => r[1])[1].replace(" onwards", ""))}</span></a>`).join("")}</div></li>`).join("");
  $$("#days a").forEach((a) => a.addEventListener("click", (ev) => { ev.preventDefault(); $(a.getAttribute("href")).scrollIntoView({ behavior: calm ? "auto" : "smooth" }); }));

  $$(".mono").forEach((m) => m.children.length || (m.innerHTML = mono));
  $$("[data-word]").forEach((e) => { const k = e.dataset.word, night = e.closest("#sangeet"); e.innerHTML = vec(k, night ? "#ffd98a" : ""); });
  $$(".rule").forEach((e) => (e.innerHTML = vec("divider", e.closest("#sangeet") ? "#e6b566" : "")));
  $$('[data-word="mehendi"] svg').forEach((s) => {   // the two dashes of "Mehendi - E - Mhendi", placed as printed
    const c = $("path", s).getAttribute("fill"); [292.3, 398.4].forEach((x) => s.insertAdjacentHTML("beforeend", `<path class="g" pathLength="1" d="M${x} 266.600h16.800v3h-16.800z" fill="${c}" stroke="${c}" stroke-width="0"/>`));
  });

  // ---------- Arch outline, sized to each panel ----------
  function archD(w, h) {
    const k = w / 636.75, X = (v) => ((v - 41.63) * k).toFixed(1), Y = (v) => ((v - 44.31) * k).toFixed(1);
    const c = (...p) => "C" + p.map((v, i) => (i % 2 ? Y(v) : X(v))).join(" ");
    return `M${w} ${h}L0 ${h}L0 ${Y(335)}` + c(41.63, 264.3, 101.62, 201.19, 175.61, 201.19) + c(181.52, 201.19, 187.33, 201.58, 193.04, 202.32) + c(197.82, 114.25, 270.74, 44.31, 360, 44.31) + c(449.26, 44.31, 522.18, 114.25, 526.96, 202.32) + c(532.67, 201.58, 538.48, 201.19, 544.39, 201.19) + c(618.38, 201.19, 678.38, 264.3, 678.38, 335) + "Z";
  }
  $$(".panel").forEach((p) => p.insertAdjacentHTML("afterbegin", `<svg class="arch" aria-hidden="true"><path class="fill"/><path class="ln" pathLength="1"/></svg>`));
  function gate() {   // the main gate: carved ivory doors with jali panels, lotus medallions, brass studs and knockers
    const o = $("#open"); if (!o) return; const W = o.clientWidth, H = o.clientHeight, m = W * .05, w = W - 2 * m, top = H * .032, h = H * .97 - top;
    const d = archD(w, h), y0 = h * .58, half = w / 2, pad = Math.max(10, w * .035), pw = half - 2 * pad, py = y0 + 8, ph = h - py - pad * 1.2, r = pw / 2;
    const C = "#c28148", G = "#cda75e", MR = "#8e1630";
    const pan = (x) => { const a = `M${x} ${py + ph}V${py + r}A${r} ${r} 0 0 1 ${x + pw} ${py + r}V${py + ph}Z`, q = 5, ia = `M${x + q} ${py + ph - q}V${py + r}A${r - q} ${r - q} 0 0 1 ${x + pw - q} ${py + r}V${py + ph - q}Z`, cx = x + pw / 2, cy = py + r + (ph - r) * .42, R = Math.min(pw * .3, 46);
      const studs = []; for (let y = py + r; y < py + ph - 6; y += 26) studs.push([x, y], [x + pw, y]); for (let k = 1; k < 8; k++) { const t = Math.PI * (1 + k / 8); studs.push([cx + Math.cos(t) * r, py + r + Math.sin(t) * r]); }
      return `<clipPath id="pc${x | 0}"><path d="${ia}"/></clipPath><path d="${a}" fill="url(#gp)"/><g clip-path="url(#pc${x | 0})"><rect x="${x}" y="${py}" width="${pw}" height="${ph}" fill="url(#jali)"/></g>
        <path d="${a}" fill="none" stroke="${C}" stroke-width="2"/><path d="${ia}" fill="none" stroke="#f0d27a" stroke-width="2"/>
        <circle cx="${cx}" cy="${cy}" r="${R + 7}" fill="#f6ead9" stroke="${C}" stroke-width="1.5"/>${Array.from({ length: 8 }, (_, k) => `<path transform="translate(${cx} ${cy}) rotate(${k * 45})" d="M0 0C${-R * .34} ${-R * .3} ${-R * .3} ${-R * .8} 0 ${-R}C${R * .3} ${-R * .8} ${R * .34} ${-R * .3} 0 0Z" fill="${k % 2 ? "#1c3f9e" : "#9b1b30"}" stroke="${G}" stroke-width=".8"/>`).join("")}
        ${Array.from({ length: 8 }, (_, k) => `<path transform="translate(${cx} ${cy}) rotate(${k * 45 + 22.5})" d="M0 0C${-R * .2} ${-R * .2} ${-R * .18} ${-R * .55} 0 ${-R * .66}C${R * .18} ${-R * .55} ${R * .2} ${-R * .2} 0 0Z" fill="#0f6b4f"/>`).join("")}<circle cx="${cx}" cy="${cy}" r="${R * .2}" fill="#f6d27a" stroke="${C}"/>
        ${studs.map(([sx, sy]) => `<circle cx="${sx.toFixed(1)}" cy="${sy.toFixed(1)}" r="3.200" fill="#e2b552" stroke="#7a4a16" stroke-width=".8"/>`).join("")}`; };
    const band = `<rect x="6" y="${y0 - 24}" width="${w - 12}" height="15" fill="${MR}"/><path d="M6 ${y0 - 26}H${w - 6}M6 ${y0 - 7}H${w - 6}" stroke="${G}" stroke-width="1.500"/>${Array.from({ length: Math.floor((w - 20) / 16) }, (_, k) => `<circle cx="${14 + k * 16}" cy="${y0 - 16.5}" r="2.300" fill="#e8b04c"/>`).join("")}`;
    const knock = [-1, 1].map((q) => `<g transform="translate(${half + q * 17} ${py + r * .55})"><circle r="6" fill="#d9a02f" stroke="#7a4a16"/><circle cy="12" r="10" fill="none" stroke="#7a4a16" stroke-width="5"/><circle cy="12" r="10" fill="none" stroke="#e9bd58" stroke-width="3"/></g>`).join("");
    const inner = archD(w - 18, h - 18);
    const face = `<defs><pattern id="mb" patternUnits="userSpaceOnUse" width="420" height="420"><image href="assets/img/marble.jpg" width="420" height="420"/></pattern><pattern id="gp" width="44" height="44" patternUnits="userSpaceOnUse">${Array.from({ length: 16 }, (_, i) => `<rect x="${(i % 4) * 11}" y="${(i / 4 | 0) * 11}" width="11" height="11" fill="${["#9b1b30","#1c3f9e","#0f6b4f","#d99a2b","#1f9aa5","#5b2a86","#c8456a","#2f7fbf"][(i * 3 + (i >> 2)) % 8]}"/>`).join("")}</pattern><pattern id="jali" width="22" height="22" patternUnits="userSpaceOnUse"><circle cx="0" cy="0" r="11" fill="none" stroke="#f0d27a" stroke-width="2"/><circle cx="22" cy="0" r="11" fill="none" stroke="#f0d27a" stroke-width="2"/><circle cx="0" cy="22" r="11" fill="none" stroke="#f0d27a" stroke-width="2"/><circle cx="22" cy="22" r="11" fill="none" stroke="#f0d27a" stroke-width="2"/><circle cx="11" cy="11" r="11" fill="none" stroke="#f0d27a" stroke-width="2"/><circle cx="11" cy="11" r="2" fill="${C}"/></pattern></defs>
      <g transform="translate(${m} ${top})"><path d="${d}" fill="url(#mb)"/><path transform="translate(9 9)" d="${inner}" fill="none" stroke="#f0d27a" stroke-width="2"/>${band}${pan(pad)}${pan(half + pad)}${knock}<path d="${d}" fill="none" stroke="${C}" stroke-width="2.500"/><path d="M${half} 0V${h}" stroke="${C}" stroke-width="1.500"/></g>`;
    $(".door.l").innerHTML = `<svg viewBox="0 0 ${W} ${H}">${face}</svg>`; $(".door.r").innerHTML = $(".door.l").innerHTML.replace(/id="(jali|mb|gp|pc\d+)"/g, 'id="r$1"').replace(/url\(#(jali|mb|gp|pc\d+)\)/g, "url(#r$1)");
    $(".door.l").style.cssText = `clip-path:inset(0 50% 0 0);transform-origin:${m}px 50%`; $(".door.r").style.cssText = `clip-path:inset(0 0 0 50%);transform-origin:${W - m}px 50%`;
    $(".gate-line").innerHTML = ""; gateDeco();
  }
  // Guardians of the gate, from the card's own paintings: peacocks on the shoulders, cows at the doors, toran above, lotus and diyas at the step
  function gateDeco() {
    const o = $("#open"), el = o && $(".gdeco", o); if (!el || typeof stage !== "function" || !window.PIECES) return; el.innerHTML = ""; el.classList.add("live");
    const W = o.clientWidth, H = o.clientHeight, Hs = Math.round(960 * H / W), s = stage(el, Hs), k = 864 / 636.75, top = Hs * .032, sh = top + (201.2 - 44.31) * k, bot = Hs * .97, g = {};
    g.tor = s.add(A.toran(), 24, -8, 912, 190, { z: 2 });
    g.pl = s.pea(-8, sh - 139 * 1.300 + 4, 1.300); g.pr = s.pea(960 + 8 - 242 * 1.300, sh - 139 * 1.300 + 4, 1.300, true);
    g.step = s.add(`<svg viewBox="0 0 960 100" preserveAspectRatio="none"><rect width="960" height="100" fill="#e6cdb6"/><path d="M0 3H960M0 9H960" stroke="#c28148" stroke-width="2"/><path d="M0 6H960" stroke="#7b2430" stroke-width="2"/></svg>`, 0, bot - 6, 960, Hs - bot + 6);
    g.bl = s.img("bushL", { x: -34, y: bot - 176, s: 1.200, org: "0 100%", idle: "sway", css: "--a:.6deg;--t:6s" }); g.br = s.img("bushR", { x: 960 - 192 + 34, y: bot - 176, s: 1.200, org: "100% 100%", idle: "sway", css: "--a:.6deg;--t:5s" });
    g.cl = s.cow(20, bot - 292, 288, true); g.cr = s.cow(960 - 20 - 288, bot - 292, 288);
    g.lo = [s.img("lotusA", { x: 318, y: bot - 66, s: 1.150, org: "50% 95%", idle: "puff", css: "--t:2.300s" }), s.img("lotusA", { x: 960 - 318 - 97, y: bot - 66, s: 1.150, org: "50% 95%", idle: "puff", css: "--t:2.700s" })];
    g.dy = [s.add(A.diya(), 412, bot - 58, 62, 50, { idle: "bob", css: "--t:2.400s" }), s.add(A.diya(), 486, bot - 58, 62, 50, { idle: "bob", css: "--t:2.900s" })];
    el._g = g;
  }
  function awning() {   // the countdown hangs like a silk canopy with scalloped edges
    const s = $("#count"), W = s.clientWidth, H = s.clientHeight, n = 9, w = W / n, r = w * .5; let t = `M0 ${r}`, b = "";
    for (let i = 0; i < n; i++) { t += `a${r} ${r * .8} 0 0 1 ${w} 0`; b += `a${r} ${r * .8} 0 0 1 ${-w} 0`; }
    const d = `${t}V${H - r}${b}Z`; $("#count .awn").innerHTML = `<defs><pattern id="buti" width="44" height="50" patternUnits="userSpaceOnUse">${[[11, 16], [33, 41]].map(([x, y]) => `<path transform="translate(${x} ${y})" d="M0 0C-5 -5 -4 -10 0 -13C4 -10 5 -5 0 0M-1 0C-7 0 -10 -4 -10 -8C-5 -8 -2 -5 -1 0M1 0C7 0 10 -4 10 -8C5 -8 2 -5 1 0M0 1V6" fill="none" stroke="#ffe2a0" stroke-width="1"/>`).join("")}<circle cx="33" cy="16" r="3" fill="#e6eef8" stroke="#e8c46a"/><circle cx="11" cy="41" r="3" fill="#e6eef8" stroke="#e8c46a"/></pattern></defs>
      <path d="${d}" fill="#1c2c6e"/><path d="${d}" fill="url(#buti)" opacity=".16"/><path d="${d}" fill="none" stroke="#d9a648" stroke-width="3"/><path d="${d}" fill="none" stroke="#1c2c6e" stroke-width="1"/>` +
      Array.from({ length: n - 1 }, (_, i) => `<g transform="translate(${(i + 1) * w} ${H - r})"><g class="swing" style="--t:${2.4 + i % 3 * .5}s"><path d="M0 0v7" stroke="#d9a648" stroke-width="2"/><circle cy="9" r="3.500" fill="#f0c25e"/><path d="M-3.500 12h7l2 12h-11z" fill="#b8323f"/></g></g>`).join("");
  }
  function doors(p) {   // ROYAL: each leaf is a stained-glass window: a sunburst of jewel glass above, pale glass diamonds below, a glass peacock and cow under lead lines
    const box = $(".doors", p); if (!box) return; const w = p.clientWidth, h = p.clientHeight, d = archD(w, h), k = w / 636.75, y0 = 300 * k, g = V.ganesh, u = "sg" + (p.closest(".ev")?.dataset.id || "x");
    const J = ["#9b1b30", "#1c3f9e", "#0f6b4f", "#d99a2b", "#1f9aa5", "#5b2a86"], PL = ["#efe0b4", "#d3e7ea", "#efd3d6", "#dbe8d2", "#e2dcef"];
    const gw = 88 * k * 1.300, gy = 46 * k, cx = w / 2, mR = gw * .66, mY = gy + gw * .6, Rr = Math.hypot(w / 2, y0) + 20, f1 = (v) => v.toFixed(1);
    let pn = "";
    for (let i = 0; i < 14; i++) { const a0 = Math.PI * (1 + i / 14), a1 = Math.PI * (1 + (i + 1) / 14);
      [[mR * .2, y0 * .62, i % 2 ? 1 : 4], [y0 * .62, Rr, i % 2 ? 0 : (i % 4 ? 2 : 3)]].forEach(([r0, r1, c]) => { pn += `<path d="M${[[r0, a0], [r1, a0], [r1, a1], [r0, a1]].map(([r, a]) => f1(cx + r * Math.cos(a)) + " " + f1(y0 + r * Math.sin(a))).join("L")}Z" fill="${J[c]}"/>`; }); }
    const sd = w / 6; let row = 0;
    for (let y = y0; y < h + sd; y += sd / 2, row++) for (let x = -sd, col = 0; x < w + sd; x += sd, col++) { const X = x + (row % 2) * sd / 2; pn += `<path d="M${f1(X)} ${f1(y - sd / 2)}L${f1(X + sd / 2)} ${f1(y)}L${f1(X)} ${f1(y + sd / 2)}L${f1(X - sd / 2)} ${f1(y)}Z" fill="${PL[(row + col * 2) % 5]}"/>`; }
    const lead = 'fill="none" stroke="#2a1d12"', gold = 'fill="none" stroke="#e8c46a"';
    const face = `<svg viewBox="0 0 ${w} ${h}"><defs><clipPath id="${u}c"><path d="${d}"/></clipPath><radialGradient id="${u}g" cx="50%" cy="38%" r="65%"><stop offset="0" stop-color="#fff" stop-opacity=".34"/><stop offset=".6" stop-color="#fff" stop-opacity=".06"/><stop offset="1" stop-color="#000" stop-opacity=".12"/></radialGradient></defs>
      <path d="${d}" fill="#2a1d12"/><g clip-path="url(#${u}c)" stroke="#2a1d12" stroke-width="2.400" stroke-linejoin="round">${pn}</g><path d="${d}" fill="url(#${u}g)"/>
      <rect x="0" y="${f1(y0 - 18)}" width="${w}" height="14" fill="#8e1630"/><path d="M0 ${f1(y0 - 19)}H${w}M0 ${f1(y0 - 3)}H${w}" ${lead} stroke-width="5"/><path d="M0 ${f1(y0 - 19)}H${w}M0 ${f1(y0 - 3)}H${w}" ${gold} stroke-width="2.500"/>
      ${Array.from({ length: Math.floor(w / 18) }, (_, i) => `<circle cx="${9 + i * 18}" cy="${f1(y0 - 11)}" r="2.300" fill="${i % 2 ? "#e8c46a" : "#7fc4d6"}"/>`).join("")}
      <circle cx="${cx}" cy="${f1(mY)}" r="${f1(mR)}" fill="#fbf3dc" stroke="#2a1d12" stroke-width="5"/><circle cx="${cx}" cy="${f1(mY)}" r="${f1(mR)}" ${gold} stroke-width="2.500"/>
      <svg x="${cx - gw / 2}" y="${gy}" width="${gw}" height="${gw * 1.150}" viewBox="${g.vb.join(" ")}">${g.g.map((q) => `<path d="${q}" fill="#9b1b30"/>`).join("")}</svg>
      <path d="${d}" ${lead} stroke-width="8"/><path d="${d}" ${gold} stroke-width="4"/><path d="M${cx} 0V${h}" ${lead} stroke-width="5"/><path d="M${cx} 0V${h}" ${gold} stroke-width="2.200"/>
      ${[-1, 1].map((q) => `<g transform="translate(${cx + q * 20} ${h * .5 - 62})"><circle r="7" fill="#d9a02f" stroke="#7a4a16"/><circle cy="13" r="11" fill="none" stroke="#7a4a16" stroke-width="5"/><circle cy="13" r="11" fill="none" stroke="#e9bd58" stroke-width="3"/></g>`).join("")}</svg>`;
    const hw = w / 2, pw = hw * .9, ph = pw * 912 / 847, cw = hw * .76, ch = cw * 612 / 600;
    const art = (cls, src, x, y, ww, hh, flip) => `<i class="${cls}" style="left:${x}px;top:${y}px;width:${ww}px;height:${hh}px;-webkit-mask-image:url(assets/img/${src}.webp);mask-image:url(assets/img/${src}.webp)${flip ? ";transform:scaleX(-1)" : ""}"></i>`;
    const two = (a, b) => art(a[0], a[1], (hw - pw) / 2, y0 + 6, pw, ph) + art(a[0], a[1], hw + (hw - pw) / 2, y0 + 6, pw, ph, 1) + art(b[0], b[1], (hw - cw) / 2, h - ch - 16, cw, ch, 1) + art(b[0], b[1], hw + (hw - cw) / 2, h - ch - 16, cw, ch);
    const lines = two(["gl pea", "fill-peacock"], ["gl cow", "fill-cow"]) + art("gl pbody", "fill-peacock-body", (hw - pw) / 2, y0 + 6, pw, ph) + art("gl pbody", "fill-peacock-body", hw + (hw - pw) / 2, y0 + 6, pw, ph, 1) + two(["dl", "line-peacock"], ["dl", "line-cow"]);
    $$(".leaf", box).forEach((l) => (l.innerHTML = face + lines));
  }
  if (!calm) D.events.forEach((e) => { const p = $("#" + e.id + " .panel"); p._q = []; $(".acts", p).inert = true; p.insertAdjacentHTML("beforeend", `<button class="doors" aria-label="Open the ${esc(e.sub || e.name)} card"><span class="leaf l"></span><span class="leaf r"></span><span class="say"><b>${esc(e.door)}</b><small>or tap the doors</small></span></button>`); });
  function size() { awning(); $$(".panel").forEach((p) => { const d = archD(p.clientWidth, p.clientHeight); $$(".arch>path", p).forEach((q) => q.setAttribute("d", d)); doors(p); }); gate(); }
  size(); addEventListener("resize", size); document.fonts?.ready.then(() => { size(); ScrollTrigger.refresh(); });

  // ---------- Stage kit: pieces placed in painting coordinates (960 wide) ----------
  function stage(el, H) {
    el.style.setProperty("--h", H); el.style.aspectRatio = `960/${H}`;
    const pct = (b, x, y, w, h) => (b.style.cssText += `;left:${x / 9.6}%;top:${y / H * 100}%;width:${w / 9.6}%;height:${h / H * 100}%`);
    const add = (html, x, y, w, h, o = {}) => {
      const b = document.createElement("b"); b.className = "pc " + (o.cls || ""); pct(b, x, y, w, h); if (o.z) b.style.zIndex = o.z; if (o.org) b.style.transformOrigin = o.org;
      if (o.dep) b.style.setProperty("--z", o.dep + "px");
      b.innerHTML = `<span class="in ${o.idle || ""}" style="${o.org ? `transform-origin:${o.org};` : ""}${o.css || ""}">${html}</span>`;
      if (o.flip) b.firstChild.innerHTML = `<span style="display:block;width:100%;height:100%;transform:scaleX(-1);position:relative">${html}</span>`;
      if (o.tap) b.dataset.tap = o.tap; el.append(b); return b;
    };
    const img = (n, o = {}) => { const p = PC[n], s = o.s || 1; return add(`<img src="assets/img/${n}.webp" alt="" draggable="false">`, o.x ?? p[0], o.y ?? p[1], p[2] * s, p[3] * s, o); };
    const cow = (x, y, w, flip) => add(`<img src="assets/img/cow.webp" alt=""><img class="tail" style="transform-origin:50.300% 55%;transform-origin:92% 55%" src="assets/img/cowtail.webp" alt=""><img class="step" style="transform-origin:17% 58%" src="assets/img/cowleg.webp" alt=""><img class="nod" style="transform-origin:27% 22%" src="assets/img/cowhead.webp" alt="">`, x, y, w, w * 1.02, { flip, tap: "cow", org: "50% 100%", cls: "cow" });
    // 3D peacock (three.js, rendered to a sprite): walks in place, and dances the kala when tapped, now and then, or to the dhol
    const pea = (x, y, k, flip) => { const w = 242 * k, h = w * PEA.h / PEA.w, b = add(`<i class="p3"></i>`, x - w * .08, y + 139 * k - h, w * 1.16, h * 1.16, { flip, tap: "pea", org: "50% 100%", cls: "pea" }); b._p = { f: 0, seq: null, t: 0, next: 4 + Math.random() * 8 }; PEAS.push(b); PEAV.observe(b); return b; };
    const swan = (x, y, s, flip) => add(`<img src="assets/img/swan.webp" alt=""><img src="assets/img/swan.webp" alt="" style="transform:translateY(88%) scaleY(-.7);opacity:.22">`, x, y, 119 * s, 65 * s, { flip, idle: "bob", tap: "swan", cls: "swan", css: `--t:${2.6 + (x % 7) / 5}s` });
    // A whole banana plant: every leaf complete, standing in a brass pot. 180 x 240 at scale 1.
    const banana = (x, y, s, flip) => {
      const L = [["A", -52, .5], ["A", 52, .5, 1], ["A", -30, .62], ["A", 30, .62, 1], ["E", -34, .8], ["E", 34, .8], ["A", -4, .84], ["A", 4, .84, 1], ["E", 0, 1.040]];
      const h = L.map(([n, r, k, m], i) => {
        const p = PC["leaf" + n], w = p[2] * k, t = p[3] * k, ox = n === "A" ? (m ? 4 : 96) : 50;   // ox: where the stalk meets the stem
        return `<b class="lf" style="position:absolute;left:${(90 - w * ox / 100) / 1.8}%;top:${(196 - t) / 2.4}%;width:${w / 1.8}%;height:${t / 2.4}%;transform-origin:${ox}% 98%"><i style="display:block;width:100%;height:100%;transform-origin:${ox}% 98%;transform:rotate(${r}deg)"><u class="sway" style="display:block;width:100%;height:100%;--a:${1 + i % 3 * .5}deg;--t:${3 + i % 4 * .6}s;transform-origin:${ox}% 98%"><img style="position:static;display:block;width:100%;height:100%;${m ? "transform:scaleX(-1)" : ""}" src="assets/img/leaf${n}.webp" alt=""></u></i></b>`;
      }).join("");
      return add(h + `<img style="left:27.800%;top:67%;width:44.400%;height:27.750%" src="assets/img/pot.webp" alt="">`, x, y, 180 * s, 240 * s, { flip, cls: "banana", org: "50% 94%" });
    };
    const BALLS = [[1, 196, 74], [85, 196, 74], [31, 176, 98], [4, 122, 78], [74, 120, 82], [41, 76, 78]];
    const tree = (dx, dy, s = 1, flip) => add(`<b class="tk" style="position:absolute;inset:0;transform-origin:50% 100%"><img src="assets/img/trunk.webp" alt=""></b>` + BALLS.map(([x, y, w], i) => `<b class="ball" style="position:absolute;left:${x / 1.6}%;top:${(y - 76) / 3}%;width:${w / 1.6}%;height:${w / 3}%"><img class="puff" style="--t:${3 + i * .4}s;rotate:${i * 47}deg" src="assets/img/ball.webp" alt=""></b>`).join(""), dx, dy, 160 * s, 300 * s, { flip, cls: "tree" });
    const palm = (x, y, s, flip) => { const b = add(`<canvas width="504" height="906" style="${flip ? "transform:scaleX(-1)" : ""}"></canvas>`, x, y, 168 * s, 302 * s, { idle: "sway", org: "50% 100%", css: `--a:1.200deg;--t:5s`, cls: "palm", dep: 46 }); b._c = $("canvas", b); return b; };
    const rail = (y) => { const b = document.createElement("div"); b.className = "railrow"; b.style.cssText = `top:${(y - 17) / H * 100}%;height:${97 / H * 100}%;background-position:${o47}% 0`; el.append(b); return b; };
    const o47 = 311 / (960 - 452) * 100;
    const water = (y, tint) => { const b = document.createElement("div"); b.className = "water"; b.style.cssText = `top:${y / H * 100}%;bottom:0`; el.append(b); b._w = pool(b, tint); return b; };
    const shore = (c) => { const b = document.createElement("div"); b.className = "shore"; b.innerHTML = [.5, 1].map((o, i) => `<svg viewBox="0 0 1200 40" preserveAspectRatio="none" style="opacity:${o};--t:${i ? 7 : 10}s"><path fill="${c}" d="M0 ${i ? 20 : 12}${"q50 -16 100 0t100 0".repeat(6)}V41H0Z"/></svg>`).join(""); el.append(b); };
    return { el, H, add, img, shore, cow, pea, swan, banana, tree, palm, rail, water };
  }

  // ---------- 3D peacocks: one ticker steps every visible sprite ----------
  function dance(b) { if (b && b._p && !b._p.seq) { b._p.seq = "open"; b._p.f = PEA.open[0]; } }
  { let last = 0; const step = (ms) => { requestAnimationFrame(step); if (ms - last < 90) return; const dt = (ms - last) / 1000; last = ms;
      PEAS.forEach((b) => { const p = b._p; if (!b._vis) return; const fr = b._fr ||= b.querySelector(".p3");
        if (!p.seq) { p.next -= dt; p.f = PEA.idle[0] + ((p.f + 1 - PEA.idle[0]) % (PEA.idle[1] - PEA.idle[0])); if (p.next < 0) { p.next = 9 + Math.random() * 10; dance(b); } }
        else { p.f++; if (p.seq === "open" && p.f >= PEA.open[1]) { p.seq = "shiver"; p.t = 2; p.f = PEA.shiver[0]; } else if (p.seq === "shiver" && p.f >= PEA.shiver[1]) { if (--p.t > 0) p.f = PEA.shiver[0]; else { p.seq = "close"; p.f = PEA.close[0]; } } else if (p.seq === "close" && p.f >= PEA.close[1]) { p.seq = null; p.f = PEA.idle[0]; } }
        if (fr._f !== p.f) { fr._f = p.f; const c = p.f % PEA.cols, r = p.f / PEA.cols | 0; fr.style.backgroundPosition = `${c / (PEA.cols - 1) * 100}% ${r / (PEA.rows - 1) * 100}%`; } }); };
    requestAnimationFrame(step); }

  // Palm: draws the card's 2,696 separate leaves, root to tip
  let batches = null;
  const palmB = () => batches ||= Array.from({ length: 90 }, (_, i) => { const n = PALM.p.length; return new Path2D(PALM.p.slice(i * n / 90 | 0, (i + 1) * n / 90 | 0).join("")); });
  function growPalm(b, dur = 2.4, delay = 0) {
    const c = b._c, g = c.getContext("2d"), k = Math.min(c.width / PALM.w, c.height / PALM.h); let done = 0; const st = { v: 0 };
    g.setTransform(k, 0, 0, k, 0, 0); g.fillStyle = "#8f8944"; const B = palmB();
    const up = () => { const t = Math.min(90, Math.round(st.v * 90)); while (done < t) g.fill(B[done++]); };
    if (calm) { st.v = 1; up(); return; } gsap.to(st, { v: 1, duration: dur, delay, ease: "power1.inOut", onUpdate: up });
  }

  // ---------- Water: ripples over the card's painted water ----------
  const pools = [];
  function pool(box, tint = [1, 1, 1]) {
    const c = document.createElement("canvas"); const w = { on: false, drops: [], box, ready: false, add(x, y) { w.drops.unshift([x, y, performance.now() / 1000]); w.drops.length = Math.min(4, w.drops.length); } };
    const gl = c.getContext("webgl", { alpha: false, antialias: false, powerPreference: "low-power" });
    if (!gl || calm) { box.style.backgroundColor = `rgb(${tint.map((v) => v * 200 | 0)})`; box.style.backgroundBlendMode = tint[0] === 1 && tint[2] === 1 ? "" : "multiply"; return w; }
    const sh = (t, s) => { const o = gl.createShader(t); gl.shaderSource(o, s); gl.compileShader(o); return o; };
    const p = gl.createProgram(); gl.attachShader(p, sh(gl.VERTEX_SHADER, "attribute vec2 a;varying vec2 v;void main(){v=vec2(a.x*.5+.5,.5-a.y*.5);gl_Position=vec4(a,0.,1.);}"));
    gl.attachShader(p, sh(gl.FRAGMENT_SHADER, `precision mediump float;varying vec2 v;uniform sampler2D t;uniform float T,R;uniform vec3 C;uniform vec3 d0,d1,d2,d3;
      float rp(vec3 d){float a=T-d.z;if(d.z<=0.||a>3.)return 0.;float r=length((v-d.xy)*vec2(R,2.2));return sin(r*38.-a*9.)*exp(-a*1.300)*smoothstep(.09,.0,abs(r-a*.28));}
      void main(){float z=.35+v.y;vec2 o=vec2(sin(v.y*38./z+T*1.300)*.006+sin(v.x*21.+T*.8)*.004,sin(v.x*R*9.+T*1.100+v.y*14.)*.018+sin(v.x*R*23.-T*1.700)*.008);
      float r=rp(d0)+rp(d1)+rp(d2)+rp(d3);vec2 u=vec2(v.x*R*.34+T*.006,v.y*.96+.02)+o+r*.03;vec3 k=texture2D(t,vec2(abs(mod(u.x,2.)-1.),clamp(u.y,.01,.99))).rgb;
      float g=sin(v.x*R*31.+T*.9+sin(v.y*50.+T)*2.)*sin(v.y*74./z-T*1.600);k+=smoothstep(.86,1.,g)*.24*(1.-v.y*.5)+r*.22;gl_FragColor=vec4(k*C,1.);}`));
    gl.linkProgram(p); if (!gl.getProgramParameter(p, gl.LINK_STATUS)) return w; gl.useProgram(p);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW); gl.enableVertexAttribArray(0); gl.bindAttribLocation(p, 0, "a"); gl.vertexAttribPointer(gl.getAttribLocation(p, "a"), 2, gl.FLOAT, false, 0, 0);
    const U = (n) => gl.getUniformLocation(p, n), uT = U("T"), uR = U("R"), ud = [0, 1, 2, 3].map((i) => U("d" + i)); gl.uniform3fv(U("C"), tint);
    const im = new Image(); im.onload = () => { gl.bindTexture(gl.TEXTURE_2D, gl.createTexture()); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, im); [[gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]].forEach(([a, b]) => gl.texParameteri(gl.TEXTURE_2D, a, b)); w.ready = true; }; im.src = "assets/img/water.jpg";
    w.draw = (t) => { if (!w.ready) return; if ((w.n = (w.n || 0) + 1) % 2) return; const W = box.clientWidth, H = box.clientHeight, q = 1; if (c.width !== (W * q | 0)) { c.width = W * q; c.height = H * q; gl.viewport(0, 0, c.width, c.height); } if (!c.parentNode) box.append(c);
      gl.uniform1f(uT, t); gl.uniform1f(uR, W / H); ud.forEach((u, i) => gl.uniform3fv(u, w.drops[i] || [0, 0, 0])); gl.drawArrays(gl.TRIANGLES, 0, 3); };
    pools.push(w); return w;
  }
  const rip = (st, x, y) => { const w = st.pool; if (!w) return; const r = w._w.box.getBoundingClientRect(); w._w.add((x - r.left) / r.width, (y - r.top) / r.height); };

  // ---------- Particles ----------
  const fx = $("#fx"), fc = fx.getContext("2d"); let parts = [], dpr = 1;
  const fit = () => { dpr = Math.min(devicePixelRatio, 1.5); fx.width = fx.clientWidth * dpr; fx.height = fx.clientHeight * dpr; }; fit(); addEventListener("resize", fit);
  const PET = ["#f3a9bd", "#e77a9b", "#fbe3dc", "#f6c9a8", "#d9577f"], MARI = ["#f39a1d", "#f6c026", "#e4572e", "#ffd65a"];
  function shower(x, y, n, o = {}) {   // x,y in viewport px
    if (calm) return; const L = fx.getBoundingClientRect().left, cs = o.c || PET;
    for (let i = 0; i < n && parts.length < 260; i++) { const a = o.up ? -Math.PI / 2 + (Math.random() - .5) * (o.spread || 1.6) : Math.random() * 6.28, v = (o.v || 6) * (.4 + Math.random());
      parts.push({ x: x - L + (Math.random() - .5) * (o.w || 20), y: y + (Math.random() - .5) * (o.h || 10), vx: Math.cos(a) * v, vy: Math.sin(a) * v, g: o.g ?? .13, r: (o.r || 6) * (.6 + Math.random() * .7), c: cs[Math.random() * cs.length | 0], k: o.k || "petal", a: Math.random() * 6, s: (Math.random() - .5) * .2, l: 1, d: o.d || .006, w: Math.random() * 6 }); }
  }
  let last = 0;
  function frame(ms) {
    requestAnimationFrame(frame); const t = ms / 1000; for (const w of pools) if (w.on) w.draw(t); follow(t);
    if (!parts.length) { if (last) { fc.clearRect(0, 0, fx.width, fx.height); last = 0; } return; } last = 1;
    fc.setTransform(dpr, 0, 0, dpr, 0, 0); fc.clearRect(0, 0, fx.clientWidth, fx.clientHeight);
    parts = parts.filter((p) => p.l > 0 && p.y < innerHeight + 30);
    for (const p of parts) { p.vx *= .985; p.vy = p.vy * .985 + p.g; p.x += p.vx + Math.sin(t * 2 + p.w) * .5; p.y += p.vy; p.a += p.s; p.l -= p.d;
      fc.save(); fc.globalAlpha = Math.min(1, p.l * 3); fc.translate(p.x, p.y); fc.rotate(p.a); fc.fillStyle = p.c; const r = p.r; fc.beginPath();
      if (p.k === "petal") { fc.scale(1, .55 + .4 * Math.sin(t * 3 + p.w)); fc.moveTo(-r, 0); fc.quadraticCurveTo(0, -r * 1.100, r, 0); fc.quadraticCurveTo(0, r * 1.100, -r, 0); }
      else if (p.k === "rice") fc.ellipse(0, 0, r * .8, r * .25, 0, 0, 7); else if (p.k === "note") { fc.ellipse(0, 0, r * .6, r * .45, -.4, 0, 7); fc.rect(r * .4, -r * 2, r * .18, r * 2); fc.rect(r * .4, -r * 2, r * .8, r * .35); } else fc.arc(0, 0, r * .45 * Math.max(0, p.l), 0, 7);
      fc.fill(); fc.restore(); }
  }

  // ---------- "Pen tool" drawing ----------
  function draw(tl, root, at = 0, { d = .9, st = .05, w = 1 } = {}) {
    const g = $$(".g", root); if (!g.length) return tl; gsap.set(g, { strokeDasharray: 1, strokeDashoffset: 1, fillOpacity: 0, strokeWidth: w });
    return tl.to(g, { strokeDashoffset: 0, duration: d, stagger: st, ease: "power1.inOut" }, at).to(g, { fillOpacity: 1, duration: d * .6, stagger: st }, at + d * .65).to(g, { strokeWidth: 0, duration: .3 }, ">-.2");
  }
  function drawMono(tl, m, at) {
    draw(tl, $(".mo-ring", m), at, { d: 1.200, st: .1 }); draw(tl, $(".mo-P", m), at + .3, { d: 1.300, w: 1.500 }); draw(tl, $(".mo-Y", m), at + .7, { d: .7, st: .03 }); draw(tl, $(".mo-ringtext", m), at + .5, { d: 1.400, w: .5 });
    const f = $("img", m); gsap.set(f, { scale: 0, rotation: -30, transformOrigin: "45% 60%" }); tl.to(f, { scale: 1, rotation: 0, duration: 1.100, ease: "back.out(1.500)" }, at + .9); return tl;
  }
  const seen0 = (el, fn, m = "0px 0px -18% 0px", th = 0) => { const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { io.disconnect(); fn(); } }), { rootMargin: m, threshold: th }); io.observe(el); };
  const seen = seen0;
  const play = (tl) => { if (calm) tl.progress(1); return tl; };

  // ---------- The garden of the cover ----------
  function garden(el) {
    const s = stage(el, 525), p = {};
    p.palmL = s.palm(2, -60, 1); p.palmR = s.palm(790, 20, 1, true);
    p.gaz = s.img("gazebo", { org: "50% 100%", idle: "" }); p.dome = s.img("dome", { org: "50% 100%" }); p.ban = s.banana(782, 122, 1);
    p.pole = s.add(A.pole, 96, 60, 10, 290); p.par = s.img("parasol", { org: "50% 0", idle: "sway", css: "--a:1deg;--t:4s", tap: "par" }); p.tree = s.tree(2, 76); p.pea = s.pea(107, 206, 1);
    p.water = s.water(420); s.pool = p.water; p.rail = s.rail(339);
    p.cowL = s.cow(327, 215, 134, true); p.cowR = s.cow(551, 215, 134);
    p.swL = s.swan(363, 417, 1); p.swR = s.swan(529, 417, 1, true);
    p.lot = [["lotusB", 236, 455, .9], ["lotusA", 338, 455, 1.050], ["lotusB", 590, 457, .85], ["lotusA", 690, 452, 1.100]].map(([n, x, y, k], i) => s.img(n, { x, y, s: k, org: "50% 95%", idle: "puff", css: `--t:${2 + i * .3}s`, tap: "lotus" }));
    p.bL = s.img("bushL", { org: "0 100%", idle: "sway", css: "--a:.5deg;--t:6s" }); p.bR = s.img("bushR", { org: "100% 100%", idle: "sway", css: "--a:.5deg;--t:5s" });
    s.p = p; return s;
  }
  function gardenIn(s) {
    const p = s.p, tl = gsap.timeline(); const pop = { duration: 1.100, ease: "back.out(1.600)" };
    tl.from(p.water, { clipPath: "inset(0 50% 0 50%)", duration: 1.200, ease: "power2.inOut" }, 0).from(p.rail, { yPercent: 60, clipPath: "inset(0 0 100% 0)", duration: 1, ease: "power3.out" }, .3)
      .from([p.gaz, p.dome], { scaleY: 0, scaleX: .7, ...pop, stagger: .2 }, .5)
      .from([p.bL, p.bR], { scale: .2, opacity: 0, ...pop }, .4).from($(".tk", p.tree), { scaleY: 0, duration: .6, ease: "power2.out" }, .8)
      .from($$(".ball", p.tree), { scale: 0, duration: 1, stagger: .11, ease: "elastic.out(1,.6)" }, 1.100)
      .from(p.pole, { scaleY: 0, transformOrigin: "50% 100%", duration: .7, ease: "power2.out" }, 1.300).from(p.par, { scaleX: .06, y: -60, opacity: 0, duration: 1.200, ease: "back.out(1.800)" }, 1.700)
      .from(p.ban, { opacity: 0, duration: .3 }, .9).from($$(".lf", p.ban), { rotation: (i) => [50, -50, 40, -40, 30, -30, 20, -20, 0][i], scale: .1, duration: 1.300, stagger: .07, ease: "back.out(1.400)" }, .9)
      .from(p.pea, { xPercent: -95, duration: 3.600, ease: "sine.out" }, 1.100).from(p.pea, { opacity: 0, duration: .8 }, 1.100).from(p.pea, { yPercent: -3, rotation: -1.200, duration: .3, repeat: 11, yoyo: true, ease: "sine.inOut" }, 1.100);
    [[p.cowL, -420], [p.cowR, 420]].forEach(([c, x]) => { tl.from(c, { xPercent: x, duration: 4, ease: "sine.out" }, .8).from(c, { yPercent: -3.500, rotation: x < 0 ? 1.600 : -1.600, duration: .32, repeat: 11, yoyo: true, ease: "sine.inOut" }, .8); });
    tl.from([p.swL], { xPercent: -260, opacity: 0, duration: 3.700, ease: "sine.out" }, 1.100).from([p.swR], { xPercent: 260, opacity: 0, duration: 3.700, ease: "sine.out" }, 1.100)
      .from(p.lot, { scale: 0, duration: 1, stagger: .15, ease: "elastic.out(1,.7)" }, 1.800);
    return tl;
  }
  const hero = garden($("#garden")), end = garden($("#endGarden"));

  // ---------- Function scenes ----------
  const scenes = {
    kankotri(el) {
      const s = stage(el, 820), base = 634;
      s.palm(4, 250, 1.300); s.palm(738, 250, 1.300, true); const gz = s.img("gazebo", { x: 200, y: 96, s: 2.360, org: "50% 100%", dep: 22 });
      s.pool = s.water(714); s.rail(base); const c1 = s.cow(20, base - 170, 178, true), c2 = s.cow(762, base - 170, 178);
      const lots = [["lotusA", 30, 730], ["lotusA", 822, 730], ["lotusB", 196, 726], ["lotusB", 694, 726]].map(([n, x, y]) => s.img(n, { x, y, s: 1.250, org: "50% 95%", idle: "puff" }));
      const k = s.add(A.kankotri(V.ganesh), 315, 262, 330, 440, { z: 4 });
      const kal = s.add(K.kalash(), 214, base - 128, 92, 130, { org: "50% 100%" }), th = s.add(K.thali(), 640, base - 66, 122, 67, { org: "50% 100%" }), pen = s.add(K.kalam(), 0, 0, 120, 142, { z: 6 });
      const PW = [60, 70, 70, 30, 60, 60, 54], PY = [152, 186, 200, 230, 262, 276, 318], pos = (x, y) => ({ left: (315 + x * 1.100 - 4.500) / 9.6 + "%", top: (262 + y * 1.100 - 137) / 8.2 + "%" }); gsap.set(pen, pos(150 - 70, 168));
      const paper = $(".k-paper", k), bot = $(".k-bot>g", k), ln = $$(".k-lines path", k); gsap.set(ln, { strokeDasharray: 1, strokeDashoffset: 1 });
      const tl = gsap.timeline({ paused: true }).from(gz, { scaleY: 0, duration: 1, ease: "back.out(1.400)" }, 0).from(lots, { scale: 0, stagger: .1, duration: .9, ease: "back.out(2)" }, .3).from(c1, { xPercent: -160, duration: 1.600 }, .2).from(c2, { xPercent: 160, duration: 1.600 }, .2)
        .from(k, { y: -40, opacity: 0, duration: .5 }, .6).from(paper, { scaleY: .02, transformOrigin: "50% 0", duration: 1.500, ease: "power2.inOut" }, 1).from(bot, { y: -340, duration: 1.500, ease: "power2.inOut" }, 1).from([kal, th], { scale: 0, duration: .9, stagger: .15, ease: "back.out(1.700)" }, .8).from(pen, { opacity: 0, y: -50, duration: .5 }, 2.100);
      PW.forEach((w, i) => { const t = 2.500 + i * .62; tl.to(pen, { ...pos(150 - w, PY[i]), duration: .16, ease: "sine.inOut" }, t - .16).to(ln[i], { strokeDashoffset: 0, duration: .46, ease: "none" }, t).to(pen, { ...pos(150 + w, PY[i]), duration: .46, ease: "none" }, t).to(pen, { rotation: 5, duration: .06, repeat: 7, yoyo: true, transformOrigin: "4% 96%" }, t); });
      [[".kcP", 1, 2], [".kcW", 3, 1], [".kcY", 4, 2]].forEach(([c, r, n]) => { const q = $(c, k); tl.fromTo(q, { attr: { width: 0 } }, { attr: { width: +q.dataset.w }, duration: .62 * n - .16, ease: "none" }, 2.500 + r * .62); });
      tl.to(pen, { ...pos(232, 338), rotation: 0, duration: .6, ease: "power2.out" });
      let n = 0; return { s, tl, tap(x, y) { S.bell(RAAG[n % 5], .16); shower(x, y - 60, 26, { up: 1, v: 9, w: 90 }); shower(x, y - 60, 26, { up: 1, v: 10, w: 90, k: "rice", c: ["#fffdf2", "#fbeecb", "#d8313a"], r: 5 }); gsap.fromTo(k, { rotation: n++ % 2 ? 2.500 : -2.500 }, { rotation: 0, duration: 1.200, ease: "elastic.out(1,.35)" }); return n > 2; } };
    },
    mehendi(el) {
      const s = stage(el, 860); s.palm(4, 250, 1.500); s.palm(704, 250, 1.500, true); s.add(A.lawn("#7f9f68", "#8fae78", "#a9c48d"), 0, 700, 960, 160); s.tree(2, 436, 1.250); s.tree(758, 436, 1.250, true);
      const pea = s.pea(2, 738, .8), pea2 = s.pea(764, 738, .8, true); pea.style.zIndex = pea2.style.zIndex = 4;
      // the bride's two palms (painted, as in Radhika & Aaryan); two cones draw the mehendi on, one on each hand
      const HX = 200, HY = 150, HW = 560, HH = 708, kx = HW / 712, ky = HH / 900;
      const hb = s.add(`<canvas width="712" height="900" style="width:100%;height:100%"></canvas>`, HX, HY, HW, HH, { z: 3, org: "50% 100%" }), g = $("canvas", hb).getContext("2d");
      const P = new Image(), M = new Image(); P.onload = () => g.drawImage(P, 0, 0); P.src = "assets/img/palms-plain.webp"; M.src = "assets/img/palms-mehendi.webp";
      const cones = [0, 1].map(() => s.add(K.cone(), 0, 0, 120, 160, { z: 6 }));
      const route = MEHPATH.map((pts) => { const c = [0]; for (let i = 1; i < pts.length; i++) c.push(c[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1])); return { pts, c, L: c[c.length - 1], done: 0 }; });
      const pt = (r, d) => { let i = 1; while (i < r.c.length - 1 && r.c[i] < d) i++; const t = (d - r.c[i - 1]) / (r.c[i] - r.c[i - 1] || 1), a = r.pts[i - 1], b = r.pts[i]; return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]; };
      const dot = (x, y) => { const R = 26; g.save(); g.beginPath(); g.arc(x, y, R, 0, 7); g.clip(); g.drawImage(M, x - R, y - R, 2 * R, 2 * R, x - R, y - R, 2 * R, 2 * R); g.restore(); };
      const place = (cn, x, y) => { cn.style.left = (HX + x * kx - 7.250) / 9.6 + "%"; cn.style.top = (HY + y * ky - 154) / 8.6 + "%"; };
      route.forEach((r, i) => place(cones[i], ...r.pts[0]));
      const st = { v: 0 }; let snd = 0;
      const dr = gsap.to(st, { v: 1, duration: 7, ease: "none", paused: true, onUpdate() {
        route.forEach((r, i) => { const to = st.v * r.L; if (M.complete) for (let d = r.done; d <= to; d += 9) dot(...pt(r, d)); r.done = to; place(cones[i], ...pt(r, to)); });
        const q = st.v * 14 | 0; if (q !== snd) { snd = q; if (st.v > .3) S.bell(RAAG[q % 5], .05); }
        gsap.set(cones, { rotation: Math.sin(st.v * 260) * 4 }); } });
      const tl = gsap.timeline({ paused: true }).from(hb, { yPercent: 50, opacity: 0, duration: 1.300, ease: "power3.out" }, .7).from(cones, { opacity: 0, y: -40, duration: .6, stagger: .15 }, 1.700)
        .from([pea], { xPercent: -120, duration: 1.500, ease: "power2.out" }, .8).from([pea2], { xPercent: 120, duration: 1.500, ease: "power2.out" }, .8).add(() => gsap.to(dr, { progress: .32, duration: 2.200, ease: "none" }), 2.200);
      const fin = () => { g.drawImage(M, 0, 0); S.chime(); el.closest(".ev").classList.add("done"); openCard(el.closest(".ev"), 1.500); const r = hb.getBoundingClientRect(); [.3, .7].forEach((f) => shower(r.left + r.width * f, r.top + r.height * .35, 30, { v: 8 })); gsap.to(cones, { opacity: 0, y: -30, duration: .8 }); gsap.to(hb, { rotation: 1.200, duration: 1.800, repeat: -1, yoyo: true, ease: "sine.inOut" }); };
      dr.eventCallback("onComplete", fin); return { s, tl, hold: { down: () => { if (tl.progress() < 1) tl.progress(1); gsap.killTweensOf(dr); dr.timeScale(1.300).play(); }, up: () => dr.progress() < 1 && dr.pause() } };
    },
    grahshanti(el) {
      const s = stage(el, 820); const tor = s.add(A.toran(), 24, 0, 912, 190, { z: 3 });
      s.add(A.lawn("#8f9e86", "#a5b19f", "#bfc8b2"), 0, 640, 960, 180); const b1 = s.banana(14, 312, 1.600, true), b2 = s.banana(658, 312, 1.600),
        ledge = (x, f) => s.add(`<svg viewBox="0 0 150 40"><path d="M0 4H150L138 16H12Z" fill="#c9963f" stroke="#7a4715" stroke-width="1.500"/><path d="M12 16H138L120 28H30Z" fill="#a8762c" stroke="#7a4715"/><circle cx="75" cy="32" r="6" fill="#e6b85a" stroke="#7a4715"/></svg>`, x, 300, 150, 40, { flip: f, z: 2 }), lg1 = ledge(0), lg2 = ledge(810, true),
        pk1 = s.pea(-46, 302 - 139 * .8, .8), pk2 = s.pea(1006 - 242 * .8, 302 - 139 * .8, .8, true), rg = s.add(A.rangoli(), 180, 610, 600, 190, {}); rg.firstChild.style.overflow = "hidden"; $("svg", rg).setAttribute("preserveAspectRatio", "none");
      const sh = s.add(K.shrine(V.ganesh), 280, 176, 400, 467, { z: 2, org: "50% 100%" }), gp = $$(".gp", sh), kal = s.add(K.kalash(), 244, 580, 98, 139, { z: 4, org: "50% 100%" }), gf = s.add(K.gifts(), 612, 606, 136, 104, { z: 4, org: "50% 100%" }); gsap.set(gp, { strokeDasharray: 1, strokeDashoffset: 1, fillOpacity: 0, strokeWidth: 1.200 });
      const h = s.add(A.havan(), 372, 512, 216, 227, { z: 4 }), c1 = s.cow(16, 590, 206, true), c2 = s.cow(738, 590, 206); c1.style.zIndex = c2.style.zIndex = 3;
      const fire = $(".fire", h); const tl = gsap.timeline({ paused: true }).from(tor, { yPercent: -110, duration: 1.200, ease: "bounce.out" }, 0).from([b1, b2], { opacity: 0, duration: .4 }, .2).from([...$$(".lf", b1), ...$$(".lf", b2)], { scale: 0, rotation: 40, duration: 1.100, stagger: .04, ease: "back.out(1.500)" }, .3).from(rg, { scale: 0, duration: 1, ease: "back.out(1.300)" }, .5).from([lg1, lg2], { scaleX: 0, duration: .7, ease: "back.out(1.600)" }, .8).from(pk1, { xPercent: -120, opacity: 0, duration: 1.200, ease: "power2.out" }, 1).from(pk2, { xPercent: 120, opacity: 0, duration: 1.200, ease: "power2.out" }, 1).from(sh, { scaleY: 0, opacity: 0, duration: 1.200, ease: "back.out(1.200)" }, .4).to(gp, { strokeDashoffset: 0, duration: 1.100, stagger: .09, ease: "power1.inOut" }, 1.300).to(gp, { fillOpacity: 1, strokeWidth: 0, duration: .7, stagger: .06 }, 2.200).from([kal, gf], { scale: 0, duration: .9, stagger: .2, ease: "back.out(1.700)" }, 1.200).from(h, { y: 60, opacity: 0, duration: .8 }, .7).from(fire, { scale: 0, transformOrigin: "50% 100%", duration: 1.200, ease: "elastic.out(1,.6)" }, 1.300).from(c1, { xPercent: -140, duration: 1.500 }, .6).from(c2, { xPercent: 140, duration: 1.500 }, .6);
      let n = 0; return { s, tl, tap() { S.whoosh(.9); S.bell(293.660, .2, .1); const r = h.getBoundingClientRect(), x = r.left + r.width / 2, y = r.top + r.height * .55; shower(x, y, 34, { up: 1, spread: 1.100, v: 9, g: -.02, k: "dot", c: ["#ffd65a", "#ff9d2a", "#fff0b0", "#f0541e"], r: 6, d: .016, w: 60 }); { const q = sh.getBoundingClientRect(); shower(q.left + q.width / 2, q.top + q.height * .2, 16, { c: [...MARI, "#d6365a"], v: 3, w: q.width * .7 }); gsap.fromTo($(".haloP", sh), { scale: 1 }, { scale: 1.080, duration: .3, yoyo: true, repeat: 1, svgOrigin: "180 196" }); }
        gsap.timeline().to(fire, { scaleY: 1.380, scaleX: 1.120, transformOrigin: "50% 100%", duration: .22, ease: "power2.out" }).to(fire, { scaleY: 1, scaleX: 1, duration: 1.100, ease: "elastic.out(1,.4)" }); if (n === 1) { dance(pk1); dance(pk2); } return ++n > 2; } };
    },
    sangeet(el) {
      const s = stage(el, 900), base = 714; for (let i = 0; i < 46; i++) { const e = document.createElement("i"); e.className = "star tw"; e.style.cssText = `left:${(i * 37.7) % 100}%;top:${(i * 23.3) % 58}%;--t:${1 + i % 5 * .5}s;scale:${.6 + i % 3 * .4}`; el.append(e); }
      s.add(`<svg viewBox="0 0 100 100"><path d="M60 13A38 38 0 1 0 87 58A34 34 0 1 1 60 13Z" fill="#fff0c4"/></svg>`, 750, 150, 120, 120, { dep: 60 });
      const lt = s.add(A.lights(), 0, 0, 960, 220, { z: 2 }), glow = s.add(`<svg viewBox="0 0 100 100" preserveAspectRatio="none"><path d="M12 100V52Q50 6 88 52V100Z" fill="#ffc451"/></svg>`, 300, 440, 360, 280, { idle: "tw", css: "--t:2.500s" });
      const dome = s.img("dome", { x: 480 - PC.dome[2] * 1.600, y: 178, s: 3.200, org: "50% 100%", css: "filter:brightness(.92) sepia(.15) saturate(1.300)", dep: 24 });
      s.pool = s.water(798, [.42, .4, .78]); s.rail(base).style.filter = "brightness(.72) hue-rotate(-20deg)";
      
      [[70, 838, 1], [236, 852, .8], [668, 852, .8], [820, 838, 1]].forEach(([x, y, k], i) => s.add(A.diya(), x, y, 70 * k, 56 * k, { idle: "bob", z: 6, css: `--t:${2.2 + i * .4}s` }));
      const p1 = s.pea(-120, base - 196, 1.500), p2 = s.pea(1080 - 242 * 1.500, base - 196, 1.500, true), dh = s.img("dholshehnai", { x: 327, y: base - 290, s: .85, z: 5, org: "50% 90%" });
      p1.style.zIndex = p2.style.zIndex = 3; const tl = gsap.timeline({ paused: true }).from(lt, { yPercent: -100, duration: 1.200, ease: "power3.out" }, 0).from(dome, { scaleY: 0, duration: 1.100, ease: "back.out(1.300)" }, .3).from(glow, { opacity: 0, duration: .8 }, 1.200).from([p1], { xPercent: -150, duration: 1.400, ease: "power2.out" }, .6).from([p2], { xPercent: 150, duration: 1.400, ease: "power2.out" }, .6).from(dh, { y: -300, opacity: 0, duration: 1.100, ease: "bounce.out" }, 1);
      let n = 0; return { s, tl, tap(x, y) { const r = dh.getBoundingClientRect(), left = n % 2 === 0; S.tabla(left ? "dha" : "na"); gsap.fromTo(dh, { rotation: left ? -6 : 6, scale: 1.060 }, { rotation: 0, scale: 1, duration: .6, ease: "elastic.out(1,.4)" });
        dance(p1); dance(p2); [p1, p2].forEach((p, i) => gsap.timeline().to(p, { y: -26, rotation: (i ? 5 : -5) * (left ? 1 : -1), duration: .16, ease: "power2.out" }).to(p, { y: 0, rotation: 0, duration: .4, ease: "bounce.out" })); gsap.fromTo(dome, { scaleY: .97 }, { scaleY: 1, duration: .4 });
        shower(r.left + r.width / 2, r.top, 9, { up: 1, v: 9, k: "note", c: ["#ffd76a", "#ff9d6b", "#8fe0d0", "#ffb3d0"], r: 9, w: 120, g: .05, d: .01 });
        const q = el.getBoundingClientRect(), hu = [["#ffd76a", "#fff3c4"], ["#ff8fa8", "#ffd9e0"], ["#8fe0d0", "#e2fff8"]][n % 3]; shower(q.left + q.width * [.2, .78, .5, .32, .66][n % 5], q.top + q.height * [.2, .15, .1, .28, .24][n % 5], 34, { k: "dot", c: hu, v: 6, g: .035, r: 6, d: .014, w: 2, h: 2 });
        if (n === 2) S.chime(); return ++n > 5; } };
    },
    wedding(el) {
      const s = stage(el, 960), base = 610; const sun = s.add(`<svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="50" fill="#fff0c0" opacity=".35"/><circle cx="50" cy="50" r="40" fill="#fff3cf" opacity=".6"/><circle cx="50" cy="50" r="31" fill="#fffaf0"/></svg>`, 190, 20, 580, 580, { dep: 90 });
      s.palm(4, 170, 1.500); s.palm(704, 170, 1.500, true); const gz = s.img("gazebo", { x: 224, y: 105, s: 2.180, org: "50% 100%", dep: 24 });
      const sa = s.add(K.seat(), 336, 432, 104, 173, { org: "50% 100%" }), sb = s.add(K.seat(true), 520, 432, 104, 173, { org: "50% 100%" }), ag = s.add(K.agni(), 420, 474, 120, 137, { org: "50% 100%" }), dp = s.add(K.drape(), 230, 338, 500, 265, { org: "50% 0" }), ma = s.add(K.mala(), 351, 420, 74, 97, { z: 3 }), mb = s.add(K.mala(), 535, 420, 74, 97, { z: 3 });
      const d1 = s.img("dome", { x: 26, y: 390, s: 1.350, org: "50% 100%" }), d2 = s.img("dome", { x: 725, y: 390, s: 1.350, org: "50% 100%" });
      s.pool = s.water(692, [1.120, .95, .95]); s.rail(base);
      const tor = s.add(A.toran(), 24, 0, 912, 190, { z: 3 }), ht = s.add(A.heart(), 375, 178, 210, 200, { z: 4 });
      const a = s.swan(10, 715, 2.200), b = s.swan(688, 715, 2.200, true); a.style.zIndex = b.style.zIndex = 5;
      const lots = [["lotusA", 26, 1.700, 838], ["lotusA", 791, 1.700, 838], ["lotusB", 232, 1.300, 850], ["lotusB", 660, 1.300, 850]].map(([n, x, k, y]) => s.img(n, { x, y, s: k, org: "50% 95%", idle: "puff", z: 6 }));
      const fl = $$(".h>g", ht); gsap.set(fl, { scale: 0 });
      const tl = gsap.timeline({ paused: true }).from(sun, { y: 200, opacity: 0, duration: 1.800, ease: "power2.out" }, 0).from([d1, gz, d2], { scaleY: 0, duration: 1, stagger: .15, ease: "back.out(1.400)" }, .3).from(tor, { yPercent: -110, duration: 1.100, ease: "bounce.out" }, .5).from(dp, { scaleY: 0, opacity: 0, duration: 1.200, ease: "power3.out" }, 1).from([sa, sb], { scale: 0, duration: .9, stagger: .15, ease: "back.out(1.500)" }, 1.200).from(ag, { scale: 0, duration: 1, ease: "elastic.out(1,.7)" }, 1.500).from([ma, mb], { y: -40, opacity: 0, duration: .8, stagger: .15, ease: "bounce.out" }, 1.900).from(a, { xPercent: -130, duration: 1.800, ease: "power2.out" }, .7).from(b, { xPercent: 130, duration: 1.800, ease: "power2.out" }, .7).from(lots, { scale: 0, stagger: .12, duration: .9, ease: "back.out(2)" }, 1);
      let done = false; return { s, tl, tap(x, y) { if (!done) { done = true; tl.progress(1); S.chime(); const u = s.el.clientWidth / 960;
          gsap.timeline().to(a, { x: 214 * u, duration: 2.600, ease: "power1.inOut" }, 0).to(b, { x: -214 * u, duration: 2.600, ease: "power1.inOut" }, 0).to(ma, { x: 184 * u, duration: 1.700, ease: "sine.inOut" }, .2).to(mb, { x: -184 * u, duration: 1.700, ease: "sine.inOut" }, .2).to(ma, { y: -62 * u, duration: .85, yoyo: true, repeat: 1, ease: "sine.out" }, .2).to(mb, { y: -28 * u, duration: .85, yoyo: true, repeat: 1, ease: "sine.out" }, .2).to(ag, { scale: 1.200, duration: .5, yoyo: true, repeat: 1 }, 1.700)
            .to(fl, { scale: 1, duration: .7, stagger: .045, ease: "back.out(2.500)" }, 1.700)
            .add(() => { S.bell(587.330, .3); S.bell(880, .2, .3); const r = ht.getBoundingClientRect(); shower(r.left + r.width / 2, r.top + r.height / 2, 90, { v: 11 }); const w = s.pool.getBoundingClientRect(); rip(s, w.left + w.width / 2, w.top + w.height * .4); }, 2.600).to(ht, { scale: 1.060, duration: .8, repeat: -1, yoyo: true, ease: "sine.inOut" }, 3.600); return true; }
        shower(x, y - 30, 30, { up: 1, v: 10, w: 60 }); S.bell(880, .12); return true; } };
    }
  };
  const live = new IntersectionObserver((es) => es.forEach((e) => { e.target.classList.toggle("live", e.isIntersecting); const s = e.target._s; if (s?.pool) s.pool._w.on = e.isIntersecting && s.pool._w.ready !== undefined && !!s.pool._w.draw; }), { rootMargin: "80px" });

  hero.shore("#f3e2d8");
  // ---------- Do the ritual, and the card opens ----------
  const NEED = { kankotri: 3, mehendi: 1, grahshanti: 3, sangeet: 4, wedding: 1 };
  function openCard(sec, wait = 1, stay) {
    const p = $(".panel", sec), dr = $(".doors", p); if (!dr || dr.disabled) return; dr.disabled = true; $(".acts", p).inert = false;
    // The page never scrolls by itself: if the card is still below, a small note says so and the doors open as the guest reaches it.
    if (!stay) return void setTimeout(() => { if (p.getBoundingClientRect().top < innerHeight * .7) return doorsOpen(sec, p, dr, 0, false); sec.classList.add("ready"); $(".play span", sec).textContent = "Your card is ready below ↓"; seen0(p, () => { sec.classList.remove("ready"); doorsOpen(sec, p, dr, 0, false); }, "0px 0px -30% 0px"); }, wait * 1000);
    doorsOpen(sec, p, dr, wait, stay);
  }
  function doorsOpen(sec, p, dr, wait, stay) {
    const [l, r] = $$(".leaf", dr), tl = gsap.timeline({ delay: wait });
    tl.add(() => { S.bell(293.660, .3); S.whoosh(1.600); })
      .to($(".say", dr), { opacity: 0, y: -10, duration: .4 }, stay ? 0 : .5).to(l, { rotationY: -106, duration: 1.900, ease: "power2.inOut" }, stay ? .1 : .8).to(r, { rotationY: 106, duration: 1.900, ease: "power2.inOut" }, "<")
      .add(() => { const q = p.getBoundingClientRect(); shower(q.left + q.width / 2, Math.max(0, q.top), 34, { v: 4, w: q.width * .8, g: .05, d: .004 }); p._q.splice(0).forEach((f) => f()); }, "<.7").to(dr, { opacity: 0, duration: .4 }, "<.9").add(() => { dr.hidden = true; });
  }
  D.events.forEach((e) => {
    const sec = document.getElementById(e.id), el = $(".stage", sec), sc = scenes[e.id](el); el._s = sc.s; const sh = { kankotri: "#f3c19a", sangeet: "#141338", wedding: "#fde2bd" }[e.id]; if (sh) sc.s.shore(sh); live.observe(el);
    const b = document.createElement("button"), need = NEED[e.id]; let done = 0; b.className = "play"; b.setAttribute("aria-label", e.hint); b.innerHTML = `<span>${esc(e.hint)}</span>`; b.style.setProperty("--hy", { mehendi: "86%", sangeet: "85.500%", grahshanti: "86.500%", kankotri: "84%", wedding: "85%" }[e.id]); el.append(b);
    seen(el, () => { play(sc.tl).play(); $$(".palm", el).forEach((p, i) => growPalm(p, 2, i * .2)); }, "0px 0px -25% 0px");
    if (sc.hold) {
      const up = () => sc.hold.up(); b.addEventListener("pointerdown", () => { S.unlock(); sc.hold.down(); }); ["pointerup", "pointercancel", "pointerleave", "blur"].forEach((n) => b.addEventListener(n, up)); b.addEventListener("contextmenu", (v) => v.preventDefault());
      b.addEventListener("keydown", (v) => (v.key === " " || v.key === "Enter") && sc.hold.down()); b.addEventListener("keyup", up);
      if (calm) sc.hold.down();
    } else b.addEventListener("click", (v) => { S.unlock(); const r = b.getBoundingClientRect(), x = v.clientX || r.left + r.width / 2, y = v.clientY || r.top + r.height / 2; rip(sc.s, x, y); done++; if (need > 1 && done <= need) $("span", b).textContent = `${e.hint} · ${done}/${need}`; sc.tap(x, y); if (done >= need) { sec.classList.add("done"); openCard(sec, e.id === "wedding" ? 3.400 : 1.100); } });
    $(".doors", sec)?.addEventListener("click", () => { S.unlock(); openCard(sec, 0, true); });
  });
  [["#garden", hero], ["#endGarden", end]].forEach(([q, s]) => { const e = $(q); e._s = s; live.observe(e); });
  $$("#hero .bells img").forEach((b, i) => { b.className = "swing"; b.style.setProperty("--t", 2.800 + i * .35 + "s"); }); live.observe($("#hero .bells"));

  // Touch anything in the garden
  document.addEventListener("pointerdown", (v) => {
    const t = v.target.closest?.("[data-tap]"); const g = v.target.closest?.("#garden,#endGarden"); if (!g) return; rip(g._s, v.clientX, v.clientY); if (!t) return;
    const k = t.dataset.tap, i = t.firstChild; if (k === "cow") { S.bell(880, .12); S.bell(1108.730, .08, .12); gsap.fromTo(t, { y: 0 }, { y: -12, duration: .18, repeat: 3, yoyo: true }); } else if (k === "pea") { S.bell(1174.660, .08); dance(t); }
    else if (k === "swan") { S.bell(740, .07); gsap.fromTo(t, { x: 0 }, { x: t.querySelector("span span") ? 14 : -14, duration: .7, repeat: 1, yoyo: true, ease: "sine.inOut" }); } else { S.pop(); gsap.fromTo(t, { scale: 1.200 }, { scale: 1, duration: .9, ease: "elastic.out(1,.4)" }); shower(v.clientX, v.clientY, 10, { up: 1, v: 5 }); }
  }, { passive: true });

  // ---------- Panels draw themselves as they arrive ----------
  if (!calm) $$(".ev .head").forEach((h) => { const s = $(".script", h), t = $("h3", h), tl = gsap.timeline({ paused: true }); draw(tl, s, 0, { d: .8, st: .06, w: 1.100 }); if (t) tl.from(t, { opacity: 0, y: 14, duration: .8 }, .7); seen(s, () => tl.play(), "0px 0px -8% 0px"); });
  $$("#bless .panel,.ev .panel,#family .panel").forEach((p) => {
    if (calm) return; const now = seen0, seen = (...a) => p._q ? p._q.push(() => now(...a)) : now(...a); const ln = $(".arch .ln", p); gsap.set(ln, { strokeDasharray: 1, strokeDashoffset: 1 }); seen(p, () => gsap.to(ln, { strokeDashoffset: 0, duration: 2.600, ease: "power1.inOut", onComplete: () => gsap.set(ln, { clearProps: "all" }) }));
    const m = $(".mono", p); if (m) { const tl = gsap.timeline({ paused: true }); drawMono(tl, m, 0); seen(m, () => tl.play()); }
    $$(".script,.names,.ganesh,.rule", p).forEach((e) => { const tl = gsap.timeline({ paused: true }), big = e.matches(".names"); draw(tl, e, 0, e.matches(".rule") ? { d: .7, st: .02, w: .6 } : e.matches(".ganesh") ? { d: 1, st: .07, w: .8 } : { d: big ? 1 : .8, st: big ? .12 : .06, w: 1.100 }); if (big) { gsap.set($("i", e), { opacity: 0 }); tl.to($("i", e), { opacity: 1, duration: .6 }, .7); } seen(e, () => tl.play(), "0px 0px -8% 0px"); });
    $$("p,h3,.date,.rows li,.venue,.acts", p).forEach((e) => { if (e.closest(".script")) return; gsap.set(e, { opacity: 0, y: 18 }); seen(e, () => gsap.to(e, { opacity: 1, y: 0, duration: .8, ease: "power2.out" }), "0px 0px -5% 0px"); });
    $$(".date b i", p).forEach((e) => { gsap.set(e, { yPercent: 110 }); seen(e.closest(".date"), () => gsap.to(e, { yPercent: 0, duration: 1.100, ease: "back.out(1.700)", delay: .25 })); });
  });
  if (!calm) { const tl = gardenIn(end).pause(0); seen($("#endGarden"), () => { tl.play(); growPalm(end.p.palmL); growPalm(end.p.palmR); }, "0px 0px -4% 0px", .3); } else { growPalm(end.p.palmL); growPalm(end.p.palmR); }

  // ---------- Two threads, tied at the end (chheda-chhedi) ----------
  // One maroon, one gold. They follow the guest's scroll, cross at every function, and knot after the wedding.
  const TC = ["#b72c43", "#d99a2b"], main = $("main"), secs = $$("main section"), flies = TC.map((c, i) => { const b = document.createElement("div"); b.className = "fly"; b.innerHTML = A.fly(c, i); main.append(b); return { b, x: 0, y: 0, r: 0 }; });
  const ta = $("#toranC"); ta.innerHTML = A.toran(); const knot = document.createElement("div"); knot.className = "knot"; knot.innerHTML = A.knot(TC); $("#family").append(knot);
  // each bud is a ready-made picture: 80 small flowers drawn from shapes were being redrawn on every scroll frame
  const budCache = {}, budImg = (k) => budCache[k] ||= "data:image/svg+xml," + encodeURIComponent(A.bud(k).replace("<svg ", '<svg xmlns="http://www.w3.org/2000/svg" width="84" height="84" '));
  let TH = [], sig = "";
  function threads() {
    const s2 = secs.map((s) => s.offsetHeight + "x" + s.offsetWidth).join(); if (s2 === sig) return; sig = s2; let sw = 0;
    TH = secs.map((s, i) => {
      const W = s.clientWidth, H = s.clientHeight, m = W * .024, C = 36, last = s.id === "family", cross = i > 0 && s.id !== "count"; $$(":scope>.thrw,:scope>.bud", s).forEach((e) => e.remove());
      const start = i ? 0 : H * .135, side = [0, 1].map((k) => (k ^ sw) ? 1 : -1), wob = (x, y0, y1, dir) => { let d = "", y = y0, q = dir; const n = Math.max(1, Math.round((y1 - y0) / 80)), h = (y1 - y0) / n; for (let j = 0; j < n; j++, y += h, q = -q) d += `C${x + q * 4} ${y + h / 3} ${x + q * 4} ${y + h * 2 / 3} ${x} ${y + h}`; return d; };
      const X = (z) => W / 2 + z * (W / 2 - m), ds = side.map((z) => { if (!cross) return `M${X(z)} ${start}` + wob(X(z), start, H, z); let d = `M${X(z)} 0C${X(z)} ${C * .9} ${W / 2 + z * 90} ${C} ${W / 2} ${C}`; return last ? d : d + `C${W / 2 - z * 100} ${C} ${X(-z)} ${C + 4} ${X(-z)} ${C + 96}` + wob(X(-z), C + 96, H, -z); });
      s.insertAdjacentHTML("beforeend", `<div class="thrw" style="width:${W}px;height:${H}px"><svg class="thr" width="${W}" height="${H}" aria-hidden="true">${ds.map((d, k) => `<path d="${d}" stroke="${TC[k]}"/>`).join("")}</svg></div>`); const tw = s.lastElementChild, tsv = tw.firstElementChild;
      const ps = $$(":scope>.thrw path", s).map((p) => { const L = p.getTotalLength(), n = Math.ceil(H / 24) + 6, t = []; for (let j = 0; j <= n; j++) { const q = p.getPointAtLength(L * j / n); t.push([q.y, L * j / n, q.x]); } return { p, L, t }; }); if (!calm) { tw.style.transform = `translateY(${-H}px)`; tsv.style.transform = `translateY(${H}px)`; }
      const buds = []; const bud = (x, y, big, k) => { s.insertAdjacentHTML("beforeend", `<b class="bud${big ? " big" : ""}" style="left:${x}px;top:${y}px"><img src="${budImg(k)}" alt=""></b>`); buds.push([y, s.lastElementChild]); };
      if (cross && !last) bud(W / 2, C, 1, 0); if (!last) for (let y = start + 210, j = 0; y < H - 60; y += 260, j++) [0, 1].forEach((k) => bud(X(k ? 1 : -1), y + k * 130, 0, 1 + (j + k) % 2));
      if (cross) sw ^= 1; return { s, ps, buds, H, last, tw, tsv, top: s.offsetTop, f: -1 };
    });
  }
  const at = (t, y) => { if (y <= t[0][0]) return [0, t[0][2]]; for (let i = 1; i < t.length; i++) if (t[i][0] >= y) { const [a, b] = [t[i - 1], t[i]], k = (y - a[0]) / (b[0] - a[0] || 1); return [a[1] + (b[1] - a[1]) * k, a[2] + (b[2] - a[2]) * k]; } const z = t[t.length - 1]; return [z[1], z[2]]; };
  // Depth pieces move a little slower than the page. Only those pieces get a new position each frame,
  // so the browser never has to restyle a whole scene while the guest scrolls.
  const stages = $$(".ev .stage").map((e) => ({ e, dep: $$(".pc", e).map((p) => [p, parseFloat(p.style.getPropertyValue("--z")) || 0]).filter((q) => q[1]), v: -1 })); let tipY = 0, far = 0;
  const endG = $("#endGarden"); let gateShut = true;
  function follow(t) {
    if (calm || !TH.length) return; const vh = innerHeight, sy = scrollY, want = gateShut ? 0 : sy + vh * .6; tipY += (want - tipY) * .12; if (Math.abs(want - tipY) > vh * 1.500) tipY = want - Math.sign(want - tipY) * vh; far = Math.max(far, tipY);
    // read every size first, then change things: reading after a change makes the browser redo its work mid-frame
    const egTop = endG.getBoundingClientRect().top, W = main.clientWidth, sv = stages.map((s) => { if (!s.e.classList.contains("live")) return null; const r = s.e.getBoundingClientRect(); return Math.round(Math.max(0, Math.min(1, (r.bottom - vh) / r.height)) * 200) / 200; });
    let cur = null; for (const o of TH) { const y = tipY - o.top; if (y >= 0 && y <= o.H) cur = o; const f = Math.round(Math.min(o.H + 1, Math.max(0, far - o.top)) / 3) * 3; if (f === o.f) continue; o.f = f; { const k = Math.min(0, f - o.H); o.tw.style.transform = `translateY(${k}px)`; o.tsv.style.transform = `translateY(${-k}px)`; } o.buds.forEach((b) => b[0] < f && b[1].classList.add("on")); if (o.last && f > 40) knot.classList.add("on"); }
    stages.forEach((s, i) => { const v = sv[i]; if (v === null || v === s.v) return; s.v = v; s.dep.forEach(([p, z]) => (p.style.translate = `0 ${(v * z).toFixed(1)}px`)); });
    const eg = { top: egTop };
    flies.forEach((f, i) => { let x, y; const z = i ? 1 : -1;
      if (eg.top < vh * .8) { const a = t * .9 + i * Math.PI; x = W / 2 + Math.cos(a) * 46; y = eg.top + sy + 22 + Math.sin(a * 2) * 14; } else if (cur?.last) { const a = t * .7 + i * Math.PI; x = W / 2 + Math.cos(a) * W * .36; y = Math.min(tipY, cur.top + 90) + Math.sin(a * 2) * 12; }
      else if (cur) { x = at(cur.ps[i].t, tipY - cur.top)[1]; x += Math.sin(t * 1.700 + i * 2) * 5; x = Math.max(17, Math.min(W - 17, x)); y = tipY + Math.sin(t * 2.300 + i * 1.500) * 7; } else return;
      const dx = x - f.x; f.x += dx * .14; f.y = Math.abs(y - f.y) > vh ? y : f.y + (y - f.y) * .16; f.r += (Math.max(-50, Math.min(50, dx * 1.600)) + z * -8 - f.r) * .1; f.b.style.transform = `translate(${f.x.toFixed(1)}px,${f.y.toFixed(1)}px) rotate(${f.r.toFixed(1)}deg)`; });
  }
  // A little weather for each part of the story
  const AIR = { hero: {}, bless: {}, kankotri: { c: MARI }, mehendi: { c: ["#6f9a4c", "#93b765", "#c98f35"] }, grahshanti: { c: MARI }, sangeet: { k: "dot", c: ["#ffe08a", "#fff6cf"], r: 5, up: 1, g: -.012, v: .8, d: .006, low: 1 }, wedding: { c: [...PET, ...MARI] }, family: {} };
  if (!calm) setInterval(() => { if (document.hidden || $("#open") || parts.length > 40) return; const m = innerHeight / 2, s = secs.find((q) => { const r = q.getBoundingClientRect(); return r.top <= m && r.bottom > m; }), o = s && AIR[s.id]; if (o) shower(innerWidth / 2, o.low ? innerHeight * (.3 + Math.random() * .6) : -8, 1, { w: fx.clientWidth, v: 1.200, g: .012, d: .0022, r: 5, ...o }); }, 520);
  threads(); addEventListener("load", threads); document.fonts?.ready.then(threads); let rz = 0; addEventListener("resize", () => { clearTimeout(rz); rz = setTimeout(threads, 200); }); live.observe($("#count")); live.observe($("#family"));
  if (!calm) { gsap.set(ta, { yPercent: -120 }); seen($("#count"), () => gsap.to(ta, { yPercent: 0, duration: 1.400, ease: "bounce.out" })); gsap.set("#days li", { opacity: 0, x: -24 }); $$("#days li").forEach((l) => seen(l, () => gsap.to(l, { opacity: 1, x: 0, duration: .9, ease: "power2.out" }), "0px 0px -8% 0px")); } else { knot.classList.add("on"); $$(".bud").forEach((b) => b.classList.add("on")); }

  // ---------- Opening ----------
  const cover = $(".cover"), ht = gsap.timeline({ paused: true });
  gsap.set(".cover .arch .ln", { strokeDasharray: 1, strokeDashoffset: 1 }); gsap.set(".cover .arch .fill", { opacity: 0 });
  ht.to(".cover .arch .ln", { strokeDashoffset: 0, duration: 2.200, ease: "power1.inOut" }, .2).to(".cover .arch .fill", { opacity: .82, duration: 1.500 }, .4).from("#hero .bells img", { yPercent: -120, duration: 1.400, stagger: .12, ease: "bounce.out" }, .3);
  drawMono(ht, $(".mono", cover), .3); draw(ht, $(".script", cover), .8, { d: .8, st: .045 }); draw(ht, $(".rule", cover), 1.500, { d: .6, st: .02, w: .6 }); draw(ht, $(".names", cover), 1.700, { d: 1.100, st: .12, w: 1.300 });
  ht.from(".cover .names i", { opacity: 0, scale: 0, duration: .7, ease: "back.out(2)" }, 2.400).from([".guest", ".invitee", ".when"], { opacity: 0, y: 16, duration: .8, stagger: .3 }, 3).to(".swipe", { opacity: 1, duration: .6 }, 4.800);

  const ring = $("#ring"); if (!calm) gsap.fromTo(ring, { rotation: -3 }, { rotation: 3, duration: 1.500, repeat: -1, yoyo: true, ease: "sine.inOut" });
  $$(".side-bell").forEach((b, i) => gsap.set(b, { scaleX: i ? -1 : 1 }));
  function enter() { const W0 = innerWidth, H0 = innerHeight;
    ring.disabled = true; S.unlock(); gsap.killTweensOf(ring); S.bell(293.660, .45); S.bell(293.660, .35, .75); S.whoosh(2);
    if (D.music) { const a = $("#bgm"); a.src = "assets/audio/" + D.music; a.volume = .6; a.play().catch(() => {}); } $("#sound").hidden = false; { const tip = $("#songtip"); setTimeout(() => tip.classList.add("on"), 5200); setTimeout(() => tip.classList.remove("on"), 12500); }
    const fin = () => { gateShut = false; $("#open").remove(); document.body.classList.remove("locked"); ScrollTrigger.refresh(); };
    const start = () => { ht.play(); gardenIn(hero); growPalm(hero.p.palmL, 2.600, .4); growPalm(hero.p.palmR, 2.600, .7); };
    if (calm) { fin(); ht.progress(1); growPalm(hero.p.palmL); growPalm(hero.p.palmR); return; }
    const r = $("#ring img").getBoundingClientRect(); shower(r.left + r.width / 2, r.bottom, 40, { k: "dot", c: ["#f1c766", "#ffe7a8", "#c28148"], v: 7, d: .015 });
    gsap.timeline({ onComplete: fin }).to(ring, { rotation: 22, duration: .28, ease: "power2.out" }).to(ring, { rotation: -18, duration: .42, ease: "sine.inOut" }).to(ring, { rotation: 10, duration: .4, ease: "sine.inOut" })
      .to(".side-bell", { rotation: 14, duration: .25, repeat: 3, yoyo: true, ease: "sine.inOut" }, .2).to([".ring-hint", ".open-top"], { opacity: 0, duration: .5 }, .5).to(ring, { yPercent: -110, duration: .9, ease: "power2.in" }, .95).to(".side-bell", { yPercent: -110, duration: .8, ease: "power2.in" }, 1.050)
      .add(() => { const g = $(".gdeco")._g; if (!g) return; const tl = gsap.timeline();
        [[g.pl, -1], [g.pr, 1]].forEach(([p, q]) => tl.to(p, { y: -14, duration: .18, yoyo: true, repeat: 1, ease: "sine.out" }, 0).to(p, { x: q * W0 * .7, y: -H0 * .28, rotation: q * 14, scale: .7, opacity: 0, duration: 1.500, ease: "power2.in" }, .4));
        [[g.cl, -1], [g.cr, 1]].forEach(([c, q]) => tl.to(c, { scaleX: -1, duration: .35, ease: "power2.inOut" }, .1).to(c, { xPercent: q * 170, duration: 2.400, ease: "sine.in" }, .4).to(c, { yPercent: -3.500, rotation: q * -1.600, duration: .32, repeat: 7, yoyo: true, ease: "sine.inOut" }, .4));
        tl.to(g.tor, { yPercent: -130, duration: .9, ease: "power2.in" }, 0); }, .55).to(".gdeco", { opacity: 0, duration: .7 }, 2.300)
      .to(".door.l", { rotationY: -104, duration: 2, ease: "power2.inOut" }, 1).to(".door.r", { rotationY: 104, duration: 2, ease: "power2.inOut" }, 1).to("#open .sky", { opacity: 0, duration: 1 }, 1.150).add(start, 1.300)
      .add(() => shower(innerWidth / 2, -10, 50, { v: 4, w: fx.clientWidth, g: .05, d: .003 }), 1.800).to(".gate", { opacity: 0, duration: .5 }, 2.600);
  }
  requestAnimationFrame(frame);
  ring.addEventListener("click", enter); $("#open").addEventListener("click", (e) => { if (!ring.disabled && !e.target.closest("#ring")) enter(); });

  // ---------- Countdown, sound ----------
  $$(".clock .rg svg").forEach((s) => (s.innerHTML = Array.from({ length: 16 }, (_, i) => `<path transform="rotate(${i * 22.5})" d="M0 -40C-8 -43 -7 -48 0 -49.500C7 -48 8 -43 0 -40Z" fill="none" stroke="#e8bd62" stroke-width="1.200"/>`).join("") + '<circle r="39" fill="#8e1630" stroke="#e8bd62" stroke-width="1.600"/><circle r="34" fill="none" stroke="#e8c46a" stroke-width=".7" stroke-dasharray="2 3"/>'));
  const T0 = new Date(D.mainMoment).getTime(), cd = {}; $$("[data-c]").forEach((e) => (cd[e.dataset.c] = e));
  const flip = (e, v) => { v = String(v); if (e.textContent === v) return; e.textContent = v; if (!calm && $("#count").classList.contains("live")) gsap.fromTo(e, { y: -10, opacity: .2 }, { y: 0, opacity: 1, duration: .35, ease: "power2.out" }); };
  const tick = () => { const s = Math.max(0, (T0 - Date.now()) / 1000 | 0); flip(cd.d, s / 86400 | 0); flip(cd.h, (s / 3600 | 0) % 24); flip(cd.m, (s / 60 | 0) % 60); flip(cd.s, s % 60); if (!s) $(".lead").textContent = "Priya & Yash are married"; }; tick(); setInterval(tick, 1000);
  const sb = $("#sound"), bg = $("#bgm"); sb.addEventListener("click", () => { S.on = !S.on; sb.classList.toggle("off", !S.on); sb.setAttribute("aria-label", S.on ? "Turn sound off" : "Turn sound on"); S.on && D.music ? bg.play().catch(() => {}) : bg.pause(); });
  document.addEventListener("visibilitychange", () => { if (document.hidden) bg.pause(); else if (S.on && D.music && !$("#open")) bg.play().catch(() => {}); });
})();
