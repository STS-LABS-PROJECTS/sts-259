// STS-259 — STS LABS by Stereotape Syndicate
// Copyright (C) 2026 STS LABS by Stereotape Syndicate
// SPDX-License-Identifier: GPL-3.0-or-later
//
// The voice engine: written first in GenExpr for the instrument's Max for Live version and translated to C++; this is
// now its source. tools/c9-render.cpp renders it without a host (see the README).
#include "C9Gen.h"
#include <cstring>
#include <cmath>
#include <algorithm>

static inline double gx_min(double a, double b) { return a < b ? a : (b < a ? b : a); }
static inline double gx_max(double a, double b) { return a > b ? a : (b > a ? b : a); }
static inline double gx_sign(double x) { return x > 0 ? 1.0 : x < 0 ? -1.0 : x; }
static inline double gx_clamp(double x, double a, double b) { return x < a ? a : x > b ? b : x; }
static inline double gx_mix(double a, double b, double t) { return a + (b - a) * t; }
static inline double gx_fract(double x) { return x - std::floor(x); }
static inline double gx_fixdenorm(double x) { return std::fabs(x) < 1e-30 ? 0.0 : x; }
static inline double gx_fixnan(double x) { return std::isfinite(x) ? x : 0.0; }
static inline double gx_peek(const GxBuf& b, double i, double c = 0)
{
  const double fi = std::floor(i), fc = std::floor(c);
  if (!b.data || fi < 0 || fi >= b.len || fc < 0 || fc >= b.ch) return 0.0;
  return b.data[(int) fc * b.len + (int) fi];
}
static inline void gx_poke(GxBuf& b, double v, double i, double c = 0)
{
  const double fi = std::floor(i), fc = std::floor(c);
  if (!b.data || fi < 0 || fi >= b.len || fc < 0 || fc >= b.ch) return;
  b.data[(int) fc * b.len + (int) fi] = v;
}
static inline double gx_dim(const GxBuf& b) { return b.data ? b.len : 0; }
static inline double gx_channels(const GxBuf& b) { return b.data ? b.ch : 0; }

static double f_blep(double v_t, double v_dt)
{
  double v_r = 0, v_x = 0;
v_r = (0.0);
if ((((v_t) < (v_dt)) ? 1.0 : 0.0)) {
v_x = (v_t / v_dt);
v_r = (((v_x + v_x) - (v_x * v_x)) - (1.0));
} else if ((((v_t) > (((1.0) - v_dt))) ? 1.0 : 0.0)) {
v_x = (((v_t - (1.0))) / v_dt);
v_r = ((((v_x * v_x) + v_x) + v_x) + (1.0));
}
return v_r;
return 0;
}

static double f_softlim(double v_x)
{
  double v_a = 0;
v_a = std::fabs(v_x);
return (((((v_a) <= ((0.7))) ? 1.0 : 0.0)) ? (v_x) : ((((((((v_x) > ((0.0))) ? 1.0 : 0.0)) ? ((1.0)) : ((-(1.0))))) * (((0.7) + ((0.3) * std::tanh((((v_a - (0.7))) / (0.3)))))))));
return 0;
}

static const char* const kParamNames[37] = { "p_freq", "p_fine", "p_kbd", "p_track", "p_sine", "p_out", "timbre", "sym", "order", "m_range", "m_freq", "m_fine", "m_kbd", "m_wave", "m_index", "m_pitch", "m_amp", "m_timbre", "plock", "m_sync", "ea", "ed", "es", "er", "velamt", "env_timbre", "env_index", "vel_timbre", "glide", "legato", "hq", "tune", "bend", "bendv", "vol", "voices", "wheel" };
static const double kParamMin[37] = { 0.0, -1, 0.0, 0.0, 0.0, 0.0, 0.0, -1, 0.0, 0.0, 0.0, -1, 0.0, 0.0, -1, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, -1, -1, 0.0, 0.0, 0.0, 0.0, -1, -1, 0.0, 0.0, 1.0, 0.0 };
static const double kParamMax[37] = { 1.0, 1.0, 1.0, 1.0, 1.0, 3.0, 1.0, 1.0, 1.0, 1.0, 1.0, 1.0, 1.0, 2.0, 1.0, 1.0, 1.0, 1.0, 1.0, 1.0, 1.0, 1.0, 1.0, 1.0, 1.0, 1.0, 1.0, 1.0, 1.0, 1.0, 1.0, 1.0, 1.0, 12.0, 4.0, 8.0, 1.0 };

C9Gen::C9Gen()
{
  s_vs.assign((size_t) 136 * 1, 0.0); b_vs.data = s_vs.data(); b_vs.len = 136; b_vs.ch = 1;
  s_comp.assign((size_t) 33 * 1, 0.0); b_comp.data = s_comp.data(); b_comp.len = 33; b_comp.ch = 1;
  s_firl.assign((size_t) 94 * 1, 0.0); b_firl.data = s_firl.data(); b_firl.len = 94; b_firl.ch = 1;
  s_fqal.assign((size_t) 30 * 1, 0.0); b_fqal.data = s_fqal.data(); b_fqal.len = 30; b_fqal.ch = 1;
}

void C9Gen::reset(double fs)
{
  fs_ = fs; ns_ = 2463534242u;
  g_p_freq = 0.5;
  g_p_fine = 0.0;
  g_p_kbd = 1.0;
  g_p_track = 0.0;
  g_p_sine = 0.35;
  g_p_out = 2.0;
  g_timbre = 0.0;
  g_sym = 0.0;
  g_order = 0.0;
  g_m_range = 1.0;
  g_m_freq = 0.5;
  g_m_fine = 0.0;
  g_m_kbd = 0.0;
  g_m_wave = 0.0;
  g_m_index = 0.0;
  g_m_pitch = 0.0;
  g_m_amp = 0.0;
  g_m_timbre = 0.0;
  g_plock = 0.0;
  g_m_sync = 0.0;
  g_ea = 0.02;
  g_ed = 0.3;
  g_es = 1.0;
  g_er = 0.25;
  g_velamt = 0.5;
  g_env_timbre = 0.0;
  g_env_index = 0.0;
  g_vel_timbre = 0.0;
  g_glide = 0.0;
  g_legato = 1.0;
  g_hq = 1.0;
  g_tune = 0.0;
  g_bend = 0.0;
  g_bendv = 2.0;
  g_vol = 1.0;
  g_voices = 1.0;
  g_wheel = 0.0;
  g_alive = 0.0;
  g_scpos = 0.0;
  g_inited = 0.0;
  g_firp = 0.0;
  g_fqp = 0.0;
  g_dcxl = 0.0;
  g_dcyl = 0.0;
  std::fill(s_vs.begin(), s_vs.end(), 0.0);
  std::fill(s_comp.begin(), s_comp.end(), 0.0);
  std::fill(s_firl.begin(), s_firl.end(), 0.0);
  std::fill(s_fqal.begin(), s_fqal.end(), 0.0);
}

