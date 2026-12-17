// STS-259 — STS LABS by Stereotape Syndicate
// Copyright (C) 2026 STS LABS by Stereotape Syndicate
// SPDX-License-Identifier: GPL-3.0-or-later
//
// The parameter table (order = the host's parameter ids: append, never reorder). ui/params.json lists the same
// parameters for the interface: change both together.
#pragma once

enum EParam {
  kPFreq = 0, kPFine, kPKbd, kPTrack, kPSine, kPOut, kTimbre, kSym, kOrder, kMRange, kMFreq, kMFine, kMKbd, kMWave, kMIndex, kMPitch, kMAmp, kMTimbre, kPlock, kEa, kEd, kEs, kEr, kVelamt, kEnvTimbre, kEnvIndex, kVelTimbre, kVmode, kPvoices, kLegato, kHold, kGlide, kBendv, kHq, kVol, kTune,
  kNumParams
};

struct C9ParamSpec { const char* key; const char* name; const char* shortName; double min, max, init;
  int nEnum; const char* const* enumLabels; const char* unit; const char* gen; double scale, off; };

static const char* const kE0[] = { "Off", "On" };
static const char* const kE1[] = { "Sine", "Square", "Final", "Mod Osc" };
static const char* const kE2[] = { "Low", "High" };
static const char* const kE3[] = { "Triangle", "Square", "Saw" };
static const char* const kE4[] = { "Mono", "Poly" };
static const char* const kE5[] = { "2×", "4×" };

