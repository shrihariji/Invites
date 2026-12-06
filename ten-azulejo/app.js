(() => {
  /* every word a client can change */
  const C = {
    a: "Andrea", b: "Joel", when: "2027-11-20T16:00:00+05:30", date: "Saturday<br>20 November 2027", place: "Goa, India",
    ev: [
      { n: "The roce", d: "Friday, 19 November", t: "6:00 PM", v: "Casa Fernandes, Loutolim", p: "Coconut milk, old songs, and every aunt with an opinion.", s: "20271119T180000", e: "20271119T220000", i: "coco" },
      { n: "The wedding Mass", d: "Saturday, 20 November", t: "4:00 PM", v: "The white church on the hill, Loutolim", p: "Please be seated by a quarter to four.", s: "20271120T160000", e: "20271120T171500", i: "bell" },
      { n: "Dinner by the sea", d: "Saturday, 20 November", t: "7:30 PM", v: "Palm Lawn, Majorda Beach", p: "A toast, the grand march, and a band that knows every mando.", s: "20271120T193000", e: "20271120T233000", i: "glass" },
      { n: "Fish curry lunch", d: "Sunday, 21 November", t: "12:30 PM", v: "Casa Fernandes, Loutolim", p: "Come as you are. Sleep after.", s: "20271121T123000", e: "20271121T153000", i: "fish" }],
    bless: ["✝", "“What God has joined together, let no one separate.”", "Mark 10:9"],
    par: ["Daughter of Maria & Anthony Fernandes, Loutolim", "Son of Lourdes & Francis D’Souza, Margao"],
    letter: { h: "A letter from Avó", to: "For you and family", act: "Tap to open the letter", seal: "A&J", dear: "dear friends",
      paras: ["Dear {guest},", "When your grandfather and I married, the whole vaddo came to the roce, and the aunts sang until the coconut milk ran out.", "Now the invitation comes on a telephone. But the songs are the same, and so is the fish curry.", "Come and sing with us. Wear comfortable shoes for the dancing."],
      sign: "With love, Avó", done: "See you at the church!" },
    kids: { h: "A note from the little ones", line: "“Please come for our Tia’s wedding. There will be cake!”", by: "Keira & Ryan" },
    album: [["assets/mural.webp", "Andrea & Joel, on the way to the church", "50% 62%"], ["assets/night.webp", "Our table by the sea", "50% 40%"], ["assets/lemon.webp", "The tiles of Casa Fernandes"]],
    fam: [["Andrea’s family", ["Avó Esperança Fernandes", "Maria & Anthony Fernandes", "Sharon & Glen Fernandes"]], ["Joel’s family", ["Rosa & Joaquim D’Souza", "Lourdes & Francis D’Souza", "Natasha & Brian D’Souza"]]],
    lamps: ["For the parents who waited up.", "For the friends who covered for us.", "For the ones who watch from above.", "And for you, who are coming."],
    mine: ["Your names, dates, church and venues", "Your own house, beach or chapel painted on tiles", "You two in the mural, in your own clothes", "A mando or love song with your names in it", "Konkani, Portuguese or English", "A private link with each guest’s name"]
  };
  const K = P10({ ask: "Hello, I saw the tile wedding invite and want one for our wedding." }), { $, $$, esc, hand, wait, tone, noise } = K, J = P10J(K), G = K.guest || "Dear friends";
  document.title = `${C.a} & ${C.b} · Goa`;
  const IC = {
    coco: '<path d="M20 58a40 40 0 0 0 80 0z"/><path d="M20 58q40-18 80 0q-40 20-80 0z" fill="#fff"/><path d="M34 46q26-30 52 0M46 36q14-14 28 0" fill="none"/>',
    bell: '<path d="M60 20q-30 6-30 46l-10 16h80L90 66q0-40-30-46z"/><circle cx="60" cy="92" r="9"/><path d="M60 20v-10M44 44q4-12 14-14" fill="none" />',
    glass: '<path d="M30 16h26l-3 26q-2 10-10 10t-10-10zM43 52v34M30 88h26"/><path d="M64 26h26l-3 26q-2 10-10 10t-10-10zM77 62v30M64 94h26"/><path d="M60 6v10M50 8l4 8M70 8l-4 8"/>',
    fish: '<path d="M16 60q34-40 70-6l18-16v44L86 66q-36 34-70-6z"/><circle cx="36" cy="56" r="4" fill="#fff"/><path d="M52 44q10 16 0 32M66 46q8 14 0 28" fill="none" stroke="#fff"/>'
  };
  const ico = k => `<svg viewBox="0 0 120 110"><g fill="#2f5fc4" fill-opacity=".85" stroke="#15388c" stroke-width="4" stroke-linecap="round" stroke-linejoin="round">${IC[k]}</g></svg>`;
  const letters = (w, d) => `<div class="word">${[...w].map((c, i) => `<i style="--d:${(d + i * .12).toFixed(2)}s"><b>${c}</b></i>`).join("")}</div>`;
  $("#app").innerHTML = `${K.ui}
<div id="gate"><p class="to">For <b>${esc(G)}</b></p><div id="wall">${[...Array(28)].map((_, i) => `<button class="t" aria-label="Tile ${i + 1}" style="background-position:${i % 4 * 33.3333}% ${(i / 4 | 0) * 16.6667}%"></button>`).join("")}</div><p class="say">Tap the tiles that are turned</p></div>
<section id="hero"><div class="pan"><p class="rv">With our families, we invite you to the wedding of</p>${letters(C.a, .2)}<p class="amp">and</p>${letters(C.b, .9)}<p class="dt rv"><b>${C.date}</b>${C.place}</p></div></section>
<section id="fam1">${J.bless(C.bless[0], C.bless[1], C.bless[2])}<div class="jpar rv"><p><b>${C.a}</b><br>${C.par[0]}</p><i></i><p><b>${C.b}</b><br>${C.par[1]}</p></div></section>
<section id="days"><h2 class="rv">Four tiles, three days</h2><p class="rv">Tap a tile to turn it over.</p><div class="g">${C.ev.map((e, i) => `<div class="cd rv"><button class="f" aria-expanded="false" aria-label="${e.n}, tap for details">${ico(e.i)}<span>${e.n}</span></button><div class="bk"><h3>${e.n}</h3><p><b>${e.d}, ${e.t}</b></p><p>${e.v}</p><p class="q">${e.p}</p><div class="r"><a class="btn" target="_blank" rel="noopener" href="${K.map(e.v + ", Goa")}">Map</a><a class="btn" target="_blank" rel="noopener" href="${K.cal(e.n + " - Andrea & Joel", e.s, e.e, e.v + ", Goa")}">Save the date</a></div></div></div>`).join("")}</div></section>
<section id="night"><div class="m"><img src="assets/night.webp" alt="A dinner table by the sea, painted on tiles" loading="lazy"><div class="dk"></div>${[[18.68, 33.1, 21], [33.8, 38.4, 13], [69.2, 37.97, 13], [81.3, 32.7, 21]].map(([x, y, s], i) => `<button class="lp" style="left:${x}%;top:${y}%;width:${s}%" aria-label="Light lantern ${i + 1}"><u></u></button>`).join("")}<div class="wish"><h2>Light the four lanterns</h2><p id="wl" aria-live="polite"></p></div>${hand("left:17%;top:33%")}</div></section>
${J.count("Sleeps until the bell rings", C.when, ["days", "hours", "minutes"], "The wedding Mass, Saturday 20 November, 4 PM")}
${J.letter(C.letter)}
${J.kids(C.kids)}
${J.album({ h: "Our moments", p: "Tap to turn the photos", items: C.album })}
${J.family({ h: "With love from", groups: C.fam })}
<section id="rsvp"><h2 class="rv">Sign a tile</h2><p class="rv">We will keep it on our wall.</p><div class="sig"><img src="assets/lemon.webp" alt=""><div class="pl"><em id="sg"></em><small id="sm"></small></div></div><label>Your name<input id="rn" maxlength="28" autocomplete="name"></label>${J.wish("A blessing for the couple (optional)")}<label>How many of you?</label><div class="stp"><button id="rm" aria-label="Fewer">−</button><b id="rc"></b><button id="rp" aria-label="More">+</button></div><div class="r c"><a class="btn" id="ry" target="_blank" rel="noopener">We will be there</a><a class="btn o" id="rno" target="_blank" rel="noopener">With you in spirit</a></div></section>
<section id="bye"><div class="m"><img src="assets/mural.webp" alt="The couple walking to the church, painted on tiles" loading="lazy"></div><div class="t"><h2 class="rv">Dev borem korum</h2><p class="rv">Thank you, with all our hearts.</p><button class="btn" id="again">Mix the tiles again</button></div></section>` + K.mine(C.mine);
  K.start(); J.song("assets/azulejo-song.mp3"); J.wire({ fall: ["#173f9c", "#f5d33f", "#ffffff"], onFlip: () => tone(784, { d: .15, v: .07, type: "triangle" }) });
  const pluck = (f, w = 0, v = .16) => { tone(f, { w, d: 1.1, v, type: "triangle", lp: 2400, a: .004 }); tone(f * 2, { w, d: .5, v: v * .3, a: .004 }); };
  const clink = () => { noise(.05, { v: .3, f: 3400, Q: 4 }); tone(1900, { d: .09, v: .06 }); };
  const song = () => [[392, 0], [494, .22], [587, .44], [784, .66], [740, .99], [659, 1.2], [587, 1.42], [494, 1.75], [587, 2.1], [392, 2.45]].forEach(([f, w]) => pluck(f, w));
  /* 1 the jumbled wall: six tiles are turned, three taps finish it */
  const ts = $$(".t"), bad = { 5: 90, 9: 180, 10: 270, 14: 180, 17: 90, 18: 270, 21: 180, 22: 90 }; let done = 0, hits = 0;
  ts.forEach((t, i) => { t.r = bad[i] || 0; t.style.rotate = t.r + "deg"; });
  const leave = () => { J.play(); $("#gate").remove(); document.body.classList.remove("closed"); document.body.classList.add("in"); K.peek($("#hero")); };
  const fix = t => { t.r = 360; t.style.rotate = "360deg"; t.classList.add("ok"); clink(); };
  async function solve() { if (done) return; done = 1; const left = ts.filter(t => t.r % 360); for (const t of left) { await wait(170); fix(t); } $(".say").textContent = "There we are"; await wait(500); song(); $("#wall").classList.add("sh"); navigator.vibrate && navigator.vibrate(25); await wait(1700); $("#gate").classList.add("fl"); ts.forEach((t, i) => t.style.setProperty("--d", (i % 4 + (i / 4 | 0)) * .07 + "s")); await wait(1500); leave(); }
  ts.forEach(t => t.onclick = () => { K.X(); if (done) return; if (t.r % 360) { fix(t); if (++hits >= 3) solve(); } else { clink(); t.animate([{ transform: "none" }, { transform: "rotate(7deg)" }, { transform: "rotate(-5deg)" }, { transform: "none" }], 260); } });
  /* nobody gets stuck */
  setTimeout(() => { if (!hits && document.body.contains(ts[9])) ts[9].classList.add("hint"); }, 1500); ts[9].classList.add("glow");
  if (K.begun()) leave();
  /* 2 letter tiles */
  new IntersectionObserver((es, o) => es.forEach(e => { if (e.isIntersecting && document.body.classList.contains("in")) { e.target.classList.add("go"); } }), { threshold: .15 }).observe($("#hero"));
  const hv = setInterval(() => { if (document.body.classList.contains("in")) { clearInterval(hv); $("#hero").classList.add("go"); } }, 200);
  /* 3 turning tiles */
  $$(".cd").forEach(c => { const b = $(".bk", c); b.inert = true; $(".f", c).onclick = () => { K.X(); clink(); const o = c.classList.toggle("on"); $(".f", c).setAttribute("aria-expanded", o); b.inert = !o; pluck([392, 494, 587, 784][$$(".cd").indexOf(c)]); }; });
  /* 4 lanterns */
  let lit = 0; $$(".lp").forEach(b => b.onclick = () => { if (b.classList.contains("on")) return; K.X(); b.classList.add("on"); const h = $("#night .hand"); h && h.remove(); $("#wl").textContent = C.lamps[lit]; $("#wl").animate([{ opacity: 0 }, { opacity: 1 }], 600); noise(.35, { v: .12, f: 700 }); pluck([392, 494, 587, 784][lit]); lit++; $("#night").style.setProperty("--k", 1 - lit * .2); if (lit == 4) setTimeout(song, 500); });
  /* 5 sign a tile */
  let n = 2; const rs = () => { const nm = $("#rn").value.trim(); $("#rc").textContent = n; $("#sg").textContent = nm || "your name"; $("#sg").style.fontSize = Math.min(44, 400 / Math.max(9, (nm || "your name").length)) + "px"; $("#sm").textContent = `with ${C.a} & ${C.b}, 2027`; $("#ry").href = K.wa(`Hello! ${nm} here. ${n} of us will be in Goa for ${C.a} & ${C.b}.` + J.wishText("Our blessing: ")); $("#rno").href = K.wa(`Hello! ${nm} here. We cannot come, but we are with ${C.a} & ${C.b} in spirit.` + J.wishText("Our blessing: ")); };
  $("#rn").value = K.guest; $("#rn").oninput = rs; $(".jwish").oninput = rs; $("#rm").onclick = () => { n = Math.max(1, n - 1); rs(); }; $("#rp").onclick = () => { n = Math.min(12, n + 1); rs(); }; ["ry", "rno"].forEach(i => $("#" + i).addEventListener("click", e => { if (!$("#rn").value.trim()) { e.preventDefault(); $("#rn").focus(); } })); rs();
  $("#again").onclick = () => { K.q.delete("open"); location.search = K.q; };
})();
