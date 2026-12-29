// Aim Coach engine: 3D view, raw mouse input, scenarios, per-target telemetry.
'use strict';
window.E = (() => {
  const D2R = Math.PI / 180, R2D = 180 / Math.PI, DIST = 10;
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const rand = (a, b) => a + Math.random() * (b - a);
  const sgn = v => (v < 0 ? -1 : 1);
  const now = () => performance.now() / 1000;
  const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];

  const cam = { yaw: 0, pitch: 0 };
  const B = { f: [0, 0, 1], r: [1, 0, 0], u: [0, 1, 0] };
  const S = { fov: 103, dpc: 0.028, xhair: 'cross', xc: '#8fd694', tc: '#f0a35c', snd: true };
  const HEAD = 'Bahnschrift, "Roboto Condensed", "Arial Narrow", system-ui, sans-serif';
  let cv, ctx, W2 = 0, H2 = 0, F = 1, dpr = 1;
  let R = null, hooks = {}, raw = null, skip = 0, ax = 0, ay = 0, spd = 0, vyaw = 0, lastYaw = 0, last = now();
  let fx = [], wait = null, ac = null, lockWaiters = [];

  /* ---------- math ---------- */
  function dirOf(yaw, pitch) { const y = yaw * D2R, p = pitch * D2R, cp = Math.cos(p); return [cp * Math.sin(y), Math.sin(p), cp * Math.cos(y)]; }
  function basis() {
    const y = cam.yaw * D2R, p = cam.pitch * D2R, cy = Math.cos(y), sy = Math.sin(y), cp = Math.cos(p), sp = Math.sin(p);
    B.f = [cp * sy, sp, cp * cy]; B.r = [cy, 0, -sy]; B.u = [-sp * sy, cp, -sp * cy];
  }
  const cam3 = P => [dot(P, B.r), dot(P, B.u), dot(P, B.f)];
  function proj(P) { const c = cam3(P); if (c[2] < 0.2) return null; return [W2 + c[0] / c[2] * F, H2 - c[1] / c[2] * F, c[2]]; }
  const angTo = t => Math.acos(clamp(dot(dirOf(t.yaw, t.pitch), B.f), -1, 1)) * R2D;
  const angBetween = (y1, p1, y2, p2) => Math.acos(clamp(dot(dirOf(y1, p1), dirOf(y2, p2)), -1, 1)) * R2D;
  const angR = t => Math.atan(t.r / DIST) * R2D;
  function local(t) { const c = cam3(dirOf(t.yaw, t.pitch)); return [Math.atan2(c[0], c[2]) * R2D, Math.atan2(c[1], c[2]) * R2D]; }
  const curDpc = () => S.dpc * (R ? (R.p.sensMult || 1) : 1);
  const maxFlick = () => Math.max(20, Math.min(65, S.fov / 2 - 6));

  /* ---------- world ---------- */
  const WORLD = [];
  {
    const ring = (Rr, y) => { const a = []; for (let d = 0; d <= 360; d += 3) { const r = d * D2R; a.push([Rr * Math.sin(r), y, Rr * Math.cos(r)]); } return a; };
    WORLD.push({ p: ring(20, 0), c: '#7e6b47', w: 1.5 }, { p: ring(20, -3), c: '#3a352b', w: 1 }, { p: ring(20, 7), c: '#3a352b', w: 1 });
    WORLD.push({ p: ring(7, -3), c: '#2a2822', w: 1 }, { p: ring(13, -3), c: '#2a2822', w: 1 });
    for (let d = 0; d < 360; d += 15) {
      const r = d * D2R, x = 20 * Math.sin(r), z = 20 * Math.cos(r), pts = [];
      for (let y = -3; y <= 7; y++) pts.push([x, y, z]);
      WORLD.push({ p: pts, c: d % 90 ? '#302d26' : '#bca47766', w: d % 90 ? 1 : 2 });
    }
  }

  /* ---------- audio ---------- */
  function beep(f, d, v) {
    if (!S.snd || !ac) return;
    try {
      const o = ac.createOscillator(), g = ac.createGain();
      o.frequency.value = f; g.gain.setValueAtTime(v, ac.currentTime);
      g.gain.exponentialRampToValueAtTime(0.001, ac.currentTime + d);
      o.connect(g).connect(ac.destination); o.start(); o.stop(ac.currentTime + d);
    } catch (e) {}
  }

  /* ---------- scenarios ---------- */
  const SC = {};
  const def = (id, o) => { SC[id] = Object.assign({ id }, o); };
  function mk(yaw, pitch, r, extra) { return Object.assign({ yaw, pitch: clamp(pitch, -24, 28), r: r * R.p.size * (R.p.vary ? rand(0.8, 1.25) : 1), hp: 1, born: R.c, id: ++R.tid }, extra || {}); }
  const dscale = (d, cap) => Math.min(d * (R.p.distMul || 1) * (R.p.vary ? rand(0.85, 1.15) : 1), Math.max(cap || 0, S.fov / 2 - 4));
  function spawnRel(dmin, dmax, flat, r, extra) {
    const mag = dscale(rand(dmin, dmax), dmax), a = rand(0, Math.PI * 2);
    let dx = mag * Math.cos(a), dy = mag * Math.sin(a) * flat;
    if (cam.yaw > 35 && dx > 0) dx = -dx;
    if (cam.yaw < -35 && dx < 0) dx = -dx;
    if (cam.pitch + dy > 26 || cam.pitch + dy < -20) dy = -dy;
    return mk(cam.yaw + dx, cam.pitch + dy, r, extra);
  }
  const add = t => { R.targets.push(t); return t; };

  def('gridshot', { name: 'Gridshot', cat: 'Switching', type: 'click', dur: 30, desc: 'Three targets on a 3×3 grid. Clear them fast. Classic warm-up.',
    init(R) { R.cells = []; for (let i = -1; i <= 1; i++) for (let j = -1; j <= 1; j++) R.cells.push([i * 9, j * 7 + 2]); for (let k = 0; k < 3; k++) this.spawn(R, -1); },
    spawn(R, not) {
      const used = R.targets.map(t => t.cell); const free = R.cells.map((c, i) => i).filter(i => !used.includes(i) && i !== not);
      const i = free[Math.floor(Math.random() * free.length)]; add(mk(R.cells[i][0], R.cells[i][1], 0.5, { cell: i }));
    },
    kill(R, t) { this.spawn(R, t.cell); } });

  def('flick', { name: 'Flick', cat: 'Flicking', type: 'click', count: 30, desc: 'One target at a time, 15° to 65° away. Pure flick speed and accuracy.',
    init() { add(spawnRel(15, maxFlick(), 0.45, 0.42)); }, kill() { add(spawnRel(15, maxFlick(), 0.45, 0.42)); } });

  def('spider', { name: 'Spidershot', cat: 'Flicking', type: 'click', count: 40, desc: 'Centre target, then a flick outward, then back. Trains flick and return.',
    init() { add(mk(0, 0, 0.45, { center: 1 })); },
    kill(R, t) {
      if (t.center) { const a = rand(0, Math.PI * 2), d = dscale(rand(18, Math.min(50, maxFlick())), 50); add(mk(d * Math.cos(a), d * Math.sin(a) * 0.55, 0.45)); }
      else add(mk(0, 0, 0.45, { center: 1 }));
    } });

  def('micro', { name: 'Microshot', cat: 'Precision', type: 'click', count: 30, desc: 'Small targets 2° to 8° away. Fine corrections and click timing.',
    init() { add(spawnRel(2.5, 8, 1, 0.2)); }, kill() { add(spawnRel(2.5, 8, 1, 0.2)); } });

  def('precision', { name: 'Pinpoint', cat: 'Precision', type: 'click', count: 20, desc: 'Tiny static targets. Slow down and land the first shot.',
    init() { add(spawnRel(4, 14, 0.6, 0.12)); }, kill() { add(spawnRel(4, 14, 0.6, 0.12)); } });

  def('headline', { name: 'Headline', cat: 'Control', type: 'click', count: 30, desc: 'Targets on one head-height line, left and right. Keep your crosshair level.',
    spawn() {
      let dx = sgn(Math.random() - 0.5) * dscale(rand(10, maxFlick()), maxFlick());
      if (cam.yaw > 35 && dx > 0) dx = -dx; if (cam.yaw < -35 && dx < 0) dx = -dx;
      add(mk(cam.yaw + dx, rand(-1.2, 1.2), 0.3));
    },
    init() { this.spawn(); }, kill() { this.spawn(); } });

  def('reaction', { name: 'Reaction', cat: 'Reactivity', type: 'click', count: 12, desc: 'Wait for it. A target pops up after a random delay. Clicking early counts as a false start.',
    init(R) { R.next = rand(0.8, 2.2); },
    tick(R) { if (!R.targets.length && R.c >= R.next) { add(spawnRel(5, 15, 0.5, 0.5)); newSeg(); } },
    kill(R) { R.next = R.c + rand(0.8, 2.2); } });

  def('smooth', { name: 'Smooth track', cat: 'Tracking', type: 'track', dur: 30, desc: 'A strafing target that changes speed smoothly. Stay on it.',
    init(R) { const s = sgn(Math.random() - 0.5); add(mk(cam.yaw + 3 * s, 0, 0.5, { vy: 0, goal: s * 45 * R.p.speed, sw: rand(0.8, 1.6) })); },
    tick(R, dt) {
      const t = R.targets[0]; if (!t) return;
      if (R.c > t.sw) { t.goal = sgn(Math.random() - 0.5) * rand(30, 70) * R.p.speed; t.sw = R.c + rand(0.8, 1.6); }
      if (Math.abs(t.yaw) > 55 && sgn(t.goal) === sgn(t.yaw)) t.goal = -t.goal;
      t.vy += (t.goal - t.vy) * Math.min(1, dt * 2.2); t.yaw += t.vy * dt; t.pitch = 4 * Math.sin(R.c * 0.9);
    } });

  def('reactive', { name: 'Reactive track', cat: 'Reactivity', type: 'track', dur: 30, desc: 'A target that snaps direction without warning. Tests how fast you react to changes.',
    init(R) { const s = sgn(Math.random() - 0.5); add(mk(cam.yaw + 3 * s, 0, 0.5, { vy: s * 60 * R.p.speed, sw: rand(0.25, 0.9) })); },
    tick(R, dt) {
      const t = R.targets[0]; if (!t) return;
      let flip = R.c > t.sw; if (Math.abs(t.yaw) > 55 && sgn(t.vy) === sgn(t.yaw)) flip = true;
      if (flip) { t.vy = -sgn(t.vy) * rand(45, 95) * R.p.speed; t.sw = R.c + rand(0.25, 0.9); R.pend = { c: R.c, s: sgn(t.vy) }; }
      t.yaw += t.vy * dt; t.pitch = 3 * Math.sin(R.c * 1.3);
    } });

  def('switch', { name: 'Switch track', cat: 'Switching', type: 'track', dur: 30, desc: 'Three drifting targets with health. Track one down, switch to the next.',
    spawn() { add(spawnRel(12, Math.min(40, maxFlick()), 0.5, 0.45, { vy: rand(-15, 15) * R.p.speed })); },
    init() { for (let i = 0; i < 3; i++) this.spawn(); },
    tick(R, dt) {
      for (const t of R.targets) { t.yaw += t.vy * dt; if (Math.abs(t.yaw - cam.yaw) > 50) t.vy = -sgn(t.yaw - cam.yaw) * Math.abs(t.vy); }
      basis();
      let best = null, ba = 1e9; for (const t of R.targets) { const a = angTo(t); if (a <= angR(t) && a < ba) { ba = a; best = t; } }
      if (best) { best.hp -= dt / 0.45; if (best.hp <= 0) killT(best); }
    },
    kill() { this.spawn(); } });

  /* ---------- run lifecycle ---------- */
  function newSeg() { R.seg = { c: R.c, yaw: cam.yaw, pitch: cam.pitch, path: 0, onset: null, hi: false, subs: 0, prim: null, miss: 0, nd: [], enter: null, inside: false, pass: 0, early: null, tr: [] }; }

  function start(id, p) {
    const d = SC[id];
    p = Object.assign({ size: 1, speed: 1, adaptive: false, sensMult: 1, distMul: 1, vary: false }, p || {});
    cam.yaw = 0; cam.pitch = 0; lastYaw = 0;
    R = { d, p, c: 0, pre: 1.2, tid: 0, targets: [], recs: [], hits: 0, miss: 0, shots: 0, to: 0, fs: 0, paused: false,
      dur: p.dur || d.dur || 0, count: p.count || d.count || 0, tk: { t: 0, on: 0, err: 0, lag: 0, lagT: 0, rev: [] }, win: { t: 0, on: 0 }, pend: null };
    newSeg(); d.init(R);
  }

  function killT(t) {
    const s = R.seg, ar = angR(t);
    const cs = Math.cos((t.pitch + s.pitch) / 2 * D2R);
    const v0 = [(t.yaw - s.yaw) * cs, t.pitch - s.pitch], L2 = Math.max(0.0001, v0[0] * v0[0] + v0[1] * v0[1]), L = Math.sqrt(L2);
    const pr = s.prim || { yaw: cam.yaw, pitch: cam.pitch };
    const e = [(pr.yaw - s.yaw) * cs, pr.pitch - s.pitch];
    const pj = (e[0] * v0[0] + e[1] * v0[1]) / L2;
    const lat = Math.abs(e[0] * v0[1] - e[1] * v0[0]) / L2 * 100;
    const dist = angBetween(s.yaw, s.pitch, t.yaw, t.pitch);
    let dirErr = null;
    if (s.early && dist > 6) { const ve = [(s.early.yaw - s.yaw) * cs, s.early.pitch - s.pitch], le = Math.hypot(ve[0], ve[1]); if (le > 0) dirErr = Math.acos(clamp((ve[0] * v0[0] + ve[1] * v0[1]) / (le * L), -1, 1)) * R2D; }
    const tr = { p: s.tr, t: [+(t.yaw - s.yaw).toFixed(2), +(t.pitch - s.pitch).toFixed(2)], r: +ar.toFixed(2), e: s.prim ? [+(s.prim.yaw - s.yaw).toFixed(2), +(s.prim.pitch - s.pitch).toFixed(2)] : null };
    R.recs.push({ c: R.c, mt: R.c - Math.max(s.c, t.born), rt: s.onset != null ? Math.max(0, s.onset - Math.max(s.c, t.born)) : null,
      d: dist, w: 2 * ar, path: s.path, os: clamp((pj - 1) * 100, -100, 150), lat: clamp(lat, 0, 150), subs: Math.max(0, s.subs - 1),
      miss: s.miss, ang: Math.atan2(v0[1], v0[0]) * R2D, nd: s.nd, big: L > 8, dwell: s.inside && s.enter != null ? R.c - s.enter : 0, pass: s.pass, dirErr, cspd: spd, tr });
    R.hits++;
    R.targets.splice(R.targets.indexOf(t), 1);
    fx.push({ d: dirOf(t.yaw, t.pitch), c: now(), r: t.r });
    beep(880, 0.06, 0.08);
    if (R.p.adaptive && R.d.type === 'click') R.p.size = s.miss === 0 ? Math.max(0.45, R.p.size * 0.97) : Math.min(2, R.p.size * 1.05);
    newSeg();
    if (R.d.kill) R.d.kill(R, t);
    checkEnd();
  }

  function shoot() {
    if (wait) { const w = wait; wait = null; w.go(); return; }
    if (!R || R.paused || R.pre > 0) return;
    R.shots++;
    if (R.d.type === 'track') return;
    basis();
    let best = null, ba = 1e9, near = 1e9;
    for (const t of R.targets) { const a = angTo(t), q = a / angR(t); if (q < near) near = q; if (a <= angR(t) && a < ba) { ba = a; best = t; } }
    if (best) { killT(best); return; }
    if (!R.targets.length) { R.fs++; beep(140, 0.08, 0.05); return; }
    R.miss++; R.seg.miss++; R.seg.nd.push(near); beep(180, 0.05, 0.04);
  }

  function trackTel(dt) {
    basis();
    let tg = null, ba = 1e9; for (const t of R.targets) { const a = angTo(t); if (a < ba) { ba = a; tg = t; } }
    if (!tg) return;
    const on = ba <= angR(tg);
    R.tk.t += dt; R.tk.err += ba * dt; if (on) R.tk.on += dt;
    if (tg.vy && Math.abs(tg.vy) > 10 && R.d.id !== 'switch') { R.tk.lag += (cam.yaw - tg.yaw) * Math.cos(tg.pitch * D2R) * sgn(tg.vy) * dt; R.tk.lagT += dt; }
    if (R.pend) {
      const el = R.c - R.pend.c;
      if (sgn(vyaw) === R.pend.s && Math.abs(vyaw) > 15) { R.tk.rev.push(el); R.pend = null; }
      else if (el > 0.7) { R.tk.rev.push(0.7); R.pend = null; }
    }
    if (R.p.adaptive) {
      R.win.t += dt; if (on) R.win.on += dt;
      if (R.win.t >= 1) { const f = R.win.on / R.win.t; if (f > 0.7) R.p.speed = Math.min(2.2, R.p.speed * 1.05); else if (f < 0.45) R.p.speed = Math.max(0.5, R.p.speed * 0.95); R.win = { t: 0, on: 0 }; }
    }
  }

  function checkEnd() { if (R && R.count && R.hits + R.to >= R.count) end(); }
  function end() {
    if (!R) return;
    const out = { id: R.d.id, p: R.p, c: R.c, recs: R.recs, hits: R.hits, miss: R.miss, shots: R.shots, to: R.to, fs: R.fs, tk: R.tk };
    R = null; fx = [];
    hooks.done && hooks.done(out);
  }

  function step(dt, mv) {
    if (wait || !R) return;
    if (R.pre > 0) { R.pre -= dt; if (R.pre <= 0) { R.c = 0; newSeg(); for (const t of R.targets) t.born = 0; } return; }
    R.c += dt;
    const s = R.seg;
    s.path += mv;
    if (s.onset == null && spd > 25) s.onset = R.c;
    if (!s.hi && spd > 18) { s.hi = true; s.subs++; }
    else if (s.hi && spd < 8) { s.hi = false; if (!s.prim) s.prim = { yaw: cam.yaw, pitch: cam.pitch }; }
    if (s.tr.length < 150) s.tr.push([+(cam.yaw - s.yaw).toFixed(2), +(cam.pitch - s.pitch).toFixed(2)]);
    if (!s.early && angBetween(s.yaw, s.pitch, cam.yaw, cam.pitch) > 2) s.early = { yaw: cam.yaw, pitch: cam.pitch };
    if (R.d.type === 'click' && R.targets.length) {
      basis(); let ins = false; for (const t of R.targets) if (angTo(t) <= angR(t)) { ins = true; break; }
      if (ins && !s.inside) { s.inside = true; s.enter = R.c; } else if (!ins && s.inside) { s.inside = false; s.pass++; }
    }
    if (R.d.tick) R.d.tick(R, dt);
    if (!R) return;
    if (R.d.type === 'track') trackTel(dt);
    if (R.d.type === 'click' && R.d.id !== 'gridshot') {
      for (const t of R.targets.slice()) if (R.c - t.born > 4) {
        R.recs.push({ c: R.c, mt: 4, rt: null, d: angBetween(s.yaw, s.pitch, t.yaw, t.pitch), w: 2 * angR(t), path: s.path, os: 0, lat: 0, subs: 0, miss: s.miss, ang: 0, nd: s.nd, fail: 1, dwell: null, pass: s.pass, dirErr: null, cspd: null });
        R.to++; R.targets.splice(R.targets.indexOf(t), 1);
        if (R.p.adaptive) R.p.size = Math.min(2, R.p.size * 1.08);
        newSeg(); if (R.d.kill) R.d.kill(R, t); checkEnd(); if (!R) return;
      }
    }
    if (R.dur && R.c >= R.dur) end();
  }

  /* ---------- render ---------- */
  function poly(pts) { ctx.beginPath(); let pen = false; for (const p of pts) { const s = proj(p); if (!s) { pen = false; continue; } if (pen) ctx.lineTo(s[0], s[1]); else { ctx.moveTo(s[0], s[1]); pen = true; } } ctx.stroke(); }
  function text(str, y, size, col, caps) { ctx.fillStyle = col; ctx.font = `${caps ? 700 : 500} ${size * dpr}px ${caps ? HEAD : '"Segoe UI", system-ui, sans-serif'}`; ctx.textAlign = 'center'; if ('letterSpacing' in ctx) ctx.letterSpacing = caps ? `${0.06 * size * dpr}px` : '0px'; ctx.shadowColor = '#000'; ctx.shadowBlur = 14 * dpr; ctx.fillText(caps ? String(str).toUpperCase() : str, W2, y); ctx.shadowBlur = 0; if ('letterSpacing' in ctx) ctx.letterSpacing = '0px'; }

  function draw(t) {
    const W = cv.width, H = cv.height; if (!W || !H) return;
    W2 = W / 2; H2 = H / 2; F = W2 / Math.tan(S.fov / 2 * D2R); basis();
    ctx.fillStyle = '#111413'; ctx.fillRect(0, 0, W, H);
    const hz = proj([B.f[0] * 50, 0, B.f[2] * 50 + 0.0001]);
    if (hz) { ctx.fillStyle = '#161817'; ctx.fillRect(0, hz[1], W, H - hz[1]); }
    for (const s of WORLD) { ctx.strokeStyle = s.c; ctx.lineWidth = s.w * dpr; poly(s.p); }
    if (R && !wait) {
      for (const tg of R.targets) {
        const P = dirOf(tg.yaw, tg.pitch).map(v => v * DIST), s = proj(P);
        if (s && s[0] > -40 && s[0] < W + 40 && s[1] > -40 && s[1] < H + 40) {
          const rr = tg.r * F / s[2];
          ctx.globalAlpha = R.pre > 0 ? 0.35 : 1;
          ctx.fillStyle = S.tc; ctx.beginPath(); ctx.arc(s[0], s[1], rr, 0, Math.PI * 2); ctx.fill();
          ctx.fillStyle = 'rgba(255,255,255,.45)'; ctx.beginPath(); ctx.arc(s[0] - rr * 0.3, s[1] - rr * 0.3, rr * 0.28, 0, Math.PI * 2); ctx.fill();
          if (tg.hp < 1) { ctx.strokeStyle = '#f0dca8'; ctx.lineWidth = 3 * dpr; ctx.beginPath(); ctx.arc(s[0], s[1], rr + 6 * dpr, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * Math.max(0, tg.hp)); ctx.stroke(); }
          ctx.globalAlpha = 1;
        } else if (R.targets.length <= 3) {
          const e = local(tg), a = Math.atan2(-e[1], e[0]), Rr = Math.min(W, H) / 2 - 28 * dpr, x = W2 + Math.cos(a) * Rr, y = H2 + Math.sin(a) * Rr;
          ctx.save(); ctx.translate(x, y); ctx.rotate(a); ctx.fillStyle = S.tc; ctx.beginPath(); ctx.moveTo(12 * dpr, 0); ctx.lineTo(-8 * dpr, -9 * dpr); ctx.lineTo(-8 * dpr, 9 * dpr); ctx.fill(); ctx.restore();
        }
      }
      if (R.pre > 0) text('Ready', H2 - 60 * dpr, 40, '#f1e4c8', 1);
    }
    fx = fx.filter(f => t - f.c < 0.22);
    for (const f of fx) { const s = proj(f.d.map(v => v * DIST)); if (!s) continue; const k = (t - f.c) / 0.22; ctx.strokeStyle = `rgba(240,220,168,${1 - k})`; ctx.lineWidth = 2 * dpr; ctx.beginPath(); ctx.arc(s[0], s[1], f.r * F / s[2] * (1 + k * 1.5), 0, Math.PI * 2); ctx.stroke(); }
    if (wait) {
      ctx.fillStyle = 'rgba(15,18,17,.62)'; ctx.fillRect(0, 0, W, H);
      text(wait.title, H2 - 76 * dpr, 40, '#f1e4c8', 1);
      ctx.strokeStyle = '#bca477'; ctx.lineWidth = dpr; ctx.beginPath(); ctx.moveTo(W2 - 115 * dpr, H2 - 58 * dpr); ctx.lineTo(W2 + 115 * dpr, H2 - 58 * dpr); ctx.moveTo(W2 - 115 * dpr, H2 - 54 * dpr); ctx.lineTo(W2 + 115 * dpr, H2 - 54 * dpr); ctx.stroke();
      if (wait.sub) text(wait.sub, H2 - 26 * dpr, 17, '#b8b2a5');
      text('Click to start', H2 + 70 * dpr, 18, '#8fd694', 1);
    }
    drawXhair();
  }
  function drawXhair() {
    const c = 6 * dpr, g = 4 * dpr;
    ctx.strokeStyle = S.xc; ctx.fillStyle = S.xc; ctx.lineWidth = 2 * dpr; ctx.beginPath();
    if (S.xhair === 'cross') { ctx.moveTo(W2 - g - c, H2); ctx.lineTo(W2 - g, H2); ctx.moveTo(W2 + g, H2); ctx.lineTo(W2 + g + c, H2); ctx.moveTo(W2, H2 - g - c); ctx.lineTo(W2, H2 - g); ctx.moveTo(W2, H2 + g); ctx.lineTo(W2, H2 + g + c); ctx.stroke(); }
    else if (S.xhair === 'circle') { ctx.arc(W2, H2, 7 * dpr, 0, Math.PI * 2); ctx.stroke(); }
    ctx.fillRect(W2 - dpr, H2 - dpr, 2 * dpr, 2 * dpr);
  }

  function frame() {
    const t = now(), dt = Math.min(0.05, t - last) || 0.016; last = t;
    const mv = Math.hypot(ax, ay) * curDpc(); ax = ay = 0;
    spd = spd * 0.5 + (mv / dt) * 0.5;
    vyaw = vyaw * 0.6 + ((cam.yaw - lastYaw) / dt) * 0.4; lastYaw = cam.yaw;
    if (R && !R.paused && locked()) step(dt, mv);
    else if (!R && !wait && !locked()) { cam.yaw += 3 * dt; cam.pitch = Math.sin(t / 4) * 4; lastYaw = cam.yaw; }
    draw(t);
    if (hooks.hud) hooks.hud(R && !wait ? hudInfo() : null);
    requestAnimationFrame(frame);
  }
  function hudInfo() {
    const acc = R.hits + R.miss ? Math.round(R.hits / (R.hits + R.miss) * 100) : 100;
    if (R.dur) return { name: R.d.name, prog: R.c / R.dur, left: Math.max(0, Math.ceil(R.dur - R.c)) + 's', acc, hits: R.hits, track: R.d.type === 'track' ? Math.round(R.tk.t ? R.tk.on / R.tk.t * 100 : 0) : null };
    return { name: R.d.name, prog: (R.hits + R.to) / R.count, left: `${R.hits + R.to}/${R.count}`, acc, hits: R.hits, track: null };
  }

  /* ---------- input ---------- */
  const locked = () => !!cv && document.pointerLockElement === cv;
  async function lock() {
    if (!ac) { try { ac = new (window.AudioContext || window.webkitAudioContext)(); } catch (e) {} }
    if (locked()) return true;
    const p = new Promise(res => { lockWaiters.push(res); setTimeout(() => res(locked()), 3000); });
    try { const q = cv.requestPointerLock({ unadjustedMovement: true }); if (q && q.then) await q; raw = true; }
    catch (e) { try { const q = cv.requestPointerLock(); if (q && q.then) await q; raw = false; } catch (e2) { raw = false; } }
    return p;
  }
  function unlock() { try { if (locked()) document.exitPointerLock(); } catch (e) {} }

  function init(canvas, h) {
    cv = canvas; ctx = cv.getContext('2d'); hooks = h || {};
    const ro = new ResizeObserver(() => { dpr = Math.min(2, window.devicePixelRatio || 1); cv.width = Math.round(cv.clientWidth * dpr); cv.height = Math.round(cv.clientHeight * dpr); });
    ro.observe(cv);
    document.addEventListener('pointerlockchange', () => {
      if (locked()) { skip = 2; const w = lockWaiters; lockWaiters = []; w.forEach(f => f(true)); }
      else if ((R && !R.paused) || wait) { if (R) R.paused = true; hooks.pause && hooks.pause(); }
    });
    document.addEventListener('mousedown', e => { if (locked() && e.button === 0) shoot(); });
    document.addEventListener('mousemove', e => {
      if (!locked()) return;
      if (skip > 0) { skip--; return; }
      const dx = e.movementX, dy = e.movementY;
      if (Math.abs(dx) > 1500 || Math.abs(dy) > 1500) return;
      const k = curDpc(); ax += dx; ay += dy;
      cam.yaw += dx * k; cam.pitch = clamp(cam.pitch - dy * k, -89, 89);
    });
    requestAnimationFrame(frame);
  }

  return {
    SC, init, lock, unlock, locked, start,
    set(o) { Object.assign(S, o); },
    get raw() { return raw; },
    get running() { return !!R; },
    waitScreen(title, sub, go) { wait = { title, sub, go }; },
    resume() { if (R) { R.paused = false; R.pre = 0.8; newSeg(); } },
    abort() { R = null; wait = null; fx = []; unlock(); }
  };
})();
