// STS-259 — STS LABS by Stereotape Syndicate
// Copyright (C) 2026 STS LABS by Stereotape Syndicate
// SPDX-License-Identifier: GPL-3.0-or-later
//
// STS-259 plugin face, v3 — the pages on the line's kit (ui/src/sts-v3-kit.js, sts-v3-synth.js):
//   OSC    — the wave fold live: the sine as it goes in (its swing in volts, the symmetry's offset), the folder's curve with
//            the stretch the sine sweeps lit and the point the lead voice is at, and the wave that comes out (the engine's
//            scope when a note plays); drag the folder sideways for TIMBRE, up and down for SYMMETRY. The deck: the
//            principal oscillator, the timbre section and the modulation oscillator
//   TIMBRE — the folded wave in depth along TIMBRE, the slice the engine plays lit; drag along it. The deck: the envelope
//            and what it and the velocity move
//   PLAY   — the voices with their fold voltage now; voices, pitch and output
// Names start c9 / v3.

// ---- OSC ---------------------------------------------------------------------------------------------------------------------------
function c9OscScreen() {
  var x = V3X, y = V3Y, w = V3W, lv = leadVoice(), live = lv >= 0, te = c9Te(), drv = c9Drive(te), sym = shown.sym / 100, i;
  var note = c9Note();
  v3ScreenHead('FOLD', 'SWING ' + drv.toFixed(1) + ' V · SYMMETRY ' + fmt('sym', vals.sym) + ' · ORDER ' + fmt('order', vals.order) + ' · OUT ' + spec.p_out.e[Math.round(vals.p_out)].toUpperCase());
  g.save(); if (g.set_alpha) g.set_alpha(Math.max(0, 1 - 1.3 * V3A.dim));
  var C = V3C.amber, S = V3C.cream, N = live ? V3C.cyan : C, top = y + 60, h = 160, mid = top + h / 2;
  // in: the sine, as many volts as TIMBRE swings it, offset by SYMMETRY, on the folder's ±10 V scale
  var ix = x + 30, iw = 230, VM = 10;
  hline(ix, ix + iw, mid, C, 0.18); text('IN', ix, top - 6, F3B, 11, C, 0.6, 0, 1.4); text('±10 V', ix + iw, top - 6, F3NM, 11, V3C.amberText, 1, 1, 0);
  var pts = []; for (i = 0; i <= 160; i++) { var p = 2 * i / 160, sn = Math.sin(2 * Math.PI * p), sa = sn + KDRIVE.AGE * (shown.p_sine / 100) * (sn * sn - 0.5); pts.push([ix + iw * i / 160, mid - (h / 2) * Math.max(-1, Math.min(1, drv * (sa + KDRIVE.SYM_V * sym) / VM))]); }
  v3path(pts); glowOn(S, 4, 0.8); rgba(S, 1); g.set_line_width(1.8); g.set_line_join('round'); g.stroke(); glowOff();
  // the folder: its curve over ±10 V, the stretch the sine sweeps lit, the lead voice's point (drag: TIMBRE · SYMMETRY)
  var fx = x + 300, fw = 300, YM = 3.4, X = function (v) { return fx + fw * (v + VM) / (2 * VM); }, Y = function (o) { return mid - (h / 2 - 4) * Math.max(-1, Math.min(1, o / YM)); };
  R.push({ id: 'c9fold', kind: 'c9fold', x: fx, y: top, w: fw, h: h });
  hline(fx, fx + fw, mid, C, 0.18); vline(X(0), top, top + h, C, 0.18); text('FOLDER', fx, top - 6, F3B, 11, C, 0.6, 0, 1.4);
  var sw0 = drv * (KDRIVE.SYM_V * sym - 1 - KDRIVE.AGE * 0.5 * shown.p_sine / 100), sw1 = drv * (KDRIVE.SYM_V * sym + 1), a0 = Math.max(-VM, sw0), a1 = Math.min(VM, sw1);
  if (a1 > a0) fillBox(X(a0), top, X(a1) - X(a0), h, 2, C, 0.08 + 0.06 * v3hov('c9fold'));
  pts = []; for (i = 0; i <= 200; i++) { var v = -VM + 2 * VM * i / 200; pts.push([X(v), Y(foldCurve(v))]); }
  v3path(pts); rgba(C, 0.35); g.set_line_width(1.2); g.stroke();
  if (a1 > a0) { pts = []; for (i = 0; i <= 120; i++) { var v2 = a0 + (a1 - a0) * i / 120; pts.push([X(v2), Y(foldCurve(v2))]); } v3path(pts); glowOn(C, 6, 0.85); rgba(C, 1); g.set_line_width(2.2); g.set_line_join('round'); g.stroke(); glowOff(); }
  if (live) { var fv = Math.max(-VM, Math.min(VM, eng.foldv)); v3circle(X(fv), Y(foldCurve(fv)), 4.5); glowOn(V3C.cyan, 5, 0.9); rgba(V3C.cyan, 1); g.fill(); glowOff(); dirty = true; }
  // out: two cycles of the final wave from the engine's numbers, and the engine's own scope over it when a note plays
  var ox = x + 640, ow = w - 662, W = c9Wave(te, 256);
  hline(ox, ox + ow, mid, C, 0.18); text('OUT', ox, top - 6, F3B, 11, C, 0.6, 0, 1.4);
  pts = []; for (i = 0; i < 256; i++) pts.push([ox + ow * i / 255, mid - (h / 2 - 6) * W.w[i] / W.pk]);
  v3path(pts); glowOn(C, live ? 2 : 6, 0.85); rgba(C, live ? 0.4 : 1); g.set_line_width(live ? 1.2 : 2.2); g.set_line_join('round'); g.stroke(); glowOff();
  if (live && scope.length && eng.v[lv].hz > 0) {
    var per = Math.max(8, Math.min(Q.SCOPE_LEN / 2, eng.fs / eng.v[lv].hz)), n = Math.min(Q.SCOPE_LEN, Math.round(per * 2)), st = Q.SCOPE_LEN - n, pk = 1e-6;
    for (i = st; i < Q.SCOPE_LEN; i++) pk = Math.max(pk, Math.abs(scope[i]));
    pts = []; for (i = st; i < Q.SCOPE_LEN; i++) pts.push([ox + ow * (i - st) / n, mid - (h / 2 - 6) * scope[i] / pk]);
    v3path(pts); glowOn(V3C.cyan, 5, 0.9); rgba(V3C.cyan, 1); g.set_line_width(2); g.set_line_join('round'); g.stroke(); glowOff();
    if (note !== null) text(noteName(note), ox + ow, top - 6, F3N, 14, V3C.cyan, 1, 1, 0);
  }
  g.restore();
}
function c9OscDeck() {
  var T0 = V3TOP, EY = V3EY, mod = Math.abs(vals.m_index) > 0.5;
  // PRINCIPAL: frequency (keyboard or free), fine, tracking, sine shape; what the voice hears
  v3title(24, 520, T0 + 12, 'PRINCIPAL');
  v3tog('p_kbd', 24, T0 + 26, 110, 30, 'KEYBOARD');
  v3seg('sw:p_out', 'p_out', 146, T0 + 26, 374, 30, ['SINE', 'SQUARE', 'FINAL', 'MOD OSC'], 4, { noLed: true });
  [['p_freq', 'FREQUENCY', 28], ['p_fine', 'FINE', 18], ['p_track', 'TRACKING', 18], ['p_sine', 'SINE SHAPE', 18]].forEach(function (q, j) { v3knob(q[0], 24 + 496 / 4 * (j + 0.5), T0 + 128, q[2], q[1], T0 + 176); });
  // TIMBRE: the folder's drive, its symmetry, the order of the two paths
  v3title(560, 1076, T0 + 12, 'TIMBRE');
  [['timbre', 'TIMBRE', 32], ['sym', 'SYMMETRY', 24], ['order', 'ORDER', 24]].forEach(function (q, j) { v3knob(q[0], 560 + 516 / 3 * (j + 0.5), T0 + 116, q[2], q[1], T0 + 172); });
  // MODULATION: its range and wave, frequency, fine, keyboard, index, where it goes, phase lock
  v3title(24, 1076, EY + 6, 'MODULATION');
  v3seg('sw:m_range', 'm_range', 24, EY + 20, 150, 30, ['LOW', 'HIGH'], 4, { noLed: true });
  v3seg('sw:m_wave', 'm_wave', 24, EY + 58, 150, 30, ['TRI', 'SQR', 'SAW'], 4, { noLed: true });
  v3tog('m_kbd', 24, EY + 96, 150, 30, 'KEYBOARD');
  [['m_freq', 'FREQUENCY', 22], ['m_fine', 'FINE', 16], ['m_index', 'INDEX', 22], ['plock', 'PHASE LOCK', 16]].forEach(function (q, j) { v3knob(q[0], 214 + 520 / 4 * (j + 0.5), EY + 80, q[2], q[1], EY + 124); });
  [['m_pitch', 'PITCH'], ['m_amp', 'AMP'], ['m_timbre', 'TIMBRE']].forEach(function (q, j) { v3tog(q[0], 776, EY + 20 + j * 38, 300, 30, '› ' + q[1]); if (!mod) { g.new_path(); g.rectangle(776, EY + 20 + j * 38, 300, 30); rgba(V3C.deckTop, 0.4); g.fill(); } });
}

