/* Portfolio Ten journey kit (6 Dec 2026): the parts a real local invite has, shared by all seven.
   Each invite styles them with its own colours (--j* variables) and keeps its own art and main action. */
window.P10J = (K) => {
  const { $, $$, T, esc, calm } = K;
  /* the song: starts on the guest's first tap, follows the mute button, pauses when the phone hides the page */
  let au = null, wantSong = false;
  const song = src => {
    au = window.__p10song = new Audio(src); au.loop = true; au.preload = "auto"; au.volume = 0;
    const fade = to => { const st = au.volume, t0 = performance.now(); const f = n => { const k = Math.min(1, (n - t0) / 1600); au.volume = Math.min(1, Math.max(0, st + (to - st) * k)); if (k < 1) requestAnimationFrame(f); }; requestAnimationFrame(f); };
    /* phones (iPhone most of all) allow sound only from a tap: unlock the song silently on the first tap, then bring it in */
    let primed = false;
    document.addEventListener("pointerdown", () => { if (primed || wantSong) return; primed = true; au.muted = true; au.play().catch(() => { primed = false; }); }, { capture: true, once: true });
    J.play = () => { const first = !wantSong; wantSong = true; if (!K.sound()) return; if (first) au.currentTime = 0; au.muted = false; au.play().then(() => fade(.55)).catch(() => {}); };
    document.addEventListener("visibilitychange", () => { if (!au || !wantSong) return; document.hidden ? au.pause() : K.sound() && au.play().catch(() => {}); });
    const m = $("#mute"); if (m) m.addEventListener("click", () => { if (!wantSong) return; setTimeout(() => K.sound() ? (au.muted = false, au.play()).then(() => fade(.55)).catch(() => {}) : au.pause(), 0); });
    /* after a language switch the page opens straight away: start on the first tap anywhere */
    if (K.begun()) document.addEventListener("pointerdown", () => J.play(), { once: true });
  };
  let dear = ["dear ones", "dear ones"];
  const fill = s => String(s).replace("{guest}", esc(K.guest || T(dear)));
  const bless = (mark, l1, l2) => `<div class="jbless rv">${mark ? `<b class="jmark">${mark}</b>` : ""}<p>${T(l1)}</p>${l2 ? `<p class="s">${T(l2)}</p>` : ""}</div>`;
  const parents = (a, b) => `<div class="jpar rv"><p>${T(a)}</p><i></i><p>${T(b)}</p></div>`;
  const count = (h, when, lab, line) => `<section class="jcount"><h2 class="rv">${T(h)}</h2>${line ? `<p class="rv jline">${T(line)}</p>` : ""}<div class="jcd rv" data-when="${when}">${lab.map(l => `<div><b>0</b><span>${T(l)}</span></div>`).join("")}</div></section>`;
  const letter = o => { if (o.dear) dear = o.dear; return `<section class="jletter" id="jl"><h2 class="rv">${T(o.h)}</h2><button class="jenv rv" aria-expanded="false" aria-label="${esc(T(o.act))}"><span class="seal">${o.seal || ""}</span><span class="to">${T(o.to)}</span><span class="act">${T(o.act)}</span></button><div class="jpage">${o.paras.map(p => `<p>${fill(T(p))}</p>`).join("")}<p class="jsign">${T(o.sign)}</p><p class="done">${T(o.done)}</p></div></section>`; };
  const kids = o => `<section class="jkids"><h2 class="rv">${T(o.h)}</h2><blockquote class="rv">${T(o.line)}</blockquote><p class="rv by">${T(o.by)}</p></section>`;
  const album = o => `<section class="jalbum"><h2 class="rv">${T(o.h)}</h2><p class="rv">${T(o.p)}</p><button class="jstack rv" aria-label="${esc(T(o.p))}">${o.items.map((it, i) => `<figure style="--r:${[-4, 3, -2, 5, -3][i % 5]}deg;z-index:${o.items.length - i}"><img src="${it[0]}" alt="${esc(T(it[1]))}" loading="lazy" style="object-position:${it[2] || "50% 50%"}"><figcaption>${T(it[1])}</figcaption></figure>`).join("")}</button></section>`;
  const family = o => `<section class="jfam"><h2 class="rv">${T(o.h)}</h2>${o.groups.map(g => `<div class="rv"><h3>${T(g[0])}</h3>${g[1].map(n => `<p>${T(n)}</p>`).join("")}</div>`).join("")}</section>`;
  const wish = lab => `<label>${T(lab)}<input class="jwish" maxlength="120"></label>`;
  const wishText = pre => { const w = ($(".jwish") || {}).value; return w && w.trim() ? `\n${pre}${w.trim()}` : ""; };
  /* wire the parts that move */
  const wire = (o = {}) => {
    const cd = $(".jcd"); if (cd) { const t = new Date(cd.dataset.when), d = o.digits; const loc = n => d ? String(n).replace(/\d/g, x => d[x]) : n; const up = () => { let s = Math.max(0, (t - Date.now()) / 1000); const v = [Math.floor(s / 86400), Math.floor(s % 86400 / 3600), Math.floor(s % 3600 / 60)]; $$("b", cd).forEach((b, i) => b.textContent = loc(v[i])); }; up(); setInterval(up, 30000); }
    const env = $(".jenv"); if (env) env.onclick = () => {
      if (env.classList.contains("open")) return; env.classList.add("open"); env.setAttribute("aria-expanded", "true"); $("#jl").classList.add("open"); K.X(); o.onLetter && o.onLetter();
      const sec = $("#jl"); for (let i = 0; i < 22 && !calm; i++) { const f = document.createElement("i"); f.className = "jfall"; f.style.left = 8 + Math.random() * 84 + "%"; f.style.background = (o.fall || ["#f5a623", "#e2195d", "#fff"])[i % (o.fall || [1, 2, 3]).length]; sec.append(f); f.animate([{ transform: "translateY(-20px) rotate(0)", opacity: 1 }, { transform: `translate(${(Math.random() - .5) * 90}px,${sec.clientHeight * .8}px) rotate(${300 + Math.random() * 300}deg)`, opacity: 0 }], { duration: 2200 + Math.random() * 1200, delay: Math.random() * 400, easing: "cubic-bezier(.3,.1,.5,1)" }).onfinish = () => f.remove(); }
    };
    const st = $(".jstack"); if (st) st.onclick = () => { const f = $$("figure", st); const top = f.reduce((a, b) => +a.style.zIndex > +b.style.zIndex ? a : b); K.X(); o.onFlip && o.onFlip(); top.animate([{ transform: `rotate(var(--r))` }, { transform: "translate(70%,-14%) rotate(18deg)", offset: .45 }, { transform: "rotate(var(--r))" }], { duration: calm ? 1 : 700, easing: "ease-in-out" }); setTimeout(() => { f.forEach(x => x.style.zIndex = +x.style.zIndex + 1); top.style.zIndex = 1; }, calm ? 0 : 320); };
  };
  const J = { song, play: () => {}, bless, parents, count, letter, kids, album, family, wish, wishText, wire };
  return J;
};
