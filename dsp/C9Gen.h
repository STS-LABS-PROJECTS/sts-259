// STS-259 — STS LABS by Stereotape Syndicate
// Copyright (C) 2026 STS LABS by Stereotape Syndicate
// SPDX-License-Identifier: GPL-3.0-or-later
//
// The voice engine: written first in GenExpr for the instrument's Max for Live version and translated to C++; this is
// now its source. tools/c9-render.cpp renders it without a host (see the README).
#pragma once
#include <vector>
#include <cmath>
#include <algorithm>

/** a buffer the engine reads and writes: channels × length, channel-major (Buffer: bound by the owner; Data: owned) */
struct GxBuf { double* data = nullptr; int len = 0; int ch = 1; };

class C9Gen
{
public:
  static constexpr int kNumIn = 1, kNumOut = 2, kNumParams = 37;
  C9Gen();
  /** all state as when gen~ compiles: Params to their defaults, Histories to their initial values, Data to zero, the noise seed */
  void reset(double fs);
  /** sets a Param by name (clamped as gen~ does); false if unknown */
  bool set(const char* name, double v);
  int paramIndex(const char* name) const;          // -1 if unknown
  void setIndex(int i, double v);                  // clamped
  double getIndex(int i) const;
  static const char* paramName(int i);
  /** binds a Buffer (by its gen~ name) to memory the owner keeps; false if unknown */
  bool bind(const char* name, double* data, int len, int ch = 1);
  GxBuf* data(const char* name);                   // a Data, or nullptr
  void tick(const double* in_, double* out_);

  double fs_ = 48000;
  double g_p_freq = 0.5;
  double g_p_fine = 0.0;
  double g_p_kbd = 1.0;
  double g_p_track = 0.0;
  double g_p_sine = 0.35;
  double g_p_out = 2.0;
  double g_timbre = 0.0;
  double g_sym = 0.0;
  double g_order = 0.0;
  double g_m_range = 1.0;
  double g_m_freq = 0.5;
  double g_m_fine = 0.0;
  double g_m_kbd = 0.0;
  double g_m_wave = 0.0;
  double g_m_index = 0.0;
  double g_m_pitch = 0.0;
  double g_m_amp = 0.0;
  double g_m_timbre = 0.0;
  double g_plock = 0.0;
  double g_m_sync = 0.0;
  double g_ea = 0.02;
  double g_ed = 0.3;
  double g_es = 1.0;
  double g_er = 0.25;
  double g_velamt = 0.5;
  double g_env_timbre = 0.0;
  double g_env_index = 0.0;
  double g_vel_timbre = 0.0;
  double g_glide = 0.0;
  double g_legato = 1.0;
  double g_hq = 1.0;
  double g_tune = 0.0;
  double g_bend = 0.0;
  double g_bendv = 2.0;
  double g_vol = 1.0;
  double g_voices = 1.0;
  double g_wheel = 0.0;
  double g_alive = 0.0;
  double g_scpos = 0.0;
  double g_inited = 0.0;
  double g_firp = 0.0;
  double g_fqp = 0.0;
  double g_dcxl = 0.0;
  double g_dcyl = 0.0;
  std::vector<double> s_vs; GxBuf b_vs;
  std::vector<double> s_comp; GxBuf b_comp;
  std::vector<double> s_firl; GxBuf b_firl;
  std::vector<double> s_fqal; GxBuf b_fqal;
  GxBuf b_meter;
  GxBuf b_vtab;
private:
  unsigned int ns_ = 2463534242u;
  double noise_() { ns_ ^= ns_ << 13; ns_ ^= ns_ >> 17; ns_ ^= ns_ << 5; return ns_ / 2147483648.0 - 1.0; }
};