static const C9ParamSpec kC9Params[kNumParams] = {
  { "p_freq", "Pitch", "Pitch", 0.0, 100.0, 50.0, 0, nullptr, "pct", "p_freq", 0.01, 0.0 },
  { "p_fine", "Fine Tune", "Fine", -100.0, 100.0, 0.0, 0, nullptr, "pct", "p_fine", 0.01, 0.0 },
  { "p_kbd", "Keyboard", "Kbd", 0.0, 1.0, 1.0, 2, kE0, "enum", "p_kbd", 1.0, 0.0 },
  { "p_track", "Tracking", "Tracking", 0.0, 100.0, 0.0, 0, nullptr, "pct", "p_track", 0.01, 0.0 },
  { "p_sine", "Sine Shape", "Sine Shape", 0.0, 100.0, 35.0, 0, nullptr, "pct", "p_sine", 0.01, 0.0 },
  { "p_out", "Output", "Output", 0.0, 3.0, 2.0, 4, kE1, "enum", "p_out", 1.0, 0.0 },
  { "timbre", "Timbre", "Timbre", 0.0, 100.0, 0.0, 0, nullptr, "pct", "timbre", 0.01, 0.0 },
  { "sym", "Symmetry", "Symmetry", -100.0, 100.0, 0.0, 0, nullptr, "pct", "sym", 0.01, 0.0 },
  { "order", "Order", "Order", 0.0, 100.0, 0.0, 0, nullptr, "pct", "order", 0.01, 0.0 },
  { "m_range", "Mod Range", "Range", 0.0, 1.0, 1.0, 2, kE2, "enum", "m_range", 1.0, 0.0 },
  { "m_freq", "Mod Frequency", "Mod Freq", 0.0, 100.0, 50.0, 0, nullptr, "pct", "m_freq", 0.01, 0.0 },
  { "m_fine", "Mod Fine", "Mod Fine", -100.0, 100.0, 0.0, 0, nullptr, "pct", "m_fine", 0.01, 0.0 },
  { "m_kbd", "Mod Keyboard", "Mod Kbd", 0.0, 1.0, 0.0, 2, kE0, "enum", "m_kbd", 1.0, 0.0 },
  { "m_wave", "Mod Wave", "Mod Wave", 0.0, 2.0, 0.0, 3, kE3, "enum", "m_wave", 1.0, 0.0 },
  { "m_index", "Mod Index", "Index", -100.0, 100.0, 0.0, 0, nullptr, "pct", "m_index", 0.01, 0.0 },
  { "m_pitch", "Pitch Mod", "Pitch Mod", 0.0, 1.0, 0.0, 2, kE0, "enum", "m_pitch", 1.0, 0.0 },
  { "m_amp", "Amp Mod", "Amp Mod", 0.0, 1.0, 0.0, 2, kE0, "enum", "m_amp", 1.0, 0.0 },
  { "m_timbre", "Timbre Mod", "Timbre Mod", 0.0, 1.0, 0.0, 2, kE0, "enum", "m_timbre", 1.0, 0.0 },
  { "plock", "Phase Lock", "Phase Lock", 0.0, 100.0, 0.0, 0, nullptr, "pct", "plock", 0.01, 0.0 },
  { "ea", "Attack", "Attack", 0.0, 100.0, 2.0, 0, nullptr, "pct", "ea", 0.01, 0.0 },
  { "ed", "Decay", "Decay", 0.0, 100.0, 30.0, 0, nullptr, "pct", "ed", 0.01, 0.0 },
  { "es", "Sustain", "Sustain", 0.0, 100.0, 100.0, 0, nullptr, "pct", "es", 0.01, 0.0 },
  { "er", "Release", "Release", 0.0, 100.0, 25.0, 0, nullptr, "pct", "er", 0.01, 0.0 },
  { "velamt", "Velocity", "Velocity", 0.0, 100.0, 50.0, 0, nullptr, "pct", "velamt", 0.01, 0.0 },
  { "env_timbre", "Env > Timbre", "Env>Timb", -100.0, 100.0, 0.0, 0, nullptr, "pct", "env_timbre", 0.01, 0.0 },
  { "env_index", "Env > Index", "Env>Index", -100.0, 100.0, 0.0, 0, nullptr, "pct", "env_index", 0.01, 0.0 },
  { "vel_timbre", "Vel > Timbre", "Vel>Timb", 0.0, 100.0, 0.0, 0, nullptr, "pct", "vel_timbre", 0.01, 0.0 },
  { "vmode", "Voice Mode", "Mode", 0.0, 1.0, 0.0, 2, kE4, "enum", nullptr, 1.0, 0.0 },
  { "pvoices", "Poly Voices", "Voices", 2.0, 8.0, 4.0, 0, nullptr, "int", nullptr, 1.0, 0.0 },
  { "legato", "Legato", "Legato", 0.0, 1.0, 1.0, 2, kE0, "enum", "legato", 1.0, 0.0 },
  { "hold", "Hold", "Hold", 0.0, 1.0, 0.0, 2, kE0, "enum", nullptr, 1.0, 0.0 },
  { "glide", "Glide", "Glide", 0.0, 100.0, 0.0, 0, nullptr, "pct", "glide", 0.01, 0.0 },
  { "bendv", "Bend Range", "Bend", 0.0, 12.0, 2.0, 0, nullptr, "int", "bendv", 1.0, 0.0 },
  { "hq", "Oversampling", "Quality", 0.0, 1.0, 1.0, 2, kE5, "enum", "hq", 1.0, 0.0 },
  { "vol", "Volume", "Volume", 0.0, 100.0, 25.0, 0, nullptr, "pct", "vol", 0.04, 0.0 },
  { "tune", "Master Tune", "Tune", -100.0, 100.0, 0.0, 0, nullptr, "pct", "tune", 0.01, 0.0 },
};

// the older plugin (with the sequencer): its parameter count, and where each of its parameters is now (−1: gone)
constexpr int kC9LegacyParams = 126;
static const int kC9LegacyMap[kC9LegacyParams] = { 0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1 };

constexpr int kC9MeterLen = 576;
constexpr int kC9Voices = 8, kC9VtStride = 5, kC9MVoice = 0, kC9MVStride = 4;
constexpr int kC9MeterBuf = 1024, kC9VtabBuf = 64;
