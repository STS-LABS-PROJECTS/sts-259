// STS-259 — STS LABS by Stereotape Syndicate
// Copyright (C) 2026 STS LABS by Stereotape Syndicate
// SPDX-License-Identifier: GPL-3.0-or-later
//
// STS-259 plugin face, v3 — the 259's own part of the line's plugin layer (ui/src/sts-pro.js): its colours (cobalt on
// the screen, ice for the folded side, gold for what the engine does now), its Quick Controls, the engine's own numbers for
// what the screen draws (the aged sine, the drive into the folder — 0.4 V … 10 V along TIMBRE — the symmetry's DC, the
// five-cell folder's curve, the second path into the saw ↔ M mix, ORDER between them), the overlays that follow the touch,
// and its hooks. The pages are ui/src/c9-v3.js. ui/build.mjs appends this file after the device's code and sts-pro.js.
var V3P = { name: '259', screen: '#5b8fff', deep: '#2a4fa8', light: '#b3d1ff', dim: '#4f73bf', led: '#4d87ff', dimAcid: '#34548f', light2: '#b3d1ff', now: '#ffcf70' };
var V3PAGES = [['OSC', 0], ['TIMBRE', 1], ['PLAY', 2]], PAGES = V3PAGES;

// ---- the Quick Controls ---------------------------------------------------------------------------------------------------------
var QC_DEFAULT = ['timbre', 'sym', 'order', 'm_index', 'vol'], QC = QC_DEFAULT.slice();
var QC_NAMES = { p_freq: 'Principal frequency', p_fine: 'Principal fine', p_sine: 'Sine shape', timbre: 'Timbre', sym: 'Symmetry', order: 'Order', m_freq: 'Modulation frequency', m_fine: 'Modulation fine', m_index: 'Modulation index', plock: 'Phase lock',
  ea: 'Attack', ed: 'Decay', es: 'Sustain', er: 'Release', velamt: 'Velocity', env_timbre: 'Env › timbre', env_index: 'Env › index', vel_timbre: 'Velocity › timbre', glide: 'Portamento', vol: 'Volume', tune: 'Tune' };
var V3QCLAB = { p_freq: 'FREQUENCY', p_fine: 'FINE', p_sine: 'SINE SHAPE', timbre: 'TIMBRE', sym: 'SYMMETRY', order: 'ORDER', m_freq: 'MOD FREQ', m_fine: 'MOD FINE', m_index: 'INDEX', plock: 'LOCK',
  ea: 'ATTACK', ed: 'DECAY', es: 'SUSTAIN', er: 'RELEASE', velamt: 'VELOCITY', env_timbre: 'ENV › TIMBRE', env_index: 'ENV › INDEX', vel_timbre: 'VEL › TIMBRE', glide: 'PORTA', vol: 'VOLUME', tune: 'TUNE' };
var QC_GROUPS = [['Principal', ['p_freq', 'p_fine', 'p_sine']], ['Timbre', ['timbre', 'sym', 'order']], ['Modulation', ['m_freq', 'm_fine', 'm_index', 'plock']], ['Envelope', ['ea', 'ed', 'es', 'er', 'velamt', 'env_timbre', 'env_index', 'vel_timbre']], ['Play', ['glide', 'tune', 'vol']]];
var QC_CHOICES = []; QC_GROUPS.forEach(function (gq) { QC_CHOICES = QC_CHOICES.concat(gq[1]); });

// ---- the engine's numbers, for drawing only ------------------------------------------------------------
function c9Drive(te) { return KDRIVE.DRIVE_MIN * Math.pow(KDRIVE.DRIVE_SPAN, clamp01(te)); }
/** the TIMBRE the engine plays now (from the drive it reports), or the knob's */
function c9TeNow() { if (eng.active > 0 && eng.drv > 0) return clamp01(Math.log(eng.drv / KDRIVE.DRIVE_MIN) / Math.log(KDRIVE.DRIVE_SPAN)); return null; }
function c9Te() { var t = c9TeNow(); return t === null ? shown.timbre / 100 : t; }
function modNow(k) { if (k !== 'timbre') return null; var t = c9TeNow(); return t === null ? null : t * 100; }
/** one sample of the final wave at phase p (0 … 1) and TIMBRE te: the folder path and the second path, mixed by ORDER */
function c9Sample(p, te) {
  var sn = Math.sin(2 * Math.PI * p), sa = sn + KDRIVE.AGE * (shown.p_sine / 100) * (sn * sn - 0.5), sym = shown.sym / 100;
  var fold = foldCurve(c9Drive(te) * (sa + KDRIVE.SYM_V * sym)) / 3.4;
  var sw = 2 * p - 1, sq = p < 0.5 ? 1 : -1, mm = sq * (1 - KDRIVE.M_DIP * (0.5 - 0.5 * Math.cos(4 * Math.PI * p))), wsel = (sym + 1) * 0.5;
  var op = sa + ((sw * (1 - wsel) + mm * wsel) - sa) * te;
  return fold + (op - fold) * (shown.order / 100);
}
function c9Wave(te, N) { var out = [], pk = 1e-6, i; for (i = 0; i < N; i++) { var v = c9Sample((2 * i / N) % 1, te); out.push(v); pk = Math.max(pk, Math.abs(v)); } return { w: out, pk: pk }; }
function c9Note() { var lv = leadVoice(); return lv >= 0 && eng.v[lv].hz > 0 ? 69 + 12 * Math.log(eng.v[lv].hz / 440) / Math.LN2 : null; }

