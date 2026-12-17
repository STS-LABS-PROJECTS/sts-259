// STS-259 — STS LABS by Stereotape Syndicate
// Copyright (C) 2026 STS LABS by Stereotape Syndicate
// SPDX-License-Identifier: GPL-3.0-or-later
//
// Port of the STS-259 v8ui brain (see C9Brain.h). Names follow ui/src/device.js, line by line.
#include "C9Brain.h"
#include <algorithm>
#include <cmath>
#include <cstring>

static int jsRound(double x) { return (int) std::floor(x + 0.5); }   // Math.round

C9Brain::C9Brain(C9Gen& e) : mE(e)
{
  for (int i = 0; i < kNumParams; i++) { mVals[i] = kC9Params[i].init; mGen[i] = kC9Params[i].gen ? mE.paramIndex(kC9Params[i].gen) : -1; }
  gBend = mE.paramIndex("bend"); gWheel = mE.paramIndex("wheel"); gVoices = mE.paramIndex("voices");
  mE.bind("meter", mMeter, kC9MeterBuf); mE.bind("vtab", mVtab, kC9VtabBuf);
  std::memset(mPhys, 0, sizeof mPhys);
}

void C9Brain::reset(double fs)
{
  mE.reset(fs);
  std::memset(mMeter, 0, sizeof mMeter); std::memset(mVtab, 0, sizeof mVtab);
  for (int i = 0; i < kC9Voices; i++) { mV[i] = Voice(); mVtab[i * kC9VtStride] = 60; }
  mClock = 0; mNKeys = 0; std::memset(mPhys, 0, sizeof mPhys);
  for (int i = 0; i < kNumParams; i++) forward(i);
  brainReset();
}

void C9Brain::forward(int idx) { const C9ParamSpec& p = kC9Params[idx]; if (mGen[idx] >= 0) mE.setIndex(mGen[idx], mVals[idx] * p.scale + p.off); }
void C9Brain::setParam(int idx, double v)
{
  if (idx < 0 || idx >= kNumParams) return;
  const double was = mVals[idx]; mVals[idx] = v; forward(idx);
  if (was != v) changed(idx);
}
// ui/src/device.js changed()
void C9Brain::changed(int k)
{
  if (k == kVmode || k == kPvoices) brainReset();
  else if (k == kHold) holdChanged();
}

// ---- ui/src/device.js ------------------------------------------------------------------------------------------
int C9Brain::vmode() const { return jsRound(mVals[kVmode]); }
bool C9Brain::active(int v) const { return mMeter[kC9MVoice + v * kC9MVStride] > 0.00001; }
void C9Brain::put(int v, bool attack)
{
  const Voice& x = mV[v]; double* r = mVtab + v * kC9VtStride;
  r[0] = x.note < 0 ? 60 : x.note; r[1] = x.vel; r[2] = x.gate; r[4] = 0;
  if (attack) r[3] = (double) ((int) r[3] + 1);
}
void C9Brain::start(int v, int note, double vel) { mV[v].note = note; mV[v].vel = vel; mV[v].gate = 1; mV[v].at = ++mClock; put(v, true); }
void C9Brain::stop(int v) { if (mV[v].gate) { mV[v].gate = 0; mV[v].off = ++mClock; put(v, false); } }
bool C9Brain::poly() const { return jsRound(mVals[kVmode]) == 1; }
int C9Brain::nvo() const { return poly() ? std::max(2, std::min(kC9Voices, jsRound(mVals[kPvoices]))) : 1; }
/** the engine's share: how many voice rows run */
void C9Brain::mode() { setGen(gVoices, nvo()); }
// MONO: k the key to sound (null: release); with LEGATO a key over a held one only moves the pitch
void C9Brain::mono(const Key* k, bool strike)
{
  if (!k) { stop(0); return; }
  if (!strike && mV[0].gate && mVals[kLegato] > 0.5) { mV[0].note = k->n; put(0, false); } else start(0, k->n, k->v);
}
int C9Brain::oldestHeld(int n) const { int v = 0; for (int j = 1; j < n; j++) if (mV[j].at < mV[v].at) v = j; return v; }
void C9Brain::polyOn(int note, double vel)
{
  const int n = nvo(); int v = -1, j;
  for (j = 0; j < n && v < 0; j++) if (mV[j].note == note && (mV[j].gate || active(j))) v = j;   // the same key again
  if (v < 0) { for (j = 0; j < n; j++) if (!mV[j].gate && (v < 0 || mV[j].off < mV[v].off)) v = j; }   // the voice let go the longest ago
  if (v < 0) v = oldestHeld(n);
  start(v, note, vel);
}
void C9Brain::polyOff(int n) { for (int j = 0; j < kC9Voices; j++) if (mV[j].gate && mV[j].note == n) stop(j); }
void C9Brain::removeKey(int n) { int w = 0; for (int i = 0; i < mNKeys; i++) if (mKeys[i].n != n) mKeys[w++] = mKeys[i]; mNKeys = w; }
void C9Brain::down(int n, double vel)
{
  removeKey(n); if (mNKeys < 128) mKeys[mNKeys++] = Key { n, vel };
  if (poly()) polyOn(n, vel); else mono(&mKeys[mNKeys - 1], mNKeys < 2);
}
void C9Brain::up(int n)
{
  const int sounding = mV[0].gate ? mV[0].note : -1;
  removeKey(n);
  if (poly()) polyOff(n);
  else if (!mNKeys) mono(nullptr, false);
  else if (sounding == n) mono(&mKeys[mNKeys - 1], false);   // the sounding key let go: back to the last one held
}
void C9Brain::keyOn(int n, double vel) { mPhys[n] = true; down(n, vel); }
void C9Brain::keyOff(int n) { if (!mPhys[n]) return; mPhys[n] = false; if (mVals[kHold] > 0.5) return; up(n); }
void C9Brain::holdChanged()
{
  if (mVals[kHold] > 0.5) return;
  Key copy[128]; const int n = mNKeys; std::memcpy(copy, mKeys, sizeof(Key) * n);
  for (int i = 0; i < n; i++) if (!mPhys[copy[i].n]) up(copy[i].n);
}
void C9Brain::brainReset() { allOff(); mode(); }
void C9Brain::allOff() { mNKeys = 0; std::memset(mPhys, 0, sizeof mPhys); for (int j = 0; j < kC9Voices; j++) stop(j); }

// ---- the keys (ui/src/device.js) ---------------------------------------------------------------------------------
void C9Brain::midinote(int n, int v)
{
  if (n < 0 || n > 127) return;
  if (v > 0) keyOn(n, v / 127.0); else keyOff(n);
}
void C9Brain::bend(double c) { setGen(gBend, std::max(-1.0, std::min(1.0, c))); }
void C9Brain::cc(int n, int v)
{
  if (n == 1) setGen(gWheel, v / 127.0);
  else if ((n == 123 || n == 120) && v == 0) allOff();
}
void C9Brain::allNotesOff() { allOff(); }

