# STS-259 — parameters

Every parameter the host sees, in host order (the order is the parameter id: `dsp/C9Params.h`). Ranges are in the
parameter's own units; the interface may show some of them in friendlier ones (a cutoff in Hz, a time in ms).
All 36 are automatable and saved with your project.

- [Global](#global)
- [Mod](#mod)
- [Env](#env)

## Global

| # | Parameter | Range | Default |
|--:|:--|:--|:--|
| 0 | Pitch | 0 … 100 % | 50 % |
| 1 | Fine Tune | −100 … 100 % | 0 % |
| 2 | Keyboard | Off · On | On |
| 3 | Tracking | 0 … 100 % | 0 % |
| 4 | Sine Shape | 0 … 100 % | 35 % |
| 5 | Output | Sine · Square · Final · Mod Osc | Final |
| 6 | Timbre | 0 … 100 % | 0 % |
| 7 | Symmetry | −100 … 100 % | 0 % |
| 8 | Order | 0 … 100 % | 0 % |
| 15 | Pitch Mod | Off · On | Off |
| 16 | Amp Mod | Off · On | Off |
| 17 | Timbre Mod | Off · On | Off |
| 18 | Phase Lock | 0 … 100 % | 0 % |
| 19 | Attack | 0 … 100 % | 2 % |
| 20 | Decay | 0 … 100 % | 30 % |
| 21 | Sustain | 0 … 100 % | 100 % |
| 22 | Release | 0 … 100 % | 25 % |
| 23 | Velocity | 0 … 100 % | 50 % |
| 26 | Vel > Timbre | 0 … 100 % | 0 % |
| 27 | Voice Mode | Mono · Poly | Mono |
| 28 | Poly Voices | 2 … 8 | 4 |
| 29 | Legato | Off · On | On |
| 30 | Hold | Off · On | Off |
| 31 | Glide | 0 … 100 % | 0 % |
| 32 | Bend Range | 0 … 12 | 2 |
| 33 | Oversampling | 2× · 4× | 4× |
| 34 | Volume | 0 … 100 % | 25 % |
| 35 | Master Tune | −100 … 100 % | 0 % |

## Mod

| # | Parameter | Range | Default |
|--:|:--|:--|:--|
| 9 | Mod Range | Low · High | High |
| 10 | Mod Frequency | 0 … 100 % | 50 % |
| 11 | Mod Fine | −100 … 100 % | 0 % |
| 12 | Mod Keyboard | Off · On | Off |
| 13 | Mod Wave | Triangle · Square · Saw | Triangle |
| 14 | Mod Index | −100 … 100 % | 0 % |

## Env

| # | Parameter | Range | Default |
|--:|:--|:--|:--|
| 24 | Env > Timbre | −100 … 100 % | 0 % |
| 25 | Env > Index | −100 … 100 % | 0 % |


[← back to the README](../README.md)
