/* Temple-opening invite (Apple iOS Liquid Glass Edition)
   Cover -> mandir doors -> darshan -> interactive/auto aarti -> pushp vrushti -> full patrika journey. */
(() => {
  'use strict';
  const C = window.CARD, P = window.CARD_PAGES;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const get = (path) => path.split('.').reduce((o, k) => (o ? o[k] : undefined), C);
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const toGu = (n) => String(n).replace(/\d/g, (d) => '૦૧૨૩૪૫૬૭૮૯'[d]);
  const wait = (ms) => new Promise((r) => setTimeout(r, ms));
  const body = document.body;

  if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
  scrollTo(0, 0);

  /* ---------------------------------------------------------------- Toast (iOS Dynamic Island pill) */
  let toastTimer = 0;
  function showToast(msg) {
    const t = $('#toast');
    t.textContent = msg;
    t.hidden = false;
    t.style.animation = 'none';
    void t.offsetWidth;
    t.style.animation = '';
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => { t.hidden = true; }, 2600);
  }

  /* ---------------------------------------------------------------- Populate verbatim patrika text */
  $$('[data-t]').forEach((el) => {
    const v = get(el.dataset.t);
    if (v != null) el.textContent = v;
  });
  $$('[data-lines]').forEach((el) => {
    const v = get(el.dataset.lines);
    if (Array.isArray(v)) el.innerHTML = v.map(esc).join('<br>');
  });
  const TILE = [['#c91622', '#fff'], ['#e69d08', '#fff'], ['#1f7a38', '#fff'], ['#c4126b', '#fff'], ['#7c141c', '#ffe27a']];
  $('#tiles').innerHTML = C.amantranTiles.map((t, i) => `<span style="background:${TILE[i][0]}"><b style="color:${TILE[i][1]}">${esc(t)}</b></span>`).join('');
  $('#letterBody').innerHTML = C.letter.map((p) => `<p>${esc(p)}</p>`).join('');

  /* Personalization from ?to= / ?name= / ?guest= */
  const params = new URLSearchParams(location.search);
  const guest = (params.get('to') || params.get('name') || params.get('guest') || '').trim().slice(0, 60);
  if (guest) {
    const g = $('.guest');
    g.textContent = 'પ.ભ.શ્રી ' + guest;
    g.hidden = false;
    $('#nameLine').textContent = guest;
  }

  /* ---------------------------------------------------------------- Audio engine */
  const A = { ctx: null, master: null, music: null, sfx: null, el: null, buf: {}, muted: false, level: 0 };
  function unlockAudio() {
    if (A.ctx) return;
    const AC = window.AudioContext || window.webkitAudioContext;
    A.el = new Audio('assets/audio/darshan.mp3');
    A.el.loop = true; A.el.preload = 'auto'; A.el.setAttribute('playsinline', '');
    $('#mute').hidden = false;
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
  }
  function musicTo(v, secs) {
    A.level = v;
    if (!A.ctx) return;
    const g = A.music.gain, t = A.ctx.currentTime;
    g.cancelScheduledValues(t);
    g.setValueAtTime(Math.max(g.value, 0.0001), t);
    g.exponentialRampToValueAtTime(Math.max(v, 0.0001), t + secs);
  }
  function play(name, vol = 1, delay = 0) {
    if (!A.ctx || !A.buf[name] || A.muted) return;
    const s = A.ctx.createBufferSource(), g = A.ctx.createGain();
    s.buffer = A.buf[name]; g.gain.value = vol; s.connect(g).connect(A.sfx);
    s.start(A.ctx.currentTime + delay);
  }
  $('#mute').addEventListener('click', (e) => {
    e.stopPropagation();
    A.muted = !A.muted;
    $('#mute').classList.toggle('muted', A.muted);
    if (A.ctx) A.master.gain.setTargetAtTime(A.muted ? 0 : 1, A.ctx.currentTime, .14);
    if (A.muted) A.el && A.el.pause(); else A.el && A.el.play().catch(() => {});
  });
  document.addEventListener('visibilitychange', () => {
    if (!A.el) return;
    if (document.hidden) A.el.pause(); else if (!A.muted) A.el.play().catch(() => {});
  });

  /* ---------------------------------------------------------------- Petals + golden embers canvas */
  const cv = $('#petals'), cx = cv.getContext('2d');
  let petals = [], sparks = [], petalRAF = 0, ambient = true, stageSeen = true;
  const PAL = [['#b0001e', '#ff4d64'], ['#e05800', '#ffae2b'], ['#d97000', '#ffc94d'], ['#f6f0e0', '#ffffff'], ['#8c0018', '#e2244a']];

  function sizeCanvas() {
    const d = Math.min(devicePixelRatio || 1, 1.5);
    cv.width = cv.clientWidth * d; cv.height = cv.clientHeight * d;
    cx.setTransform(d, 0, 0, d, 0, 0);
  }
  function ensureLoop() {
    if (!petalRAF && stageSeen) petalRAF = requestAnimationFrame(tick);
  }
  function spawn(n, fromTop = true) {
    const w = cv.clientWidth, h = cv.clientHeight;
    for (let i = 0; i < n; i++) {
      const c = PAL[(Math.random() * PAL.length) | 0];
      petals.push({
        x: Math.random() * w, y: fromTop ? -20 - Math.random() * h * .45 : Math.random() * h,
        vx: (Math.random() - .5) * .6, vy: .65 + Math.random() * 1.15,
        r: Math.random() * 6.28, vr: (Math.random() - .5) * .06,
        f: Math.random() * 6.28, vf: .04 + Math.random() * .06,
        s: 5.5 + Math.random() * 8.5, c, sw: Math.random() * 6.28
      });
    }
    ensureLoop();
  }
  function spawnEmber(x, y, count = 2) {
    const cr = cv.getBoundingClientRect();
    for (let i = 0; i < count; i++) {
      sparks.push({
        x: x - cr.left + (Math.random() - .5) * 14,
        y: y - cr.top + (Math.random() - .5) * 10,
        vx: (Math.random() - .5) * .9,
        vy: -.6 - Math.random() * 1.1,
        r: 1.5 + Math.random() * 2.4,
        life: 36 + Math.random() * 24,
        maxLife: 60
      });
    }
    ensureLoop();
  }
  function drawPetal(p) {
    cx.save(); cx.translate(p.x, p.y); cx.rotate(p.r); cx.scale(1, Math.max(.16, Math.abs(Math.cos(p.f))));
    const g = cx.createLinearGradient(-p.s, -p.s, p.s, p.s);
    g.addColorStop(0, p.c[0]); g.addColorStop(1, p.c[1]);
    cx.fillStyle = g; cx.beginPath(); cx.moveTo(0, -p.s);
    cx.bezierCurveTo(p.s * .9, -p.s * .7, p.s * .8, p.s * .6, 0, p.s);
    cx.bezierCurveTo(-p.s * .8, p.s * .6, -p.s * .9, -p.s * .7, 0, -p.s); cx.fill();
    cx.globalAlpha = .25; cx.strokeStyle = '#fff'; cx.lineWidth = .6;
    cx.beginPath(); cx.moveTo(0, -p.s * .7); cx.lineTo(0, p.s * .7); cx.stroke();
    cx.restore();
  }
  function tick() {
    const w = cv.clientWidth, h = cv.clientHeight;
    cx.clearRect(0, 0, w, h);
    petals = petals.filter((p) => p.y < h + 30 && !(p.life <= 0));
    for (const p of petals) {
      if (p.landed) {
        p.life -= 1;
        cx.globalAlpha = Math.min(1, p.life / 120);
        drawPetal(p);
        cx.globalAlpha = 1;
        continue;
      }
      if (p.g) { p.vy = Math.min(p.vy + p.g, 2.2); p.vx *= .985; }
      p.sw += .02; p.x += p.vx + Math.sin(p.sw) * (p.g && p.vy < 0 ? .1 : .5);
      p.y += p.vy; p.r += p.vr; p.f += p.vf;
      if (p.land && p.vy > 0 && p.y >= p.land) {
        p.landed = true; p.f = 0; p.life = 680 + Math.random() * 200;
      }
      drawPetal(p);
    }
    sparks = sparks.filter((s) => s.life > 0);
    for (const s of sparks) {
      s.life -= 1; s.x += s.vx; s.y += s.vy;
      const a = Math.max(0, s.life / s.maxLife);
      cx.save();
      cx.globalAlpha = a * .9;
      const rg = cx.createRadialGradient(s.x, s.y, 0, s.x, s.y, s.r * 2.8);
      rg.addColorStop(0, '#fff9d6');
      rg.addColorStop(.45, '#ffca54');
      rg.addColorStop(1, 'rgba(255,140,20,0)');
      cx.fillStyle = rg;
      cx.beginPath(); cx.arc(s.x, s.y, s.r * 2.8, 0, 6.28); cx.fill();
      cx.restore();
    }
    if (ambient && petals.length < 7 && Math.random() < .02) spawn(1);
    petalRAF = (petals.length || sparks.length || ambient) && stageSeen ? requestAnimationFrame(tick) : 0;
  }
  new IntersectionObserver(([e]) => {
    stageSeen = e.isIntersecting;
    if (stageSeen && !petalRAF && (petals.length || sparks.length || ambient)) petalRAF = requestAnimationFrame(tick);
  }).observe(cv);

  function shower(n, zone) {
    const cr = cv.getBoundingClientRect();
    for (let i = 0; i < n; i++) {
      const c = PAL[(Math.random() * PAL.length) | 0];
      const x = zone.l + Math.random() * (zone.r - zone.l) - cr.left;
      petals.push({
        x, y: -20 - Math.random() * 150,
        vx: (Math.random() - .5) * .5, vy: 1.15 + Math.random() * 1.2,
        r: Math.random() * 6.28, vr: (Math.random() - .5) * .07,
        f: Math.random() * 6.28, vf: .05 + Math.random() * .06,
        s: 6 + Math.random() * 7.5, c, sw: Math.random() * 6.28,
        land: Math.random() < .45 ? zone.foot - cr.top + Math.random() * 14 : 0
      });
    }
    ensureLoop();
  }
  function toss(n, from, zone) {
    const cr = cv.getBoundingClientRect();
    for (let i = 0; i < n; i++) {
      const c = PAL[(Math.random() * PAL.length) | 0];
      const tx = zone.l + Math.random() * (zone.r - zone.l);
      const up = 9 + Math.random() * 4.5;
      petals.push({
        x: from.x - cr.left + (Math.random() - .5) * 30, y: from.y - cr.top,
        vx: (tx - from.x) / 46, vy: -up, g: .2,
        r: Math.random() * 6.28, vr: (Math.random() - .5) * .12,
        f: Math.random() * 6.28, vf: .06 + Math.random() * .06,
        s: 6 + Math.random() * 7, c, sw: Math.random() * 6.28,
        land: Math.random() < .5 ? zone.foot - cr.top + Math.random() * 14 : 0
      });
    }
    ensureLoop();
  }
  sizeCanvas(); addEventListener('resize', sizeCanvas);
  spawn(4, false);

  /* ---------------------------------------------------------------- Ritual step indicator & prompts */
  const hint = $('#hint'), htext = $('.htext', hint);
  const stepLis = $$('#ritualSteps li');
  function setStepUI(idx) {
    stepLis.forEach((li, k) => {
      li.classList.toggle('done', k < idx);
      li.classList.toggle('active', k === idx);
    });
  }
  const say = async (t) => {
    hint.classList.add('off');
    await wait(240);
    htext.textContent = t;
    hint.classList.remove('off');
  };

  let step = 0, busy = false, isDraggingAarti = false;
  setStepUI(0);

  async function openCover() {
    unlockAudio(); musicTo(.55, 2.2); play('paper', .9);
    const cover = $('#cover');
    cover.classList.add('press'); await wait(150);
    body.classList.add('doors-visible');
    cover.classList.remove('press'); cover.classList.add('lift'); play('swish', .5, .14);
    hint.classList.add('off');
    await wait(1100);
    cover.hidden = true;
    body.classList.add('closed-ready');
    setStepUI(1);
    musicTo(.12, 2.0);
    await say('દર્શન માટે દ્વાર ખોલો');
  }

  async function openDoors() {
    hint.classList.add('off'); body.classList.remove('closed-ready');
    play('shankh', .85); play('ghant', .8, .85);
    body.classList.add('open');
    await wait(850);
    body.classList.add('darshan');
    spawn(46); setTimeout(() => spawn(28), 850);
    await wait(650); musicTo(.6, 3.0);
    await wait(2100);
    body.classList.add('aarti-ready');
    setStepUI(2);
    await say('આરતી ઉતારવા થાળી સ્પર્શ કરો');
  }

  async function runAutoAarti(isReplay = false) {
    hint.classList.add('off'); body.classList.remove('aarti-ready');
    const th = $('#aarti'), sp = $('#spread'), light = $('#aartiLight');
    th.style.opacity = 1; th.style.transition = 'none';
    play('aarti-bells', .9); body.classList.add('lit');
    const W = sp.offsetWidth, H = sp.offsetHeight, rest = H + th.offsetHeight * .58;
    const sc = sp.getBoundingClientRect().width / W || 1;
    const rx = Math.min(W * .4, (innerWidth / 2 - th.offsetWidth * sc / 2 - 8) / sc);
    const lift = rest - H * .48, ry = lift / 2;
    const T = 7600, t0 = performance.now();
    let lastEmber = 0;
    const bellTimer = setTimeout(() => play('aarti-bells', .8), 3800);

    await new Promise((done) => {
      const f = (now) => {
        const k = Math.min(1, (now - t0) / T);
        const e = (1 - Math.cos(Math.PI * k)) / 2;
        const a = Math.PI / 2 + e * Math.PI * 4;
        const x = rx * Math.cos(a), y = -ry + ry * Math.sin(a);
        th.style.transform = `translate(calc(-50% + ${x.toFixed(1)}px), calc(10% + ${y.toFixed(1)}px)) rotate(${(Math.sin(a * 2) * 3).toFixed(1)}deg)`;
        const lx = 50 + (x / W) * 95, ly = 96 + (y / H) * 95;
        light.style.setProperty('--ax', lx.toFixed(1) + '%');
        light.style.setProperty('--ay', ly.toFixed(1) + '%');
        if (now - lastEmber > 55) {
          lastEmber = now;
          const tr = th.getBoundingClientRect();
          spawnEmber(tr.left + tr.width / 2, tr.top + tr.height * .08, 1);
        }
        k < 1 ? requestAnimationFrame(f) : done();
      };
      requestAnimationFrame(f);
    });
    clearTimeout(bellTimer);
    th.style.transition = 'transform .8s var(--ios), opacity .8s';
    th.style.transform = 'translate(-50%,10%) scale(.78)';
    th.style.opacity = 0;
    body.classList.remove('lit');
    await wait(850);
    if (!isReplay) {
      body.classList.add('flower-ready');
      setStepUI(3);
      await say('ભગવાન પર પુષ્પવૃષ્ટિ કરવા થાળી સ્પર્શ કરો');
    }
  }

  /* Interactive pointer-drag Aarti support on the thali when aarti-ready */
  (() => {
    const th = $('#aarti'), sp = $('#spread'), light = $('#aartiLight');
    let dragging = false, moved = false, startX = 0, startY = 0, totalAngle = 0, prevAngle = null, lastBell = 0;
    th.addEventListener('pointerdown', (e) => {
      if (!body.classList.contains('aarti-ready') || busy) return;
      e.stopPropagation();
      dragging = true; moved = false; isDraggingAarti = false;
      startX = e.clientX; startY = e.clientY; totalAngle = 0; prevAngle = null;
      th.setPointerCapture(e.pointerId);
      th.style.transition = 'none';
      body.classList.add('lit');
    });
    th.addEventListener('pointermove', (e) => {
      if (!dragging) return;
      const dist = Math.hypot(e.clientX - startX, e.clientY - startY);
      if (!moved && dist > 12) {
        moved = true; isDraggingAarti = true;
        hint.classList.add('off');
        play('aarti-bells', .85);
        lastBell = performance.now();
      }
      if (!moved) return;
      const sr = sp.getBoundingClientRect();
      const sc = sr.width / sp.offsetWidth || 1;
      const cx0 = sr.left + sr.width / 2, cy0 = sr.bottom;
      const dx = (e.clientX - cx0) / sc, dy = (e.clientY - cy0) / sc;
      const clampedX = Math.max(-sp.offsetWidth * .44, Math.min(sp.offsetWidth * .44, dx));
      const clampedY = Math.max(-sp.offsetHeight * .85, Math.min(40, dy));
      th.style.transform = `translate(calc(-50% + ${clampedX.toFixed(1)}px), calc(10% + ${clampedY.toFixed(1)}px))`;
      light.style.setProperty('--ax', (50 + (clampedX / sp.offsetWidth) * 95).toFixed(1) + '%');
      light.style.setProperty('--ay', (96 + (clampedY / sp.offsetHeight) * 95).toFixed(1) + '%');
      const tr = th.getBoundingClientRect();
      if (Math.random() < .45) spawnEmber(tr.left + tr.width / 2, tr.top + tr.height * .08, 1);
      const ang = Math.atan2(e.clientY - (sr.top + sr.height * .55), e.clientX - cx0);
      if (prevAngle != null) {
        let da = ang - prevAngle;
        if (da > Math.PI) da -= Math.PI * 2;
        if (da < -Math.PI) da += Math.PI * 2;
        totalAngle += Math.abs(da);
      }
      prevAngle = ang;
      if (performance.now() - lastBell > 3200) {
        play('aarti-bells', .75); lastBell = performance.now();
      }
    });
    const finishDrag = async () => {
      if (!dragging) return;
      dragging = false;
      if (!moved) {
        body.classList.remove('lit');
        return; // regular click handler will run auto aarti
      }
      if (totalAngle > Math.PI * 1.4) {
        busy = true;
        body.classList.remove('aarti-ready');
        th.style.transition = 'transform .8s var(--ios), opacity .8s';
        th.style.transform = 'translate(-50%,10%) scale(.78)';
        th.style.opacity = 0;
        body.classList.remove('lit');
        await wait(800);
        step = 3;
        body.classList.add('flower-ready');
        setStepUI(3);
        await say('ભગવાન પર પુષ્પવૃષ્ટિ કરવા થાળી સ્પર્શ કરો');
        busy = false;
      } else {
        th.style.transition = 'transform .5s var(--ios)';
        th.style.transform = 'translate(-50%,10%) scale(1)';
        body.classList.remove('lit');
      }
      setTimeout(() => { isDraggingAarti = false; }, 120);
    };
    th.addEventListener('pointerup', finishDrag);
    th.addEventListener('pointercancel', finishDrag);
  })();

  async function doShower(isReplay = false) {
    hint.classList.add('off'); body.classList.remove('flower-ready');
    const th = $('#thali'), sp = $('#spread');
    th.classList.remove('toss');
    th.style.transition = 'none';
    th.style.opacity = 1;
    th.animate([{ transform: 'translate(-50%,8%)' }, { transform: 'translate(-50%,16%) scale(.96)' }],
      { duration: 240, easing: 'cubic-bezier(.4,0,.6,1)', fill: 'forwards' });
    await wait(240);
    th.classList.add('toss');
    th.animate([
      { transform: 'translate(-50%,16%) scale(.96)' },
      { transform: 'translate(-50%,-36%) rotate(-14deg) scale(1.04)', offset: .45 },
      { transform: 'translate(-50%,-28%) rotate(-10deg)', offset: .7 },
      { transform: 'translate(-50%,8%)' }
    ], { duration: 1500, easing: 'cubic-bezier(.3,.7,.3,1)', fill: 'forwards' });
    const R = sp.getBoundingClientRect(), T = th.getBoundingClientRect();
    const zone = { l: R.left + R.width * .08, r: R.right - R.width * .08, foot: R.top + R.height * .86 };
    play('swish', .55);
    await wait(160);
    toss(48, { x: T.left + T.width / 2, y: T.top + T.height * .35 }, zone);
    await wait(380);
    play('ghant', .65);
    for (let i = 0; i < 10; i++) { shower(i < 5 ? 16 : 9, zone); await wait(340); }
    setTimeout(() => play('ghant', .5), 350);
    await wait(1200);
    th.style.transition = 'opacity .75s'; th.style.opacity = 0;
    if (!isReplay) unlockScroll();
  }

  function unlockScroll(jumpToTitle = false) {
    if (body.classList.contains('unlocked')) return;
    body.classList.remove('locked', 'closed-ready', 'aarti-ready', 'flower-ready');
    body.classList.add('unlocked', 'doors-visible', 'open', 'darshan');
    $('#cover').hidden = true;
    hint.classList.add('off');
    step = 9;
    $('#stageActions').hidden = false;

    if (jumpToTitle) {
      requestAnimationFrame(() => $('#title').scrollIntoView({ behavior: 'smooth', block: 'start' }));
      return;
    }

    const pill = $('#pill'); pill.hidden = false;
    const lift = [{ transform: 'translateY(0)' }, { transform: 'translateY(-64px)', offset: .45 }, { transform: 'translateY(0)' }];
    [$('#stage'), $('#journey')].forEach((el) => el && el.animate(lift, { duration: 1300, easing: 'cubic-bezier(.65,0,.35,1)', delay: 500 }));
    pill.addEventListener('click', () => $('#title').scrollIntoView({ behavior: 'smooth', block: 'start' }), { once: true });
    const off = () => { if (scrollY > 40) { pill.classList.add('off'); removeEventListener('scroll', off); } };
    addEventListener('scroll', off, { passive: true });
    setTimeout(() => { ambient = false; }, 12000);
  }

  async function advanceStage() {
    if (busy || step > 3 || isDraggingAarti) return;
    busy = true;
    try {
      if (step === 0) await openCover();
      else if (step === 1) await openDoors();
      else if (step === 2) await runAutoAarti(false);
      else if (step === 3) await doShower(false);
      step++;
    } finally { busy = false; }
  }

  $('#stage').addEventListener('click', (e) => {
    if (e.target.closest('#stageSkip, #stageActions, #mute')) return;
    advanceStage();
  });
  $('#hint').addEventListener('click', (e) => { e.stopPropagation(); advanceStage(); });
  $('#stageSkip').addEventListener('click', (e) => {
    e.stopPropagation();
    unlockAudio(); musicTo(.45, 2.0); play('ghant', .65);
    unlockScroll(true);
  });

  /* Post-unlock replay rituals */
  $('#replayAarti').addEventListener('click', async (e) => {
    e.stopPropagation();
    if (busy) return;
    busy = true; unlockAudio();
    try { await runAutoAarti(true); } finally { busy = false; }
  });
  $('#replayFlowers').addEventListener('click', async (e) => {
    e.stopPropagation();
    if (busy) return;
    busy = true; unlockAudio();
    try { await doShower(true); } finally { busy = false; }
  });

  /* ---------------------------------------------------------------- Reveal on scroll */
  const io = new IntersectionObserver((es) => es.forEach((e) => {
    if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
  }), { rootMargin: '0px 0px -5% 0px' });
  $$('.reveal').forEach((el) => io.observe(el));

  /* ---------------------------------------------------------------- Calendar (.ics) Save */
  $('#calBtn').addEventListener('click', () => {
    const ics = [
      'BEGIN:VCALENDAR',
      'VERSION:2.0',
      'PRODID:-//HariKrishna AI Studios//Temple Opening Patrika//GU',
      'BEGIN:VEVENT',
      'UID:sga-pranpratishtha-2026@anandgurukul',
      'DTSTAMP:20260101T000000Z',
      'DTSTART;VALUE=DATE:20260218',
      'DTEND;VALUE=DATE:20260224',
      'SUMMARY:શ્રી મૂર્તિ પ્રાણપ્રતિષ્ઠા મહોત્સવ એવમ્ સંતનિવાસ ઉદ્‌ઘાટન',
      'DESCRIPTION:શ્રી સ્વામિનારાયણ ગુરુકુળ આણંદ · શ્રીમદ્ સત્સંગિજીવન પંચાહ્ન પારાયણ (તા. ૧૮ થી ૨૩ ફેબ્રુઆરી, ૨૦૨૬)',
      'LOCATION:Shree Swaminarayan Gurukul Anand, Behind Ambika Pipe, NH-8, Vaghasi-Anand, Gujarat',
      'END:VEVENT',
      'END:VCALENDAR'
    ].join('\r\n');
    const blob = new Blob([ics], { type: 'text/calendar;charset=utf-8' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = 'Shree-Swaminarayan-Gurukul-Anand-Mahotsav-2026.ics';
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 1500);
    showToast('📅 કેલેન્ડર ફાઈલ ડાઉનલોડ થઈ ગઈ');
  });

  /* ---------------------------------------------------------------- The Letter Scroll */
  const env = $('#envelope');
  function unlockGate() {
    body.classList.remove('gated');
  }
  const openLetter = () => {
    if (env.classList.contains('opened')) return;
    const pp = $('#paper'), h = pp.scrollHeight;
    env.style.setProperty('--h', h + 'px');
    env.style.setProperty('--unroll', Math.min(3.8, 1.3 + h / 950).toFixed(2) + 's');
    unlockGate();
    env.classList.remove('closed-hint');
    env.classList.add('opened');
    env.setAttribute('aria-expanded', 'true');
    play('paper', .9); setTimeout(() => play('swish', .35), 480);
    pp.addEventListener('transitionend', () => { pp.style.maxHeight = 'none'; }, { once: true });
  };
  env.classList.add('closed-hint');
  body.classList.add('gated');
  env.addEventListener('click', openLetter);
  env.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openLetter(); } });

  /* ---------------------------------------------------------------- Programme (iOS Segmented Timeline) */
  const days = P.filter((p) => p.page === 10 || p.page === 11).flatMap((p) => p.sections).filter((s) => s.t && s.t.startsWith('તા :'));
  const HIGHLIGHT_RE = /(પ્રાણપ્રતિષ્ઠા|સંતનિવાસ ઉદ્|અન્નકૂટ|પોથીયાત્રા|નગરયાત્રા|સાંઈરામ દવે|પૂર્ણાહુતિ)/;
  const line = (s) => {
    let i = s.indexOf(' - '); i = i < 0 ? -1 : s.indexOf(' - ', i + 3);
    const sub = /^\s*\(/.test(s) || /^પ્રસ્થાન સ્થળ/.test(s);
    const hi = !sub && HIGHLIGHT_RE.test(s);
    const cls = [sub ? 'sub' : '', hi ? 'highlight' : ''].filter(Boolean).join(' ');
    return `<li class="${cls}">${i > 0 ? `<span class="t">${esc(s.slice(0, i))}</span>${esc(s.slice(i + 3))}` : esc(s)}</li>`;
  };
  const dayHTML = (d) => `<div class="dhead">${esc(d.t)}</div><ul>${[...(d.C || []), ...(d.L || []), ...(d.R || [])].map(line).join('')}</ul>`;

  const chips = $('#chips'), dbook = $('#daybook');
  chips.innerHTML = days.map((d, i) => {
    const m = d.t.match(/તા : ([^-]+)-[^,]+, ([^\s-]+)/);
    return `<button class="chip" type="button" role="tab" data-i="${i}">${esc(m ? m[1] : i + 1)}<small>${esc(m ? m[2] : '')}</small></button>`;
  }).join('');

  let day = -1;
  function showDay(i, dir = 1) {
    if (i === day || i < 0 || i >= days.length) return;
    // Remove any lingering turning-out pages so rapid clicks never overlap
    $$('.dpage.turn-out', dbook).forEach((el) => el.remove());
    const old = $('.dpage', dbook);
    const pg = document.createElement('div');
    pg.className = 'dpage';
    pg.innerHTML = dayHTML(days[i]);
    if (old) {
      dbook.style.minHeight = Math.max(old.offsetHeight, 200) + 'px';
      old.classList.add('turn-out');
      if (dir < 0) old.classList.add('back');
      old.addEventListener('animationend', () => old.remove(), { once: true });
      pg.classList.add('turn-in');
      play('paper', .5);
    }
    dbook.prepend(pg);
    requestAnimationFrame(() => { dbook.style.minHeight = pg.offsetHeight + 'px'; });
    day = i;
    $$('.chip', chips).forEach((c, k) => { c.classList.toggle('on', k === i); c.setAttribute('aria-selected', k === i); });
    $('#dayCounter').textContent = `${toGu(i + 1)} / ${toGu(days.length)}`;
    $('#prevDay').disabled = i === 0;
    $('#nextDay').disabled = i === days.length - 1;
  }
  chips.addEventListener('click', (e) => {
    const b = e.target.closest('.chip');
    if (b) { const i = +b.dataset.i; showDay(i, i > day ? 1 : -1); }
  });
  $('#prevDay').addEventListener('click', () => showDay(day - 1, -1));
  $('#nextDay').addEventListener('click', () => showDay(day + 1, 1));

  function swipe(el, onLeft, onRight) {
    let x0 = 0, y0 = 0, t0 = 0;
    el.addEventListener('touchstart', (e) => { const t = e.touches[0]; x0 = t.clientX; y0 = t.clientY; t0 = Date.now(); }, { passive: true });
    el.addEventListener('touchend', (e) => {
      const t = e.changedTouches[0], dx = t.clientX - x0, dy = t.clientY - y0;
      if (Math.abs(dx) > 42 && Math.abs(dx) > Math.abs(dy) * 1.35 && Date.now() - t0 < 900) (dx < 0 ? onLeft : onRight)();
    }, { passive: true });
  }
  swipe(dbook, () => showDay(day + 1, 1), () => showDay(day - 1, -1));
  showDay(0);

  $('#nights').innerHTML = C.nights.map((n) => `<div class="night"><span class="nd">${esc(n.date)}</span>${n.lines.map((l) => `<p>${l.startsWith('<b>') ? l : esc(l)}</p>`).join('')}</div>`).join('');

  /* ---------------------------------------------------------------- Booklet Modal with Search & Jumps */
  const book = $('#book'), bStage = $('#bookStage'), meas = $('#measure');
  const bResults = $('#bookResults'), bNav = $('#bookNav'), bSearch = $('#bookSearch'), bClear = $('#bookSearchClear'), bJumps = $('#bookJumps');
  let pages = [], pageIndex = [], cur = 0;

  function blockParts(s) {
    if (s.box) return { box: true, head: '', title: 'ધર્મકુળ આશીર્વાદ', items: [s.box.map(esc).join('<br>')], raw: s.box };
    const rawItems = [...(s.L || []), ...(s.R || [])];
    const items = rawItems.map((x) => esc(x).replace(' | ', '<br><span class="t">') + (x.includes(' | ') ? '</span>' : ''));
    const flow = (s.C || []).map((x) => esc(x).replace(' / ', '<br>'));
    return {
      head: `<h4>${esc(s.t)}</h4>${s.d ? `<div class="bd">${esc(s.d)}</div>` : ''}`,
      title: s.t || '',
      items, flow,
      raw: [...rawItems, ...(s.C || [])]
    };
  }

  function paginate() {
    const H = bStage.clientHeight, Wd = bStage.clientWidth;
    meas.style.width = Wd + 'px';
    pages = []; pageIndex = [];
    const groups = [];
    P.forEach((p) => {
      if (p.page === 10) return;
      p.sections.forEach((s) => {
        if (p.page === 11 && !(s.t || '').startsWith('ઉત્સવના')) return;
        groups.push({ pg: p.page, s });
      });
    });

    let page = null, pgNo = null, curMeta = null;
    const newPage = (pg) => {
      if (page) {
        page.insertAdjacentHTML('beforeend', '<div class="pband b"></div>');
        pages.push(page.outerHTML);
        pageIndex.push(curMeta);
      }
      meas.innerHTML = ''; meas.dataset.pg = pg; meas.className = 'page measure';
      meas.innerHTML = '<div class="pband"></div>';
      page = meas; pgNo = pg;
      curMeta = { pg, titles: [], entries: [] };
    };
    const fits = () => meas.scrollHeight + 44 <= H;

    for (const { pg, s } of groups) {
      if (!page || pg !== pgNo) newPage(pg);
      const bp = blockParts(s);
      const blk = document.createElement('div'); blk.className = 'blk' + (bp.box ? ' box' : '');
      if (bp.box) {
        blk.innerHTML = bp.items[0]; page.appendChild(blk);
        if (!fits()) { blk.remove(); newPage(pg); page.appendChild(blk); }
        curMeta.titles.push(bp.title);
        bp.raw.forEach((r) => curMeta.entries.push({ sec: bp.title, text: r }));
        continue;
      }
      blk.innerHTML = bp.head; page.appendChild(blk);
      if (bp.flow && bp.flow.length) {
        bp.flow.forEach((f, k) => blk.insertAdjacentHTML('beforeend', k === 0 && bp.flow.length > 1 ? `<div class="sub">${f}</div>` : `<div class="flow">${f}</div>`));
        if (!fits()) { blk.remove(); newPage(pg); page.appendChild(blk); }
        curMeta.titles.push(bp.title);
        bp.raw.forEach((r) => curMeta.entries.push({ sec: bp.title, text: r }));
        continue;
      }
      let ul = document.createElement('ul'); blk.appendChild(ul);
      if (!fits()) { blk.remove(); newPage(pg); page.appendChild(blk); }
      curMeta.titles.push(bp.title);
      bp.items.forEach((it, idx) => {
        const li = document.createElement('li'); li.innerHTML = it; ul.appendChild(li);
        if (!fits()) {
          li.remove();
          if (!ul.children.length) blk.remove();
          newPage(pg);
          const b2 = document.createElement('div'); b2.className = 'blk'; b2.innerHTML = bp.head; page.appendChild(b2);
          ul = document.createElement('ul'); b2.appendChild(ul); ul.appendChild(li);
          curMeta.titles.push(bp.title);
        }
        curMeta.entries.push({ sec: bp.title, text: bp.raw[idx] || '' });
      });
    }
    if (page) {
      page.insertAdjacentHTML('beforeend', '<div class="pband b"></div>');
      pages.push(page.outerHTML);
      pageIndex.push(curMeta);
    }
    meas.innerHTML = '';

    /* Build quick jump chips */
    const JUMP_TARGETS = [
      ['ઉદ્‌ઘાટન', 'મહોત્સવ ઉદ્'],
      ['સંતનિવાસ', 'સંતનિવાસ'],
      ['વ્યાખ્યાનમાળા', 'વ્યાખ્યાનમાળા'],
      ['સદ્‌ગુરૂ સંતો', 'પૂજ્ય સદ્'],
      ['મહાનુભાવો', 'રાજકીય'],
      ['યજમાનશ્રી', 'ઉત્સવના યશસ્વી']
    ];
    bJumps.innerHTML = JUMP_TARGETS.map(([label, key]) => {
      const idx = pageIndex.findIndex((m) => m.titles.some((t) => t.includes(key)));
      return idx >= 0 ? `<button type="button" class="book-jump" data-idx="${idx}">${esc(label)}</button>` : '';
    }).join('');
  }

  function showPage(i, dir = 1) {
    if (i < 0 || i >= pages.length) return;
    $$('.page.turn-out', bStage).forEach((el) => el.remove());
    const old = $('.page', bStage);
    const tmp = document.createElement('div'); tmp.innerHTML = pages[i];
    const pg = tmp.firstElementChild; pg.className = 'page'; pg.removeAttribute('aria-hidden'); pg.removeAttribute('id');
    bStage.prepend(pg);
    if (old) {
      old.classList.add('turn-out'); if (dir < 0) old.classList.add('back');
      old.addEventListener('animationend', () => old.remove(), { once: true });
      play('paper', .5);
    }
    cur = i;
    $('#bookNo').textContent = `પાનું ${toGu(i + 1)} / ${toGu(pages.length)}`;
    $('#prevPg').disabled = i === 0;
    $('#nextPg').disabled = i === pages.length - 1;
    $('#bookDots').innerHTML = pages.map((_, k) => `<i class="${k === i ? 'on' : ''}"></i>`).join('');
  }

  function clearSearch() {
    bSearch.value = ''; bClear.hidden = true;
    bResults.hidden = true; bStage.hidden = false; bNav.hidden = false;
  }

  bSearch.addEventListener('input', () => {
    const q = bSearch.value.trim().toLowerCase();
    bClear.hidden = !q;
    if (!q) { clearSearch(); return; }
    const hits = [];
    pageIndex.forEach((m, idx) => {
      m.entries.forEach((en) => {
        if (en.text.toLowerCase().includes(q) || en.sec.toLowerCase().includes(q)) {
          hits.push({ idx, sec: en.sec, text: en.text });
        }
      });
    });
    bStage.hidden = true; bNav.hidden = true; bResults.hidden = false;
    if (!hits.length) {
      bResults.innerHTML = `<p class="res-empty">“${esc(q)}” માટે કોઈ પરિણામ મળ્યું નથી.</p>`;
      return;
    }
    const re = new RegExp(`(${q.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')})`, 'gi');
    bResults.innerHTML = hits.slice(0, 40).map((h) => `
      <div class="res-item" data-idx="${h.idx}">
        <div class="res-sec">${esc(h.sec)} · પાનું ${toGu(h.idx + 1)}</div>
        <div class="res-text">${esc(h.text).replace(re, '<mark>$1</mark>')}</div>
      </div>`).join('');
  });
  bClear.addEventListener('click', clearSearch);
  bResults.addEventListener('click', (e) => {
    const item = e.target.closest('.res-item');
    if (!item) return;
    const idx = +item.dataset.idx;
    clearSearch();
    showPage(idx, idx >= cur ? 1 : -1);
  });
  bJumps.addEventListener('click', (e) => {
    const btn = e.target.closest('.book-jump');
    if (!btn) return;
    clearSearch();
    const idx = +btn.dataset.idx;
    showPage(idx, idx >= cur ? 1 : -1);
  });

  async function openBook() {
    book.hidden = false; body.style.overflow = 'hidden'; play('paper', .75);
    clearSearch();
    await (document.fonts ? document.fonts.ready : Promise.resolve());
    bStage.innerHTML = ''; paginate(); showPage(0);
  }
  $('#openBook').addEventListener('click', openBook);
  $('#openBook2').addEventListener('click', openBook);
  $('#closeBook').addEventListener('click', () => { book.hidden = true; body.style.overflow = ''; });
  $('#prevPg').addEventListener('click', () => showPage(cur - 1, -1));
  $('#nextPg').addEventListener('click', () => showPage(cur + 1, 1));
  swipe(bStage, () => showPage(cur + 1, 1), () => showPage(cur - 1, -1));
  let rz;
  addEventListener('resize', () => {
    if (book.hidden) return;
    clearTimeout(rz);
    rz = setTimeout(() => { const c = cur; bStage.innerHTML = ''; paginate(); showPage(Math.min(c, pages.length - 1)); }, 240);
  });

  /* ---------------------------------------------------------------- Gallery Strip + Lightbox */
  const TOTAL_G = 20;
  const strip = $('#strip'), stripCount = $('#stripCount');
  strip.innerHTML = Array.from({ length: TOTAL_G }, (_, i) => {
    const n = String(i + 1).padStart(2, '0');
    return `<button type="button" class="strip-item" data-i="${i}" aria-label="મહોત્સવ ફોટો ${toGu(i + 1)} મોટું જુઓ"><img src="assets/img/g${n}.webp" alt="મહોત્સવ ઝાંખી ${toGu(i + 1)}" loading="lazy"></button>`;
  }).join('');

  strip.addEventListener('scroll', () => {
    const items = $$('.strip-item', strip);
    if (!items.length) return;
    const stepW = items[0].offsetWidth + 14;
    const idx = Math.max(0, Math.min(TOTAL_G - 1, Math.round(strip.scrollLeft / stepW)));
    stripCount.textContent = `${toGu(idx + 1)} / ${toGu(TOTAL_G)}`;
  }, { passive: true });
  $('#stripPrev').addEventListener('click', () => strip.scrollBy({ left: -320, behavior: 'smooth' }));
  $('#stripNext').addEventListener('click', () => strip.scrollBy({ left: 320, behavior: 'smooth' }));

  /* Lightbox */
  const lb = $('#lightbox'), lbImg = $('#lbImg'), lbCounter = $('#lbCounter');
  let lbIdx = 0;
  function showLb(i) {
    lbIdx = (i + TOTAL_G) % TOTAL_G;
    const n = String(lbIdx + 1).padStart(2, '0');
    lbImg.src = `assets/img/g${n}.webp`;
    lbImg.alt = `મહોત્સવ ઝાંખી ${toGu(lbIdx + 1)}`;
    lbCounter.textContent = `${toGu(lbIdx + 1)} / ${toGu(TOTAL_G)}`;
  }
  strip.addEventListener('click', (e) => {
    const item = e.target.closest('.strip-item');
    if (!item) return;
    showLb(+item.dataset.i);
    lb.hidden = false; body.style.overflow = 'hidden';
  });
  const closeLb = () => { lb.hidden = true; body.style.overflow = ''; };
  $('#lbClose').addEventListener('click', closeLb);
  $('#lbPrev').addEventListener('click', () => showLb(lbIdx - 1));
  $('#lbNext').addEventListener('click', () => showLb(lbIdx + 1));
  swipe($('#lbStage'), () => showLb(lbIdx + 1), () => showLb(lbIdx - 1));

  addEventListener('keydown', (e) => {
    if (!lb.hidden) {
      if (e.key === 'ArrowRight') showLb(lbIdx + 1);
      else if (e.key === 'ArrowLeft') showLb(lbIdx - 1);
      else if (e.key === 'Escape') closeLb();
      return;
    }
    if (!book.hidden) {
      if (e.key === 'ArrowRight') showPage(cur + 1, 1);
      else if (e.key === 'ArrowLeft') showPage(cur - 1, -1);
      else if (e.key === 'Escape') $('#closeBook').click();
    }
  });

  /* ---------------------------------------------------------------- Venue, Copy Address & Contacts */
  $('#mapBtn').href = 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(C.mapQuery);
  $('#ytBtn').href = 'https://www.youtube.com/results?search_query=' + encodeURIComponent(C.liveChannel);
  $('#sampark').innerHTML = C.sampark.map(([n, gu, tel]) => `<li><span>${esc(n)}</span><a href="tel:+91${tel}">${esc(gu)}</a></li>`).join('');
  $('#copyAddr').addEventListener('click', async () => {
    const addr = C.sthal.join(', ');
    try { await navigator.clipboard.writeText(addr); } catch {}
    showToast('📋 સરનામું કૉપી થઈ ગયું');
  });

  /* ---------------------------------------------------------------- Closing Flower Offering */
  const ccv = $('#closingPetals'), ccx = ccv.getContext('2d');
  let cPetals = [], cRAF = 0;
  function sizeClosing() {
    const d = Math.min(devicePixelRatio || 1, 1.5);
    ccv.width = ccv.clientWidth * d; ccv.height = ccv.clientHeight * d;
    ccx.setTransform(d, 0, 0, d, 0, 0);
  }
  function tickClosing() {
    const w = ccv.clientWidth, h = ccv.clientHeight;
    ccx.clearRect(0, 0, w, h);
    cPetals = cPetals.filter((p) => p.y < h + 20 && p.life > 0);
    for (const p of cPetals) {
      p.life -= 1; p.sw += .025;
      p.x += p.vx + Math.sin(p.sw) * .55; p.y += p.vy; p.r += p.vr; p.f += p.vf;
      ccx.save();
      ccx.globalAlpha = Math.min(1, p.life / 60);
      ccx.translate(p.x, p.y); ccx.rotate(p.r); ccx.scale(1, Math.max(.2, Math.abs(Math.cos(p.f))));
      const g = ccx.createLinearGradient(-p.s, -p.s, p.s, p.s);
      g.addColorStop(0, p.c[0]); g.addColorStop(1, p.c[1]);
      ccx.fillStyle = g; ccx.beginPath(); ccx.moveTo(0, -p.s);
      ccx.bezierCurveTo(p.s * .9, -p.s * .7, p.s * .8, p.s * .6, 0, p.s);
      ccx.bezierCurveTo(-p.s * .8, p.s * .6, -p.s * .9, -p.s * .7, 0, -p.s); ccx.fill();
      ccx.restore();
    }
    cRAF = cPetals.length ? requestAnimationFrame(tickClosing) : 0;
  }
  $('#offerFlowers').addEventListener('click', () => {
    sizeClosing();
    unlockAudio(); play('ghant', .6);
    const w = ccv.clientWidth;
    for (let i = 0; i < 42; i++) {
      const c = PAL[(Math.random() * PAL.length) | 0];
      cPetals.push({
        x: w * .2 + Math.random() * w * .6, y: -15 - Math.random() * 140,
        vx: (Math.random() - .5) * .6, vy: 1.2 + Math.random() * 1.4,
        r: Math.random() * 6.28, vr: (Math.random() - .5) * .08,
        f: Math.random() * 6.28, vf: .05 + Math.random() * .06,
        s: 6 + Math.random() * 7, c, sw: Math.random() * 6.28, life: 240 + Math.random() * 80
      });
    }
    if (!cRAF) cRAF = requestAnimationFrame(tickClosing);
    showToast('🌸 જય શ્રી સ્વામિનારાયણ');
  });

  /* ---------------------------------------------------------------- Guest Link Personalizer */
  const persToggle = $('#persToggle'), persBody = $('#persBody'), guestInput = $('#guestInput'), persPreview = $('#persPreview');
  function buildGuestUrl() {
    const nm = guestInput.value.trim();
    const u = new URL(location.href);
    if (nm) u.searchParams.set('to', nm); else u.searchParams.delete('to');
    return u.toString();
  }
  function syncPersonalizer() {
    const nm = guestInput.value.trim();
    persPreview.innerHTML = nm ? `પૂર્વાવલોકન: <strong>પ.ભ.શ્રી ${esc(nm)}</strong>` : 'પૂર્વાવલોકન: <strong>પ.ભ.શ્રી ...</strong>';
    const url = buildGuestUrl();
    const text = `॥ શ્રીહરિર્જયતિ ॥\nજય શ્રી સ્વામિનારાયણ${nm ? ' · પ.ભ.શ્રી ' + nm : ''}\nશ્રી સ્વામિનારાયણ ગુરુકુળ આણંદ — શ્રી મૂર્તિ પ્રાણપ્રતિષ્ઠા મહોત્સવ એવમ્ સંતનિવાસ ઉદ્‌ઘાટનનું આત્મીય આમંત્રણ:\n${url}`;
    $('#waGuestLink').href = 'https://api.whatsapp.com/send?text=' + encodeURIComponent(text);
  }
  persToggle.addEventListener('click', () => {
    const open = persBody.hidden;
    persBody.hidden = !open;
    persToggle.setAttribute('aria-expanded', String(open));
    if (open) {
      syncPersonalizer();
      setTimeout(() => persBody.scrollIntoView({ behavior: 'smooth', block: 'center' }), 60);
      guestInput.focus({ preventScroll: true });
    }
  });
  guestInput.addEventListener('input', syncPersonalizer);
  $('#copyGuestLink').addEventListener('click', async () => {
    try { await navigator.clipboard.writeText(buildGuestUrl()); } catch {}
    showToast('🔗 મહેમાનની લિંક કૉપી થઈ ગઈ');
  });

  /* ---------------------------------------------------------------- Floating iOS Bottom Quick-Nav */
  const qNav = $('#quickNav'), qLinks = $$('a', qNav);
  const trackedIds = ['stage', 'letter', 'programme', 'booklet', 'venue'];
  qNav.addEventListener('click', (e) => {
    const a = e.target.closest('a');
    if (!a) return;
    const id = a.dataset.sec;
    if (id !== 'stage' && id !== 'letter') unlockGate();
  });
  const syncQuickNav = () => {
    const show = body.classList.contains('unlocked') && !body.classList.contains('gated') && scrollY > innerHeight * .55;
    qNav.hidden = !show;
    if (!show) return;
    let active = 'stage';
    for (const id of trackedIds) {
      const el = document.getElementById(id);
      if (el && el.offsetParent !== null && el.getBoundingClientRect().top <= innerHeight * .45) active = id;
    }
    qLinks.forEach((a) => a.classList.toggle('active', a.dataset.sec === active));
  };
  addEventListener('scroll', syncQuickNav, { passive: true });
})();
