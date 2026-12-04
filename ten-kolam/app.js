(() => {
  /* every word a client can change: [English, Tamil] */
  const C = {
    a: ["Nila", "நிலா"], b: ["Karthik", "கார்த்திக்"], when: "2027-02-28T07:30:00+05:30", date: ["Sunday, 28 February 2027", "ஞாயிறு, 28 பிப்ரவரி 2027"], city: ["Madurai", "மதுரை"],
    muhurtham: ["Muhurtham 7:30 to 9:00 in the morning", "முகூர்த்தம் காலை 7:30 முதல் 9:00 வரை"],
    ev: [
      { n: ["Mappillai Azhaippu", "மாப்பிள்ளை அழைப்பு"], d: ["Saturday, 27 February", "சனி, 27 பிப்ரவரி"], t: ["6 PM", "மாலை 6 மணி"], v: ["Kalyana Mandapam, Anna Nagar", "கல்யாண மண்டபம், அண்ணா நகர்"], p: ["Nadaswaram at the gate. The groom arrives.", "வாசலில் நாதஸ்வரம். மாப்பிள்ளை வருகிறார்."], s: "20270227T180000", e: "20270227T213000" },
      { n: ["Muhurtham", "முகூர்த்தம்"], d: ["Sunday, 28 February", "ஞாயிறு, 28 பிப்ரவரி"], t: ["7:30 AM", "காலை 7:30 மணி"], v: ["Kalyana Mandapam, Anna Nagar", "கல்யாண மண்டபம், அண்ணா நகர்"], p: ["Please be seated by seven. The thali is tied at seven thirty.", "ஏழு மணிக்குள் அமருங்கள். தாலி கட்டுதல் 7:30 மணிக்கு."], s: "20270228T073000", e: "20270228T093000" },
      { n: ["Wedding lunch", "கல்யாண விருந்து"], d: ["Sunday, 28 February", "ஞாயிறு, 28 பிப்ரவரி"], t: ["12 noon", "மதியம் 12 மணி"], v: ["Kalyana Mandapam, Anna Nagar", "கல்யாண மண்டபம், அண்ணா நகர்"], p: ["On a banana leaf, with payasam.", "வாழை இலையில், பாயசத்துடன்."], s: "20270228T120000", e: "20270228T143000" },
      { n: ["Reception", "வரவேற்பு"], d: ["Sunday, 28 February", "ஞாயிறு, 28 பிப்ரவரி"], t: ["6:30 PM", "மாலை 6:30 மணி"], v: ["Lotus Lawns, KK Nagar", "லோட்டஸ் புல்வெளி, கே.கே. நகர்"], p: ["Music, photos, and jasmine for everyone.", "இசை, புகைப்படம், அனைவருக்கும் மல்லிகை."], s: "20270228T183000", e: "20270228T220000" }],
    mine: [["Your names, dates, muhurtham and venues", "உங்கள் பெயர்கள், தேதிகள், முகூர்த்தம், மண்டபம்"], ["You two painted in Tanjore style, from your photos", "உங்கள் புகைப்படத்திலிருந்து தஞ்சாவூர் ஓவியமாக நீங்கள் இருவரும்"], ["Your own kolam on the doorstep", "உங்கள் வீட்டு வாசல் கோலம்"], ["A nadaswaram tune or an oonjal song with your names", "உங்கள் பெயருடன் நாதஸ்வர இசை அல்லது ஊஞ்சல் பாட்டு"], ["Tamil, English, or both", "தமிழ், ஆங்கிலம், அல்லது இரண்டும்"], ["A private link with each guest’s name", "ஒவ்வொரு விருந்தினர் பெயருடன் தனி இணைப்பு"]]
  };
  const K = P10({ lang: "ta", langName: "தமிழ்", ask: "Hello, I saw the kolam wedding invite and want one for our wedding.", mineT: "உங்களுக்கான அழைப்பிதழ்", mineP: "இங்குள்ள அனைத்தும் மாதிரி. உங்களுடையதில் நாங்கள் மாற்றுவது:", mineB: "WhatsApp-ல் எழுதுங்கள்" }), { $, $$, T, esc, hand, wait, tone, noise } = K;
  const N = `${T(C.a)} & ${T(C.b)}`, G = K.guest || T(["you and family", "நீங்களும் குடும்பத்தினரும்"]);
  document.title = N + " · " + T(C.city);
  /* a sikku kolam: one line that loops round every dot and never breaks (5 x 4 dots, a mirror curve) */
  const m = 5, n = 4, U = 30, pad = 18;
  const kolam = (() => {
    let x = 1, y = 0, dx = 1, dy = 1; const P = [[x, y]]; const turn = new Set();
    do { x += dx; y += dy; if (x <= 0 || x >= 2 * m) { dx = -dx; turn.add(P.length); } if (y <= 0 || y >= 2 * n) { dy = -dy; turn.add(P.length); } P.push([x, y]); } while (!(x == 1 && y == 0 && dx == 1 && dy == 1) && P.length < 400);
    const px = ([a, b]) => [pad + a * U, pad + b * U], mid = (p, q) => [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2];
    const Q = P.map(px), L = Q.length - 1; let d = `M${mid(Q[L - 1], Q[0]).join(" ")}`;
    for (let i = 0; i < L; i++) { const p = Q[(i - 1 + L) % L], v = Q[i], q = Q[i + 1]; const c = turn.has(i) || i == 0 ? [v[0] + (v[0] - (p[0] + q[0]) / 2) * .9, v[1] + (v[1] - (p[1] + q[1]) / 2) * .9] : v; d += ` Q${c.join(" ")} ${mid(v, q).join(" ")}`; }
    const dots = []; for (let i = 0; i < m; i++) for (let j = 0; j < n; j++) dots.push(`<circle class="dot" cx="${pad + (2 * i + 1) * U}" cy="${pad + (2 * j + 1) * U}" r="5.5"/>`);
    return `<svg class="kol" viewBox="0 0 ${2 * m * U + 2 * pad} ${2 * n * U + 2 * pad}"><path class="ln" pathLength="1" d="${d}"/>${dots.join("")}</svg>`;
  })();
  const lamp = `<svg viewBox="0 0 60 100"><path class="fl" d="M30 4q8 12 0 22q-8-10 0-22z"/><path d="M14 30q16 10 32 0l-4 8H18z" fill="#e7b43c" stroke="#7a4a0a" stroke-width="2"/><rect x="27" y="38" width="6" height="40" fill="#d79f2e" stroke="#7a4a0a" stroke-width="2"/><circle cx="30" cy="56" r="6" fill="#e7b43c" stroke="#7a4a0a" stroke-width="2"/><path d="M12 96q18-22 36 0z" fill="#e7b43c" stroke="#7a4a0a" stroke-width="2"/></svg>`;
  $("#app").innerHTML = `${K.ui}
<div id="gate"><img class="door" src="assets/door.webp" alt="A carved door with mango leaves and brass lamps, painted in Tanjore style"><div class="to"><span>${T(["Welcome", "வருக வருக"])}</span><b>${esc(G)}</b></div><div class="floor">${kolam}${hand("left:calc(50% - 8px);top:58%")}</div><p class="say">${T(["Touch a dot to draw the kolam", "கோலம் போட ஒரு புள்ளியைத் தொடுங்கள்"])}</p></div>
<section id="hero"><div class="frame"><p class="rv">${T(["Two families lovingly invite you to the wedding of", "இரு குடும்பங்களும் அன்புடன் அழைக்கின்றன"])}</p><h1><span>${T(C.a)}</span><em>&amp;</em><span>${T(C.b)}</span></h1><img class="cp" src="assets/couple.webp" alt="Bride and groom painted in Tanjore style"><div class="dt"><b>${T(C.date)}</b><span>${T(C.muhurtham)}</span><span>${T(C.city)}</span></div></div></section>
<section id="oonjal"><div class="pin"><h2>${T(["Push the oonjal", "ஊஞ்சலை ஆட்டுங்கள்"])}</h2><p class="nt">${T(["At a Tamil wedding the couple sit on the swing while the women sing.", "ஊஞ்சல் சடங்கில் மணமக்கள் அமர, பெண்கள் பாடுவார்கள்."])}</p><button id="sw" aria-label="${T(["Push the swing", "ஊஞ்சலை ஆட்டுங்கள்"])}"><img src="assets/swing.webp" alt="A gold Tanjore swing with jasmine on its chains"></button>${hand("left:calc(50% - 20px);top:calc(var(--col) * var(--sw) * 1.03)")}<div id="card" aria-live="polite"></div></div></section>
<section id="days"><h2 class="rv">${T(["Four moments", "நான்கு நிகழ்வுகள்"])}</h2>${C.ev.map(e => `<article class="rv"><h3>${T(e.n)}</h3><p class="w">${T(e.d)}, ${T(e.t)}</p><p>${T(e.v)}</p><p class="q">${T(e.p)}</p><div class="r"><a class="btn" target="_blank" rel="noopener" href="${K.map(e.v[0] + ", Madurai")}">${T(["Map", "வரைபடம்"])}</a><a class="btn" target="_blank" rel="noopener" href="${K.cal(e.n[0] + " - Nila & Karthik", e.s, e.e, e.v[0] + ", Madurai")}">${T(["Save the date", "தேதி குறிக்க"])}</a></div></article>`).join("")}<p class="cnt rv"><b>${K.days(C.when)}</b>${T(["days to the muhurtham", "நாட்கள் முகூர்த்தத்திற்கு"])}</p></section>
<section id="rsvp"><h2 class="rv">${T(["Light a lamp for each of you", "ஆளுக்கு ஒரு விளக்கு"])}</h2><p class="rv">${T(["Tell us how many are coming.", "எத்தனை பேர் வருகிறீர்கள் என்று சொல்லுங்கள்."])}</p><div class="lm"></div><div class="stp"><button id="rm" aria-label="Fewer">−</button><b id="rc"></b><button id="rp" aria-label="More">+</button></div><label>${T(["Your name", "உங்கள் பெயர்"])}<input id="rn" maxlength="40" autocomplete="name"></label><div class="r c"><a class="btn" id="ry" target="_blank" rel="noopener">${T(["We are coming", "நாங்கள் வருகிறோம்"])}</a><a class="btn o" id="rno" target="_blank" rel="noopener">${T(["Cannot come, sending blessings", "வர இயலவில்லை, வாழ்த்துகள்"])}</a></div></section>
<section id="bye"><img src="assets/court.webp" alt="The courtyard with the swing, painted in Tanjore style" loading="lazy"><div class="t"><h2 class="rv">${T(["Nandri!", "நன்றி!"])}</h2><p class="rv">${T(["See you in Madurai.", "மதுரையில் சந்திப்போம்."])}</p><button class="btn" id="again">${T(["Draw the kolam again", "மீண்டும் கோலம் போடுங்கள்"])}</button></div></section>` + K.mine(C.mine);
  K.start();
  /* sounds: a nadaswaram-like phrase in Mohanam, a bell, falling flowers */
  const nad = (f, w, d) => { tone(f, { w, d, v: .07, type: "sawtooth", lp: 1700, a: .05 }); tone(f * 2, { w, d, v: .025, type: "square", lp: 2600, a: .06 }); };
  const phrase = () => [[392, 0, .32], [440, .3, .32], [494, .6, .3], [587, .9, .5], [659, 1.4, .3], [587, 1.7, .3], [494, 2, .7]].forEach(([f, w, d]) => nad(f, w, d));
  const bell = (w = 0) => [1568, 2349, 3136].forEach((f, i) => tone(f, { w, d: 1.6 - i * .4, v: .05 / (i + 1) }));
  /* 1 the kolam */
  const gate = $("#gate"), ln = $(".ln", gate); let done = 0;
  const leave = () => { gate.remove(); document.body.classList.remove("closed"); document.body.classList.add("in"); K.peek($("#hero")); };
  async function draw() { if (done) return; done = 1; K.X(); $(".hand", gate)?.remove(); gate.classList.add("draw"); for (let i = 0; i < 18; i++) noise(.07, { w: i * .13, v: .05, f: 3200, Q: .6 }); await wait(2600); bell(); phrase(); $(".say", gate).textContent = T(["Vanakkam. Come in.", "வணக்கம். உள்ளே வாருங்கள்."]); gate.classList.add("done"); navigator.vibrate && navigator.vibrate(20); await wait(1700); gate.classList.add("gone"); await wait(900); leave(); }
  $(".floor", gate).onclick = draw; if (K.begun()) leave();
  /* 2 the oonjal: one push swings it, flowers fall, the next moment appears */
  const sw = $("#sw"), card = $("#card"); let k = -1, busy = 0;
  sw.onclick = () => {
    K.X(); $("#oonjal .hand")?.remove(); k = (k + 1) % C.ev.length; const e = C.ev[k];
    card.innerHTML = `<small>${k + 1} / ${C.ev.length}</small><h3>${T(e.n)}</h3><p>${T(e.d)}, ${T(e.t)}</p>`; card.classList.add("up"); card.animate([{ opacity: 0, transform: "translateY(14px)" }, { opacity: 1, transform: "none" }], 450);
    if (!K.calm) sw.animate([0, 9, -7, 5, -3.4, 2, -1, 0].map(a => ({ transform: `rotate(${a}deg)` })), { duration: 3200, easing: "ease-in-out" });
    [523, 659, 784].forEach((f, i) => tone(f, { w: i * .12, d: .5, v: .06, type: "triangle" })); noise(.5, { v: .04, f: 500 });
    if (busy || K.calm) return; busy = 1; setTimeout(() => busy = 0, 900);
    const pin = $("#oonjal .pin");
    for (let i = 0; i < 16; i++) { const f = document.createElement("i"); f.className = i % 3 ? "jm" : "mg"; f.style.left = 10 + Math.random() * 80 + "%"; pin.append(f); f.animate([{ transform: `translate(0,-20px) rotate(0)`, opacity: 1 }, { transform: `translate(${(Math.random() - .5) * 120}px,${innerHeight * .9}px) rotate(${360 + Math.random() * 360}deg)`, opacity: .9 }], { duration: 2400 + Math.random() * 1400, delay: Math.random() * 500, easing: "cubic-bezier(.3,.1,.5,1)" }).onfinish = () => f.remove(); }
  };
  /* 3 lamps */
  let c = 2; const rs = () => { $("#rc").textContent = c; $(".lm").innerHTML = lamp.repeat(c); const nm = $("#rn").value.trim(); $("#ry").href = K.wa(`Vanakkam! ${nm} here. ${c} of us are coming to the wedding of Nila & Karthik in Madurai.`); $("#rno").href = K.wa(`Vanakkam! ${nm} here. We cannot come, but we send our blessings to Nila & Karthik.`); };
  $("#rn").value = K.guest; $("#rm").onclick = () => { c = Math.max(1, c - 1); rs(); }; $("#rp").onclick = () => { c = Math.min(12, c + 1); rs(); K.X(); bell(); }; $("#rn").oninput = rs; ["ry", "rno"].forEach(i => $("#" + i).addEventListener("click", e => { if (!$("#rn").value.trim()) { e.preventDefault(); $("#rn").focus(); } })); rs();
  $("#again").onclick = () => { K.q.delete("open"); location.search = K.q; };
})();