const char* C9Gen::paramName(int i) { return i >= 0 && i < kNumParams ? kParamNames[i] : nullptr; }
int C9Gen::paramIndex(const char* name) const { for (int i = 0; i < kNumParams; i++) if (!std::strcmp(name, kParamNames[i])) return i; return -1; }
void C9Gen::setIndex(int i, double v)
{
  if (i < 0 || i >= kNumParams) return;
  v = v < kParamMin[i] ? kParamMin[i] : v > kParamMax[i] ? kParamMax[i] : v;   // Math.min(max, Math.max(min, v))
  switch (i) { case 0: g_p_freq = v; break; case 1: g_p_fine = v; break; case 2: g_p_kbd = v; break; case 3: g_p_track = v; break; case 4: g_p_sine = v; break; case 5: g_p_out = v; break; case 6: g_timbre = v; break; case 7: g_sym = v; break; case 8: g_order = v; break; case 9: g_m_range = v; break; case 10: g_m_freq = v; break; case 11: g_m_fine = v; break; case 12: g_m_kbd = v; break; case 13: g_m_wave = v; break; case 14: g_m_index = v; break; case 15: g_m_pitch = v; break; case 16: g_m_amp = v; break; case 17: g_m_timbre = v; break; case 18: g_plock = v; break; case 19: g_m_sync = v; break; case 20: g_ea = v; break; case 21: g_ed = v; break; case 22: g_es = v; break; case 23: g_er = v; break; case 24: g_velamt = v; break; case 25: g_env_timbre = v; break; case 26: g_env_index = v; break; case 27: g_vel_timbre = v; break; case 28: g_glide = v; break; case 29: g_legato = v; break; case 30: g_hq = v; break; case 31: g_tune = v; break; case 32: g_bend = v; break; case 33: g_bendv = v; break; case 34: g_vol = v; break; case 35: g_voices = v; break; case 36: g_wheel = v; break; default: break; }
}
double C9Gen::getIndex(int i) const { switch (i) { case 0: return g_p_freq; case 1: return g_p_fine; case 2: return g_p_kbd; case 3: return g_p_track; case 4: return g_p_sine; case 5: return g_p_out; case 6: return g_timbre; case 7: return g_sym; case 8: return g_order; case 9: return g_m_range; case 10: return g_m_freq; case 11: return g_m_fine; case 12: return g_m_kbd; case 13: return g_m_wave; case 14: return g_m_index; case 15: return g_m_pitch; case 16: return g_m_amp; case 17: return g_m_timbre; case 18: return g_plock; case 19: return g_m_sync; case 20: return g_ea; case 21: return g_ed; case 22: return g_es; case 23: return g_er; case 24: return g_velamt; case 25: return g_env_timbre; case 26: return g_env_index; case 27: return g_vel_timbre; case 28: return g_glide; case 29: return g_legato; case 30: return g_hq; case 31: return g_tune; case 32: return g_bend; case 33: return g_bendv; case 34: return g_vol; case 35: return g_voices; case 36: return g_wheel; default: return 0; } }
bool C9Gen::set(const char* name, double v) { const int i = paramIndex(name); if (i < 0) return false; setIndex(i, v); return true; }
bool C9Gen::bind(const char* name, double* data, int len, int ch)
{
  if (!std::strcmp(name, "meter")) { b_meter.data = data; b_meter.len = len; b_meter.ch = ch; return true; }
  if (!std::strcmp(name, "vtab")) { b_vtab.data = data; b_vtab.len = len; b_vtab.ch = ch; return true; }
  return false;
}
GxBuf* C9Gen::data(const char* name)
{
  if (!std::strcmp(name, "vs")) return &b_vs;
  if (!std::strcmp(name, "comp")) return &b_comp;
  if (!std::strcmp(name, "firl")) return &b_firl;
  if (!std::strcmp(name, "fqal")) return &b_fqal;
  return nullptr;
}

