/* Temple-opening invite: cover -> mandir doors -> darshan -> aarti -> flower shower, then the card read page by page. */
(() => {
  'use strict';
  const C = window.CARD, P = window.CARD_PAGES;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const get = (path) => path.split('.').reduce((o, k) => (o ? o[k] : undefined), C);
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const body = document.body;
  if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
  scrollTo(0, 0);
  const wait = (ms) => new Promise((r) => setTimeout(r, ms));

  /* ---------------------------------------------------------------- words from the card */
  $$('[data-t]').forEach((el) => { el.textContent = get(el.dataset.t); });
  $$('[data-lines]').forEach((el) => { el.innerHTML = get(el.dataset.lines).map(esc).join('<br>'); });
  const TILE = [['#e3141c', '#fff'], ['#f5b400', '#fff'], ['#2e8b3a', '#fff'], ['#e3127a', '#fff'], ['#8f1a1a', '#ffd400']];
  $('#tiles').innerHTML = C.amantranTiles.map((t, i) => `<span style="background:${TILE[i][0]}"><b style="color:${TILE[i][1]}">${esc(t)}</b></span>`).join('');
  $('#letterBody').innerHTML = C.letter.map((p) => `<p>${esc(p)}</p>`).join('');

  const guest = (new URLSearchParams(location.search).get('to') || '').trim().slice(0, 60);
  if (guest) {
    const g = $('.guest'); g.textContent = 'પ.ભ.શ્રી ' + guest; g.hidden = false;
    $('#nameLine').textContent = guest;
  }

  /* ---------------------------------------------------------------- sound: music bed + temple sounds, unlocked on the first tap */
  const A = { ctx: null, master: null, music: null, sfx: null, el: null, buf: {}, muted: false, level: 0 };
  function unlockAudio() {
    if (A.ctx) return;
    const AC = window.AudioContext || window.webkitAudioContext;
    A.el = new Audio('assets/audio/darshan.mp3');
    A.el.loop = true; A.el.preload = 'auto'; A.el.setAttribute('playsinline', '');
    if (!AC) { A.el.volume = .6; A.el.play().catch(() => {}); return; }
    A.ctx = new AC();
    A.master = A.ctx.createGain(); A.master.connect(A.ctx.destination);
    A.music = A.ctx.createGain(); A.music.gain.value = 0.0001; A.music.connect(A.master);
    A.sfx = A.ctx.createGain(); A.sfx.gain.value = 1; A.sfx.connect(A.master);
    try { A.ctx.createMediaElementSource(A.el).connect(A.music); } catch (e) { A.el.volume = .6; }
    A.el.play().catch(() => {});
    A.ctx.resume && A.ctx.resume();
    ['aarti-bells', 'ghant', 'shankh', 'paper', 'swish'].forEach((n) =>
      fetch(`assets/audio/${n}.mp3`).then((r) => r.arrayBuffer())
        .then((b) => new Promise((ok, no) => A.ctx.decodeAudioData(b, ok, no)))
        .then((d) => { A.buf[n] = d; }).catch(() => {}));
    $('#mute').hidden = false;
  }
  function musicTo(v, secs) {
    A.level = v;
    if (!A.ctx) return;
    const g = A.music.gain, t = A.ctx.currentTime;
    g.cancelScheduledValues(t); g.setValueAtTime(Math.max(g.value, 0.0001), t);
    g.exponentialRampToValueAtTime(Math.max(v, 0.0001), t + secs);
  }
  function play(name, vol = 1, delay = 0) {
    if (!A.ctx || !A.buf[name]) return;
    const s = A.ctx.createBufferSource(), g = A.ctx.createGain();
    s.buffer = A.buf[name]; g.gain.value = vol; s.connect(g).connect(A.sfx); s.start(A.ctx.currentTime + delay);
  }
  $('#mute').addEventListener('click', (e) => {
    e.stopPropagation();
    A.muted = !A.muted;
    $('#mute').classList.toggle('muted', A.muted);
    if (A.ctx) A.master.gain.setTargetAtTime(A.muted ? 0 : 1, A.ctx.currentTime, .15);
    if (A.muted) A.el && A.el.pause(); else A.el && A.el.play().catch(() => {});
  });
  document.addEventListener('visibilitychange', () => {
    if (!A.el) return;
    if (document.hidden) A.el.pause(); else if (!A.muted) A.el.play().catch(() => {});
  });

  /* ---------------------------------------------------------------- petals (rose, marigold, jasmine) */
  const cv = $('#petals'), cx = cv.getContext('2d');
  let petals = [], petalRAF = 0, ambient = true;
  const PAL = [['#b0001e', '#ff4d64'], ['#e05800', '#ffae2b'], ['#d97000', '#ffc94d'], ['#f4efe2', '#ffffff'], ['#8c0018', '#e2244a']];
  function sizeCanvas() { const d = Math.min(devicePixelRatio || 1, 1.5); cv.width = cv.clientWidth * d; cv.height = cv.clientHeight * d; cx.setTransform(d, 0, 0, d, 0, 0); }
  function spawn(n, fromTop = true) {
    const w = cv.clientWidth, h = cv.clientHeight;
    for (let i = 0; i < n; i++) {
      const c = PAL[(Math.random() * PAL.length) | 0];
      petals.push({ x: Math.random() * w, y: fromTop ? -20 - Math.random() * h * .5 : Math.random() * h,
        vx: (Math.random() - .5) * .6, vy: .6 + Math.random() * 1.1, r: Math.random() * 6.28, vr: (Math.random() - .5) * .06,
        f: Math.random() * 6.28, vf: .04 + Math.random() * .06, s: 6 + Math.random() * 8, c, sw: Math.random() * 6.28 });
    }
    if (!petalRAF && stageSeen) petalRAF = requestAnimationFrame(tick);
  }
  function drawPetal(p) {
    cx.save(); cx.translate(p.x, p.y); cx.rotate(p.r); cx.scale(1, Math.max(.15, Math.abs(Math.cos(p.f))));
    const g = cx.createLinearGradient(-p.s, -p.s, p.s, p.s); g.addColorStop(0, p.c[0]); g.addColorStop(1, p.c[1]);
    cx.fillStyle = g; cx.beginPath(); cx.moveTo(0, -p.s);
    cx.bezierCurveTo(p.s * .9, -p.s * .7, p.s * .8, p.s * .6, 0, p.s);
    cx.bezierCurveTo(-p.s * .8, p.s * .6, -p.s * .9, -p.s * .7, 0, -p.s); cx.fill();
    cx.globalAlpha = .25; cx.strokeStyle = '#fff'; cx.lineWidth = .6; cx.beginPath(); cx.moveTo(0, -p.s * .7); cx.lineTo(0, p.s * .7); cx.stroke();
    cx.restore();
  }
  function tick() {
    const w = cv.clientWidth, h = cv.clientHeight;
    cx.clearRect(0, 0, w, h);
    petals = petals.filter((p) => p.y < h + 30 && !(p.life <= 0));
    for (const p of petals) {
      if (p.landed) { p.life -= 1; cx.globalAlpha = Math.min(1, p.life / 120); drawPetal(p); cx.globalAlpha = 1; continue; }
      if (p.g) { p.vy = Math.min(p.vy + p.g, 2.2); p.vx *= .985; }
      p.sw += .02; p.x += p.vx + Math.sin(p.sw) * (p.g && p.vy < 0 ? .1 : .5); p.y += p.vy; p.r += p.vr; p.f += p.vf;
      if (p.land && p.vy > 0 && p.y >= p.land) { p.landed = true; p.f = 0; p.life = 700 + Math.random() * 200; }   // settles at Bhagwan's feet
      drawPetal(p);
    }
    if (ambient && petals.length < 7 && Math.random() < .02) spawn(1);
    petalRAF = (petals.length || ambient) && stageSeen ? requestAnimationFrame(tick) : 0;
  }
  let stageSeen = true;                                   // stop drawing petals while the guest reads below
  new IntersectionObserver(([e]) => {
    stageSeen = e.isIntersecting;
    if (stageSeen && !petalRAF && (petals.length || ambient)) petalRAF = requestAnimationFrame(tick);
  }).observe(cv);
  // a shower that falls only over the two murtis; some petals settle on the pedestal
  function shower(n, zone, opts = {}) {
    const cr = cv.getBoundingClientRect();
    for (let i = 0; i < n; i++) {
      const c = PAL[(Math.random() * PAL.length) | 0], x = zone.l + Math.random() * (zone.r - zone.l) - cr.left;
      petals.push({ x, y: (opts.y0 ?? -20 - Math.random() * 160) - (opts.y0 != null ? 0 : 0),
        vx: (Math.random() - .5) * .5, vy: 1.1 + Math.random() * 1.2, r: Math.random() * 6.28, vr: (Math.random() - .5) * .07,
        f: Math.random() * 6.28, vf: .05 + Math.random() * .06, s: 6 + Math.random() * 7, c, sw: Math.random() * 6.28,
        land: Math.random() < .45 ? zone.foot - cr.top + Math.random() * 14 : 0 });
    }
    if (!petalRAF && stageSeen) petalRAF = requestAnimationFrame(tick);
  }
  // the handful thrown up from the plate: rises, slows, then drifts down onto the murtis
  function toss(n, from, zone) {
    const cr = cv.getBoundingClientRect();
    for (let i = 0; i < n; i++) {
      const c = PAL[(Math.random() * PAL.length) | 0], tx = zone.l + Math.random() * (zone.r - zone.l);
      const up = 9 + Math.random() * 4.5;
      petals.push({ x: from.x - cr.left + (Math.random() - .5) * 30, y: from.y - cr.top, vx: (tx - from.x) / 46, vy: -up, g: .2,
        r: Math.random() * 6.28, vr: (Math.random() - .5) * .12, f: Math.random() * 6.28, vf: .06 + Math.random() * .06,
        s: 6 + Math.random() * 7, c, sw: Math.random() * 6.28, land: Math.random() < .5 ? zone.foot - cr.top + Math.random() * 14 : 0 });
    }
    if (!petalRAF && stageSeen) petalRAF = requestAnimationFrame(tick);
  }
  sizeCanvas(); addEventListener('resize', sizeCanvas);
  spawn(4, false);

  /* ---------------------------------------------------------------- the opening */
  const hint = $('#hint'), htext = $('.htext', hint);
  const say = async (t) => { hint.classList.add('off'); await wait(350); htext.textContent = t; hint.classList.remove('off'); };
  let step = 0, busy = false;
  say('પત્રિકા ખોલવા સ્પર્શ કરો');

  async function openCover() {
    unlockAudio(); musicTo(.55, 2.5); play('paper', .9);
    const cover = $('#cover');
    cover.classList.add('press'); await wait(170);
    cover.classList.remove('press'); cover.classList.add('lift'); play('swish', .5, .15);
    hint.classList.add('off');
    await wait(1300); cover.hidden = true;
    body.classList.add('closed-ready');
    musicTo(.1, 2.2);                                   // the hush before the doors open
    say('દર્શન માટે દ્વાર ખોલો');
  }
  async function openDoors() {
    hint.classList.add('off'); body.classList.remove('closed-ready');
    play('shankh', .85); play('ghant', .8, .9);
    body.classList.add('open');
    await wait(900); body.classList.add('darshan');
    spawn(46); setTimeout(() => spawn(30), 900);
    await wait(700); musicTo(.6, 3.5);
    await wait(2600);
    body.classList.add('aarti-ready');
    say('આરતી ઉતારવા થાળી સ્પર્શ કરો');
  }
  async function doAarti() {
    hint.classList.add('off'); body.classList.remove('aarti-ready');
    const th = $('#aarti'), sp = $('#spread');
    th.style.opacity = 1; th.style.transition = 'none';
    play('aarti-bells', .9); body.classList.add('lit');
    const W = sp.offsetWidth, H = sp.offsetHeight, rest = H + th.offsetHeight * .58;
    const sc = sp.getBoundingClientRect().width / W || 1;            // spread is scaled up during darshan
    const rx = Math.min(W * .4, (innerWidth / 2 - th.offsetWidth * sc / 2 - 6) / sc), lift = rest - H * .5, ry = lift / 2, T = 11000, t0 = performance.now();   // slow, like a real aarti
    setTimeout(() => play('aarti-bells', .8), 5400);
    await new Promise((done) => {
      const f = (now) => {
        const k = Math.min(1, (now - t0) / T), e = (1 - Math.cos(Math.PI * k)) / 2;
        const a = Math.PI / 2 + e * Math.PI * 4;                // two slow rounds, clockwise
        const x = rx * Math.cos(a), y = -ry + ry * Math.sin(a);        // circle stays in the lower half: the dish rises only to the middle
        th.style.transform = `translate(calc(-50% + ${x.toFixed(1)}px), calc(8% + ${y.toFixed(1)}px)) rotate(${(Math.sin(a * 2) * 3).toFixed(1)}deg)`;
        k < 1 ? requestAnimationFrame(f) : done();
      };
      requestAnimationFrame(f);
    });
    th.style.transition = 'transform .9s var(--out), opacity .9s'; th.style.transform = 'translate(-50%,8%) scale(.8)'; th.style.opacity = 0;
    await wait(1000);
    body.classList.add('flower-ready');
    say('ભગવાન પર પુષ્પવૃષ્ટિ કરવા થાળી સ્પર્શ કરો');
  }
  async function doShower() {
    hint.classList.add('off'); body.classList.remove('flower-ready');
    const th = $('#thali'), sp = $('#spread');
    th.style.opacity = 1;
    // anticipation: the plate dips, then lifts and tips toward Bhagwan
    th.animate([{ transform: 'translate(-50%,6%)' }, { transform: 'translate(-50%,14%) scale(.96)' }],
      { duration: 260, easing: 'cubic-bezier(.4,0,.6,1)', fill: 'forwards' });
    await wait(260);
    th.classList.add('toss');
    th.animate([{ transform: 'translate(-50%,14%) scale(.96)' }, { transform: 'translate(-50%,-38%) rotate(-14deg) scale(1.04)', offset: .45 },
      { transform: 'translate(-50%,-30%) rotate(-10deg)', offset: .7 }, { transform: 'translate(-50%,6%)' }],
      { duration: 1600, easing: 'cubic-bezier(.3,.7,.3,1)', fill: 'forwards' });
    const R = sp.getBoundingClientRect(), T = th.getBoundingClientRect();
    const zone = { l: R.left + R.width * .08, r: R.right - R.width * .08, foot: R.top + R.height * .86 };
    play('swish', .55);
    await wait(180);
    toss(48, { x: T.left + T.width / 2, y: T.top + T.height * .35 }, zone);
    await wait(420);
    play('ghant', .6);
    for (let i = 0; i < 12; i++) { shower(i < 6 ? 16 : 9, zone); await wait(380); }   // about five seconds of steady shower
    setTimeout(() => play('ghant', .5), 400);
    await wait(1600);
    th.style.transition = 'opacity .8s'; th.style.opacity = 0;
    unlockScroll();
  }
  function unlockScroll() {
    body.classList.remove('locked'); body.classList.add('unlocked');
    step = 9;
    const pill = $('#pill'); pill.hidden = false;
    // one peek: the stage and the first page below lift together, then settle back (never a real scroll)
    const lift = [{ transform: 'translateY(0)' }, { transform: 'translateY(-72px)', offset: .45 }, { transform: 'translateY(0)' }];
    [$('#stage'), $('#journey')].forEach((el) => el && el.animate(lift, { duration: 1400, easing: 'cubic-bezier(.65,0,.35,1)', delay: 600 }));
    pill.addEventListener('click', () => $('#title').scrollIntoView({ behavior: 'smooth', block: 'start' }), { once: true });
    const off = () => { if (scrollY > 40) { pill.classList.add('off'); removeEventListener('scroll', off); } };
    addEventListener('scroll', off, { passive: true });
    setTimeout(() => { ambient = false; }, 12000);
  }
  $('#stage').addEventListener('click', async () => {
    if (busy || step > 3) return;
    busy = true;
    try {
      if (step === 0) await openCover();
      else if (step === 1) await openDoors();
      else if (step === 2) await doAarti();
      else if (step === 3) await doShower();
      step++;
    } finally { busy = false; }
  });

  /* ---------------------------------------------------------------- reveal on scroll */
  const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -8% 0px' });
  $$('.reveal').forEach((el) => io.observe(el));

  /* ---------------------------------------------------------------- the letter */
  const env = $('#envelope');
  const openLetter = () => {
    if (env.classList.contains('opened')) return;
    const pp = $('#paper'), h = pp.scrollHeight;
    env.style.setProperty('--h', h + 'px'); env.style.setProperty('--unroll', Math.min(4.2, 1.4 + h / 900).toFixed(2) + 's');
    body.classList.remove('gated');
    env.classList.remove('closed-hint'); env.classList.add('opened'); play('paper', .9); setTimeout(() => play('swish', .35), 500);
    pp.addEventListener('transitionend', () => { pp.style.maxHeight = 'none'; }, { once: true });
  };
  env.classList.add('closed-hint');
  body.classList.add('gated');                        // the rest of the invite stays closed until the patra is opened
  env.addEventListener('click', openLetter);
  env.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openLetter(); } });

  /* ---------------------------------------------------------------- programme, one day per page */
  const days = P.filter((p) => p.page === 10 || p.page === 11).flatMap((p) => p.sections).filter((s) => s.t && s.t.startsWith('તા :'));
  const line = (s) => {
    let i = s.indexOf(' - '); i = i < 0 ? -1 : s.indexOf(' - ', i + 3);
    const sub = /^\s*\(/.test(s);
    return `<li class="${sub ? 'sub' : ''}">${i > 0 ? `<span class="t">${esc(s.slice(0, i))}</span>${esc(s.slice(i))}` : esc(s)}</li>`;
  };
  const dayHTML = (d) => `<div class="dhead">${esc(d.t)}</div><ul>${[...(d.C || []), ...(d.L || []), ...(d.R || [])].map(line).join('')}</ul>`;
  const chips = $('#chips'), dbook = $('#daybook');
  chips.innerHTML = days.map((d, i) => {
    const m = d.t.match(/તા : ([^-]+)-[^,]+, ([^\s-]+)/);
    return `<button class="chip" role="tab" data-i="${i}">${esc(m ? m[1] : i + 1)}<small>${esc(m ? m[2] : '')}</small></button>`;
  }).join('');
  let day = -1;
  function showDay(i, dir = 1) {
    if (i === day || i < 0 || i >= days.length) return;
    const old = $('.dpage', dbook);
    const pg = document.createElement('div'); pg.className = 'dpage'; pg.innerHTML = dayHTML(days[i]);
    if (old) {
      dbook.style.minHeight = Math.max(old.offsetHeight, 200) + 'px';
      old.classList.add('turn-out'); if (dir < 0) old.classList.add('back');
      old.addEventListener('animationend', () => old.remove(), { once: true });
      pg.classList.add('turn-in'); play('paper', .55);
    }
    dbook.prepend(pg);
    requestAnimationFrame(() => { dbook.style.minHeight = pg.offsetHeight + 'px'; });
    day = i;
    $$('.chip', chips).forEach((c, k) => { c.classList.toggle('on', k === i); c.setAttribute('aria-selected', k === i); });
    const on = $$('.chip', chips)[i]; on && chips.scrollTo({ left: on.offsetLeft - chips.clientWidth / 2 + on.offsetWidth / 2, behavior: 'smooth' });
  }
  chips.addEventListener('click', (e) => { const b = e.target.closest('.chip'); if (b) { const i = +b.dataset.i; showDay(i, i > day ? 1 : -1); } });
  function swipe(el, onLeft, onRight) {
    let x0 = 0, y0 = 0, t0 = 0;
    el.addEventListener('touchstart', (e) => { const t = e.touches[0]; x0 = t.clientX; y0 = t.clientY; t0 = Date.now(); }, { passive: true });
    el.addEventListener('touchend', (e) => {
      const t = e.changedTouches[0], dx = t.clientX - x0, dy = t.clientY - y0;
      if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy) * 1.4 && Date.now() - t0 < 900) (dx < 0 ? onLeft : onRight)();
    }, { passive: true });
  }
  swipe(dbook, () => showDay(day + 1, 1), () => showDay(day - 1, -1));
  showDay(0);
  $('#nights').innerHTML = C.nights.map((n) => `<div class="night"><span class="nd">${esc(n.date)}</span>${n.lines.map((l) => `<p>${l.startsWith('<b>') ? l : esc(l)}</p>`).join('')}</div>`).join('');

  /* ---------------------------------------------------------------- the booklet: card pages 5-9 and the yajman list, paged to the screen */
  const book = $('#book'), stage = $('#bookStage'), meas = $('#measure');
  let pages = [], cur = 0;
  function blockParts(s) {
    if (s.box) return { box: true, head: '', items: [s.box.map(esc).join('<br>')] };
    const items = [...(s.L || []), ...(s.R || [])].map((x) => esc(x).replace(' | ', '<br><span class="t">') + (x.includes(' | ') ? '</span>' : ''));
    const flow = (s.C || []).map((x) => esc(x).replace(' / ', '<br>'));
    return { head: `<h4>${esc(s.t)}</h4>${s.d ? `<div class="bd">${esc(s.d)}</div>` : ''}`, items, flow };
  }
  function paginate() {
    const H = stage.clientHeight, Wd = stage.clientWidth;
    meas.style.width = Wd + 'px';
    pages = [];
    const groups = [];
    P.forEach((p) => {
      if (p.page === 10) return;
      p.sections.forEach((s) => {
        if (p.page === 11 && !(s.t || '').startsWith('ઉત્સવના')) return;
        groups.push({ pg: p.page, s });
      });
    });
    let page = null, pgNo = null;
    const newPage = (pg) => {
      if (page) { page.insertAdjacentHTML('beforeend', '<div class="pband b"></div>'); pages.push(page.outerHTML); }
      meas.innerHTML = ''; meas.dataset.pg = pg; meas.className = 'page measure';
      meas.innerHTML = '<div class="pband"></div>'; page = meas; pgNo = pg;
    };
    const fits = () => meas.scrollHeight + 30 <= H;
    for (const { pg, s } of groups) {
      if (!page || pg !== pgNo) newPage(pg);
      const bp = blockParts(s);
      const blk = document.createElement('div'); blk.className = 'blk' + (bp.box ? ' box' : '');
      if (bp.box) { blk.innerHTML = bp.items[0]; page.appendChild(blk); if (!fits()) { blk.remove(); newPage(pg); page.appendChild(blk); } continue; }
      blk.innerHTML = bp.head; page.appendChild(blk);
      if (bp.flow && bp.flow.length) {
        bp.flow.forEach((f, k) => blk.insertAdjacentHTML('beforeend', k === 0 && bp.flow.length > 1 ? `<div class="sub">${f}</div>` : `<div class="flow">${f}</div>`));
        if (!fits()) { blk.remove(); newPage(pg); page.appendChild(blk); }
        continue;
      }
      let ul = document.createElement('ul'); blk.appendChild(ul);
      if (!fits()) { blk.remove(); newPage(pg); page.appendChild(blk); }
      for (const it of bp.items) {
        const li = document.createElement('li'); li.innerHTML = it; ul.appendChild(li);
        if (!fits()) {
          li.remove();
          if (!ul.children.length) blk.remove();
          newPage(pg);
          const b2 = document.createElement('div'); b2.className = 'blk'; b2.innerHTML = bp.head; page.appendChild(b2);
          ul = document.createElement('ul'); b2.appendChild(ul); ul.appendChild(li);
        }
      }
    }
    newPage(0);
    meas.innerHTML = '';
  }
  function showPage(i, dir = 1) {
    if (i < 0 || i >= pages.length) return;
    const old = $('.page', stage);
    const tmp = document.createElement('div'); tmp.innerHTML = pages[i];
    const pg = tmp.firstElementChild; pg.className = 'page'; pg.removeAttribute('aria-hidden'); pg.removeAttribute('id');
    stage.prepend(pg);
    if (old) {
      old.classList.add('turn-out'); if (dir < 0) old.classList.add('back');
      old.addEventListener('animationend', () => old.remove(), { once: true }); play('paper', .55);
    }
    cur = i;
    $('#bookNo').textContent = `પાનું ${toGu(i + 1)} / ${toGu(pages.length)}`;
    $('#prevPg').disabled = i === 0; $('#nextPg').disabled = i === pages.length - 1;
    $('#bookDots').innerHTML = pages.map((_, k) => `<i class="${k === i ? 'on' : ''}"></i>`).join('');
  }
  const toGu = (n) => String(n).replace(/\d/g, (d) => '૦૧૨૩૪૫૬૭૮૯'[d]);
  async function openBook() {
    book.hidden = false; body.style.overflow = 'hidden'; play('paper', .8);
    await (document.fonts ? document.fonts.ready : Promise.resolve());
    stage.innerHTML = ''; paginate(); showPage(0);
  }
  $('#openBook').addEventListener('click', openBook); $('#openBook2').addEventListener('click', openBook);
  $('#closeBook').addEventListener('click', () => { book.hidden = true; body.style.overflow = ''; });
  $('#prevPg').addEventListener('click', () => showPage(cur - 1, -1));
  $('#nextPg').addEventListener('click', () => showPage(cur + 1, 1));
  swipe(stage, () => showPage(cur + 1, 1), () => showPage(cur - 1, -1));
  addEventListener('keydown', (e) => {
    if (book.hidden) return;
    if (e.key === 'ArrowRight') showPage(cur + 1, 1); else if (e.key === 'ArrowLeft') showPage(cur - 1, -1); else if (e.key === 'Escape') $('#closeBook').click();
  });
  let rz; addEventListener('resize', () => { if (book.hidden) return; clearTimeout(rz); rz = setTimeout(() => { const c = cur; stage.innerHTML = ''; paginate(); showPage(Math.min(c, pages.length - 1)); }, 250); });

  /* ---------------------------------------------------------------- pictures, venue, contacts */
  $('#strip').innerHTML = Array.from({ length: 20 }, (_, i) => `<img src="assets/img/g${String(i + 1).padStart(2, '0')}.webp" alt="" loading="lazy">`).join('');
  // one sideways nudge the first time the photos come into view, so guests see the row moves
  const strip = $('#strip');
  new IntersectionObserver(([e], ob) => {
    if (!e.isIntersecting) return; ob.disconnect();
    setTimeout(() => { if (strip.scrollLeft < 5) { strip.style.scrollSnapType = 'none'; strip.scrollBy({ left: 90, behavior: 'smooth' }); setTimeout(() => strip.scrollTo({ left: 0, behavior: 'smooth' }), 750); setTimeout(() => { strip.style.scrollSnapType = ''; }, 1600); } }, 500);
  }, { threshold: .6 }).observe(strip);
  $('#mapBtn').href = 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(C.mapQuery);
  $('#ytBtn').href = 'https://www.youtube.com/results?search_query=' + encodeURIComponent(C.liveChannel);
  $('#sampark').innerHTML = C.sampark.map(([n, gu, tel]) => `<li><span>${esc(n)}</span><a href="tel:+91${tel}">${esc(gu)}</a></li>`).join('');
})();
