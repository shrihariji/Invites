(() => {
  /* every word a client can change: [English, Urdu] */
  const C = {
    a: ["Zoya", "زویا"], b: ["Ayaan", "ایان"], when: "2027-04-18T17:00:00+05:30", date: ["Sunday, 18 April 2027", "اتوار، ۱۸ اپریل ۲۰۲۷"], city: ["Lucknow", "لکھنؤ"],
    at: ["Nikah at 5 in the evening", "نکاح شام ۵ بجے"],
    ev: [
      { n: ["Manjha", "مانجھا"], d: ["Friday, 16 April", "جمعہ، ۱۶ اپریل"], t: ["7 PM", "شام ۷ بجے"], v: ["Our haveli, Chowk", "ہماری حویلی، چوک"], p: ["Turmeric and the yellow dupatta. Family, and you.", "ہلدی اور پیلا دوپٹہ۔ گھر والے، اور آپ۔"], s: "20270416T190000", e: "20270416T223000" },
      { n: ["Mehndi", "مہندی"], d: ["Saturday, 17 April", "ہفتہ، ۱۷ اپریل"], t: ["7 PM", "شام ۷ بجے"], v: ["Our haveli, Chowk", "ہماری حویلی، چوک"], p: ["Henna, the dholak, and every song from Nani’s time.", "مہندی، ڈھولک، اور نانی کے زمانے کے سارے گیت۔"], s: "20270417T190000", e: "20270417T233000" },
      { n: ["Nikah", "نکاح"], d: ["Sunday, 18 April", "اتوار، ۱۸ اپریل"], t: ["5 PM", "شام ۵ بجے"], v: ["The Baradari, Kaiserbagh", "بارہ دری، قیصر باغ"], p: ["Please be seated by a quarter to five.", "براہِ کرم پونے پانچ بجے تک تشریف لے آئیں۔"], s: "20270418T170000", e: "20270418T200000" },
      { n: ["Walima", "ولیمہ"], d: ["Monday, 19 April", "پیر، ۱۹ اپریل"], t: ["8 PM", "رات ۸ بجے"], v: ["Gomti Lawns, Gomti Nagar", "گومتی لانز، گومتی نگر"], p: ["Sheermal, kebabs, and a long evening.", "شیرمال، کباب، اور ایک لمبی شام۔"], s: "20270419T200000", e: "20270419T233000" }],
    mine: [["Your names, dates and venues", "آپ کے نام، تاریخیں اور مقامات"], ["You two embroidered in chikan, from your photos", "آپ کی تصویروں سے چکن کاری میں آپ دونوں"], ["Your own motif, and one colour of your choice", "آپ کا اپنا نقش، اور آپ کی پسند کا ایک رنگ"], ["A song with your names in it", "آپ کے ناموں کے ساتھ ایک گیت"], ["Urdu, Hindi, English", "اردو، ہندی، انگریزی"], ["A private link with each guest’s name", "ہر مہمان کے نام کا الگ لنک"]]
  };
  const K = P10({ lang: "ur", langName: "اردو", ask: "Hello, I saw the chikankari nikah invite and want one for our wedding.", mineT: "یہ دعوت نامہ اپنا بنائیں", mineP: "یہاں سب کچھ نمونہ ہے۔ آپ کے دعوت نامے میں ہم بدلیں گے:", mineB: "WhatsApp پر لکھیں" }), { $, $$, T, esc, hand, wait, tone, noise } = K;
  if (K.L) document.documentElement.dir = "rtl";
  const N = `${T(C.a)} & ${T(C.b)}`, G = K.guest || T(["you and family", "آپ اور اہلِ خانہ"]);
  document.title = N + " · " + T(C.city);
  const bloom = `<svg viewBox="-30 -30 60 60" class="mo"><g class="pt">${[...Array(6)].map((_, i) => `<path transform="rotate(${i * 60})" d="M0 -6C7 -12 7 -22 0 -27C-7 -22 -7 -12 0 -6Z"/>`).join("")}</g><circle r="5.5" class="ce"/>${[...Array(12)].map((_, i) => `<circle class="kn" r="1.6" cx="${(10 * Math.sin(i * Math.PI / 6)).toFixed(1)}" cy="${(-10 * Math.cos(i * Math.PI / 6)).toFixed(1)}"/>`).join("")}</svg>`;
  $("#app").innerHTML = `${K.ui}
<div id="gate"><img class="jl" src="assets/jaali.webp" alt="A carved white marble jaali"><div class="lt"></div><div class="to"><span>${T(["Aadaab", "آداب"])}</span><b>${esc(G)}</b></div>${hand("left:calc(50% - 26px);top:56%")}<p class="say">${T(["Touch the jaali", "جالی کو چھوئیں"])}</p></div>
<section id="hero"><img class="ar" src="assets/arch.webp" alt=""><div class="in2"><p class="rv">${T(["With the blessings of our elders, you are invited to the nikah of", "بزرگوں کی دعاؤں کے ساتھ آپ کو نکاح میں مدعو کیا جاتا ہے"])}</p><h1><span>${T(C.a)}</span><em>${T(["and", "اور"])}</em><span>${T(C.b)}</span></h1><div class="dt rv"><b>${T(C.date)}</b><span>${T(C.at)}</span><span>${T(C.city)}</span></div></div></section>
<section id="hoop"><h2 class="rv">${T(["Two people, one thread", "دو لوگ، ایک دھاگا"])}</h2><div class="ho rv"><img src="assets/couple.webp" alt="Bride and groom embroidered in white chikan thread"></div></section>
<section id="thread"><h2 class="rv">${T(["Four days, in thread", "چار دن، دھاگے میں"])}</h2><p class="hint rv">${T(["Keep scrolling. The needle stitches each day.", "نیچے چلیں، سوئی ہر دن کاڑھتی جائے گی۔"])}</p><div class="vine"><svg class="vs"><defs><clipPath id="ck"><rect id="ckr" x="0" y="0" width="4000" height="0"/></clipPath></defs><path class="bk"/><path class="st" clip-path="url(#ck)"/></svg><div class="mos">${C.ev.map(() => bloom).join("")}</div><svg class="nd" viewBox="0 0 40 40"><path d="M6 34L30 10" stroke="#8d949b" stroke-width="3" stroke-linecap="round"/><ellipse cx="31" cy="9" rx="3.2" ry="1.4" transform="rotate(-45 31 9)" fill="none" stroke="#5f666d" stroke-width="1.4"/></svg>${C.ev.map(e => `<article><h3>${T(e.n)}</h3><p class="w">${T(e.d)}, ${T(e.t)}</p><p>${T(e.v)}</p><p class="q">${T(e.p)}</p><div class="r"><a class="btn" target="_blank" rel="noopener" href="${K.map(e.v[0] + ", Lucknow")}">${T(["Map", "نقشہ"])}</a><a class="btn" target="_blank" rel="noopener" href="${K.cal(e.n[0] + " - Zoya & Ayaan", e.s, e.e, e.v[0] + ", Lucknow")}">${T(["Save the date", "تاریخ محفوظ کریں"])}</a></div></article>`).join("")}</div><p class="cnt rv"><b>${K.days(C.when)}</b>${T(["days to the nikah", "دن باقی ہیں نکاح میں"])}</p></section>
<section id="rsvp"><h2 class="rv">${T(["Stitch your name on our muslin", "ہمارے ململ پر اپنا نام کاڑھیں"])}</h2><div class="cl"><em id="sg"></em><small id="sm"></small></div><label>${T(["Your name", "آپ کا نام"])}<input id="rn" maxlength="28" autocomplete="name"></label><label>${T(["How many of you?", "آپ کتنے لوگ ہیں؟"])}</label><div class="stp"><button id="rm" aria-label="Fewer">−</button><b id="rc"></b><button id="rp" aria-label="More">+</button></div><div class="r c"><a class="btn" id="ry" target="_blank" rel="noopener">${T(["We will be there", "ہم ضرور آئیں گے"])}</a><a class="btn o" id="rno" target="_blank" rel="noopener">${T(["Cannot come, sending duas", "نہیں آ سکتے، دعائیں بھیج رہے ہیں"])}</a></div></section>
<section id="bye"><img src="assets/gate.webp" alt="The Rumi Darwaza of Lucknow embroidered in white thread" loading="lazy"><div class="t"><h2 class="rv">${T(["Khuda hafiz", "خدا حافظ"])}</h2><p class="rv">${T(["See you in Lucknow.", "لکھنؤ میں ملتے ہیں۔"])}</p><button class="btn" id="again">${T(["Open the jaali again", "جالی پھر سے کھولیں"])}</button></div></section>` + K.mine(C.mine);
  K.start();
  /* sounds: santoor-like plucks in Yaman, a soft swish of cloth */
  const pl = (f, w = 0, v = .07) => { tone(f, { w, d: 1.4, v, type: "triangle", a: .003, lp: 3200 }); tone(f * 2.01, { w, d: .6, v: v * .35, a: .003 }); };
  const yaman = [494, 587, 659, 740, 880, 988];
  /* 1 the jaali: light moves across, then it opens */
  const gate = $("#gate"); let done = 0;
  const leave = () => { gate.remove(); document.body.classList.remove("closed"); document.body.classList.add("in"); K.peek($("#hero")); };
  async function open() { if (done) return; done = 1; K.X(); $(".hand", gate)?.remove(); gate.classList.add("lit"); yaman.forEach((f, i) => pl(f, i * .22)); noise(1.6, { v: .04, f: 5000, type: "highpass" }); await wait(1900); $(".say", gate).textContent = T(["Please come in", "تشریف لائیے"]); pl(988, 0, .06); pl(1319, .2, .05); await wait(1300); gate.classList.add("gone"); await wait(1100); leave(); }
  gate.onclick = open; if (K.begun()) leave();
  /* 2 the needle: scrolling stitches a vine; each flower that the thread reaches opens a day */
  const vine = $(".vine"), vs = $(".vs", vine), bk = $(".bk", vs), st = $(".st", vs), nd = $(".nd", vine), mos = $$(".mo", vine), arts = $$("article", vine), rtl = !!K.L;
  let len = 0, ys = [];
  const xAt = (y, W) => { const x = 34 + Math.sin(y / 70) * 13; return rtl ? W - x : x; };
  function lay() {
    const W = vine.clientWidth, H = vine.scrollHeight; vs.setAttribute("viewBox", `0 0 ${W} ${H}`); vs.style.height = H + "px";
    let d = `M${xAt(0, W)} 0`; for (let y = 6; y <= H; y += 6) d += ` L${xAt(y, W).toFixed(1)} ${y}`; bk.setAttribute("d", d); st.setAttribute("d", d); len = st.getTotalLength(); st.style.strokeDasharray = `7 5`;
    ys = arts.map(a => a.offsetTop + 34); mos.forEach((m, i) => { m.style.left = xAt(ys[i], W) + "px"; m.style.top = ys[i] + "px"; }); stitch();
  }
  let last = -1;
  function stitch() {
    const r = vine.getBoundingClientRect(); const y = Math.max(0, Math.min(vine.scrollHeight, innerHeight * .62 - r.top));
    if (Math.abs(y - last) < 1) return; last = y;
    $("#ckr").setAttribute("height", y); const W = vine.clientWidth;
    nd.style.transform = `translate(${xAt(y, W) - 6}px,${y - 34}px)${rtl ? " scaleX(-1)" : ""}`;
    mos.forEach((m, i) => { const on = y >= ys[i]; if (on && !m.classList.contains("on") && K.ctx()) pl(yaman[i + 1], 0, .05); m.classList.toggle("on", on); arts[i].classList.toggle("on", on); });
  }
  addEventListener("scroll", () => requestAnimationFrame(stitch), { passive: true }); addEventListener("resize", lay); document.fonts.ready.then(lay); setTimeout(lay, 300); lay();
  /* 3 stitch your name */
  let n = 2; const rs = () => { const nm = $("#rn").value.trim(); $("#rc").textContent = n; $("#sg").textContent = nm || T(["your name", "آپ کا نام"]); const sg = $("#sg"), cl = $(".cl"); let fs = 46; sg.style.fontSize = fs + "px"; while (sg.offsetWidth > cl.clientWidth - 36 && fs > 16) sg.style.fontSize = --fs + "px"; $("#sm").textContent = T([`and ${n - 1} more, for Zoya & Ayaan`, `اور ${n - 1} مزید، زویا اور ایان کے لیے`]); if (n == 1) $("#sm").textContent = T(["for Zoya & Ayaan", "زویا اور ایان کے لیے"]); $("#ry").href = K.wa(`Adaab! ${nm} here. ${n} of us will be at the nikah of Zoya & Ayaan.`); $("#rno").href = K.wa(`Adaab! ${nm} here. We cannot come, but we send our duas to Zoya & Ayaan.`); };
  $("#rn").value = K.guest; $("#rn").oninput = rs; $("#rm").onclick = () => { n = Math.max(1, n - 1); rs(); }; $("#rp").onclick = () => { n = Math.min(12, n + 1); rs(); K.X(); pl(880); }; ["ry", "rno"].forEach(i => $("#" + i).addEventListener("click", e => { if (!$("#rn").value.trim()) { e.preventDefault(); $("#rn").focus(); } })); rs();
  $("#again").onclick = () => { K.q.delete("open"); location.search = K.q; };
})();