void C9Gen::tick(const double* in_, double* out_)
{
  for (int k = 0; k < kNumOut; k++) out_[k] = 0;
  double v_fs = 0, v_osn = 0, v_fos = 0, v_q = 0, v_nv = 0, v_kat = 0, v_kdc = 0, v_krl = 0, v_ttg = 0, v_tng = 0, v_mbase = 0, v_gsec = 0, v_kgl = 0, v_mw = 0, v_po = 0, v_mix0 = 0, v_mix1 = 0, v_mix2 = 0, v_mix3 = 0, v_nact = 0, v_fv0m = 0, v_drvm = 0, v_k = 0, v_vb = 0, v_tb = 0, v_vnote = 0, v_vvel = 0, v_vgate = 0, v_vtrig = 0, v_ltr0 = 0, v_gon0 = 0, v_est0 = 0, v_env0 = 0, v_est1 = 0, v_env1 = 0, v_act = 0, v_vmv = 0, v_vfv = 0, v_vdr = 0, v_vtg = 0, v_vpit = 0, v_vvl = 0, v_ptot = 0, v_fp = 0, v_oct = 0, v_fm = 0, v_ixe = 0, v_tbase = 0, v_vg = 0, v_pp = 0, v_mp = 0, v_fv0 = 0, v_yp = 0, v_cpd = 0, v_tl = 0, v_pull = 0, v_od = 0, v_dtm = 0, v_ya = 0, v_yb = 0, v_yc = 0, v_yd = 0, v_os = 0, v_mwr = 0, v_mtri = 0, v_msq = 0, v_msw = 0, v_mo = 0, v_perr = 0, v_fi = 0, v_dtp = 0, v_sn = 0, v_sa = 0, v_sq = 0, v_te = 0, v_drv = 0, v_fv1 = 0, v_fsg = 0, v_raw = 0, v_cprev = 0, v_cnow = 0, v_ac0 = 0, v_ap0 = 0, v_fr = 0, v_dsl = 0, v_tt = 0, v_ac1 = 0, v_ap1 = 0, v_ac2 = 0, v_ap2 = 0, v_ac3 = 0, v_ap3 = 0, v_ac4 = 0, v_ap4 = 0, v_fo = 0, v_tv = 0, v_tyy = 0, v_ci = 0, v_c0 = 0, v_cf = 0, v_cg = 0, v_fpath = 0, v_sw = 0, v_mm = 0, v_wsel = 0, v_opath = 0, v_fin = 0, v_sel = 0, v_ama = 0, v_yv = 0, v_mb = 0, v_qa = 0, v_qs = 0, v_h0 = 0, v_qs2 = 0, v_h1 = 0, v_s0 = 0, v_s1 = 0, v_pa = 0, v_start = 0, v_so = 0, v_hg = 0, v_ha1 = 0, v_ha2 = 0, v_ha3 = 0, v_hv3 = 0, v_hv1 = 0, v_hv2 = 0, v_p_sc = 0;
if ((((g_alive) < ((0.5))) ? 1.0 : 0.0)) {
v_fs = fs_;
v_osn = (((((g_hq) > ((0.5))) ? 1.0 : 0.0)) ? ((4.0)) : ((2.0)));
v_fos = (v_fs * v_osn);
if ((((g_inited) < ((0.5))) ? 1.0 : 0.0)) {
for (v_q = (0.0); (((v_q) < ((8.0))) ? 1.0 : 0.0); v_q += (1.0)) {
gx_poke(b_vs, (4.0), ((v_q * (17.0)) + (6.0)), (0.0));
}
gx_poke(b_comp, (0.50169806150613738), (0.0), (0.0));
gx_poke(b_comp, (0.45368748324074898), (1.0), (0.0));
gx_poke(b_comp, (0.41027133298342611), (2.0), (0.0));
gx_poke(b_comp, (0.37100994161365630), (3.0), (0.0));
gx_poke(b_comp, (0.33550571465769524), (4.0), (0.0));
gx_poke(b_comp, (0.32423811732013808), (5.0), (0.0));
gx_poke(b_comp, (0.32894826754145889), (6.0), (0.0));
gx_poke(b_comp, (0.34279091613911394), (7.0), (0.0));
gx_poke(b_comp, (0.36508349065507023), (8.0), (0.0));
gx_poke(b_comp, (0.39627109485525741), (9.0), (0.0));
gx_poke(b_comp, (0.43610010925920417), (10.0), (0.0));
gx_poke(b_comp, (0.47983026851528016), (11.0), (0.0));
gx_poke(b_comp, (0.51112957970877448), (12.0), (0.0));
gx_poke(b_comp, (0.50250031833240971), (13.0), (0.0));
gx_poke(b_comp, (0.44501248285098827), (14.0), (0.0));
gx_poke(b_comp, (0.36667631021329949), (15.0), (0.0));
gx_poke(b_comp, (0.37437613444082674), (16.0), (0.0));
gx_poke(b_comp, (0.42778362850234330), (17.0), (0.0));
gx_poke(b_comp, (0.49676123885838225), (18.0), (0.0));
gx_poke(b_comp, (0.49694558830227187), (19.0), (0.0));
gx_poke(b_comp, (0.38731337013648254), (20.0), (0.0));
gx_poke(b_comp, (0.41442768492313209), (21.0), (0.0));
gx_poke(b_comp, (0.51272304355786147), (22.0), (0.0));
gx_poke(b_comp, (0.46419031005270744), (23.0), (0.0));
gx_poke(b_comp, (0.50015174730995782), (24.0), (0.0));
gx_poke(b_comp, (0.60131739529019734), (25.0), (0.0));
gx_poke(b_comp, (0.41324487989379488), (26.0), (0.0));
gx_poke(b_comp, (0.38979676378143180), (27.0), (0.0));
gx_poke(b_comp, (0.44557120290501445), (28.0), (0.0));
gx_poke(b_comp, (0.54596824811584066), (29.0), (0.0));
gx_poke(b_comp, (0.60362724837510751), (30.0), (0.0));
gx_poke(b_comp, (0.47630991626590707), (31.0), (0.0));
gx_poke(b_comp, (0.32075152431110415), (32.0), (0.0));
g_inited = (1.0);
}
v_nv = gx_clamp(std::floor((g_voices + (0.5))), (1.0), (8.0));
v_kat = ((1.0) - std::exp(((-(1.466)) / ((gx_max(((0.001) * std::pow((10000.0), g_ea)), (0.0005)) * v_fs)))));
v_kdc = ((1.0) - std::exp(((-(6.9)) / ((gx_max(((0.001) * std::pow((10000.0), g_ed)), (0.0005)) * v_fs)))));
v_krl = ((1.0) - std::exp(((-(6.9)) / ((gx_max(((0.001) * std::pow((10000.0), g_er)), (0.0005)) * v_fs)))));
v_ttg = std::tan(((3.141592653589793 * (1330.0)) / v_fos));
v_tng = (v_ttg / (((1.0) + v_ttg)));
v_mbase = (((((g_m_range) > ((0.5))) ? 1.0 : 0.0)) ? (((27.5) * std::pow((2.0), ((8.0) * g_m_freq)))) : (((0.1) * std::pow((2.0), ((9.1) * g_m_freq)))));
v_mbase = (v_mbase * std::pow((2.0), ((g_m_fine * (700.0)) / (1200.0))));
v_gsec = ((((1.5) * g_glide) * g_glide) / (2.3));
v_kgl = (((((v_gsec) <= ((0.0002))) ? 1.0 : 0.0)) ? ((1.0)) : (((1.0) - std::exp(((-(1.0)) / ((v_gsec * v_fs)))))));
v_mw = std::floor((g_m_wave + (0.5)));
v_po = std::floor((g_p_out + (0.5)));
v_mix0 = (0.0);
v_mix1 = (0.0);
v_mix2 = (0.0);
v_mix3 = (0.0);
v_nact = (0.0);
v_fv0m = (0.0);
v_drvm = (0.0);
for (v_k = (0.0); (((v_k) < ((8.0))) ? 1.0 : 0.0); v_k += (1.0)) {
v_vb = (v_k * (17.0));
v_tb = (v_k * (5.0));
v_vnote = gx_peek(b_vtab, v_tb, (0.0));
v_vvel = gx_peek(b_vtab, (v_tb + (1.0)), (0.0));
v_vgate = gx_peek(b_vtab, (v_tb + (2.0)), (0.0));
v_vtrig = gx_peek(b_vtab, (v_tb + (3.0)), (0.0));
v_ltr0 = gx_peek(b_vs, (v_vb + (1.0)), (0.0));
v_gon0 = gx_peek(b_vs, (v_vb + (0.0)), (0.0));
v_est0 = gx_peek(b_vs, (v_vb + (6.0)), (0.0));
v_env0 = gx_peek(b_vs, (v_vb + (5.0)), (0.0));
if ((((v_k) < (v_nv)) ? 1.0 : 0.0)) {
if ((((v_vtrig) != (v_ltr0)) ? 1.0 : 0.0)) {
gx_poke(b_vs, v_vtrig, (v_vb + (1.0)), (0.0));
gx_poke(b_vs, v_vvel, (v_vb + (4.0)), (0.0));
gx_poke(b_vs, (1.0), (v_vb + (0.0)), (0.0));
gx_poke(b_vs, v_vnote, (v_vb + (2.0)), (0.0));
if (((((((g_glide) <= ((0.0))) ? 1.0 : 0.0)) || ((((v_est0) > ((3.5))) ? 1.0 : 0.0))) ? 1.0 : 0.0)) {
gx_poke(b_vs, v_vnote, (v_vb + (3.0)), (0.0));
}
if ((((v_est0) > ((3.5))) ? 1.0 : 0.0)) {
gx_poke(b_vs, (0.0), (v_vb + (7.0)), (0.0));
gx_poke(b_vs, (0.0), (v_vb + (8.0)), (0.0));
gx_poke(b_vs, (0.0), (v_vb + (9.0)), (0.0));
gx_poke(b_vs, (0.0), (v_vb + (10.0)), (0.0));
gx_poke(b_vs, (0.0), (v_vb + (11.0)), (0.0));
gx_poke(b_vs, (0.0), (v_vb + (12.0)), (0.0));
gx_poke(b_vs, (0.0), (v_vb + (13.0)), (0.0));
gx_poke(b_vs, (0.0), (v_vb + (14.0)), (0.0));
}
gx_poke(b_vs, (0.0), (v_vb + (6.0)), (0.0));
} else if (((((((v_vgate) < ((0.5))) ? 1.0 : 0.0)) && ((((v_gon0) > ((0.5))) ? 1.0 : 0.0))) ? 1.0 : 0.0)) {
gx_poke(b_vs, (0.0), (v_vb + (0.0)), (0.0));
gx_poke(b_vs, (3.0), (v_vb + (6.0)), (0.0));
} else if (((((((v_vgate) > ((0.5))) ? 1.0 : 0.0)) && ((((v_gon0) > ((0.5))) ? 1.0 : 0.0))) ? 1.0 : 0.0)) {
gx_poke(b_vs, v_vnote, (v_vb + (2.0)), (0.0));
if ((((g_legato) < ((0.5))) ? 1.0 : 0.0)) {
gx_poke(b_vs, v_vnote, (v_vb + (3.0)), (0.0));
}
}
}
v_est1 = gx_peek(b_vs, (v_vb + (6.0)), (0.0));
v_env1 = gx_peek(b_vs, (v_vb + (5.0)), (0.0));
v_act = (((((v_est1) < ((3.5))) ? 1.0 : 0.0)) ? ((1.0)) : ((0.0)));
v_vmv = (0.0);
v_vfv = (0.0);
v_vdr = (0.0);
if ((((v_act) > ((0.5))) ? 1.0 : 0.0)) {
v_nact = (v_nact + (1.0));
if ((((v_est1) < ((0.5))) ? 1.0 : 0.0)) {
v_env1 = (v_env1 + ((((1.3) - v_env1)) * v_kat));
if ((((v_env1) >= ((1.0))) ? 1.0 : 0.0)) {
v_env1 = (1.0);
v_est1 = (1.0);
}
} else if ((((v_est1) < ((2.5))) ? 1.0 : 0.0)) {
v_env1 = (v_env1 + (((g_es - v_env1)) * v_kdc));
} else {
v_env1 = (v_env1 - (v_env1 * v_krl));
if ((((v_env1) < ((0.000001))) ? 1.0 : 0.0)) {
v_env1 = (0.0);
v_est1 = (4.0);
}
}
gx_poke(b_vs, v_env1, (v_vb + (5.0)), (0.0));
gx_poke(b_vs, v_est1, (v_vb + (6.0)), (0.0));
v_vtg = gx_peek(b_vs, (v_vb + (2.0)), (0.0));
v_vpit = gx_peek(b_vs, (v_vb + (3.0)), (0.0));
v_vvl = gx_peek(b_vs, (v_vb + (4.0)), (0.0));
v_vpit = (v_vpit + (((v_vtg - v_vpit)) * v_kgl));
gx_poke(b_vs, v_vpit, (v_vb + (3.0)), (0.0));
v_ptot = ((v_vpit + g_tune) + (g_bend * g_bendv));
v_fp = (((((g_p_kbd) > ((0.5))) ? 1.0 : 0.0)) ? ((((440.0) * std::pow((2.0), (((v_ptot - (69.0))) / (12.0)))) * std::pow((2.0), ((8.0) * ((g_p_freq - (0.5))))))) : ((((27.5) * std::pow((2.0), ((8.0) * g_p_freq))) * std::pow((2.0), (((g_tune + (g_bend * g_bendv))) / (12.0))))));
v_fp = (v_fp * std::pow((2.0), ((g_p_fine * (700.0)) / (1200.0))));
v_oct = gx_max((0.0), std::log2((v_fp / (880.0))));
v_fp = (v_fp * std::pow((2.0), ((((g_p_track * (20.0)) * v_oct) * v_oct) / (1200.0))));
v_fm = (((((g_m_kbd) > ((0.5))) ? 1.0 : 0.0)) ? ((v_mbase * std::pow((2.0), (((v_ptot - (57.0))) / (12.0))))) : (v_mbase));
v_ixe = gx_clamp((g_m_index + (g_env_index * v_env1)), (-(1.0)), (1.0));
v_tbase = (((g_timbre + (g_env_timbre * v_env1)) + ((g_vel_timbre * (0.6)) * ((v_vvl - (0.5))))) + ((0.5) * g_wheel));
v_vg = ((v_env1 * ((((1.0) - g_velamt) + (g_velamt * v_vvl)))) * (0.25));
v_pp = gx_peek(b_vs, (v_vb + (7.0)), (0.0));
v_mp = gx_peek(b_vs, (v_vb + (8.0)), (0.0));
v_fv0 = gx_peek(b_vs, (v_vb + (9.0)), (0.0));
v_yp = gx_peek(b_vs, (v_vb + (10.0)), (0.0));
v_cpd = gx_peek(b_vs, (v_vb + (11.0)), (0.0));
v_tl = gx_peek(b_vs, (v_vb + (12.0)), (0.0));
v_pull = gx_peek(b_vs, (v_vb + (13.0)), (0.0));
v_od = gx_peek(b_vs, (v_vb + (14.0)), (0.0));
v_dtm = gx_min((v_fm / v_fos), (0.45));
v_ya = (0.0);
v_yb = (0.0);
v_yc = (0.0);
v_yd = (0.0);
for (v_os = (0.0); (((v_os) < (v_osn)) ? 1.0 : 0.0); v_os += (1.0)) {
v_mp = (v_mp + v_dtm);
v_mwr = (((((v_mp) >= ((1.0))) ? 1.0 : 0.0)) ? ((1.0)) : ((0.0)));
v_mp = (v_mp - std::floor(v_mp));
v_mtri = ((1.0) - ((4.0) * std::fabs((v_mp - (0.5)))));
v_msq = (((((((v_mp) < ((0.5))) ? 1.0 : 0.0)) ? ((1.0)) : ((-(1.0))))) + ((((((g_m_range) > ((0.5))) ? 1.0 : 0.0)) ? ((f_blep(v_mp, v_dtm) - f_blep(gx_fract((v_mp + (0.5))), v_dtm))) : ((0.0)))));
v_msw = ((((2.0) * v_mp) - (1.0)) - ((((((g_m_range) > ((0.5))) ? 1.0 : 0.0)) ? (f_blep(v_mp, v_dtm)) : ((0.0)))));
v_mo = (((((v_mw) < ((0.5))) ? 1.0 : 0.0)) ? (v_mtri) : (((((((v_mw) < ((1.5))) ? 1.0 : 0.0)) ? (v_msq) : (v_msw)))));
if ((((v_mwr) > ((0.5))) ? 1.0 : 0.0)) {
v_perr = (v_pp - std::floor((v_pp + (0.5))));
v_pull = ((0.0) - (((((2.0) * g_plock) * v_perr) * gx_max((0.0), ((1.0) - (std::fabs(v_perr) / (0.3))))) * v_dtm));
}
v_fi = (v_fp * gx_max(((1.0) + ((((0.95) * v_ixe) * v_mo) * g_m_pitch)), (0.001)));
v_dtp = gx_min((v_fi / v_fos), (0.45));
v_pp = ((v_pp + v_dtp) + v_pull);
v_pp = (v_pp - std::floor(v_pp));
v_sn = std::sin(((2.0 * 3.141592653589793) * v_pp));
v_sa = (v_sn + (((0.32) * g_p_sine) * (((v_sn * v_sn) - (0.5)))));
v_sq = ((((((((v_pp) < ((0.5))) ? 1.0 : 0.0)) ? ((1.0)) : ((-(1.0))))) + f_blep(v_pp, v_dtp)) - f_blep(gx_fract((v_pp + (0.5))), v_dtp));
v_te = gx_clamp((v_tbase + ((((0.5) * v_ixe) * v_mo) * g_m_timbre)), (0.0), (1.0));
v_drv = ((0.4) * std::pow((25.0), v_te));
v_fv1 = (v_drv * ((v_sa + ((0.6) * g_sym))));
v_fsg = (((((v_fv1) >= ((0.0))) ? 1.0 : 0.0)) ? ((1.0)) : ((-(1.0))));
v_raw = ((5.0) * v_fv1);
v_cprev = (0.0);
v_cnow = (0.0);
v_ac0 = (((((std::fabs(v_fv1)) > ((0.6))) ? 1.0 : 0.0)) ? ((1.0)) : ((0.0)));
v_ap0 = (((((std::fabs(v_fv0)) > ((0.6))) ? 1.0 : 0.0)) ? ((1.0)) : ((0.0)));
v_raw = (v_raw + ((v_ac0 * (-(12.0))) * ((((0.8333) * v_fv1) - ((0.5) * v_fsg)))));
if ((((v_ac0) != (v_ap0)) ? 1.0 : 0.0)) {
v_fr = (((((v_ac0) > ((0.5))) ? 1.0 : 0.0)) ? (gx_clamp(((((0.6) - std::fabs(v_fv0))) / gx_max((std::fabs(v_fv1) - std::fabs(v_fv0)), (0.0000001))), (0.0), (1.0))) : (gx_clamp((((std::fabs(v_fv0) - (0.6))) / gx_max((std::fabs(v_fv0) - std::fabs(v_fv1)), (0.0000001))), (0.0), (1.0))));
v_dsl = (((-(9.9996000000000009)) * ((v_fv1 - v_fv0))) * ((((((v_ac0) > ((0.5))) ? 1.0 : 0.0)) ? ((1.0)) : ((-(1.0))))));
v_tt = ((1.0) - v_fr);
v_cprev = (v_cprev + ((((v_dsl * v_tt) * v_tt) * v_tt) / (6.0)));
v_cnow = (v_cnow + (v_dsl * (((((0.16666666666666666) + ((v_tt * v_tt) / (2.0))) - (((v_tt * v_tt) * v_tt) / (6.0))) - (v_tt / (2.0))))));
}
v_ac1 = (((((std::fabs(v_fv1)) > ((2.994))) ? 1.0 : 0.0)) ? ((1.0)) : ((0.0)));
v_ap1 = (((((std::fabs(v_fv0)) > ((2.994))) ? 1.0 : 0.0)) ? ((1.0)) : ((0.0)));
v_raw = (v_raw + ((v_ac1 * (-(27.777))) * ((((0.3768) * v_fv1) - ((1.1281) * v_fsg)))));
if ((((v_ac1) != (v_ap1)) ? 1.0 : 0.0)) {
v_fr = (((((v_ac1) > ((0.5))) ? 1.0 : 0.0)) ? (gx_clamp(((((2.994) - std::fabs(v_fv0))) / gx_max((std::fabs(v_fv1) - std::fabs(v_fv0)), (0.0000001))), (0.0), (1.0))) : (gx_clamp((((std::fabs(v_fv0) - (2.994))) / gx_max((std::fabs(v_fv0) - std::fabs(v_fv1)), (0.0000001))), (0.0), (1.0))));
v_dsl = (((-(10.466373600000001)) * ((v_fv1 - v_fv0))) * ((((((v_ac1) > ((0.5))) ? 1.0 : 0.0)) ? ((1.0)) : ((-(1.0))))));
v_tt = ((1.0) - v_fr);
v_cprev = (v_cprev + ((((v_dsl * v_tt) * v_tt) * v_tt) / (6.0)));
v_cnow = (v_cnow + (v_dsl * (((((0.16666666666666666) + ((v_tt * v_tt) / (2.0))) - (((v_tt * v_tt) * v_tt) / (6.0))) - (v_tt / (2.0))))));
}
v_ac2 = (((((std::fabs(v_fv1)) > ((5.46))) ? 1.0 : 0.0)) ? ((1.0)) : ((0.0)));
v_ap2 = (((((std::fabs(v_fv0)) > ((5.46))) ? 1.0 : 0.0)) ? ((1.0)) : ((0.0)));
v_raw = (v_raw + ((v_ac2 * (-(21.428))) * ((((0.2829) * v_fv1) - ((1.5446) * v_fsg)))));
if ((((v_ac2) != (v_ap2)) ? 1.0 : 0.0)) {
v_fr = (((((v_ac2) > ((0.5))) ? 1.0 : 0.0)) ? (gx_clamp(((((5.46) - std::fabs(v_fv0))) / gx_max((std::fabs(v_fv1) - std::fabs(v_fv0)), (0.0000001))), (0.0), (1.0))) : (gx_clamp((((std::fabs(v_fv0) - (5.46))) / gx_max((std::fabs(v_fv0) - std::fabs(v_fv1)), (0.0000001))), (0.0), (1.0))));
v_dsl = (((-(6.0619812000000000)) * ((v_fv1 - v_fv0))) * ((((((v_ac2) > ((0.5))) ? 1.0 : 0.0)) ? ((1.0)) : ((-(1.0))))));
v_tt = ((1.0) - v_fr);
v_cprev = (v_cprev + ((((v_dsl * v_tt) * v_tt) * v_tt) / (6.0)));
v_cnow = (v_cnow + (v_dsl * (((((0.16666666666666666) + ((v_tt * v_tt) / (2.0))) - (((v_tt * v_tt) * v_tt) / (6.0))) - (v_tt / (2.0))))));
}
v_ac3 = (((((std::fabs(v_fv1)) > ((1.8))) ? 1.0 : 0.0)) ? ((1.0)) : ((0.0)));
v_ap3 = (((((std::fabs(v_fv0)) > ((1.8))) ? 1.0 : 0.0)) ? ((1.0)) : ((0.0)));
v_raw = (v_raw + ((v_ac3 * (17.647)) * ((((0.5743) * v_fv1) - ((1.0338) * v_fsg)))));
if ((((v_ac3) != (v_ap3)) ? 1.0 : 0.0)) {
v_fr = (((((v_ac3) > ((0.5))) ? 1.0 : 0.0)) ? (gx_clamp(((((1.8) - std::fabs(v_fv0))) / gx_max((std::fabs(v_fv1) - std::fabs(v_fv0)), (0.0000001))), (0.0), (1.0))) : (gx_clamp((((std::fabs(v_fv0) - (1.8))) / gx_max((std::fabs(v_fv0) - std::fabs(v_fv1)), (0.0000001))), (0.0), (1.0))));
v_dsl = (((10.134672100000000) * ((v_fv1 - v_fv0))) * ((((((v_ac3) > ((0.5))) ? 1.0 : 0.0)) ? ((1.0)) : ((-(1.0))))));
v_tt = ((1.0) - v_fr);
v_cprev = (v_cprev + ((((v_dsl * v_tt) * v_tt) * v_tt) / (6.0)));
v_cnow = (v_cnow + (v_dsl * (((((0.16666666666666666) + ((v_tt * v_tt) / (2.0))) - (((v_tt * v_tt) * v_tt) / (6.0))) - (v_tt / (2.0))))));
}
v_ac4 = (((((std::fabs(v_fv1)) > ((4.08))) ? 1.0 : 0.0)) ? ((1.0)) : ((0.0)));
v_ap4 = (((((std::fabs(v_fv0)) > ((4.08))) ? 1.0 : 0.0)) ? ((1.0)) : ((0.0)));
v_raw = (v_raw + ((v_ac4 * (36.363)) * ((((0.2673) * v_fv1) - ((1.0907) * v_fsg)))));
if ((((v_ac4) != (v_ap4)) ? 1.0 : 0.0)) {
v_fr = (((((v_ac4) > ((0.5))) ? 1.0 : 0.0)) ? (gx_clamp(((((4.08) - std::fabs(v_fv0))) / gx_max((std::fabs(v_fv1) - std::fabs(v_fv0)), (0.0000001))), (0.0), (1.0))) : (gx_clamp((((std::fabs(v_fv0) - (4.08))) / gx_max((std::fabs(v_fv0) - std::fabs(v_fv1)), (0.0000001))), (0.0), (1.0))));
v_dsl = (((9.7198298999999988) * ((v_fv1 - v_fv0))) * ((((((v_ac4) > ((0.5))) ? 1.0 : 0.0)) ? ((1.0)) : ((-(1.0))))));
v_tt = ((1.0) - v_fr);
v_cprev = (v_cprev + ((((v_dsl * v_tt) * v_tt) * v_tt) / (6.0)));
v_cnow = (v_cnow + (v_dsl * (((((0.16666666666666666) + ((v_tt * v_tt) / (2.0))) - (((v_tt * v_tt) * v_tt) / (6.0))) - (v_tt / (2.0))))));
}
v_fo = ((v_yp + v_cpd) + v_cprev);
v_yp = v_raw;
v_cpd = v_cnow;
v_fv0 = v_fv1;
v_tv = (((v_fo - v_tl)) * v_tng);
v_tyy = (v_tv + v_tl);
v_tl = (v_tyy + v_tv);
v_ci = (v_te * (32.0));
v_c0 = std::floor(v_ci);
v_cf = (v_ci - v_c0);
v_cg = ((gx_peek(b_comp, v_c0, (0.0)) * (((1.0) - v_cf))) + (gx_peek(b_comp, gx_min((v_c0 + (1.0)), (32.0)), (0.0)) * v_cf));
v_fpath = (v_tyy * v_cg);
v_sw = ((((2.0) * v_pp) - (1.0)) - f_blep(v_pp, v_dtp));
v_mm = (v_sq * (((1.0) - ((0.25) * (((0.5) - ((0.5) * std::cos((((4.0) * 3.141592653589793) * v_pp)))))))));
v_wsel = (((g_sym + (1.0))) * (0.5));
v_opath = v_od;
v_od = (v_sa + ((((((v_sw * (((1.0) - v_wsel))) + (v_mm * v_wsel))) - v_sa)) * v_te));
v_fin = (v_fpath + (((v_opath - v_fpath)) * g_order));
v_sel = (((((v_po) < ((0.5))) ? 1.0 : 0.0)) ? (v_sa) : (((((((v_po) < ((1.5))) ? 1.0 : 0.0)) ? (v_sq) : (((((((v_po) < ((2.5))) ? 1.0 : 0.0)) ? (v_fin) : (v_mo))))))));
v_ama = (std::fabs(v_ixe) * g_m_amp);
v_yv = ((v_sel * v_vg) * (((((1.0) - v_ama)) + ((v_ama * v_mo) * ((((((v_ixe) >= ((0.0))) ? 1.0 : 0.0)) ? ((1.0)) : ((-(1.0)))))))));
if ((((v_os) < ((0.5))) ? 1.0 : 0.0)) {
v_ya = v_yv;
} else if ((((v_os) < ((1.5))) ? 1.0 : 0.0)) {
v_yb = v_yv;
} else if ((((v_os) < ((2.5))) ? 1.0 : 0.0)) {
v_yc = v_yv;
} else {
v_yd = v_yv;
}
v_vmv = v_mo;
v_vfv = v_fv1;
v_vdr = v_drv;
}
gx_poke(b_vs, v_pp, (v_vb + (7.0)), (0.0));
gx_poke(b_vs, v_mp, (v_vb + (8.0)), (0.0));
gx_poke(b_vs, v_fv0, (v_vb + (9.0)), (0.0));
gx_poke(b_vs, v_yp, (v_vb + (10.0)), (0.0));
gx_poke(b_vs, v_cpd, (v_vb + (11.0)), (0.0));
gx_poke(b_vs, v_tl, (v_vb + (12.0)), (0.0));
gx_poke(b_vs, v_pull, (v_vb + (13.0)), (0.0));
gx_poke(b_vs, v_od, (v_vb + (14.0)), (0.0));
gx_poke(b_vs, v_vmv, (v_vb + (15.0)), (0.0));
gx_poke(b_vs, v_vfv, (v_vb + (16.0)), (0.0));
v_mix0 = (v_mix0 + v_ya);
v_mix1 = (v_mix1 + v_yb);
v_mix2 = (v_mix2 + v_yc);
v_mix3 = (v_mix3 + v_yd);
v_mb = ((0.0) + (v_k * (4.0)));
gx_poke(b_meter, v_env1, v_mb, (0.0));
gx_poke(b_meter, v_fp, (v_mb + (1.0)), (0.0));
gx_poke(b_meter, v_vfv, (v_mb + (2.0)), (0.0));
gx_poke(b_meter, v_vmv, (v_mb + (3.0)), (0.0));
if ((((v_k) < ((0.5))) ? 1.0 : 0.0)) {
v_fv0m = v_vfv;
v_drvm = v_vdr;
}
} else {
v_mb = ((0.0) + (v_k * (4.0)));
gx_poke(b_meter, (0.0), v_mb, (0.0));
}
}
v_qa = std::fmod(((g_fqp + (1.0))), (15.0));
gx_poke(b_fqal, v_mix0, v_qa, (0.0));
gx_poke(b_fqal, v_mix0, (v_qa + (15.0)), (0.0));
v_qa = std::fmod(((v_qa + (1.0))), (15.0));
gx_poke(b_fqal, v_mix1, v_qa, (0.0));
gx_poke(b_fqal, v_mix1, (v_qa + (15.0)), (0.0));
v_qs = (v_qa + (1.0));
v_h0 = (((((((((0.0057584616084250233) * gx_peek(b_fqal, (v_qs + (2.0)), (0.0))) + ((-(0.048720975300308715)) * gx_peek(b_fqal, (v_qs + (4.0)), (0.0)))) + ((0.29296174238082340) * gx_peek(b_fqal, (v_qs + (6.0)), (0.0)))) + ((0.50000154262212038) * gx_peek(b_fqal, (v_qs + (7.0)), (0.0)))) + ((0.29296174238082345) * gx_peek(b_fqal, (v_qs + (8.0)), (0.0)))) + ((-(0.048720975300308743)) * gx_peek(b_fqal, (v_qs + (10.0)), (0.0)))) + ((0.0057584616084250285) * gx_peek(b_fqal, (v_qs + (12.0)), (0.0)))));
v_qa = std::fmod(((v_qa + (1.0))), (15.0));
gx_poke(b_fqal, v_mix2, v_qa, (0.0));
gx_poke(b_fqal, v_mix2, (v_qa + (15.0)), (0.0));
v_qa = std::fmod(((v_qa + (1.0))), (15.0));
gx_poke(b_fqal, v_mix3, v_qa, (0.0));
gx_poke(b_fqal, v_mix3, (v_qa + (15.0)), (0.0));
v_qs2 = (v_qa + (1.0));
v_h1 = (((((((((0.0057584616084250233) * gx_peek(b_fqal, (v_qs2 + (2.0)), (0.0))) + ((-(0.048720975300308715)) * gx_peek(b_fqal, (v_qs2 + (4.0)), (0.0)))) + ((0.29296174238082340) * gx_peek(b_fqal, (v_qs2 + (6.0)), (0.0)))) + ((0.50000154262212038) * gx_peek(b_fqal, (v_qs2 + (7.0)), (0.0)))) + ((0.29296174238082345) * gx_peek(b_fqal, (v_qs2 + (8.0)), (0.0)))) + ((-(0.048720975300308743)) * gx_peek(b_fqal, (v_qs2 + (10.0)), (0.0)))) + ((0.0057584616084250285) * gx_peek(b_fqal, (v_qs2 + (12.0)), (0.0)))));
g_fqp = v_qa;
v_s0 = (((((v_osn) > ((2.5))) ? 1.0 : 0.0)) ? (v_h0) : (v_mix0));
v_s1 = (((((v_osn) > ((2.5))) ? 1.0 : 0.0)) ? (v_h1) : (v_mix1));
v_pa = std::fmod(((g_firp + (1.0))), (47.0));
gx_poke(b_firl, v_s0, v_pa, (0.0));
gx_poke(b_firl, v_s0, (v_pa + (47.0)), (0.0));
v_pa = std::fmod(((v_pa + (1.0))), (47.0));
gx_poke(b_firl, v_s1, v_pa, (0.0));
gx_poke(b_firl, v_s1, (v_pa + (47.0)), (0.0));
g_firp = v_pa;
v_start = (v_pa + (1.0));
v_so = (((((((((((((((((((((((((((0.00010451055827103651) * gx_peek(b_firl, (v_start + (2.0)), (0.0))) + ((-(0.00049581885120414968)) * gx_peek(b_firl, (v_start + (4.0)), (0.0)))) + ((0.0013718065034654988) * gx_peek(b_firl, (v_start + (6.0)), (0.0)))) + ((-(0.0030522379666525598)) * gx_peek(b_firl, (v_start + (8.0)), (0.0)))) + ((0.0059963595749628236) * gx_peek(b_firl, (v_start + (10.0)), (0.0)))) + ((-(0.010847625757932812)) * gx_peek(b_firl, (v_start + (12.0)), (0.0)))) + ((0.018581654022125804) * gx_peek(b_firl, (v_start + (14.0)), (0.0)))) + ((-(0.030992063476643916)) * gx_peek(b_firl, (v_start + (16.0)), (0.0)))) + ((0.052465979242486326) * gx_peek(b_firl, (v_start + (18.0)), (0.0)))) + ((-(0.099016831949696085)) * gx_peek(b_firl, (v_start + (20.0)), (0.0)))) + ((0.31588379840625153) * gx_peek(b_firl, (v_start + (22.0)), (0.0)))) + ((0.50000093938913315) * gx_peek(b_firl, (v_start + (23.0)), (0.0)))) + ((0.31588379840625158) * gx_peek(b_firl, (v_start + (24.0)), (0.0)))) + ((-(0.099016831949696071)) * gx_peek(b_firl, (v_start + (26.0)), (0.0)))) + ((0.052465979242486339) * gx_peek(b_firl, (v_start + (28.0)), (0.0)))) + ((-(0.030992063476643916)) * gx_peek(b_firl, (v_start + (30.0)), (0.0)))) + ((0.018581654022125808) * gx_peek(b_firl, (v_start + (32.0)), (0.0)))) + ((-(0.010847625757932808)) * gx_peek(b_firl, (v_start + (34.0)), (0.0)))) + ((0.0059963595749628271) * gx_peek(b_firl, (v_start + (36.0)), (0.0)))) + ((-(0.0030522379666525637)) * gx_peek(b_firl, (v_start + (38.0)), (0.0)))) + ((0.0013718065034654980) * gx_peek(b_firl, (v_start + (40.0)), (0.0)))) + ((-(0.00049581885120414968)) * gx_peek(b_firl, (v_start + (42.0)), (0.0)))) + ((0.00010451055827103799) * gx_peek(b_firl, (v_start + (44.0)), (0.0))))) * g_vol) * g_vol);
v_hg = std::tan(((3.141592653589793 * (18.0)) / v_fs));
v_ha1 = ((1.0) / (((1.0) + (v_hg * ((v_hg + 1.4142135623730951))))));
v_ha2 = (v_hg * v_ha1);
v_ha3 = (v_hg * v_ha2);
v_hv3 = (v_so - g_dcyl);
v_hv1 = ((v_ha1 * g_dcxl) + (v_ha2 * v_hv3));
v_hv2 = ((g_dcyl + (v_ha2 * g_dcxl)) + (v_ha3 * v_hv3));
g_dcxl = (((2.0) * v_hv1) - g_dcxl);
g_dcyl = (((2.0) * v_hv2) - g_dcyl);
v_so = ((v_so - (1.4142135623730951 * v_hv1)) - v_hv2);
out_[0] = f_softlim(v_so);
out_[1] = f_softlim(v_so);
v_p_sc = std::fmod(((g_scpos + (1.0))), (512.0));
g_scpos = v_p_sc;
gx_poke(b_meter, v_so, ((64.0) + v_p_sc), (0.0));
gx_poke(b_meter, v_p_sc, (43.0), (0.0));
gx_poke(b_meter, v_fs, (40.0), (0.0));
gx_poke(b_meter, v_nact, (41.0), (0.0));
gx_poke(b_meter, v_fv0m, (42.0), (0.0));
gx_poke(b_meter, v_drvm, (46.0), (0.0));
g_alive = (0.0);
}
}
