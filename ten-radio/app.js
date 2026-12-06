(() => {
  /* every word a client can change: [English, Hindi] */
  const C = {
    a: ["Sushila", "सुशीला"], b: ["Ramesh", "रमेश"], when: "2027-04-24T10:00:00+05:30", date: ["Saturday, 24 April 2027", "शनिवार, 24 अप्रैल 2027"], city: ["Ahmedabad", "अहमदाबाद"],
    yr: [
      { y: 1977, h: ["The wedding", "शादी"], p: ["He was told not to smile in the photo. He lasted four seconds.", "फ़ोटो में मुस्कुराना मना था। वे चार सेकंड ही रुक पाए।"] },
      { y: 1984, h: ["The scooter", "स्कूटर"], p: ["Saved for two years. She held the petrol money, so she chose the road.", "दो साल बचत की। पेट्रोल के पैसे उनके पास थे, तो रास्ता भी उन्होंने चुना।"] },
      { y: 1996, h: ["School shoes", "स्कूल के जूते"], p: ["Two children, four shoes, one bathroom. Nobody was ever late.", "दो बच्चे, चार जूते, एक गुसलख़ाना। फिर भी कभी देर नहीं हुई।"] },
      { y: 2024, h: ["The little boss", "छोटा मालिक"], p: ["Fifty rules of the house, all cancelled in one afternoon.", "घर के पचास नियम, एक ही दोपहर में रद्द।"] },
      { y: 2027, h: ["Today", "आज"], p: ["Same two people. Same swing. Still arguing over the volume.", "वही दो लोग, वही झूला। आवाज़ पर बहस अब भी जारी है।"] }],
    ev: [
      { t: ["10:00 AM", "सुबह 10:00"], n: ["Satyanarayan Katha", "सत्यनारायण कथा"], v: ["At home, Maninagar", "घर पर, मणिनगर"], s: "20270424T100000", e: "20270424T120000" },
      { t: ["12:30 PM", "दोपहर 12:30"], n: ["Lunch, sitting on the floor", "पंगत का भोजन"], v: ["At home, Maninagar", "घर पर, मणिनगर"], s: "20270424T123000", e: "20270424T143000" },
      { t: ["6:30 PM", "शाम 6:30"], n: ["They exchange garlands again", "फिर से वरमाला"], v: ["Rangoli Hall, Navrangpura", "रंगोली हॉल, नवरंगपुरा"], s: "20270424T183000", e: "20270424T193000" },
      { t: ["7:30 PM", "शाम 7:30"], n: ["Old songs and dinner", "पुराने गीत और भोजन"], v: ["Rangoli Hall, Navrangpura", "रंगोली हॉल, नवरंगपुरा"], s: "20270424T193000", e: "20270424T223000" }],
    letter: [["Dear Mummy and Papa,", "प्यारे मम्मी-पापा,"], ["You never said “I love you” in front of us. You peeled the orange and gave away the best half. Every day, for fifty years.", "आपने हमारे सामने कभी “प्यार” नहीं कहा। बस संतरा छीला और अच्छा वाला आधा दूसरे को दे दिया। हर दिन, पचास साल तक।"], ["We noticed.", "हमने देखा था।"], ["Hetal and Nikhil", "हेतल और निखिल"]],
    bless: ["॥ श्री गणेशाय नमः ॥", ["With the blessings of our elders", "बड़ों के आशीर्वाद से"]],
    hosts: [["Invited with love by their children", "उनके बच्चों की ओर से सप्रेम निमंत्रण"], ["Hetal & Viral Shah", "हेतल और विरल शाह"], ["Nikhil & Pooja Mehta", "निखिल और पूजा मेहता"]],
    kids: { h: ["A request from the grandchildren", "पोते-पोतियों की गुज़ारिश"], line: ["“Come to Dadu and Dadi’s golden wedding, for sure! There is cake AND jalebi!”", "“दादू-दादी की गोल्डन शादी में ज़रूर ज़रूर आना! केक भी है और जलेबी भी!”"], by: ["Aarav, Myra & little Kiaan", "आरव, मायरा और छोटा कियान"] },
    fam: [[["Their children", "उनके बच्चे"], [["Hetal & Viral Shah", "हेतल और विरल शाह"], ["Nikhil & Pooja Mehta", "निखिल और पूजा मेहता"]]], [["Their grandchildren", "उनके पोते-पोतियाँ"], [["Aarav, Myra & Kiaan", "आरव, मायरा और कियान"]]], [["Brothers and sisters", "भाई-बहन"], [["Kamla & Suresh Mehta", "कमला और सुरेश मेहता"], ["Usha & Dinesh Trivedi", "उषा और दिनेश त्रिवेदी"]]]],
    mine: ["Your parents’ names, dates and venues", "Their real photographs, cleaned and tinted", "Their years, their stories, their voices on the radio", "Their favourite song, sung with their names", "Hindi, Gujarati, Marathi or English", "A private link with each guest’s name"]
  };
  const K = P10({ lang: "hi", langName: "हिन्दी", ask: "Hello, I saw the golden anniversary radio invite and want one for our parents." }), { $, $$, T, esc, hand, wait, tone, noise } = K, J = P10J(K), G = K.guest || T(["listeners", "श्रोताओं"]);
  document.title = `${T(C.a)} & ${T(C.b)} · 50`;
  const POS = [8, 29, 50, 71, 92];
  const face = `<div class="face">${C.yr.map((e, i) => `<s style="left:${POS[i]}%"></s>`).join("")}<u></u></div>`;
  const set = id => `<div class="set" id="${id}"><img class="rad" src="assets/radio.webp" alt="An old brown radio on a shelf"><div class="glow"></div>${face}<div class="kb"><img src="assets/knob.webp" alt=""></div></div>`;
  $("#app").innerHTML = `${K.ui}
<div id="gate" role="button" tabindex="0" aria-label="Switch on the radio">${set("g1")}<div class="night"></div><div class="tx"><span>${T(["Namaskar,", "नमस्कार,"])}</span><b>${esc(G)}</b></div><div class="ask">${T(["Tap to switch the radio on", "रेडियो चालू करने के लिए छुएँ"])}</div>${hand("left:calc(80% - 14px);top:calc(100svh - var(--col)*.247 - 8px)")}</div>
<section id="hero"><p class="rv">${T(["This is the golden jubilee service.", "यह है स्वर्ण जयंती का प्रसारण।"])}</p><div class="fifty rv"><b>50</b><span>1977 – 2027</span></div><h1 class="rv">${T(C.a)}<em>${T(["and", "और"])}</em>${T(C.b)}</h1><p class="dt rv"><b>${T(C.date)}</b>${T(C.city)}</p></section>
<section id="fam1">${J.bless(C.bless[0], C.bless[1])}<div class="jpar rv"><p>${T(C.hosts[0])}</p><i></i><p><b>${T(C.hosts[1])}</b></p><p><b>${T(C.hosts[2])}</b></p></div></section>
<section id="tune"><h2>${T(["Turn the dial", "डायल घुमाइए"])}</h2><div class="ph"><canvas></canvas>${C.yr.map((e, i) => `<img src="assets/y${i}.webp" alt="${e.h[0]}">`).join("")}<div class="sn"></div></div><div class="cap" aria-live="polite"><b></b><h3></h3><p></p></div><div class="box"><div class="spk"></div><div class="win"><div class="sc">${C.yr.map((e, i) => `<s style="left:${POS[i]}%"><i>’${String(e.y).slice(2)}</i></s>`).join("")}<u class="nd"></u></div></div><button class="kn" aria-label="Next station"><img src="assets/knob.webp" alt=""></button>${hand("right:34px;bottom:6px")}</div><p class="hint">${T(["Slide along the glass, or tap the knob", "काँच पर उँगली चलाइए, या नॉब दबाइए"])}</p></section>
<section id="prog"><h2 class="rv">${T(["Today’s programme", "आज का कार्यक्रम"])}</h2><p class="rv">${T(C.date)}</p>${C.ev.map(e => `<article class="rv"><b>${T(e.t)}</b><div><h3>${T(e.n)}</h3><p>${T(e.v)}</p><a target="_blank" rel="noopener" href="${K.map(e.v[0] + ", Ahmedabad")}">${T(["Map", "नक्शा"])}</a><a target="_blank" rel="noopener" href="${K.cal(e.n[0] + " - Sushila & Ramesh, 50 years", e.s, e.e, e.v[0] + ", Ahmedabad")}">${T(["Save the date", "तारीख़ सहेजें"])}</a></div></article>`).join("")}</section>
${J.count(["The broadcast begins in", "प्रसारण शुरू होने में"], C.when, [["days", "दिन"], ["hours", "घंटे"], ["minutes", "मिनट"]], [C.date[0] + ", 10 AM", C.date[1] + ", सुबह 10 बजे"])}
<section id="ltr"><h2 class="rv">${T(["A letter has come", "एक चिट्ठी आई है"])}</h2><button id="inl" aria-expanded="false"><div class="fold"><div class="stampb"><svg viewBox="0 0 90 100"><path d="M4 4h82v92H4z" fill="#b5452f"/><rect x="10" y="10" width="70" height="80" fill="none" stroke="#fff1d6" stroke-width="2"/><g fill="none" stroke="#fff1d6" stroke-width="3"><path d="M45 74V38M45 56q-18-2-20-18 18 0 20 18zM45 48q16-4 18-18-16 2-18 18z"/><circle cx="45" cy="28" r="7"/></g></svg><svg class="pm" viewBox="0 0 120 120"><g fill="none" stroke="#2b2430" stroke-width="3" opacity=".6"><circle cx="60" cy="60" r="52"/><circle cx="60" cy="60" r="36"/><path d="M0 48h30M0 60h26M0 72h30"/></g><text x="60" y="67" text-anchor="middle" font-size="21" font-family="Laila" font-weight="700" fill="#2b2430" opacity=".7">1977</text></svg></div><p class="ad"><span>${T(["To", "सेवा में"])}</span>${T(["Mummy and Papa", "मम्मी और पापा"])}<br>${T(["The swing, the verandah", "झूला, बरामदा"])}</p><p class="op">${T(["Tap to open", "खोलने के लिए छुएँ"])}</p></div><div class="let">${C.letter.map((x, i) => `<p class="l${i}">${T(x)}</p>`).join("")}</div></button></section>
${J.kids(C.kids)}
${J.album({ h: ["Fifty years, five photos", "पचास साल, पाँच तस्वीरें"], p: ["Tap to turn the photos", "तस्वीर बदलने के लिए छुएँ"], items: C.yr.map((e, i) => ["assets/y" + i + ".webp", [e.y + ", " + e.h[0], e.y + ", " + e.h[1]], "50% 30%"]) })}
${J.family({ h: ["Awaiting you", "दर्शनाभिलाषी"], groups: C.fam })}
<section id="req"><h2 class="rv">${T(["Farmaish", "आपकी फ़रमाइश"])}</h2><p class="rv">${T(["Which old song should we play for them?", "उनके लिए कौन-सा पुराना गीत बजाएँ?"])}</p><div class="card"><label>${T(["The song", "गीत"])}<input id="rw" maxlength="70"></label><label>${T(["Requested by", "फ़रमाइश भेजने वाले"])}<input id="rn" maxlength="40" autocomplete="name"></label><label>${T(["How many are coming?", "कितने लोग आएँगे?"])}</label><div class="stp"><button id="rm" aria-label="Fewer">−</button><b id="rc"></b><button id="rp" aria-label="More">+</button></div><a class="btn" id="ry" target="_blank" rel="noopener">${T(["Send it, we are coming", "भेजिए, हम आ रहे हैं"])}</a><a class="btn o" id="rno" target="_blank" rel="noopener">${T(["Blessings from far away", "दूर से शुभकामनाएँ"])}</a></div></section>
<section id="bye"><img src="assets/y4.webp" alt="The couple today, laughing on their swing" loading="lazy"><div class="t"><h2 class="rv">${T(["Stay tuned", "सुनते रहिए"])}</h2><p class="rv"><b>${K.days(C.when)}</b> ${T(["days until we are on air", "दिन बाद फिर मिलते हैं"])}</p><button class="btn" id="again">${T(["Listen again", "फिर सुनिए"])}</button></div></section>` + K.mine(C.mine);
  K.start(); J.song("assets/radio-song.mp3"); J.wire({ fall: ["#f0a93c", "#9c3526", "#f6ead2"], onFlip: () => tone(523, { d: .12, v: .07, type: "triangle" }) });
  const static_ = (d = .3, v = .12) => { noise(d, { v, f: 1600, Q: .4 }); tone(900 + Math.random() * 900, { d: d * .8, v: .02, to: 500 }); };
  /* a slow old-radio phrase, one per station, through a small speaker */
  const M = [[392, 440, 523, 587, 523, 440, 392], [523, 587, 659, 587, 523, 659, 784], [392, 392, 440, 392, 523, 494], [659, 587, 523, 587, 659, 523], [392, 523, 587, 659, 784, 659, 587, 523]];
  let tmr = []; const hush = () => { tmr.forEach(clearTimeout); tmr = []; };
  const play = k => { hush(); M[k].forEach((f, i) => tmr.push(setTimeout(() => { tone(f, { d: .75, v: .11, type: "triangle", lp: 1700, a: .03 }); tone(f * 1.004, { d: .7, v: .05, type: "sawtooth", lp: 1300, a: .06 }); if (i % 2 == 0) tone(f / 4, { d: .35, v: .16, a: .01 }); noise(.4, { v: .012, f: 2500, Q: .5 }); }, i * 330))); };
  /* 1 switch on */
  const gate = $("#gate"); let op = 0;
  const leave = () => { J.play(); gate.remove(); document.body.classList.remove("closed"); document.body.classList.add("in"); K.peek($("#hero")); };
  async function open() { if (op) return; op = 1; K.X(); tone(140, { d: .06, v: .4, type: "square", lp: 600 }); gate.classList.add("on"); navigator.vibrate && navigator.vibrate(20); await wait(450); static_(1.3, .16); await wait(1200); play(4); await wait(1900); gate.classList.add("gone"); document.body.classList.add("in"); await wait(1000); leave(); }
  gate.onclick = open; gate.onkeydown = e => { if (e.key == "Enter" || e.key == " ") open(); }; if (K.begun()) leave();
  /* 2 tune: the needle picks a year, in between there is only noise */
  const tn = $("#tune"), win = $(".win", tn), nd = $(".nd", tn), kn = $(".kn img", tn), im = $$(".ph img", tn), sn = $(".ph", tn), cv = $(".ph canvas", tn), cx = cv.getContext("2d"); cv.width = 90; cv.height = 120;
  let x = POS[0], cur = -1, raf = 0, last = 0;
  const grain = t => { const d = cx.createImageData(90, 120); for (let i = 0; i < d.data.length; i += 4) { const v = 90 + Math.random() * 130; d.data[i] = v; d.data[i + 1] = v * .86; d.data[i + 2] = v * .66; d.data[i + 3] = 255; } cx.putImageData(d, 0, 0); }; grain();
  function put(nx, snap) {
    x = Math.max(3, Math.min(97, nx)); let k = 0; POS.forEach((p, i) => { if (Math.abs(p - x) < Math.abs(POS[k] - x)) k = i; }); const off = Math.abs(POS[k] - x), clear = Math.max(0, 1 - Math.max(0, off - 2) / 7);
    nd.style.left = x + "%"; kn.style.rotate = x * 5 + "deg";
    im.forEach((m, i) => { m.style.opacity = i == k ? clear : 0; m.style.filter = `blur(${(1 - clear) * 7}px)`; m.style.transform = `translateX(${(Math.random() - .5) * (1 - clear) * 22}px)`; });
    if (clear < .98) { grain(); if (K.ctx() && performance.now() - last > 90) { last = performance.now(); static_(.14, .09); } }
    const on = clear > .55 ? k : -1;
    if (on != cur) { cur = on; const cap = $(".cap", tn); cap.classList.toggle("off", on < 0); if (on < 0) hush(); else { const e = C.yr[on]; $("b", cap).textContent = e.y; $("h3", cap).textContent = T(e.h); $("p", cap).textContent = T(e.p); if (K.ctx()) play(on); } }
  }
  const glide = to => { cancelAnimationFrame(raf); const a = x, t0 = performance.now(), D = Math.min(900, 220 + Math.abs(to - a) * 22); (function f(t) { const u = Math.min(1, (t - t0) / D), z = u < .5 ? 2 * u * u : 1 - (2 - 2 * u) ** 2 / 2; put(a + (to - a) * Math.max(0, z)); if (u < 1) raf = requestAnimationFrame(f); })(t0); };
  const near = v => POS.reduce((a, b) => Math.abs(b - v) < Math.abs(a - v) ? b : a), nohand = () => { const h = $("#tune .hand"); h && h.remove(); };
  let dn = 0; const at = e => { const r = $(".sc", win).getBoundingClientRect(); return (e.clientX - r.left) / r.width * 100; };
  win.addEventListener("pointerdown", e => { K.X(); dn = 1; nohand(); cancelAnimationFrame(raf); win.setPointerCapture(e.pointerId); glide(at(e)); });
  win.addEventListener("pointermove", e => { if (dn) { cancelAnimationFrame(raf); put(at(e)); } });
  ["pointerup", "pointercancel"].forEach(n => win.addEventListener(n, e => { if (dn) { dn = 0; glide(near(n == "pointerup" ? at(e) : x)); } }));
  $(".kn", tn).onclick = () => { K.X(); nohand(); tone(220, { d: .04, v: .2, type: "square", lp: 900 }); glide(POS[(POS.indexOf(near(x)) + 1) % 5]); };
  put(POS[0]);
  new IntersectionObserver(es => { if (!es[es.length - 1].isIntersecting) hush(); }).observe(tn);
  /* 3 letter */
  $("#inl").onclick = () => { K.X(); const o = $("#inl").classList.toggle("on"); $("#inl").setAttribute("aria-expanded", o); noise(.25, { v: .12, f: 2600, Q: .6 }); };
  /* 4 farmaish */
  let n = 2; const rs = () => { $("#rc").textContent = n; const w = $("#rw").value.trim(), nm = $("#rn").value.trim(); $("#ry").href = K.wa(`Namaskar! ${nm} here. ${n} of us are coming for the golden anniversary of Sushila & Ramesh.${w ? "\nOur farmaish: " + w : ""}`); $("#rno").href = K.wa(`Namaskar! ${nm} here. We cannot come, but we send our love to Sushila & Ramesh on 50 years.${w ? "\nOur farmaish: " + w : ""}`); };
  $("#rn").value = K.guest; ["rn", "rw"].forEach(i => $("#" + i).oninput = rs); $("#rm").onclick = () => { n = Math.max(1, n - 1); rs(); }; $("#rp").onclick = () => { n = Math.min(12, n + 1); rs(); }; ["ry", "rno"].forEach(i => $("#" + i).addEventListener("click", e => { if (!$("#rn").value.trim()) { e.preventDefault(); $("#rn").focus(); } })); rs();
  $("#again").onclick = () => { K.q.delete("open"); location.search = K.q; };
})();