// ---- TIMBRE ------------------------------------------------------------------------------------------------------------------------
function c9TimbreScreen() {
  var x = V3X, y = V3Y, w = V3W, now = c9TeNow(), te = now === null ? shown.timbre / 100 : now, live = now !== null, j, i;
  v3ScreenHead('TIMBRE ' + Math.round(te * 100) + '%', 'SWING ' + c9Drive(te).toFixed(1) + ' V' + (Math.abs(vals.env_timbre) > 0.5 ? ' · ENV ' + fmt('env_timbre', vals.env_timbre) : '') + (vals.vel_timbre > 0.5 ? ' · VEL ' + fmt('vel_timbre', vals.vel_timbre) : ''));
  g.save(); if (g.set_alpha) g.set_alpha(Math.max(0, 1 - 1.3 * V3A.dim));
  var ns = 16, x0 = x + 60, sw = 560, y0 = y + 206, dx = 18, dy = -9.5, amp = 34, cur = Math.round(te * (ns - 1)), C = V3C.amber;
  for (j = ns - 1; j >= 0; j--) {
    var W = c9Wave(j / (ns - 1), 192), bx = x0 + j * dx, by = y0 + j * dy, pts = [];
    for (i = 0; i < 192; i++) pts.push([bx + sw * i / 191, by - amp * W.w[i] / W.pk]);
    v3path(pts); g.line_to(pts[191][0], by + amp * 1.1); g.line_to(pts[0][0], by + amp * 1.1); g.close_path(); rgba(BLACK, 1); g.fill();
    v3path(pts);
    if (j === cur) { glowOn(live ? V3C.cyan : C, 6, 0.85); rgba(live ? V3C.cyan : C, 1); g.set_line_width(2.4); }
    else { rgba(C, 0.1 + 0.45 * (1 - Math.abs(j - cur) / ns)); g.set_line_width(0.9); }
    g.set_line_join('round'); g.stroke(); glowOff();
  }
  { var Wc = c9Wave(cur / (ns - 1), 192), cpts = []; for (i = 0; i < 192; i++) cpts.push([x0 + cur * dx + sw * i / 191, y0 + cur * dy - amp * Wc.w[i] / Wc.pk]);   // the slice played, over the ones in front of it
    v3path(cpts); glowOn(live ? V3C.cyan : C, 6, 0.85); rgba(live ? V3C.cyan : C, 1); g.set_line_width(2.4); g.set_line_join('round'); g.stroke(); glowOff(); }
  var ax0 = x0 + sw + 30, ay0 = y0 + 10, ax1 = ax0 + (ns - 1) * dx, ay1 = ay0 + (ns - 1) * dy;
  g.new_path(); g.move_to(ax0, ay0); g.line_to(ax1, ay1); rgba(C, 0.3); g.set_line_width(1); g.stroke();
  text('0', ax0 + 8, ay0 + 4, F3NM, 11, V3C.amberText, 1, 0, 0); text('100%', ax1 + 8, ay1 + 4, F3NM, 11, V3C.amberText, 1, 0, 0); text('TIMBRE', ax1 + 8, ay1 - 12, F3B, 11, V3C.amberText, 1, 0, 1.4);
  R.push({ id: 'c9surf', kind: 'c9surf', x: x0 - 10, y: y + 52, w: sw + (ns - 1) * dx + 20, h: 186 });
  if (live) dirty = true;
  g.restore();
}
function c9TimbreDeck() {
  var T0 = V3TOP, EY = V3EY, lv = leadVoice();
  // ENVELOPE: drawn (the lead voice's level now beside it)
  v3title(24, 640, T0 + 12, 'ENVELOPE');
  var lx = 24, ly = T0 + 26, lw = 616, lh = 190, ex = lx + 14, ew = lw - 40, ey = ly + 12, eh = lh - 24, Y = function (l) { return ey + eh - (eh - 4) * l - 2; };
  v3lcd(lx, ly, lw, lh); v3envLcd(c9EnvG(ex, ew, Y), ex, ey, ew, eh, lv >= 0 ? eng.v[lv].env : null);
  // what the envelope and the velocity move
  v3title(680, 1076, T0 + 12, 'MOVES TIMBRE');
  v3knob('env_timbre', 750, T0 + 110, 24, 'ENVELOPE', T0 + 164); v3knob('vel_timbre', 880, T0 + 110, 24, 'VELOCITY', T0 + 164); v3knob('env_index', 1010, T0 + 110, 24, 'ENV › INDEX', T0 + 164);
  // the envelope's knobs and the velocity's depth
  v3title(24, 1076, EY + 6, 'ADSR');
  [['ea', 'ATTACK'], ['ed', 'DECAY'], ['es', 'SUSTAIN'], ['er', 'RELEASE'], ['velamt', 'VELOCITY']].forEach(function (q, j) { v3knob(q[0], 24 + 1052 / 5 * (j + 0.5), EY + 86, 22, q[1], EY + 128); });
}

