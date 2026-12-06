(() => {
  /* every word a client can change: [English, Gujarati] */
  const C = {
    baby: ["VIHAAN", "વિહાન"], meaning: ["Vihaan: the first light of morning.", "વિહાન એટલે પરોઢનું પહેલું અજવાળું."],
    rhyme: ["Oli joli pipal paan, Foi ae padyu Vihaan naam", "ઓળી ઝોળી પીપળ પાન, ફઈએ પાડ્યું વિહાન નામ"],
    par: ["Riya and Nirav", "રિયા અને નિરવ"], when: "2027-03-14T10:30:00+05:30", date: ["Sunday, 14 March 2027", "રવિવાર, ૧૪ માર્ચ ૨૦૨૭"], city: ["Ahmedabad", "અમદાવાદ"],
    ev: [
      { n: ["Naming ceremony", "નામકરણ વિધિ"], d: ["Sunday, 14 March", "રવિવાર, ૧૪ માર્ચ"], t: ["10:30 AM", "સવારે ૧૦:૩૦"], v: ["Our home, Satellite", "અમારું ઘર, સેટેલાઇટ"], p: ["Foi whispers the name, and we all sing the rhyme.", "ફઈ કાનમાં નામ કહેશે, અને આપણે સૌ ગીત ગાઈશું."], s: "20270314T103000", e: "20270314T120000" },
      { n: ["Lunch", "ભોજન"], d: ["Sunday, 14 March", "રવિવાર, ૧૪ માર્ચ"], t: ["12:30 PM", "બપોરે ૧૨:૩૦"], v: ["Party plot, Thaltej", "પાર્ટી પ્લોટ, થલતેજ"], p: ["Shrikhand, puri, and a nap after.", "શ્રીખંડ, પૂરી, અને પછી આરામ."], s: "20270314T123000", e: "20270314T150000" }],
    J_: {"bless": ["॥ શ્રી ગણેશાય નમઃ ॥", ["With the blessings of our elders", "વડીલોના આશીર્વાદથી"]], "letter": {"h": ["A letter from Foi", "ફઈનો કાગળ"], "to": ["For you and family", "આપ સહપરિવાર માટે"], "act": ["Tap to open the letter", "કાગળ ખોલવા અડકો"], "seal": "★", "dear": ["dear ones", "સ્વજનો"], "paras": [["Dear {guest},", "વહાલા {guest},"], ["In our family the Foi chooses the name. I have kept it a secret for three months, and it has been very hard!", "અમારા ઘરમાં નામ ફઈ પાડે. ત્રણ મહિનાથી નામ છુપાવીને બેઠી છું, બહુ અઘરું હતું!"], ["Come and hear it by the cradle, with the whole family singing Oli Joli.", "આવો, પારણા પાસે આખો પરિવાર ‘ઓળી ઝોળી’ ગાશે, ને નામ તમે પણ સાંભળશો."], ["Bring your blessings. The pendas are on me.", "આશીર્વાદ લઈને આવજો. પેંડા મારા તરફથી."]], "sign": ["Your Foi, Mittal", "તમારી ફઈ, મિત્તલ"], "done": ["The pendas are ready!", "પેંડા તૈયાર છે!"]}, "kids": {"h": ["A request from the little ones", "નાનકડાંની વિનંતી"], "line": ["“Come and meet our little brother. He sleeps a lot, but he is very cute!”", "“અમારા નાનકડા ભાઈને મળવા જલૂલ આવજો. એ બહુ ઊંઘે છે, પણ બહુ ક્યૂટ છે!”"], "by": ["Dhruvi & Kavya", "ધ્રુવી અને કાવ્યા"]}, "album": [["assets/baby.webp", ["Our little one", "અમારો નાનકડો"]], ["assets/cradle.webp", ["The cradle from Dada’s childhood", "દાદાના બાળપણનું પારણું"]], ["assets/book.webp", ["The storybook of his name", "એના નામની વાર્તાની ચોપડી"]]], "famh": ["Awaiting you", "દર્શનાભિલાષી"], "fam": [[["Vihaan’s family", "વિહાનનો પરિવાર"], [["Hansaben & Mukeshbhai Patel", "હંસાબેન તથા મુકેશભાઈ પટેલ"], ["Riya & Nirav Patel", "રિયા તથા નિરવ પટેલ"], ["Foi Mittal & Fuva Ankit Shah", "ફઈ મિત્તલ તથા ફુવા અંકિત શાહ"]]], [["Mosal, his mother’s family", "મોસાળ"], [["Kokilaben & Rameshbhai Desai", "કોકિલાબેન તથા રમેશભાઈ દેસાઈ"], ["Mama Jay & Mami Disha Desai", "મામા જય તથા મામી દિશા દેસાઈ"]]]], "wish": ["A blessing for Vihaan (optional)", "વિહાન માટે આશીર્વાદ (ઇચ્છા હોય તો)"], "hosts": [["With love from the grandparents", "દાદા-દાદી તથા નાના-નાનીના સ્નેહભર્યા આમંત્રણ સાથે"], ["Dada-Dadi: Hansaben & Mukeshbhai Patel", "દાદા-દાદી: હંસાબેન તથા મુકેશભાઈ પટેલ"], ["Nana-Nani: Kokilaben & Rameshbhai Desai", "નાના-નાની: કોકિલાબેન તથા રમેશભાઈ દેસાઈ"]]},
    mine: [["Your baby’s name, date and venue", "તમારા બાળકનું નામ, તારીખ અને સ્થળ"], ["Your baby in paper-cut, from a photo", "ફોટા પરથી પેપર-કટ શૈલીમાં તમારું બાળક"], ["The naming rhyme in your family’s words", "તમારા પરિવારના શબ્દોમાં નામકરણનું ગીત"], ["A lullaby with the baby’s name", "બાળકના નામ સાથે હાલરડું"], ["Gujarati, English, or both", "ગુજરાતી, અંગ્રેજી, અથવા બંને"], ["A private link with each guest’s name", "દરેક મહેમાનના નામ સાથે અલગ લિંક"]]
  };
  const K = P10({ lang: "gu", langName: "ગુજરાતી", ask: "Hello, I saw the cradle naming ceremony invite and want one for our baby.", mineT: "આ આમંત્રણ તમારું બનાવો", mineP: "અહીં બધું નમૂનો છે. તમારા આમંત્રણમાં અમે બદલીશું:", mineB: "WhatsApp પર લખો" }), { $, $$, T, esc, hand, wait, tone, noise } = K, J = P10J(K);
  const G = K.guest || T(["you and family", "આપ સહપરિવાર"]);
  document.title = T(["A name for our little one", "અમારા નાનકડાનું નામકરણ"]);
  const star = `<svg viewBox="0 0 40 40"><path d="M20 3l5 11 12 1.5-9 8 2.6 12L20 29.5 9.4 35.5 12 23.5l-9-8L15 14z" fill="#f6d77a" stroke="#c9952e" stroke-width="2" stroke-linejoin="round"/></svg>`;
  const parts = s => window.Intl && Intl.Segmenter ? [...new Intl.Segmenter(undefined, { granularity: "grapheme" }).segment(s)].map(x => x.segment) : [...s];
  $("#app").innerHTML = `${K.ui}
<div id="gate"><div class="bk"><img src="assets/book.webp" alt="An open storybook with a paper-cut cradle, moon and peacocks"><div class="cv"><div class="fr"><i class="mn"></i><span>${T(["A little story for", "એક નાની વાર્તા"])}</span><b>${esc(G)}</b><small>${T(["", "માટે"])}</small></div><div class="bkd"></div></div></div>${hand("left:calc(50% - 20px);top:calc(50% + 125px)")}<p class="say">${T(["Open the book", "પુસ્તક ખોલો"])}</p></div>
<section id="hero"><div class="stars"></div><p class="rv">${T(C.par)}</p><p class="rv sub">${T(["invite you to the naming ceremony of their little boy", "આપને તેમના દીકરાના નામકરણ પ્રસંગે આમંત્રણ પાઠવે છે"])}</p><img class="by" src="assets/baby.webp" alt="A sleeping baby in a peach quilt, made as paper-cut"><h1 class="rv">${T(["What will Foi name him?", "ફઈ શું નામ પાડશે?"])}</h1><div class="dt rv"><b>${T(C.date)}</b><span>${T(C.city)}</span></div></section>
<section id="fam1">${J.bless(C.J_.bless[0], C.J_.bless[1])}<div class="jpar rv"><p>${T(C.J_.hosts[0])}</p><i></i><p><b>${T(C.J_.hosts[1])}</b></p><p><b>${T(C.J_.hosts[2])}</b></p></div></section>
<section id="cradle"><div class="sky"><i class="moon"></i><div class="stars"></div></div><button id="pal" aria-label="${T(["Rock the cradle", "પારણું ઝુલાવો"])}"><img src="assets/cradle.webp" alt="A paper-cut wooden cradle hanging on ropes"></button>${hand("left:calc(50% - 20px);top:calc(var(--col) * .56)")}<h2>${T(["Rock the cradle", "પારણું ઝુલાવો"])}</h2><p class="nt">${T(["At the naming, the baby’s Foi gives the name.", "નામકરણમાં બાળકનું નામ ફઈ પાડે છે."])}</p><div class="nm" aria-live="polite"></div><div class="rh"><p class="ry">${T(C.rhyme)}</p><p>${T(C.meaning)}</p></div></section>
<section id="day"><h2 class="rv">${T(["The day", "પ્રસંગ"])}</h2>${C.ev.map(e => `<article class="rv"><h3>${T(e.n)}</h3><p class="w">${T(e.d)}, ${T(e.t)}</p><p>${T(e.v)}</p><p class="q">${T(e.p)}</p><div class="r"><a class="btn" target="_blank" rel="noopener" href="${K.map(e.v[0] + ", Ahmedabad")}">${T(["Map", "નકશો"])}</a><a class="btn" target="_blank" rel="noopener" href="${K.cal(e.n[0] + " - Vihaan", e.s, e.e, e.v[0] + ", Ahmedabad")}">${T(["Save the date", "તારીખ સાચવો"])}</a></div></article>`).join("")}<p class="cnt rv"><b>${K.days(C.when)}</b>${T(["days to go", "દિવસ બાકી"])}</p></section>
${J.letter(C.J_.letter)}
${J.kids(C.J_.kids)}
${J.album({ h: ["Our moments", "અમારી યાદો"], p: ["Tap to turn the photos", "ફોટો ફેરવવા અડકો"], items: C.J_.album })}
${J.family({ h: C.J_.famh, groups: C.J_.fam })}
<section id="rsvp"><h2 class="rv">${T(["One star for each of you", "દરેક માટે એક તારો"])}</h2><p class="rv">${T(["Tell us how many are coming.", "કેટલા જણ આવો છો તે કહો."])}</p><div class="st"></div><div class="stp"><button id="rm" aria-label="Fewer">−</button><b id="rc"></b><button id="rp" aria-label="More">+</button></div><label>${T(["Your name", "તમારું નામ"])}<input id="rn" maxlength="40" autocomplete="name"></label>${J.wish(C.J_.wish)}<div class="r c"><a class="btn" id="ry" target="_blank" rel="noopener">${T(["We are coming", "અમે આવીએ છીએ"])}</a><a class="btn o" id="rno" target="_blank" rel="noopener">${T(["Cannot come, sending blessings", "નહીં આવી શકીએ, આશીર્વાદ મોકલીએ છીએ"])}</a></div></section>
<section id="bye"><img src="assets/book.webp" alt="" loading="lazy"><div class="t"><h2 class="rv">${T(["Come and bless him", "આશીર્વાદ આપવા જરૂર આવજો"])}</h2><button class="btn" id="again">${T(["Read the story again", "વાર્તા ફરી વાંચો"])}</button></div></section>` + K.mine(C.mine);
  K.start(); J.song("assets/palna-song.mp3"); J.wire({ fall: ["#f6d77a", "#f2a27f", "#fff3dc"], onFlip: () => tone(660, { d: .12, v: .07, type: "triangle" }) });
  /* stars */
  $$(".stars").forEach(s => s.innerHTML = [...Array(26)].map(() => `<i style="left:${Math.random() * 100}%;top:${Math.random() * 100}%;animation-delay:${(Math.random() * 3).toFixed(2)}s;scale:${(.5 + Math.random() * .8).toFixed(2)}"></i>`).join(""));
  /* sounds: a music box lullaby */
  const mb = (f, w = 0, v = .07) => { tone(f, { w, d: 1.3, v, a: .003 }); tone(f * 3, { w, d: .4, v: v * .25, a: .002 }); };
  const lull = [[659, 0], [784, .3], [880, .6], [784, 1.05], [659, 1.35], [587, 1.65], [659, 2.1]];
  /* 1 the book */
  const gate = $("#gate"); let op = 0;
  const leave = () => { J.play(); gate.remove(); document.body.classList.remove("closed"); document.body.classList.add("in"); K.peek($("#hero")); };
  async function open() { if (op) return; op = 1; K.X(); $(".hand", gate)?.remove(); noise(.5, { v: .06, f: 1600 }); gate.classList.add("op"); lull.forEach(([f, w]) => mb(f, w + .4)); await wait(1500); $(".say", gate).textContent = T(["Come in. The story begins.", "આવો, વાર્તા શરૂ થાય છે."]); await wait(1300); gate.classList.add("zm"); await wait(1100); leave(); }
  gate.onclick = open; if (K.begun()) leave();
  /* 2 the cradle: one touch rocks it, the letters fall from the moon */
  const pal = $("#pal"), nm = $(".nm"), cr = $("#cradle"); let done = 0;
  pal.onclick = async () => {
    K.X(); $("#cradle .hand")?.remove();
    if (!K.calm) pal.animate([0, 7, -6, 5, -4, 3, -2, 1, 0].map(a => ({ transform: `rotate(${a}deg)` })), { duration: 3600, easing: "ease-in-out" });
    lull.forEach(([f, w]) => mb(f * .75, w, .05));
    if (done) return; done = 1;
    const L = parts(T(C.baby)), mr = $(".moon").getBoundingClientRect(), base = cr.getBoundingClientRect();
    nm.innerHTML = L.map(c => `<b>${c}</b>`).join(""); const bs = $$("b", nm);
    for (let i = 0; i < bs.length; i++) {
      const b = bs[i], r = b.getBoundingClientRect(); b.style.opacity = 1;
      b.animate([{ transform: `translate(${mr.left + mr.width / 2 - r.left - r.width / 2}px,${mr.top + mr.height / 2 - r.top - r.height / 2}px) scale(.3) rotate(-40deg)`, opacity: 0 }, { opacity: 1, offset: .2 }, { transform: "translate(0,8px) rotate(6deg)", offset: .8 }, { transform: "none", opacity: 1 }], { duration: K.calm ? 1 : 1100, easing: "cubic-bezier(.3,.1,.4,1)" });
      mb([784, 880, 988, 1047, 1175, 1319][i % 6], .9, .06); await wait(K.calm ? 0 : 430);
    }
    await wait(700); cr.classList.add("named"); navigator.vibrate && navigator.vibrate([15, 40, 15]);
  };
  /* 3 stars */
  let n = 2; const rs = () => { $("#rc").textContent = n; $(".st").innerHTML = star.repeat(n); const v = $("#rn").value.trim(); $("#ry").href = K.wa(`Jai Shri Krishna! ${v} here. ${n} of us are coming to bless Vihaan.` + J.wishText("Our blessing: ")); $("#rno").href = K.wa(`Jai Shri Krishna! ${v} here. We cannot come, but we send our blessings to Vihaan.` + J.wishText("Our blessing: ")); };
  $("#rn").value = K.guest; $("#rm").onclick = () => { n = Math.max(1, n - 1); rs(); }; $("#rp").onclick = () => { n = Math.min(12, n + 1); rs(); K.X(); mb(1319); }; $("#rn").oninput = rs; $(".jwish").oninput = rs; ["ry", "rno"].forEach(i => $("#" + i).addEventListener("click", e => { if (!$("#rn").value.trim()) { e.preventDefault(); $("#rn").focus(); } })); rs();
  $("#again").onclick = () => { K.q.delete("open"); location.search = K.q; };
})();
