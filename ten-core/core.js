/* Portfolio Ten: the small parts every invite shares. Each page keeps its own look and its own main action. */
window.P10 = cfg => {
  const q = new URLSearchParams(location.search), $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const esc = s => String(s).replace(/[&<>"']/g, c => "&#" + c.charCodeAt(0) + ";"), wait = ms => new Promise(r => setTimeout(r, ms));
  const calm = matchMedia("(prefers-reduced-motion: reduce)").matches, guest = (q.get("to") || "").trim().slice(0, 40);
  const L = cfg.lang && q.get("lang") !== "en" ? 1 : 0, T = a => Array.isArray(a) ? a[L] ?? a[0] : a;
  history.scrollRestoration = "manual"; scrollTo(0, 0); document.documentElement.lang = L ? cfg.lang : "en"; document.documentElement.classList.toggle("loc", !!L);
  const phone = "919408877393", wa = s => `https://wa.me/${phone}?text=${encodeURIComponent(s)}`;
  const map = v => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(v)}`;
  const cal = (n, s, e, v) => `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent(n)}&dates=${s}/${e}&ctz=Asia/Kolkata&location=${encodeURIComponent(v)}`;
  const hand = (st = "") => `<div class="hand" style="${st}" aria-hidden="true"><svg viewBox="0 0 48 48"><path d="M20 23V9.5a3 3 0 0 1 6 0V20l8.4 1.7a4.6 4.6 0 0 1 3.6 5.3l-1.3 8a6.5 6.5 0 0 1-6.4 5.5h-8.4a6.5 6.5 0 0 1-5-2.4L10.6 31a3 3 0 0 1 4.4-4.1L20 31z"/></svg></div>`;
  const ui = `<button id="mute" aria-label="Sound on or off"><svg viewBox="0 0 24 24"><path d="M4 9.5v5h3.5L12 18.5v-13L7.5 9.5z" fill="currentColor"/><path class="w" d="M15.5 9a4 4 0 0 1 0 6M18 6.5a8 8 0 0 1 0 11"/></svg></button>` + (cfg.lang ? `<button id="lng">${L ? "English" : cfg.langName}</button>` : "");
  const mine = list => `<section id="mine"><h2>${T(["Make this invite yours", cfg.mineT || "Make this invite yours"])}</h2><p>${T(["Everything here is a sample. In yours we change:", cfg.mineP || "Everything here is a sample. In yours we change:"])}</p><ul>${list.map(x => `<li>${T(x)}</li>`).join("")}</ul><a class="btn" target="_blank" rel="noopener" href="${wa(cfg.ask)}">${T(["Message us on WhatsApp", cfg.mineB || "Message us on WhatsApp"])}</a><p class="cr"><b>Made by Chaitanya</b>HariKrishna AI Studios<br><a href="tel:+${phone}">+91 94088 77393</a><small>Pictures made with AI, finished by hand. The couple is invented.</small></p></section>`;
  /* sound, all made in code */
  let ac, out, on = true;
  const X = () => { if (!ac) { ac = new (window.AudioContext || webkitAudioContext)(); out = ac.createGain(); out.gain.value = .6; const c = ac.createDynamicsCompressor(); out.connect(c); c.connect(ac.destination); } if (ac.state == "suspended") ac.resume(); return ac; };
  const tone = (f, { w = 0, d = .3, v = .12, type = "sine", lp = 0, a = .01, to = 0, dest } = {}) => { if (!on) return; const c = X(), t = c.currentTime + w, o = c.createOscillator(), g = c.createGain(); o.type = type; o.frequency.setValueAtTime(f, t); if (to) o.frequency.exponentialRampToValueAtTime(to, t + d); g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(v, t + a); g.gain.exponentialRampToValueAtTime(.0001, t + d); let n = o; if (lp) { const l = c.createBiquadFilter(); l.type = "lowpass"; l.frequency.value = lp; o.connect(l); n = l; } n.connect(g); g.connect(dest || out); o.start(t); o.stop(t + d + .05); };
  const noise = (d, { w = 0, v = .2, f = 1200, type = "bandpass", Q = 1 } = {}) => { if (!on) return; const c = X(), t = c.currentTime + w, b = c.createBuffer(1, c.sampleRate * d, c.sampleRate), a = b.getChannelData(0); for (let i = 0; i < a.length; i++) a[i] = Math.random() * 2 - 1; const s = c.createBufferSource(), l = c.createBiquadFilter(), g = c.createGain(); s.buffer = b; l.type = type; l.frequency.value = f; l.Q.value = Q; g.gain.setValueAtTime(v, t); g.gain.exponentialRampToValueAtTime(.0001, t + d); s.connect(l); l.connect(g); g.connect(out); s.start(t); };
  const start = () => {
    $("#mute").onclick = () => { on = !on; $("#mute").classList.toggle("off", !on); if (out) out.gain.value = on ? .6 : 0; };
    if (cfg.lang) $("#lng").onclick = () => { q.set("lang", L ? "en" : cfg.lang); q.set("open", "1"); location.search = q; };
    document.addEventListener("visibilitychange", () => { if (ac) document.hidden ? ac.suspend() : ac.resume(); });
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { threshold: .25 }); $$(".rv").forEach(e => io.observe(e));
    /* a small peek, once, only if the guest has not moved */
  };
  const peek = el => setTimeout(() => { if (scrollY < 4 && !calm) el.animate([{ transform: "none" }, { transform: "translateY(-34px)" }, { transform: "none" }], { duration: 1300, easing: "ease-in-out" }); }, 2600);
  const begun = () => q.get("open") == "1";
  const days = d => Math.max(0, Math.ceil((new Date(d) - Date.now()) / 864e5));
  return { q, $, $$, esc, wait, calm, guest, L, T, wa, map, cal, hand, ui, mine, X, tone, noise, start, peek, begun, days, sound: () => on, ctx: () => ac };
};