// ---- PLAY --------------------------------------------------------------------------------------------------------------------------
function c9Sounding(v) { return eng.v[v].env > 0.003; }
function c9PlayScreen() {
  var x = V3X, y = V3Y, w = V3W, poly = Math.round(vals.vmode) === 1, nv = poly ? Math.round(vals.pvoices) : 1, act = 0, v;
  for (v = 0; v < Q.VOICES; v++) if (c9Sounding(v)) act++;
  v3ScreenHead(poly ? 'POLY ' + nv : 'MONO', (vals.legato > 0.5 ? 'LEGATO · ' : '') + (vals.hold > 0.5 ? 'HOLD · ' : '') + 'PORTA ' + fmt('glide', vals.glide).toUpperCase());
  if (V3A.headA > 0.01) { glowOn(act ? V3C.cyan : V3C.amber, 3, 0.8); text(act + ' / ' + nv, x + w - 104, y + 36, F3N, 20, act ? V3C.cyan : V3C.amber, V3A.headA, 1, 0); glowOff(); text('SOUNDING', x + w - 22, y + 35, F3B, 11, act ? V3C.cyan : V3C.amber, 0.6 * V3A.headA, 1, 1.2); }
  // each voice: its note, its level, where its sine is on the folder now (its fold voltage)
  var gx = x + 22, gy = y + 52, gw = w - 44, gh = 186, cols = 4, gap = 12, cw = (gw - gap * (cols - 1)) / cols, ch = (gh - gap) / 2;
  for (v = 0; v < 8; v++) {
    var e = eng.v[v], on = c9Sounding(v), over = v >= nv, cx = gx + (v % cols) * (cw + gap), cy = gy + Math.floor(v / cols) * (ch + gap);
    rr(cx + 0.5, cy + 0.5, cw - 1, ch - 1, 3); rgba(on ? V3C.cyan : V3C.amber, on ? 0.55 : over ? 0.07 : 0.14); g.set_line_width(1); g.stroke();
    text('VOICE ' + (v + 1), cx + 10, cy + 17, F3B, 11, V3C.amber, over ? 0.25 : 0.6, 0, 1.2);
    if (over) { text('OFF', cx + cw - 10, cy + 17, F3B, 11, V3C.amber, 0.25, 1, 1.2); continue; }
    if (!on) { text('IDLE', cx + cw - 10, cy + 17, F3B, 11, V3C.amber, 0.35, 1, 1.2); continue; }
    dirty = true;
    text(e.hz > 0 ? noteName(69 + 12 * Math.log(e.hz / 440) / Math.LN2) : '', cx + cw - 10, cy + 18, F3N, 14, V3C.cyan, 1, 1, 0);
    var fx = cx + 10, fw = cw - 20, fy = cy + ch / 2 + 6, fh = ch / 2 - 14, X = function (q) { return fx + fw * (q + 10) / 20; }, pts = [];
    for (var i = 0; i <= 60; i++) { var q = -10 + 20 * i / 60; pts.push([X(q), fy - fh * Math.max(-1, Math.min(1, foldCurve(q) / 3.4))]); }
    v3path(pts); rgba(V3C.cyan, 0.35); g.set_line_width(1); g.stroke();
    var fq = Math.max(-10, Math.min(10, e.fv)); v3circle(X(fq), fy - fh * Math.max(-1, Math.min(1, foldCurve(fq) / 3.4)), 3.5); glowOn(V3C.cyan, 4, 0.9); rgba(V3C.cyan, 1); g.fill(); glowOff();
    fillBox(cx + 10, cy + ch - 8, (cw - 20) * clamp01(e.env), 3, 1, V3C.cyan, 1);
  }
}
function c9PlayDeck() {
  var T0 = V3TOP, EY = V3EY, poly = Math.round(vals.vmode) === 1;
  v3title(24, 520, T0 + 12, 'VOICES');
  v3seg('sw:vmode', 'vmode', 24, T0 + 26, 236, 30, ['MONO', 'POLY'], 4);
  v3tog('legato', 268, T0 + 26, 120, 30, 'LEGATO'); v3tog('hold', 400, T0 + 26, 120, 30, 'HOLD');
  v3knob('pvoices', 130, T0 + 130, 24, 'POLY VOICES', T0 + 176, { dim: !poly });
  v3title(560, 1076, T0 + 12, 'PITCH');
  [['glide', 'PORTA', 28], ['bendv', 'BEND', 22], ['tune', 'TUNE', 22]].forEach(function (q, j) { v3knob(q[0], 560 + 516 / 3 * (j + 0.5), T0 + 120, q[2], q[1], T0 + 172); });
  v3title(24, 1076, EY + 6, 'OUTPUT');
  v3knob('vol', 130, EY + 86, 26, 'VOLUME', EY + 128);
  v3seg('sw:hq', 'hq', 260, EY + 72, 200, 30, ['OS 2×', 'OS 4×'], 4, { noLed: true });
}