// ---- the overlays that follow the touch ---------------------------------------------------------------------------------------
function v3ProductTouchKind(k) {
  if (/^(timbre|sym|order|p_sine)$/.test(k)) return page === 0 || page === 1 ? 'route' : 'readout';   // the screen draws them itself
  if (/^(ea|ed|es|er)$/.test(k)) return 'env';
  return 'readout';
}
function v3RouteText(k) { return (QC_NAMES[k] || spec[k].n).toUpperCase() + '  ' + fmt(k, vals[k]); }
function c9EnvG(x, w, Y) { var e = { a: envT(vals.ea), d: envT(vals.ed) / 2, s: vals.es / 100, r: envT(vals.er) / 2 }; return v3adsrGeom(e, x, w, Y, function (u) { return u; }, v3expFall); }
function v3ProductTouch(tc, H) {
  if (tc.kind === 'env') {
    var x = H.x0 + 70, w = H.w0 - 140, y = H.y0 + 68, h = 108, Y = function (l) { return y + h - (h - 6) * l - 3; }, G = c9EnvG(x, w, Y), st = { ea: 'a', ed: 'd', es: 's', er: 'r' }[tc.key], lv = leadVoice();
    v3envTouch(H, G, st, v3adsrLab(G, st, Y, x), lv >= 0 ? eng.v[lv].env : null, 'ENVELOPE', [['ea', 'A', fmt('ea', vals.ea)], ['ed', 'D', fmt('ed', vals.ed)], ['es', 'S', fmt('es', vals.es)], ['er', 'R', fmt('er', vals.er)]]);
    return true;
  }
  return false;
}

// ---- the 259's hooks into the line's plugin layer (ui/src/sts-pro.js) ---------------------------------------------------------
function productPage() { if (page === 0) v3Page(c9OscScreen, c9OscDeck); else if (page === 1) v3Page(c9TimbreScreen, c9TimbreDeck); else v3Page(c9PlayScreen, c9PlayDeck); }
function productPanelOpen() { return false; }
function productClick(r, x, y, cmd, sh) {
  if (r.kind === 'c9fold') { gestureStart(); drag = { id: 'c9fold', x: x, y: y, t: vals.timbre, s: vals.sym, w: r.w, h: r.h }; v3ShowTouch('timbre'); return true; }
  if (r.kind === 'c9surf') { gestureStart(); drag = { id: 'c9surf', x: x, t: vals.timbre, w: r.w }; v3ShowTouch('timbre'); return true; }
  return false;
}
function productDrag(x, y, but, cmd, sh) {
  if (drag.id === 'c9fold') {   // the folder: sideways TIMBRE (the swing), up and down SYMMETRY
    if (!but) { drag = null; gestureEnd(); v3EndTouch(); dirty = true; return true; }
    var f = sh ? 0.1 : 1, dx = x - drag.x, dy = drag.y - y;
    setVal('timbre', Math.max(0, Math.min(100, drag.t + dx / drag.w * 100 * f))); setVal('sym', Math.max(-100, Math.min(100, drag.s + dy / drag.h * 200 * f)));
    v3ShowTouch(Math.abs(dx) >= Math.abs(dy) ? 'timbre' : 'sym'); return true;
  }
  if (drag.id === 'c9surf') {   // the surface: sideways (along its depth) TIMBRE
    if (!but) { drag = null; gestureEnd(); v3EndTouch(); dirty = true; return true; }
    setVal('timbre', Math.max(0, Math.min(100, drag.t + (x - drag.x) / drag.w * 100 * (sh ? 0.1 : 1)))); v3ShowTouch('timbre'); return true;
  }
  return false;
}
function productTip(id) {
  if (id.indexOf('bt:') === 0) return [{ 0: 'OSC', 1: 'TIMBRE', 2: 'PLAY' }[+id.slice(3)], { 0: 'The principal oscillator, the folder and the modulation oscillator', 1: 'The timbre in depth; the envelope and what it moves', 2: 'The voices, the pitch and the output' }[+id.slice(3)]];
  if (id === 'c9fold') return ['Folder', 'Drag sideways for TIMBRE (how far the sine swings), up or down for SYMMETRY (Shift: finer)'];
  if (id === 'c9surf') return ['Timbre', 'Drag sideways along the depth for TIMBRE (Shift: finer)'];
  return undefined;
}
