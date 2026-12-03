/* City Editions engine: one page for every city; all words and art come from config.js (window.CITY). */
(() => {
  const C = window.CITY, S = window.SFX, qs = new URLSearchParams(location.search);
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const calm = matchMedia("(prefers-reduced-motion: reduce)").matches, wait = (ms) => new Promise((r) => setTimeout(r, ms));
  const KEY = "ce-lang-" + C.id; let saved = null; try { saved = localStorage.getItem(KEY); } catch (e) {}
  let L = qs.get("lang") || saved || C.defaultLang; if (L !== "en" && L !== C.local) L = C.defaultLang;
  const guest = (qs.get("to") || "").trim().slice(0, 40), only = (qs.get("ev") || "").split(",").map((x) => x.trim()).filter(Boolean);
  const EV = C.events.filter((e) => !only.length || only.includes(e.id)), EVS = EV.length ? EV : C.events;
  const t = (k) => C[L][k], num = (n) => (L === "en" ? String(n) : String(n).replace(/\d/g, (d) => C.digits[d]));
  history.scrollRestoration = "manual"; scrollTo(0, 0);
  const img = (n) => `assets/img/${n}.webp`, box = (b) => `left:${b[0]}%;top:${b[1]}%;width:${b[2]}%;height:${b[3]}%`;
  const HAND = `<svg viewBox="0 0 48 48"><path d="M20 23V9.5a3 3 0 0 1 6 0V20l8.4 1.7a4.6 4.6 0 0 1 3.6 5.3l-1.3 8a6.5 6.5 0 0 1-6.4 5.5h-8.4a6.5 6.5 0 0 1-5-2.4L10.6 31a3 3 0 0 1 4.4-4.1L20 31z"/></svg>`;
  const A = C.art; document.documentElement.style.setProperty("--ar", A.ratio);
  const kite = (c1, c2, c3) => `<svg viewBox="0 0 132 150"><path d="M66 4 128 66 66 138 4 66z" fill="${c1}"/><path d="M66 4 128 66 66 66z" fill="${c2}"/><path d="M66 138 4 66 66 66z" fill="${c2}" opacity=".55"/><path d="M4 66Q66 -6 128 66M66 4V138" fill="none" stroke="#6b4522" stroke-width="2.4"/><path d="M66 132 50 150h32z" fill="${c3}"/></svg>`;
  const PER = Array.isArray(A.perched[0]) ? A.perched : [A.perched], perched = (lazy) => PER.map((b, i) => `<img class="perched" src="${img(A.perchedSplit ? "perched" + i : "perched")}" alt="" style="${box(b)}"${lazy}>`).join("");
  const flames = (A.flames || [[19.3, 84.2], [78.7, 84.2]]).map(([x, y]) => `<i class="flame" style="left:${x}%;top:${y}%"></i>`).join("");
  const SC = C.scroll || { front: "rods", ar: "1000/1792", spots: [[7, 24.5], [32, 38.5], [7, 60.5], [36, 91]] }, DR = C.reveal || "kite", BD = Object.assign({ n: 15, cols: 5, fs: 190, tilt: .85, s: 1 }, A.bird);
  const SPOTS = [[12,20,44,0],[84,15,34,1],[46,17,28,2],[90,46,40,0],[8,44,30,2]];
  const DN = `<div class="dn"><b data-ti="k.0"></b><b data-ti="k.1"></b><b data-ti="k.2"></b></div>`;
  const mal = (x, y, k, a) => `<g class="ml" style="--x:${Math.round((x - 150) * 2.6 + (a % 7 - 3) * 18)}px;--y:${Math.round((y - 150) * 2.2 - 160)}px;--r:${a * 37 % 360}deg;--w:${(a * 53 % 40) / 100}s"><g transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${a * 47}) scale(${k})">${[0, 60, 120, 180, 240, 300].map((q) => `<path d="M0 0C5 -5 5 -13 0 -17C-5 -13 -5 -5 0 0" transform="rotate(${q})"/>`).join("")}<circle r="3" fill="#f3e2a0" stroke="none"/></g></g>`;
  const DATE = {
    kite: () => `<svg class="str"></svg>
    ${[["#e8262f", "#ffb02e", "#1f7a4d"], ["#1f7a4d", "#ffd23f", "#e8262f"], ["#7b2fa0", "#ff6fae", "#ffd23f"]].map((c, i) => `<div class="kite" data-i="${i}"><div class="sw" style="animation-delay:-${i * 1.1}s">${kite(...c)}<b data-ti="k.${i}"></b></div></div>`).join("")}`,
    petals: () => { let g = "", a = 0; for (let ring = 0; ring < 7; ring++) { const n = ring ? ring * 7 : 1, R = ring * 18.5; for (let i = 0; i < n; i++) { const q = i / n * 6.283 + ring; g += mal(150 + Math.cos(q) * R, 150 + Math.sin(q) * R, .92 + (a * 13 % 5) * .07, ++a); } }
      return `<button class="act plate" id="act" aria-label="Open the date"><svg class="kol" viewBox="0 0 300 300"><defs><radialGradient id="tb" cx=".4" cy=".32"><stop offset="0" stop-color="#ffeeb5"/><stop offset=".6" stop-color="#dcab4c"/><stop offset="1" stop-color="#95631c"/></radialGradient></defs><circle cx="150" cy="150" r="148" fill="url(#tb)"/><circle cx="150" cy="150" r="132" fill="#5f0f1e"/><g fill="none" stroke="#f1c766" stroke-width="2"><circle cx="150" cy="150" r="126"/>${Array.from({ length: 24 }, (_, i) => `<path d="M150 24q7 11 0 20q-7 -9 0 -20" transform="rotate(${i * 15} 150 150)"/>`).join("")}<circle cx="150" cy="150" r="102" stroke-dasharray="2 6"/></g></svg>${DN}<svg class="mals" viewBox="0 0 300 300" fill="#fffdf4" stroke="#b9c79a" stroke-width=".9">${g}</svg></button>`; },
    dhol: () => `<button class="act dhol" id="act" aria-label="Beat the dhol"><img src="${img("dhol")}" alt="Dhol drums of Pune" loading="lazy"></button>${DN}`,
    pearls: () => `<button class="act" id="act" aria-label="Open the pearl string"></button>${DN}<canvas class="pc"></canvas>` };
  const MARK = { chandlo: `<svg class="ch" viewBox="0 0 30 44"><ellipse cx="15" cy="24" rx="8" ry="17" fill="#c01a26"/><g fill="#fffaf0" stroke="#c9b48a" stroke-width=".6"><ellipse cx="12" cy="20" rx="2.200" ry="5" transform="rotate(24 12 20)"/><ellipse cx="18" cy="26" rx="2.200" ry="5" transform="rotate(-30 18 26)"/><ellipse cx="14" cy="32" rx="2" ry="4.600" transform="rotate(8 14 32)"/></g></svg>`,
    dots: `<svg class="ch" viewBox="0 0 30 44"><ellipse cx="8" cy="22" rx="7" ry="11" fill="#e5a41a"/><ellipse cx="22" cy="22" rx="7" ry="11" fill="#c01a26"/></svg>`,
    akshate: `<svg class="ch" viewBox="0 0 30 44"><circle cx="15" cy="24" r="8.500" fill="#b5121f"/>${[[4, 12, 30], [25, 10, -20], [3, 32, -40], [27, 33, 25], [14, 6, 80], [16, 42, 95], [12, 22, 10], [18, 27, -30]].map(([x, y, q]) => `<ellipse cx="${x}" cy="${y}" rx="1.900" ry="4.800" fill="#f2c230" stroke="#b98614" stroke-width=".5" transform="rotate(${q} ${x} ${y})"/>`).join("")}</svg>`,
    corners: `<div class="ch pas"><i></i><i></i><i></i><i></i></div>` }, LT = Object.assign({ mark: "chandlo", k: ["#f0434b", "#8d0d17"], rice: "#fff8e6", dust: "#c81e2b" }, C.blessing);
  const FOOT = `<svg viewBox="0 0 40 40"><g fill="#d5202c"><path d="M12 36C6 34 8 24 9 18S16 12 17 18S17 37 12 36"/><circle cx="8" cy="12" r="2.200"/><circle cx="12" cy="9.500" r="2"/><circle cx="16" cy="9.500" r="1.800"/><path d="M28 36C34 34 32 24 31 18S24 12 23 18S23 37 28 36"/><circle cx="32" cy="12" r="2.200"/><circle cx="28" cy="9.500" r="2"/><circle cx="24" cy="9.500" r="1.800"/></g></svg>`;
  const LAMPS = (e) => `<div class="dusk"></div>` + e.lamps.map(([x, y], i) => `<i class="lampi" style="left:${x}%;top:${y}%;transition-delay:${e.ritual === "lights" ? i * .13 : 0}s"></i>`).join("");
  const XTRA = {
    curtain: (e) => `<img class="cloth ${e.way}" src="${img("cloth")}" alt="" style="${box(e.cloth)}" loading="lazy">`,
    kashi: (e) => e.path.map(([x, y, z], i) => `<span class="foot" data-f="${i}" style="left:${x}%;top:${y}%;width:${z}%">${FOOT}</span>`).join("") + `<span class="say" data-w="say"></span>`,
    kalasha: () => `<span class="say low" data-w="say"></span>`, shower: () => `<span class="say" data-w="say"></span>`,
    seven: (e) => e.heaps.map(([x, y], i) => `<span class="fd hp" data-h="${i}" style="left:${x}%;top:${y}%"></span>`).join("") + `<span class="say vow"></span>`,
    lights: LAMPS, echo: LAMPS };
  const TX = (k, tag = "span", cls = "") => `<${tag} class="${cls}" data-t="${k}"></${tag}>`;

  $("#app").innerHTML = `
  <canvas id="sky"></canvas>
  <div id="bar"><div class="pill" id="lang"><button data-l="${C.local}">${C.langLabel}</button><button data-l="en">EN</button></div>
    <div class="pill"><button id="mute" aria-label="Music on or off"><svg viewBox="0 0 24 24"><path d="M4 9.5v5h3.5L12 18.5v-13L7.500 9.500z" fill="currentColor"/><path class="w" d="M15.500 9a4 4 0 0 1 0 6M18 6.500a8 8 0 0 1 0 11"/></svg></button></div></div>
  <div id="door" role="button" tabindex="0"><div class="stage">
      <div class="hole" style="${box(A.hole)};perspective:1100px"><div class="glow"></div>
        <div class="leaf l" style="width:${A.left / A.hole[2] * 100}%"><img src="${img("leaf-l")}" alt=""></div>
        <div class="leaf r" style="width:${100 - A.left / A.hole[2] * 100}%"><img src="${img("leaf-r")}" alt=""></div></div>
      <img class="frame" src="${img("door-frame")}" alt="">${perched("")}
      ${flames}</div>
    <div id="tag"><span class="seal"></span><small data-t="to"></small><b data-guest></b><div class="hand" style="right:-12px;bottom:-30px">${HAND}</div></div>
    <div class="cta">${TX("knock", "b")}${TX("knock2")}</div></div>
  <section id="hero"><img class="jali" src="${img(A.back || "al-jali")}" alt=""><div class="txt">${TX("bless", "p", "g")}${TX("bless2", "p", "g")}<p class="names"><span data-t="bride"></span><em data-t="and"></em><span data-t="groom"></span></p>${TX("dateLine", "p", "d")}</div>
    <div class="pair"><img src="${img("couple")}" alt="The couple, painted in their wedding clothes"></div><div id="peek" data-t="scroll"></div></section>
  <section class="parents"><div class="rv"><b data-t="bride"></b>${TX("brideOf", "p")}</div><div class="o rv">॥</div><div class="rv"><b data-t="groom"></b>${TX("groomOf", "p")}</div></section>
  <section id="city">${TX("cityH", "h2", "rv")}${TX("cityP", "p", "sub rv")}
    <div class="wrap" style="aspect-ratio:${SC.ar}"><img class="body" src="${img("scroll")}" alt="Painted picture story of the city">${SC.front === "rods" ? `<img class="rod" src="${img("scroll")}" alt="" style="clip-path:inset(93.500% 0 0 0)">` : `<div class="rod front ${SC.front}"><div>${SC.front === "pearls" ? Array.from({ length: 21 }, (_, i) => `<i style="height:${26 + (i % 3) * 13}px;animation-delay:-${i * .23}s"></i>`).join("") : ""}</div></div>`}
      ${SC.spots.map(([x, y], i) => `<p class="spot" data-y="${y}" style="left:${x}%;top:${y}%" data-ti="spots.${i}"></p>`).join("")}</div></section>
  <section id="date" class="dr-${DR}">${TX("dateH", "h2", "rv")}${TX("dateP", "p", "sub rv")}
    ${DATE[DR]()}
    <div class="res">${TX("tithi", "h3")}<div class="cd">${[0, 1, 2].map((i) => `<div><b id="cd${i}"></b><span data-ti="cd.${i}"></span></div>`).join("")}</div></div>
    <img class="roof" src="${img(DR === "kite" ? "roofs" : "ground")}" alt="">${DR !== "kite" ? "" : SPOTS.map(([x,y,w,k],i)=>`<i class="mini" style="left:${x}%;top:${y}%;width:${w}px;animation-delay:-${i*.9}s">${kite(...[["#e8791c","#ffd23f","#c81e2b"],["#1f7a4d","#ffd23f","#e8262f"],["#c0398a","#ffd23f","#1f7a4d"]][k])}</i>`).join("")}
    ${DR !== "kite" ? "" : `<button id="firki" aria-label="Release the kite string"><svg viewBox="0 0 150 70"><rect x="0" y="31" width="150" height="8" rx="4" fill="url(#fw)"/><defs><linearGradient id="fk" x2="0" y2="1"><stop offset="0" stop-color="#ff86b4"/><stop offset=".4" stop-color="#e23b7b"/><stop offset="1" stop-color="#8d1648"/></linearGradient><linearGradient id="fw" x2="0" y2="1"><stop offset="0" stop-color="#ffe08a"/><stop offset=".5" stop-color="#d4942e"/><stop offset="1" stop-color="#7e4d12"/></linearGradient></defs><rect x="36" y="12" width="78" height="46" rx="8" fill="url(#fk)"/><g class="roll" fill="none" stroke="#ff9cc3" stroke-width="3" stroke-dasharray="14 10"><path d="M42 17h66M42 26h66M42 35h66M42 44h66M42 53h66"/></g><rect x="28" y="2" width="10" height="66" rx="5" fill="url(#fw)" stroke="#6b3f0e"/><rect x="112" y="2" width="10" height="66" rx="5" fill="url(#fw)" stroke="#6b3f0e"/></svg></button>`}
    <div class="hand" style="${DR === "kite" ? "left:calc(50% + 18px);bottom:92px" : ""}">${HAND}</div>${TX("dheel", "p", "lab")}</section>
  <section id="events">${TX("evH", "h2", "rv")}${TX("evP", "p", "sub rv")}<div class="deck">${EVS.map((e) => card(e)).join("")}</div><div class="dots">${EVS.map(() => "<i></i>").join("")}</div></section>
  <section id="letter">${TX("letterH", "h2", "rv")}<div class="sheet">${MARK[LT.mark]}
      ${[0, 1, 2, 3].map((i) => `<p data-ti="letter.${i}"></p>`).join("")}<p class="sg" data-t="sign"></p></div>
    <button id="thali" aria-label="Bless the letter"><svg viewBox="0 0 200 120"><defs><radialGradient id="br" cx=".4" cy=".3"><stop offset="0" stop-color="#ffe9a6"/><stop offset=".55" stop-color="#d9a13a"/><stop offset="1" stop-color="#8f5a17"/></radialGradient><radialGradient id="kk" cx=".4" cy=".3"><stop offset="0" stop-color="${LT.k[0]}"/><stop offset="1" stop-color="${LT.k[1]}"/></radialGradient></defs>
      <ellipse cx="100" cy="62" rx="98" ry="52" fill="url(#br)"/><ellipse cx="100" cy="58" rx="84" ry="42" fill="#b9802a"/><ellipse cx="100" cy="60" rx="82" ry="40" fill="url(#br)"/><g fill="none" stroke="#a06a1c" stroke-width="1.500" stroke-dasharray="3 5"><ellipse cx="100" cy="62" rx="91" ry="47"/></g>
      <ellipse cx="62" cy="58" rx="27" ry="14" fill="#9a6a20"/><path d="M38 57Q62 24 86 57Q62 72 38 57" fill="url(#kk)"/>
      <ellipse cx="136" cy="54" rx="27" ry="14" fill="#9a6a20"/><path d="M112 53Q136 26 160 53Q136 67 112 53" fill="${LT.rice}"/><g fill="#e6d3a6"><ellipse cx="130" cy="46" rx="4" ry="1.600"/><ellipse cx="140" cy="42" rx="4" ry="1.600" transform="rotate(30 140 42)"/><ellipse cx="146" cy="51" rx="4" ry="1.600" transform="rotate(-20 146 51)"/><ellipse cx="122" cy="53" rx="4" ry="1.600" transform="rotate(-30 122 53)"/></g>
      <path d="M78 82Q100 102 124 82Q118 78 100 78T78 82" fill="#a8641c"/><ellipse cx="101" cy="81" rx="21" ry="5" fill="#5c2c0d"/><path d="M101 81Q90 68 101 52Q112 68 101 81" fill="#ffb52e"/><path d="M101 80Q96 72 101 62Q106 72 101 80" fill="#fff3b0"/></svg><div class="hand" style="left:62px;top:52px">${HAND}</div></button>${TX("thali", "p", "tl")}
    <div class="tahuko rv">${TX("tahukoH", "h3")}${TX("tahuko", "p")}${TX("tahukoBy", "small")}</div></section>
  <section id="album">${TX("alH", "h2", "rv l")}${TX("alP", "p", "sub rv")}<div class="prints" role="button" tabindex="0" aria-label="Turn the photos">${C.photos.map((p, i) => `<div class="print"><img src="${img(p)}" alt="" loading="lazy"><span data-ti="cap.${i}"></span></div>`).join("")}</div><div class="film"></div></section>
  <section id="fam">${TX("famH", "h2", "rv")}<div id="famL"></div></section>
  <section id="rsvp">${TX("rsvpH", "h2", "rv")}${TX("rsvpBy", "p", "sub rv")}
    <label>${TX("name")}<input id="rn" maxlength="40" autocomplete="name"></label><label>${TX("count")}</label><div class="step"><button id="rm" aria-label="Fewer">−</button><b id="rc"></b><button id="rp" aria-label="More">+</button></div>
    <label>${TX("wish")}<textarea id="rw" rows="2" maxlength="200"></textarea></label><div class="r"><a class="btn" id="ry" target="_blank" rel="noopener" data-t="yes"></a><a class="btn o" id="rno" target="_blank" rel="noopener" data-t="no"></a></div></section>
  <section id="bye"><div class="stage"><div class="lf" style="${box(A.hole)}"><img src="${img("leaf-l")}" alt="" style="left:0;width:${A.left / A.hole[2] * 100}%" loading="lazy"><img src="${img("leaf-r")}" alt="" style="right:0;width:${100 - A.left / A.hole[2] * 100}%" loading="lazy"></div><img class="frame" src="${img("door-frame")}" alt="" loading="lazy">${perched(' loading="lazy"')}${flames}</div>
    <div class="t">${TX("bye", "h2")}${TX("byeP", "p")}<button class="btn o" id="again" data-t="again" style="width:100%"></button></div></section>
  <section id="mine">${TX("mineH", "h2")}${TX("mineP", "p", "sub")}<ul id="mineL"></ul><a class="btn" id="mineB" target="_blank" rel="noopener" data-t="mineBtn"></a><p class="cr"><b data-t="made"></b><a id="crT"></a><br><span data-t="studio"></span></p></section>`;

  function card(e) {
    const p = e.pos, zone = `left:${p[0]}%;top:${p[1]}%;width:${p[2]}%;height:${p[3]}%`;
    const extra = e.ritual === "beat" ? `<div class="lite"></div><i class="stick a"></i><i class="stick z"></i>` : e.ritual === "phera" ? [[19, 70], [50, 56], [80, 70], [50, 84]].map(([x, y], i) => `<span class="fd" data-f="${i}" style="left:${x}%;top:${y}%"></span>`).join("") : XTRA[e.ritual] ? XTRA[e.ritual](e) : "";
    const hx = e.ritual === "rub" ? [40, 75] : e.ritual === "beat" ? [54, 50] : e.ritual === "phera" ? [50, 68] : [54, 42]; if (e.hand) { hx[0] = e.hand[0]; hx[1] = e.hand[1]; }
    return `<article class="card ${e.id}" data-e="${e.id}"><div class="in"><div class="f a"><div class="kb"><img class="pic" src="${img(e.id)}" alt="" loading="lazy">${extra}<button class="zone" style="${zone}" aria-label="${esc(e.en.hint)}"></button><div class="hand ${e.ritual === "rub" ? "rubbing" : ""}" style="left:${hx[0]}%;top:${hx[1]}%">${HAND}</div></div><canvas class="fx"></canvas>
      <div class="top"><h3 data-ev="name"></h3><p data-ev="when"></p></div><div class="bot"><p class="h" data-ev="hint"></p><div class="r"><button class="btn o dt" data-t="details"></button><button class="btn nx" data-t="next"></button></div></div></div>
      <div class="f b"><h3 data-ev="name"></h3><p class="dt" data-ev="when"></p><p data-ev="venue"></p><p data-ev="wear"></p><a class="btn" target="_blank" rel="noopener" data-map data-t="mapT"></a><a class="btn" target="_blank" rel="noopener" data-cal data-t="calT"></a><button class="btn o bk" data-t="back"></button></div></div></article>`;
  }

  /* ---------- words ---------- */
  const fill = (s) => s.replace("{guest}", guest || t("dear"));
  function render() {
    document.documentElement.lang = L; document.title = t("title");
    document.body.classList.toggle("lang-en", L === "en"); document.body.classList.toggle("lang-local", L !== "en");
    $$("[data-t]").forEach((e) => (e.textContent = t(e.dataset.t)));
    $$("[data-ti]").forEach((e) => { const [k, i] = e.dataset.ti.split("."); e.textContent = fill(t(k)[i]); });
    $$("[data-guest]").forEach((e) => (e.textContent = guest || t("guest")));
    $$("#lang button").forEach((b) => b.classList.toggle("on", b.dataset.l === L));
    EVS.forEach((e) => { const c = $(`.card[data-e=${e.id}]`), w = e[L], v = { name: w.name, when: `${w.date} · ${w.time}`.replace(/ /g, " ").replace(" · ", " · "), hint: c.classList.contains("did") ? w.done : w.hint, venue: w.venue, wear: w.wear };
      $$("[data-ev]", c).forEach((x) => (x.textContent = v[x.dataset.ev])); $$(".fd[data-f]", c).forEach((x) => (x.textContent = w.four[x.dataset.f])); $$("[data-w]", c).forEach((x) => (x.textContent = w[x.dataset.w] || ""));
      const end = new Date(Date.UTC(+e.start.slice(0, 4), e.start.slice(4, 6) - 1, +e.start.slice(6, 8), +e.start.slice(9, 11) + e.hrs, +e.start.slice(11, 13))).toISOString().replace(/[-:]/g, "").slice(0, 15);
      $("[data-cal]", c).href = `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent(w.name + " - " + t("title"))}&dates=${e.start}/${end}&ctz=Asia/Kolkata&location=${encodeURIComponent(e.en.venue)}`;
      $("[data-map]", c).href = "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(e.en.venue + ", " + C.id); });
    $("#famL").innerHTML = t("fam").map(([h, n]) => `<h3>${esc(h)}</h3><ul>${n.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>`).join("");
    $("#mineL").innerHTML = t("mine").map((x) => `<li>${esc(x)}</li>`).join("");
    $("#crT").textContent = C.credit.show; $("#crT").href = "tel:+" + C.credit.phone;
    $("#mineB").href = `https://wa.me/${C.credit.phone}?text=${encodeURIComponent(t("mineMsg"))}`;
    if ($("#thali").dataset.d) $(".tl").textContent = t("thaliDone");
    fitAll(); rsvp(); tick();
  }
  function fit1(els, min) { let k = 1; els.forEach((e) => (e.style.fontSize = "")); els.forEach((e) => { const r = e.parentElement.clientWidth - 4; e.style.display = "inline-block"; const w = e.getBoundingClientRect().width; e.style.display = ""; if (w > r) k = Math.min(k, r / w); }); if (k < 1) els.forEach((e) => (e.style.fontSize = Math.max(min, parseFloat(getComputedStyle(e).fontSize) * k) + "px")); }
  function fitAll() { const g = $("#tag b"); g.style.fontSize = ""; for (let z = 29; z > 15 && g.scrollWidth > g.clientWidth; z--) g.style.fontSize = z + "px"; fit1($$("#fam li"), 12); const n = $(".names"); n.style.fontSize = ""; const room = $("#hero").clientWidth - 32; if (n.scrollWidth > room) n.style.fontSize = parseFloat(getComputedStyle(n).fontSize) * room / n.scrollWidth + "px"; }
  addEventListener("resize", fitAll); document.fonts && document.fonts.ready.then(fitAll);
  $$("#lang button").forEach((b) => b.addEventListener("click", () => { L = b.dataset.l; try { localStorage.setItem(KEY, L); } catch (e) {} render(); }));

  /* ---------- sky: birds + particles on one canvas ---------- */
  const cv = $("#sky"), cx = cv.getContext("2d"), dpr = Math.min(devicePixelRatio || 1, 2);
  let W, H; const size = () => { W = innerWidth; H = Math.max(innerHeight, 1); cv.width = W * dpr; cv.height = H * dpr; }; size(); addEventListener("resize", () => { if (innerWidth !== W || innerHeight > H) size(); });
  const bird = new Image(); bird.src = img("bird"); const NF = BD.n, FS = BD.fs;
  let birds = [], parts = [], raf = 0, lastT = 0;
  const go = () => { if (!raf) { lastT = performance.now(); raf = requestAnimationFrame(loop); } };
  const bz = (p, u) => { const a = 1 - u; return [0, 1].map((i) => a * a * a * p[0][i] + 3 * a * a * u * p[1][i] + 3 * a * u * u * p[2][i] + u * u * u * p[3][i]); };
  function fly(pts, o = {}) { if (calm) { o.done && o.done(); return; } birds.push(Object.assign({ p: pts, t: 0, dur: 2800, delay: 0, s0: 60, s1: 90, f: Math.random() * NF, ease: (u) => u }, o)); go(); }
  const part = (o) => { parts.push(Object.assign({ vx: 0, vy: 0, g: .06, r: 5, rot: Math.random() * 6, vr: (Math.random() - .5) * .2, life: 1, d: .008, c: "#f5a623", k: "petal" }, o)); if (parts.length > 260) parts.shift(); go(); };
  function burst(x, y, n, cols, k = "petal", pw = 6) { if (calm) n = Math.min(n, 8); for (let i = 0; i < n; i++) { const a = Math.random() * 6.283, s = 1 + Math.random() * pw; part({ x, y, vx: Math.cos(a) * s, vy: Math.sin(a) * s - 2, r: 3 + Math.random() * 5, c: cols[i % cols.length], k }); } }
  function loop(now) {
    const dt = Math.min(50, now - lastT); lastT = now; cx.setTransform(dpr, 0, 0, dpr, 0, 0); cx.clearRect(0, 0, W, H);
    birds = birds.filter((b) => { b.delay -= dt; if (b.delay > 0) return true; b.t += dt / b.dur; if (b.t >= 1) { b.done && b.done(); return false; }
      const u = b.ease(b.t), [x, y] = bz(b.p, u), [x2, y2] = bz(b.p, Math.min(1, u + .02)), dx = x2 - x, dy = y2 - y, right = dx > 0, s = (b.s0 + (b.s1 - b.s0) * u) * BD.s;
      b.f += dt * .022; const f = (b.f | 0) % NF; const climb = Math.atan2(-dy, Math.abs(dx) + .01); const r = Math.max(-.6, Math.min(.35, (climb - BD.tilt) * .75));
      cx.save(); cx.translate(x, y); if (right) cx.scale(-1, 1); cx.rotate(r); if (b.fade) cx.globalAlpha = Math.min(1, (1 - b.t) * 5);
      if (bird.complete && bird.naturalWidth) cx.drawImage(bird, (f % BD.cols) * FS, ((f / BD.cols) | 0) * FS, FS, FS, -s / 2, -s / 2, s, s); cx.restore(); return true; });
    const q = dt / 16.7;
    parts = parts.filter((p) => { p.vy += p.g * q; p.vx *= .99; p.x += p.vx * q; p.y += p.vy * q; p.rot += p.vr * q; p.life -= p.d * q; if (p.life <= 0 || p.y > H + 40) return false;
      cx.save(); cx.translate(p.x, p.y); cx.rotate(p.rot); cx.globalAlpha = Math.min(1, p.life * 2); cx.fillStyle = p.c;
      if (p.k === "dust") { const g = cx.createRadialGradient(0, 0, 0, 0, 0, p.r * 1.8); g.addColorStop(0, p.c); g.addColorStop(1, p.c + "00"); cx.fillStyle = g; cx.beginPath(); cx.arc(0, 0, p.r * 1.8, 0, 7); cx.fill(); }
      else if (p.k === "gold") { for (let i = 0; i < 8; i++) { cx.rotate(.785); cx.beginPath(); cx.ellipse(p.r * .6, 0, p.r * .6, p.r * .34, 0, 0, 7); cx.fill(); } cx.fillStyle = "#b5520f"; cx.beginPath(); cx.arc(0, 0, p.r * .3, 0, 7); cx.fill(); }
      else if (p.k === "lantern") { cx.rotate(-p.rot); cx.rotate(Math.sin(now / 600 + p.x) * .08); const s = p.r; const g = cx.createRadialGradient(0, s * .3, 0, 0, 0, s * 2.2); g.addColorStop(0, "#ffce6a99"); g.addColorStop(1, "#ffce6a00"); cx.fillStyle = g; cx.fillRect(-s * 2.2, -s * 2.2, s * 4.4, s * 4.4); cx.fillStyle = p.c; cx.beginPath(); cx.moveTo(-s * .62, -s); cx.quadraticCurveTo(0, -s * 1.25, s * .62, -s); cx.lineTo(s * .45, s * .8); cx.lineTo(-s * .45, s * .8); cx.fill(); cx.fillStyle = "#fff4bfdd"; cx.beginPath(); cx.ellipse(0, s * .45, s * .24, s * .4, 0, 0, 7); cx.fill(); }
      else if (p.k === "mal") { for (let i = 0; i < 6; i++) { cx.rotate(1.047); cx.beginPath(); cx.ellipse(p.r * .62, 0, p.r * .6, p.r * .3, 0, 0, 7); cx.fill(); } cx.fillStyle = "#f0dd8f"; cx.beginPath(); cx.arc(0, 0, p.r * .22, 0, 7); cx.fill(); }
      else if (p.k === "rice") { cx.beginPath(); cx.ellipse(0, 0, p.r, p.r * .32, 0, 0, 7); cx.fill(); }
      else if (p.k === "pearl") { const g = cx.createRadialGradient(-p.r * .3, -p.r * .35, 0, 0, 0, p.r); g.addColorStop(0, "#fff"); g.addColorStop(.6, "#f2e8dc"); g.addColorStop(1, "#b7a58f"); cx.fillStyle = g; cx.beginPath(); cx.arc(0, 0, p.r, 0, 7); cx.fill(); }
      else { cx.beginPath(); cx.ellipse(0, 0, p.r, p.r * .55, 0, 0, 7); cx.fill(); } cx.restore(); return true; });
    raf = birds.length || parts.length ? requestAnimationFrame(loop) : (cx.clearRect(0, 0, W, H), 0);
  }
  const col = () => { const r = $("#app").getBoundingClientRect(); return [r.left, r.width]; };
  const PET = C.petals || ["#f5a623", "#f7c948", "#e8791c", "#c81e2b"], PK = C.petalKind || ["petal", "gold"];

  /* ---------- music ---------- */
  const au = new Audio(); au.src = C.song; au.loop = true; au.preload = "auto"; let want = true, ramp = 0;
  const fadeTo = (v, ms) => { clearInterval(ramp); const a = au.volume, t0 = Date.now(); ramp = setInterval(() => { const u = Math.min(1, (Date.now() - t0) / ms); try { au.volume = a + (v - a) * u; } catch (e) {} if (u >= 1) clearInterval(ramp); }, 60); };
  const play = () => { au.volume = 0; au.play().then(() => fadeTo(.8, 2500)).catch(() => {}); };
  $("#mute").onclick = () => { want = !want; S.on = want; $("#mute").classList.toggle("off", !want); want ? play() : au.pause(); };
  document.addEventListener("visibilitychange", () => { if (document.hidden) au.pause(); else if (want && document.body.classList.contains("in")) au.play().catch(() => {}); });

  /* ---------- 1 door ---------- */
  const door = $("#door"); let opened = false;
  async function open() {
    if (opened) return; opened = true; S.unlock(); S.bell(620, .28); S.whoosh(1.8); if (navigator.vibrate) navigator.vibrate(18);
    if (want) play();
    const [cl, cw] = col(), pr = $("#door .perched").getBoundingClientRect(), tg = $("#tag").getBoundingClientRect();
    $(".hand", $("#tag")).remove(); door.classList.add("open");
    const up = (x, y, tx, ty, o) => fly([[x, y], [x + (tx - x) * .1, y - 90], [tx, ty + 260], [tx, ty]], o);
    // three birds leave the feeder; two come for the card and lift it
    (A.perchedSplit ? [] : [[.75, .2, cw * .9, -120, 0], [.75, .55, cw * .35, -140, 180], [.15, .6, -.2 * cw, -60, 90]]).forEach(([a, b, tx, ty, d]) => up(pr.left + pr.width * a, pr.top + pr.height * b, cl + tx, ty, { s0: 92, s1: 130, delay: d, dur: 2300 }));
    if (A.perchedSplit) $$("#door .perched").forEach((b, i) => { const q = b.getBoundingClientRect(); up(q.left + q.width / 2, q.top + q.height / 2, i ? cl + cw + 120 : cl - 120, -140, { s0: q.height * (A.perchScale || 1.1) / BD.s, s1: 150, delay: i * 120, dur: 2100 }); });
    for (const s of [-1, 1]) fly([[tg.left + tg.width / 2 + s * 250, tg.top + 190], [tg.left + tg.width / 2 + s * 180, tg.top + 60], [tg.left + tg.width / 2 + s * 96, tg.top + 20], [tg.left + tg.width / 2 + s * 92, tg.top - 4]], { s0: 100, s1: 122, dur: 620, done: () => fly([[tg.left + tg.width / 2 + s * 92, tg.top - 4], [tg.left + tg.width / 2 + s * 92, tg.top + 10], [tg.left + tg.width * .7 + s * 92, tg.top - 160], [tg.left + tg.width * .9 + s * 92, -190]], { s0: 122, s1: 122, dur: 1650, ease: (u) => u * u }) });
    for (let i = 0; i < 12; i++) fly([[cl + cw * (.35 + Math.random() * .3), H * .62], [cl + cw * Math.random(), H * .5], [cl + cw * (Math.random() * 1.6 - .3), H * .2], [cl + cw * (Math.random() * 2 - .5), -120]], { s0: 26, s1: 60 + Math.random() * 60, delay: 900 + i * 110, dur: 2300 + Math.random() * 900 });
    await wait(620); $("#tag").classList.add("fly"); document.body.classList.add("in");
    await wait(700); S.chime(); const n = calm ? 0 : 26; for (let i = 0; i < n; i++) part({ x: cl + Math.random() * cw, y: -20 - Math.random() * 260, vy: 1 + Math.random(), vx: (Math.random() - .5), g: .012, d: .0042, r: 5 + Math.random() * 4, c: PET[i % 3], k: i % 3 ? PK[0] : PK[1] });
    await wait(1900); door.classList.add("gone"); document.body.classList.remove("closed");
    await wait(2600); if (scrollY < 4 && !calm) { const h = $("#hero"); h.animate([{ transform: "none" }, { transform: "translateY(-34px)" }, { transform: "none" }], { duration: 1300, easing: "ease-in-out" }); }
  }
  door.addEventListener("click", open); door.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") open(); });
  addEventListener("scroll", () => { if (scrollY > 60) document.body.classList.add("moved"); }, { passive: true });

  /* ---------- reveal on view ---------- */
  const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { threshold: .25 });
  $$(".rv,.sheet").forEach((e) => io.observe(e));

  /* ---------- 3 scroll unrolls with the swipe ---------- */
  const wrap = $("#city .wrap"), body = $(".body", wrap), rod = $(".rod", wrap); let front = 0, crossed = 0;
  function unroll() {
    const r = wrap.getBoundingClientRect(); if (r.top > innerHeight || r.bottom < -200) return;
    const f = Math.max(.1, Math.min(1, (innerHeight * .86 - r.top) / r.height)); if (f > front || front === 0) front = f;   // it never rolls back up
    const up = 1 - front; if (SC.front !== "rods") body.style.clipPath = `inset(0 0 ${up * 100}% 0)`; else body.style.clipPath = `inset(0 0 ${Math.max(0, up * 100 + (up > 0.001 ? 4 : 0))}% 0)`; rod.style.transform = `translateY(${-up * 100}%)`;
    $$(".spot", wrap).forEach((s) => { if (front * 100 > Math.min(93, +s.dataset.y + 8)) s.classList.add("in"); });
    [.34, .62, .9].forEach((m, i) => { if (front > m && crossed <= i) { crossed = i + 1; const [cl, cw] = col(), d = i % 2 ? -1 : 1, y = innerHeight * (.5 - i * .06);
      for (let k = 0; k < 5; k++) fly([[d > 0 ? cl - 90 : cl + cw + 90, y + k * 26], [cl + cw * .3, y - 60 + k * 12], [cl + cw * .7, y + 30 - k * 20], [d > 0 ? cl + cw + 110 : cl - 110, y - 150 + k * 16]].map((p, j, a) => p), { s0: 46 + k * 7, s1: 58 + k * 7, delay: k * 210, dur: 4300 }); } });
  }
  addEventListener("scroll", unroll, { passive: true }); addEventListener("resize", unroll);

  /* ---------- 4 kites ---------- */
  const dt = $("#date"), flock = (n) => { const [cl, cw] = col(), r = dt.getBoundingClientRect(); for (let k = 0; k < n; k++) fly([[cl - 80, r.top + r.height * .5 + k * 14], [cl + cw * .3, r.top + 200], [cl + cw * .7, r.top + 260], [cl + cw + 100, r.top + 60 + k * 20]], { s0: 40, s1: 58, delay: k * 220, dur: 3600 }); };
  const POS = [[27, 34], [72, 27], [58, 43]];
  function strings() {
    const r = dt.getBoundingClientRect(), fr = $("#firki").getBoundingClientRect(), x0 = fr.left + fr.width / 2 - r.left, y0 = fr.top - r.top + 16;
    $(".str", dt).innerHTML = $$(".kite", dt).map((k) => { const b = k.getBoundingClientRect(), x = b.left - r.left + 66, y = b.top - r.top + 84; return `<path d="M${x} ${y}Q${(x + x0) / 2 + (x < x0 ? -26 : 26)} ${(y + y0) / 2 + 70} ${x0} ${y0}" fill="none" stroke="#fff" stroke-width="1.6" opacity=".9"/>`; }).join("");
  }
  let sT = 0; const runStr = () => { const t0 = performance.now(); const f = (n) => { strings(); if (n - t0 < 2700) requestAnimationFrame(f); }; requestAnimationFrame(f); };
  if (DR === "kite") $("#firki").addEventListener("click", () => {
    if (dt.classList.contains("up")) return; dt.classList.add("up"); S.whoosh(2.2);
    $$(".kite", dt).forEach((k, i) => setTimeout(() => { k.style.left = POS[i][0] + "%"; k.style.top = POS[i][1] + "%"; S.pop(); }, i * 260)); runStr();
    setTimeout(() => { S.chime(); const [cl, cw] = col(); const r = dt.getBoundingClientRect(); for (let k = 0; k < 6; k++) fly([[cl - 80, r.top + r.height * .5 + k * 14], [cl + cw * .3, r.top + 200], [cl + cw * .7, r.top + 260], [cl + cw + 100, r.top + 60 + k * 20]], { s0: 34, s1: 50, delay: k * 170, dur: 3600 }); }, 2300);
  });
  const act = $("#act"), once = (fn) => act.addEventListener("click", () => { if (act.dataset.d) return; act.dataset.d = 1; dt.classList.add("go"); S.unlock(); fn(); });
  if (DR === "petals") once(() => { S.whoosh(2); dt.classList.add("up"); const r = act.getBoundingClientRect(); for (let i = 0; i < 26; i++) part({ x: r.left + r.width * Math.random(), y: r.top + r.height * Math.random(), vx: (Math.random() - .5) * 6, vy: -2 - Math.random() * 4, g: .03, d: .005, r: 8 + Math.random() * 4, c: "#fffdf4", k: "mal" }); setTimeout(() => { S.chime(); flock(4); }, 1200); });
  if (DR === "dhol") once(async () => { const bs = $$(".dn b", dt), G = [["#e0218a", "#ff6fae"], ["#f7a51c", "#ffd23f"], ["#7b2fa0", "#c77dff"]]; for (let i = 0; i < 3; i++) { const r = act.getBoundingClientRect(); act.classList.remove("hit"); act.offsetWidth; act.classList.add("hit"); S.tabla("dha"); S.tabla("na"); if (navigator.vibrate) navigator.vibrate(16); bs[i].classList.add("in"); const [x, y] = [[.28, .28], [.36, .72], [.7, .72]][i]; burst(r.left + r.width * x, r.top + r.height * y, 34, G[i], "dust", 10); await wait(620); }
    dt.classList.add("up"); S.chime(); flock(4); });
  if (DR === "pearls") { const pc = $(".pc", dt), g = pc.getContext("2d"); let B = [], run = 0, cw = 0, ch = 0; const N = 43, R = 8.5;
    const lay = () => { cw = dt.clientWidth; ch = dt.clientHeight; pc.width = cw * dpr; pc.height = ch * dpr; if (!act.dataset.d) B = Array.from({ length: N }, (_, i) => { const a = i / (N - 1) * 2 - 1; return { x: cw * (.5 + a * .37), y: 176 + 190 * (1 - a * a), r: R + 4 * (1 - Math.abs(a)), vx: 0, vy: 0, w: Math.abs(a) * 14 }; }); draw(); };
    const draw = () => { g.setTransform(dpr, 0, 0, dpr, 0, 0); g.clearRect(0, 0, cw, ch); if (!act.dataset.d) { g.strokeStyle = "#d9b35a"; g.lineWidth = 1.6; g.beginPath(); B.forEach((b, i) => (i ? g.lineTo(b.x, b.y) : g.moveTo(b.x, b.y))); g.stroke(); }
      B.forEach((b) => { g.fillStyle = "#6b1a1a30"; g.beginPath(); g.ellipse(b.x + 2, b.y + b.r * .8, b.r * .9, b.r * .4, 0, 0, 7); g.fill(); const q = g.createRadialGradient(b.x - b.r * .35, b.y - b.r * .4, 0, b.x, b.y, b.r); q.addColorStop(0, "#fff"); q.addColorStop(.55, "#f7eee3"); q.addColorStop(.85, "#d9c8b4"); q.addColorStop(1, "#a8947c"); g.fillStyle = q; g.beginPath(); g.arc(b.x, b.y, b.r, 0, 7); g.fill(); });
      if (!act.dataset.d) { const b = B[(N - 1) / 2]; g.fillStyle = "#c8922f"; g.beginPath(); g.arc(b.x, b.y, 17, 0, 7); g.fill(); g.fillStyle = "#b0162a"; g.beginPath(); g.arc(b.x, b.y, 12, 0, 7); g.fill(); g.fillStyle = "#1c7a4a"; g.beginPath(); g.arc(b.x, b.y, 6, 0, 7); g.fill(); } };
    let last = 0, ticks = 0; const step = (n) => { const q = Math.min(2, (n - last) / 16.7 || 1); last = n; const fl = ch - 112; let mv = 0; B.forEach((b) => { if ((b.w -= q) > 0) { mv = 1; return; } b.vy += .5 * q; b.x += b.vx * q; b.y += b.vy * q; if (b.x < b.r) { b.x = b.r; b.vx *= -.6; } if (b.x > cw - b.r) { b.x = cw - b.r; b.vx *= -.6; } const f = fl + b.lane; if (b.y > f) { b.y = f; if (b.vy > 2.4) { b.vy *= -.52; b.vx += (Math.random() - .5) * 3; if (ticks++ % 3 === 0) S.pop(); } else b.vy = 0; b.vx *= .95; } if (Math.abs(b.vx) > .06 || Math.abs(b.vy) > .6) mv = 1; }); draw(); if (mv && run++ < 420) requestAnimationFrame(step); };
    once(() => { B.forEach((b) => { b.vx = (Math.random() - .5) * 3; b.vy = -Math.random() * 2; b.lane = Math.random() * 74; }); S.bell(900, .2); dt.classList.add("up"); last = performance.now(); requestAnimationFrame(step); setTimeout(() => { S.chime(); flock(4); }, 1300); }); lay(); addEventListener("resize", () => { if (dt.clientWidth !== cw && !act.dataset.d) lay(); }); }
  function tick() { const ms = Math.max(0, new Date(C.when) - Date.now()), m = Math.floor(ms / 6e4); [Math.floor(m / 1440), Math.floor(m / 60) % 24, m % 60].forEach((v, i) => ($("#cd" + i).textContent = num(v))); }
  setInterval(tick, 20000);

  /* ---------- 5 deck + rituals ---------- */
  let order = EVS.map((e) => e.id); const cards = Object.fromEntries(EVS.map((e) => [e.id, $(`.card[data-e=${e.id}]`)]));
  function stack() { order.forEach((id, i) => { const c = cards[id]; c.style.zIndex = 20 - i; c.style.transform = i ? `translateY(${i * 11}px) scale(${1 - i * .045}) rotate(${[0, 2.2, -2, 1.2][i] || 0}deg)` : "none"; c.style.pointerEvents = i ? "none" : "auto"; c.setAttribute("aria-hidden", i ? "true" : "false"); $$("button,a", c).forEach((b) => (b.tabIndex = i ? -1 : 0)); c.style.opacity = i > 2 ? 0 : 1; });
    $$(".dots i").forEach((d, i) => d.classList.toggle("on", EVS[i].id === order[0])); }
  let moving = false;
  function nextCard(dir = 1) { if (moving || order.length < 2) return; moving = true; const id = order[0], c = cards[id]; S.whoosh(.5); c.style.transform = `translateX(${dir * 130}%) rotate(${dir * 24}deg)`; c.style.opacity = 0;
    const r = c.getBoundingClientRect(); for (let k = 0; k < 2; k++) fly([[r.left + r.width / 2, r.top + 80], [r.left + r.width / 2 + dir * 80, r.top], [r.left + r.width / 2 + dir * 160, r.top - 80], [dir > 0 ? W + 100 : -100, r.top - 200 - k * 70]], { s0: 70, s1: 96, delay: k * 130, dur: 1300 });
    setTimeout(() => { c.classList.remove("flip"); order.push(order.shift()); c.style.transition = "none"; stack(); c.offsetWidth; c.style.transition = ""; stack(); moving = false; size2(cards[order[0]]); }, 430); }
  EVS.forEach((e) => { const c = cards[e.id]; $(".nx", c).onclick = () => nextCard(1); $(".a .dt", c).onclick = () => { c.classList.add("flip"); S.pop(); }; $(".bk", c).onclick = () => { c.classList.remove("flip"); S.pop(); };
    let sx = null, sy; c.addEventListener("pointerdown", (ev) => { sx = ev.target.closest(".zone.live-rub,.btn") ? null : ev.clientX; sy = ev.clientY; });
    addEventListener("pointerup", (ev) => { if (sx === null) return; const dx = ev.clientX - sx, dy = ev.clientY - sy; sx = null; if (Math.abs(dx) > 70 && Math.abs(dx) > Math.abs(dy) * 1.6 && order[0] === e.id) nextCard(dx > 0 ? 1 : -1); }); addEventListener("pointercancel", () => (sx = null));
  });
  let RIT; function finish(e, c) { c.classList.add("did"); const h = $(".hand", c); h && h.remove(); $("[data-ev=hint]", c).textContent = e[L].done; S.chime(); const r = c.getBoundingClientRect(); burst(r.left + r.width / 2, r.top + r.height * .55, 34, PET, PK[1], 8); }
  function size2(c) { const f = $(".fx", c); if (!f) return; const r = f.parentElement; f.width = r.clientWidth; f.height = r.clientHeight; if (c._veil && !c.classList.contains("did")) c._veil(); }

  /* ---------- 6 letter ---------- */
  $("#thali").onclick = () => { const b = $("#thali"); if (b.dataset.d) return; b.dataset.d = 1; $(".hand", b).remove(); S.bell(780, .25); const r = b.getBoundingClientRect(), q = $(".ch").getBoundingClientRect(); for (let i = 0; i < 22; i++) part({ x: r.left + r.width * .31, y: r.top + 40, vx: (q.left + 15 - r.left - r.width * .31) / 42 + (Math.random() - .5) * 2, vy: -Math.max(6, (r.top - q.top) / 46) - Math.random() * 3, g: .12, d: .014, r: 4 + Math.random() * 4, c: i % 4 ? LT.dust : LT.rice, k: i % 4 ? "dust" : "petal" }); setTimeout(() => { $(".ch").classList.add("in"); $(".tl").textContent = t("thaliDone"); S.chime(); if (navigator.vibrate) navigator.vibrate(12); }, 650); };

  /* ---------- 7 album ---------- */
  let po = C.photos.map((_, i) => i); const pr = $$(".print"); const ps = () => po.forEach((id, i) => { pr[id].style.zIndex = 10 - i; pr[id].style.transform = `rotate(${[-1.5, 3, -4, 5][i] || 0}deg) translateY(${i * 5}px)`; });
  let pm = false; const turn = () => { if (pm) return; pm = true; const c = pr[po[0]]; S.whoosh(.4); c.style.transform = "translateX(120%) rotate(16deg)"; setTimeout(() => { po.push(po.shift()); ps(); pm = false; }, 380); }; $(".prints").onclick = turn; $(".prints").onkeydown = (e) => { if (e.key === "Enter") turn(); }; ps();

  /* ---------- 8 rsvp ---------- */
  let n = 2; function rsvp() { $("#rc").textContent = num(n); const nm = $("#rn").value.trim() || guest || "", w = $("#rw").value.trim(), m = (k) => `https://wa.me/${C.rsvpPhone}?text=${encodeURIComponent(t(k).replace("{name}", nm).replace("{n}", num(n)).replace(/\s+([.!])/g, "$1") + (w ? "\n" + t("msgW") + w : ""))}`; $("#ry").href = m("msgYes"); $("#rno").href = m("msgNo"); }
  $("#rn").value = guest; $("#rm").onclick = () => { n = Math.max(1, n - 1); rsvp(); }; $("#rp").onclick = () => { n = Math.min(20, n + 1); rsvp(); }; ["rn", "rw"].forEach((i) => ($("#" + i).oninput = rsvp));
  [["ry"], ["rno"]].forEach(([i]) => $("#" + i).addEventListener("click", (e) => { if (!$("#rn").value.trim()) { e.preventDefault(); $("#rn").focus(); } }));

  /* ---------- 9 close ---------- */
  new IntersectionObserver((es, o) => es.forEach((e) => { if (!e.isIntersecting) return; o.disconnect(); const ps = $$("#bye .perched").map((x) => x.getBoundingClientRect()), r = ps[0], [cl, cw] = col(); let k = 0; if (A.perchedSplit && !calm) { ps.forEach((q, i) => fly([[cl + (i ? cw + 120 : -120), q.top - 260], [cl + cw * (i ? .9 : .1), q.top - 140], [q.left + q.width * .5, q.top - 60], [q.left + q.width / 2, q.top + q.height / 2]], { s0: 120, s1: q.height * (A.perchScale || 1.1) / BD.s, dur: 2200, delay: i * 300, ease: (u) => 1 - (1 - u) * (1 - u), fade: true, done: () => { if (++k === ps.length) $("#bye").classList.add("in"); } })); return; }
    [[.75, .2], [.75, .6], [.2, .6]].forEach(([a, b], i) => fly([[cl + cw + 120, r.top - 200 - i * 60], [cl + cw * .9, r.top - 100], [cl + cw * .5, r.top - 60], [r.left + r.width * a, r.top + r.height * b]], { s0: 110, s1: 84, dur: 2100, delay: i * 260, ease: (u) => 1 - (1 - u) * (1 - u), fade: true, done: () => { if (++k === 3) $("#bye").classList.add("in"); } })); if (calm) $("#bye").classList.add("in"); }), { threshold: .45 }).observe($("#bye"));
  $("#again").onclick = () => { location.reload(); };

  /* ---------- rituals ---------- */
  const hit = (c) => { const h = $(".hand", c); h && h.remove(); }, tap1 = (c, fn) => { let on = false; $(".zone", c).addEventListener("click", (ev) => { if (on) return; on = true; S.unlock(); hit(c); fn(ev); }); };
  const pour = (c, n, cols, kinds, ms, gap) => { if (calm) n = 4; for (let i = 0; i < n; i++) setTimeout(() => { const r = c.getBoundingClientRect(); for (let k = 0; k < gap; k++) part({ x: r.left + r.width * (.06 + Math.random() * .88), y: r.top + r.height * .14 + Math.random() * 20, vx: (Math.random() - .5) * 1.4, vy: 1 + Math.random() * 2, g: .13, d: .009, r: 5 + Math.random() * 3, c: cols[(i + k) % cols.length], k: kinds[(i * 3 + k) % kinds.length] }); }, i * ms); };
  RIT = {
    curtain(e, c) { tap1(c, async () => { S.bell(700, .2); await wait(250); S.whoosh(1.8); $(".cloth", c).classList.add("open"); await wait(1100); S.chime(); pour(c, 22, ["#f7e7b4", "#fff5d8", "#e9a514"], e.grain || ["rice"], 60, 4); await wait(1200); finish(e, c); }); },
    kashi(e, c) { tap1(c, async () => { const f = $$(".foot", c); for (const x of f) { x.classList.add("in"); S.pop(); await wait(330); } await wait(250); $(".say", c).classList.add("in"); S.bell(600, .2); await wait(1900); for (const x of f.slice().reverse()) { x.classList.add("back"); S.pop(); await wait(280); } finish(e, c); }); },
    kalasha(e, c) { tap1(c, async () => { S.whoosh(1.6); $(".say", c).classList.add("in"); const t0 = performance.now(), kb = $(".kb", c); const drip = (n) => { if (n - t0 > 2400) return; const r = kb.getBoundingClientRect(); for (let i = 0; i < 4; i++) part({ x: r.left + r.width * .49 + (Math.random() - .5) * 9, y: r.top + r.height * .40, vx: 0, vy: 3 + Math.random() * 2, g: .2, d: .032, r: 3 + Math.random() * 2, c: ["#eaf6ff", "#bfe2f7", "#ffffff"][i % 3], k: "dust" }); for (let i = 0; i < 2; i++) part({ x: r.left + r.width * .49, y: r.top + r.height * .615, vx: (Math.random() - .5) * 4, vy: -1 - Math.random() * 2, g: .15, d: .03, r: 2.5, c: "#e8f6ff", k: "dust" }); requestAnimationFrame(drip); }; requestAnimationFrame(drip); await wait(2100); S.bell(520, .3); pour(c, 20, ["#f2c230", "#fff3c0", "#fffdf4"], ["rice", "rice", "mal"], 60, 4); await wait(1200); finish(e, c); }); },
    seven(e, c) { tap1(c, async () => { const v = $(".vow", c); for (let i = 0; i < 7; i++) { const h = $(`.hp[data-h="${i}"]`, c); h.classList.add("in"); v.classList.remove("in"); await wait(120); v.textContent = e[L].seven[i]; v.classList.add("in"); S.bell(440 + i * 60, .22); const r = h.getBoundingClientRect(); burst(r.left + r.width / 2, r.top + 10, 9, ["#f7c948", "#e8791c"], "gold", 4); await wait(calm ? 500 : 1250); } finish(e, c); }); },
    shower(e, c) { let k = 0; $(".zone", c).addEventListener("click", () => { S.unlock(); hit(c); S.whoosh(1.2); pour(c, 34, ["#ffe9a6", "#f2c230", "#fff6dc"], ["rice", "rice", "pearl", "rice"], 45, 4); if (!k++) { $(".say", c).classList.add("in"); setTimeout(() => finish(e, c), 1700); } }); },
    lights(e, c) { tap1(c, async () => { S.chime(); $(".kb", c).classList.add("lit"); await wait(e.lamps.length * 130 + 500); finish(e, c); }); },
    echo(e, c) { tap1(c, async () => { const kb = $(".kb", c), L2 = $$(".lampi", c); for (let i = 0; i < 4; i++) { S.clap(.9 / (i * 1.4 + 1)); const q = document.createElement("i"); q.className = "ring"; q.style.left = e.from[0] + "%"; q.style.top = e.from[1] + "%"; kb.append(q); setTimeout(() => q.remove(), 1700); L2.forEach((x, j) => { if (j % 4 === i) setTimeout(() => x.classList.add("on"), 500); }); await wait(620); } kb.classList.add("lit"); await wait(500); finish(e, c); }); },
    fireworks(e, c) { let k = 0; $(".zone", c).addEventListener("click", async () => { S.unlock(); hit(c); const n = k++; for (let i = 0; i < 3; i++) { const r = c.getBoundingClientRect(), x = r.left + r.width * (.2 + Math.random() * .6), y = r.top + r.height * (.24 + Math.random() * .14); S.whoosh(.5); for (let j = 0; j < 14; j++) part({ x, y: y + 150 + j * 6, vx: 0, vy: -6, g: .06, d: .045, r: 2.5, c: "#ffe9a6", k: "dust" }); await wait(420); S.tabla("dha"); const cs = [["#ffd36b", "#ff8a3d"], ["#ff7bb0", "#ffd9ea"], ["#8fe3c1", "#fff2b0"]][(n + i) % 3]; for (let j = 0; j < 46; j++) { const a = j / 46 * 6.283, v = 2.2 + (j % 3) * 1.5; part({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, g: .035, d: .012, r: 4, c: cs[j % 2], k: "dust" }); } await wait(260); } if (!n) finish(e, c); }); },
    rub(e, c) { const z = $(".zone", c), f = $(".fx", c), g = f.getContext("2d"); z.classList.add("live-rub"); z.style.touchAction = "none"; let on = false, path = 0, lx, ly;
      c._veil = () => { g.globalCompositeOperation = "source-over"; g.clearRect(0, 0, f.width, f.height); g.fillStyle = "rgba(28,18,34,.5)"; g.fillRect(0, 0, f.width, f.height); };
      const wipe = (x, y, r) => { g.globalCompositeOperation = "destination-out"; const q = g.createRadialGradient(x, y, 0, x, y, r); q.addColorStop(0, "rgba(0,0,0,.9)"); q.addColorStop(1, "rgba(0,0,0,0)"); g.fillStyle = q; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); };
      const P = (ev) => { const r = f.getBoundingClientRect(); return [(ev.clientX - r.left) * f.width / r.width, (ev.clientY - r.top) * f.height / r.height]; };
      const end = () => { if (c.classList.contains("did")) return; on = false; z.style.touchAction = ""; z.classList.remove("live-rub"); z.style.pointerEvents = "none"; let r = 80; const x = lx || f.width * .4, y = ly || f.height * .7; finish(e, c); const st = () => { wipe(x, y, r); r += 34; if (r < f.height * 2.4) requestAnimationFrame(st); else g.clearRect(0, 0, f.width, f.height); }; st(); };
      z.addEventListener("pointerdown", (ev) => { on = true; [lx, ly] = P(ev); wipe(lx, ly, 80); S.unlock(); try { z.setPointerCapture(ev.pointerId); } catch (x) {} burst(ev.clientX, ev.clientY, 8, ["#f7c948", "#f5a623"], "dust", 3); });
      z.addEventListener("pointermove", (ev) => { if (!on) return; const [x, y] = P(ev); path += Math.hypot(x - lx, y - ly); lx = x; ly = y; wipe(x, y, 86); if (Math.random() < .5) part({ x: ev.clientX, y: ev.clientY, vx: (Math.random() - .5) * 3, vy: -1 - Math.random() * 2, c: "#f7c948", k: "dust", r: 6, d: .02 }); if (path > 160) end(); });
      z.addEventListener("pointerup", () => { if (on) end(); }); z.addEventListener("click", () => end()); },
    beat(e, c) { let k = 0; $(".zone", c).addEventListener("click", () => { const kb = $(".kb", c); kb.classList.add("hit"); setTimeout(() => kb.classList.remove("hit"), 170); S.tabla(k % 2 ? "na" : "dha"); if (navigator.vibrate) navigator.vibrate(10); const r = kb.getBoundingClientRect(); burst(r.left + r.width / 2, r.top + r.height * .44, 9, ["#ff6fae", "#ffd23f", "#35d0ff"], "dust", 5); if (++k === 3) setTimeout(() => finish(e, c), 250); }); },
    phera(e, c) { const z = $(".zone", c); let on = false; z.addEventListener("click", async () => { if (on) return; on = true; const h = $(".hand", c); h && h.remove(); const kb = $(".kb", c), t0 = performance.now(); S.bell(520, .25);
      const spin = (n) => { const u = (n - t0) / 4200; if (u > 1 || calm) return; const r = kb.getBoundingClientRect(), a = u * 4 * 6.283 - 1.57; for (let i = 0; i < 2; i++) part({ x: r.left + r.width * (.49 + Math.cos(a - i * .06) * .33), y: r.top + r.height * (.685 + Math.sin(a - i * .06) * .095), vx: 0, vy: -.2, g: 0, d: .028, r: 6, c: i ? "#ffb52e" : "#fff0b3", k: "dust" }); requestAnimationFrame(spin); }; requestAnimationFrame(spin);
      for (let i = 0; i < 4; i++) { await wait(calm ? 200 : 1050); $(`.fd[data-f="${i}"]`, c).classList.add("in"); S.bell(520 + i * 90, .2); } finish(e, c); }); },
    lantern(e, c) { let k = 0; $(".zone", c).addEventListener("click", (ev) => { const r = c.getBoundingClientRect(), base = ev.clientX || r.left + r.width / 2; for (let i = 0; i < 6; i++) part({ x: Math.min(r.right - 40, Math.max(r.left + 40, base + (Math.random() - .5) * 190)), y: r.top + r.height * (.5 + Math.random() * .16), vx: (Math.random() - .5) * .5, vy: -.5 - Math.random() * .5, g: -.002, d: .0021, r: 9 + Math.random() * 9, rot: 0, vr: 0, c: ["#ffb04a", "#ff8d5c", "#ffd27a"][i % 3], k: "lantern" }); S.whoosh(.9); if (++k === 1) setTimeout(() => finish(e, c), 900); }); }
  };
  EVS.forEach((e) => RIT[e.ritual](e, cards[e.id]));
  stack(); render();
  const sizeAll = () => Object.values(cards).forEach(size2); sizeAll(); addEventListener("resize", () => { if (innerWidth !== W0) { W0 = innerWidth; sizeAll(); } }); let W0 = innerWidth;
})();
