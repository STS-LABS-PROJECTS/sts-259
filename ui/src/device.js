// STS-259 — STS LABS by Stereotape Syndicate
// Copyright (C) 2026 STS LABS by Stereotape Syndicate
// SPDX-License-Identifier: GPL-3.0-or-later
//
// STS-259 · developed by Stereotape Syndicate — STS LABS
// made by the plugin build
var VERSION = "1.0.0";
var STS_MARK = [["M",0.5,0],["C",0.63261,0,0.75978,0.05268,0.85355,0.14645],["C",0.94732,0.24021,1,0.36739,1,0.5],["C",1,0.63261,0.94732,0.75978,0.85355,0.85355],["C",0.75978,0.94732,0.63261,1,0.5,1],["C",0.36739,1,0.24021,0.94732,0.14645,0.85355],["C",0.05268,0.75978,0,0.63261,0,0.5],["C",0,0.36739,0.05268,0.24021,0.14645,0.14645],["C",0.24021,0.05268,0.36739,0,0.5,0],["Z"],["M",0.5,0.11803],["C",0.45831,0.11803,0.41733,0.12485,0.37854,0.13786],["L",0.43927,0.31893],["C",0.41505,0.32705,0.3927,0.33996,0.37355,0.35687],["L",0.24711,0.21374],["C",0.24122,0.21894,0.23549,0.22433,0.22991,0.22991],["C",0.17643,0.28338,0.14045,0.35108,0.12565,0.42412],["L",0.31282,0.46206],["C",0.30775,0.4871,0.30775,0.5129,0.31282,0.53794],["L",0.12565,0.57588],["C",0.14045,0.64891,0.17643,0.71661,0.22991,0.77009],["C",0.23549,0.77567,0.24123,0.78106,0.24711,0.78626],["L",0.37355,0.64313],["C",0.3927,0.66004,0.41505,0.67295,0.43927,0.68107],["L",0.37854,0.86214],["C",0.41733,0.87515,0.45831,0.88197,0.5,0.88197],["C",0.54169,0.88197,0.58267,0.87515,0.62146,0.86214],["L",0.56073,0.68107],["C",0.58495,0.67295,0.6073,0.66004,0.62645,0.64313],["L",0.75289,0.78626],["C",0.75877,0.78106,0.76451,0.77567,0.77009,0.77009],["C",0.82357,0.71661,0.85955,0.64891,0.87435,0.57588],["L",0.68718,0.53794],["C",0.69225,0.5129,0.69225,0.4871,0.68718,0.46206],["L",0.87435,0.42412],["C",0.85955,0.35108,0.82357,0.28338,0.77009,0.22991],["C",0.76451,0.22433,0.75877,0.21894,0.75289,0.21374],["L",0.62645,0.35687],["C",0.6073,0.33996,0.58495,0.32705,0.56073,0.31893],["L",0.62146,0.13786],["C",0.58267,0.12485,0.54168,0.11803,0.5,0.11803],["Z"]];
var Q = {"VOICES":8,"VT_STRIDE":5,"M_VOICE":0,"M_VSTRIDE":4,"M_FS":40,"M_ACTIVE":41,"M_FOLDV":42,"M_SCPOS":43,"METER_STEP":44,"M_STEPN":45,"M_DRV":46,"SCOPE":64,"SCOPE_LEN":512,"PAT_STRIDE":5,"ARP":100};
var PARAMS = [{"k":"p_freq","n":"Pitch","s":"Pitch","type":"float","min":0,"max":100,"init":50,"gen":"p_freq","scale":0.01,"unit":"pct"},{"k":"p_fine","n":"Fine Tune","s":"Fine","type":"float","min":-100,"max":100,"init":0,"gen":"p_fine","scale":0.01,"unit":"pct"},{"k":"p_kbd","n":"Keyboard","s":"Kbd","type":"enum","e":["Off","On"],"init":1,"gen":"p_kbd"},{"k":"p_track","n":"Tracking","s":"Tracking","type":"float","min":0,"max":100,"init":0,"gen":"p_track","scale":0.01,"unit":"pct"},{"k":"p_sine","n":"Sine Shape","s":"Sine Shape","type":"float","min":0,"max":100,"init":35,"gen":"p_sine","scale":0.01,"unit":"pct"},{"k":"p_out","n":"Output","s":"Output","type":"enum","e":["Sine","Square","Final","Mod Osc"],"init":2,"gen":"p_out"},{"k":"timbre","n":"Timbre","s":"Timbre","type":"float","min":0,"max":100,"init":0,"gen":"timbre","scale":0.01,"unit":"pct"},{"k":"sym","n":"Symmetry","s":"Symmetry","type":"float","min":-100,"max":100,"init":0,"gen":"sym","scale":0.01,"unit":"pct"},{"k":"order","n":"Order","s":"Order","type":"float","min":0,"max":100,"init":0,"gen":"order","scale":0.01,"unit":"pct"},{"k":"m_range","n":"Mod Range","s":"Range","type":"enum","e":["Low","High"],"init":1,"gen":"m_range"},{"k":"m_freq","n":"Mod Frequency","s":"Mod Freq","type":"float","min":0,"max":100,"init":50,"gen":"m_freq","scale":0.01,"unit":"pct"},{"k":"m_fine","n":"Mod Fine","s":"Mod Fine","type":"float","min":-100,"max":100,"init":0,"gen":"m_fine","scale":0.01,"unit":"pct"},{"k":"m_kbd","n":"Mod Keyboard","s":"Mod Kbd","type":"enum","e":["Off","On"],"init":0,"gen":"m_kbd"},{"k":"m_wave","n":"Mod Wave","s":"Mod Wave","type":"enum","e":["Triangle","Square","Saw"],"init":0,"gen":"m_wave"},{"k":"m_index","n":"Mod Index","s":"Index","type":"float","min":-100,"max":100,"init":0,"gen":"m_index","scale":0.01,"unit":"pct"},{"k":"m_pitch","n":"Pitch Mod","s":"Pitch Mod","type":"enum","e":["Off","On"],"init":0,"gen":"m_pitch"},{"k":"m_amp","n":"Amp Mod","s":"Amp Mod","type":"enum","e":["Off","On"],"init":0,"gen":"m_amp"},{"k":"m_timbre","n":"Timbre Mod","s":"Timbre Mod","type":"enum","e":["Off","On"],"init":0,"gen":"m_timbre"},{"k":"plock","n":"Phase Lock","s":"Phase Lock","type":"float","min":0,"max":100,"init":0,"gen":"plock","scale":0.01,"unit":"pct"},{"k":"ea","n":"Attack","s":"Attack","type":"float","min":0,"max":100,"init":2,"gen":"ea","scale":0.01,"unit":"pct"},{"k":"ed","n":"Decay","s":"Decay","type":"float","min":0,"max":100,"init":30,"gen":"ed","scale":0.01,"unit":"pct"},{"k":"es","n":"Sustain","s":"Sustain","type":"float","min":0,"max":100,"init":100,"gen":"es","scale":0.01,"unit":"pct"},{"k":"er","n":"Release","s":"Release","type":"float","min":0,"max":100,"init":25,"gen":"er","scale":0.01,"unit":"pct"},{"k":"velamt","n":"Velocity","s":"Velocity","type":"float","min":0,"max":100,"init":50,"gen":"velamt","scale":0.01,"unit":"pct"},{"k":"env_timbre","n":"Env > Timbre","s":"Env>Timb","type":"float","min":-100,"max":100,"init":0,"gen":"env_timbre","scale":0.01,"unit":"pct"},{"k":"env_index","n":"Env > Index","s":"Env>Index","type":"float","min":-100,"max":100,"init":0,"gen":"env_index","scale":0.01,"unit":"pct"},{"k":"vel_timbre","n":"Vel > Timbre","s":"Vel>Timb","type":"float","min":0,"max":100,"init":0,"gen":"vel_timbre","scale":0.01,"unit":"pct"},{"k":"vmode","n":"Voice Mode","s":"Mode","type":"enum","e":["Mono","Poly"],"init":0,"gen":null},{"k":"pvoices","n":"Poly Voices","s":"Voices","type":"float","min":2,"max":8,"init":4,"gen":null,"scale":1,"unit":"int"},{"k":"legato","n":"Legato","s":"Legato","type":"enum","e":["Off","On"],"init":1,"gen":"legato"},{"k":"hold","n":"Hold","s":"Hold","type":"enum","e":["Off","On"],"init":0,"gen":null},{"k":"glide","n":"Glide","s":"Glide","type":"float","min":0,"max":100,"init":0,"gen":"glide","scale":0.01,"unit":"pct"},{"k":"bendv","n":"Bend Range","s":"Bend","type":"float","min":0,"max":12,"init":2,"gen":"bendv","scale":1,"unit":"int"},{"k":"hq","n":"Oversampling","s":"Quality","type":"enum","e":["2×","4×"],"init":1,"gen":"hq"},{"k":"vol","n":"Volume","s":"Volume","type":"float","min":0,"max":100,"init":25,"gen":"vol","scale":0.04,"unit":"pct"},{"k":"tune","n":"Master Tune","s":"Tune","type":"float","min":-100,"max":100,"init":0,"gen":"tune","scale":0.01,"unit":"pct"}];
var CELLS = [[0.8333,0.5,0.6,-12],[0.3768,1.1281,2.994,-27.777],[0.2829,1.5446,5.46,-21.428],[0.5743,1.0338,1.8,17.647],[0.2673,1.0907,4.08,36.363]];
var DIRECT = 5;
var KDRIVE = {"TONE_HZ":1330,"DRIVE_MIN":0.4,"DRIVE_SPAN":25,"SYM_V":0.6,"AGE":0.32,"TRACK_C":20,"M_DIP":0.25,"FM":0.95,"LOW_OCT":9.1,"TMOD":0.5,"VTIM":0.6,"LOCK_WIN":0.3,"LOCK_GAIN":2,"AMP":0.25};
var FACTORY = [{"name":"Bass, Leads & Plucks","presets":[{"n":"Init","s":{"p_freq":50,"p_fine":0,"p_kbd":1,"p_track":0,"p_sine":35,"p_out":2,"timbre":0,"sym":0,"order":0,"m_range":1,"m_freq":50,"m_fine":0,"m_kbd":0,"m_wave":0,"m_index":0,"m_pitch":0,"m_amp":0,"m_timbre":0,"plock":0,"ea":2,"ed":30,"es":100,"er":25,"velamt":50,"env_timbre":0,"env_index":0,"vel_timbre":0,"vmode":0,"pvoices":4,"legato":1,"hold":0,"glide":0,"bendv":2,"hq":1,"vol":25,"tune":0}},{"n":"Rubber Fold","s":{"p_freq":50,"p_fine":0,"p_kbd":1,"p_track":0,"p_sine":35,"p_out":2,"timbre":20,"sym":20,"order":0,"m_range":1,"m_freq":50,"m_fine":0,"m_kbd":0,"m_wave":0,"m_index":0,"m_pitch":0,"m_amp":0,"m_timbre":0,"plock":0,"ea":7.53,"ed":61.18,"es":45,"er":51.98,"velamt":40,"env_timbre":58,"env_index":0,"vel_timbre":30,"vmode":0,"pvoices":4,"legato":1,"hold":0,"glide":10,"bendv":2,"hq":1,"vol":37.05,"tune":0}},{"n":"Sub Ring Bass","s":{"p_freq":50,"p_fine":0,"p_kbd":1,"p_track":0,"p_sine":35,"p_out":2,"timbre":4,"sym":0,"order":0,"m_range":1,"m_freq":25,"m_fine":0,"m_kbd":1,"m_wave":0,"m_index":55,"m_pitch":0,"m_amp":1,"m_timbre":0,"plock":0,"ea":7.53,"ed":61.93,"es":55,"er":50,"velamt":40,"env_timbre":8,"env_index":0,"vel_timbre":0,"vmode":0,"pvoices":4,"legato":1,"hold":0,"glide":0,"bendv":2,"hq":1,"vol":48.65,"tune":0}},{"n":"Saw Order Bass","s":{"p_freq":50,"p_fine":0,"p_kbd":1,"p_track":0,"p_sine":35,"p_out":2,"timbre":35,"sym":-70,"order":100,"m_range":1,"m_freq":50,"m_fine":0,"m_kbd":0,"m_wave":0,"m_index":0,"m_pitch":0,"m_amp":0,"m_timbre":0,"plock":0,"ea":7.53,"ed":58.56,"es":55,"er":50,"velamt":50,"env_timbre":50,"env_index":0,"vel_timbre":0,"vmode":0,"pvoices":4,"legato":1,"hold":0,"glide":0,"bendv":2,"hq":1,"vol":57.45,"tune":0}},{"n":"Glass Lead","s":{"p_freq":50,"p_fine":0,"p_kbd":1,"p_track":0,"p_sine":35,"p_out":2,"timbre":28,"sym":10,"order":20,"m_range":0,"m_freq":62.64,"m_fine":0,"m_kbd":0,"m_wave":0,"m_index":2.5,"m_pitch":1,"m_amp":0,"m_timbre":1,"plock":0,"ea":32.53,"ed":65.05,"es":85,"er":59.95,"velamt":40,"env_timbre":0,"env_index":0,"vel_timbre":0,"vmode":0,"pvoices":4,"legato":1,"hold":0,"glide":20,"bendv":2,"hq":1,"vol":33.28,"tune":0}},{"n":"Reed FM Lead","s":{"p_freq":50,"p_fine":0,"p_kbd":1,"p_track":0,"p_sine":35,"p_out":2,"timbre":25,"sym":35,"order":0,"m_range":1,"m_freq":50,"m_fine":0,"m_kbd":1,"m_wave":0,"m_index":30,"m_pitch":1,"m_amp":0,"m_timbre":0,"plock":0,"ea":36.93,"ed":65.05,"es":80,"er":59.95,"velamt":40,"env_timbre":0,"env_index":0,"vel_timbre":30,"vmode":0,"pvoices":4,"legato":1,"hold":0,"glide":0,"bendv":2,"hq":1,"vol":32.42,"tune":0}},{"n":"Locked Sync Lead","s":{"p_freq":57.31,"p_fine":0,"p_kbd":1,"p_track":0,"p_sine":35,"p_out":2,"timbre":48,"sym":0,"order":0,"m_range":1,"m_freq":37.5,"m_fine":0,"m_kbd":1,"m_wave":0,"m_index":0,"m_pitch":0,"m_amp":0,"m_timbre":0,"plock":92,"ea":25,"ed":65.05,"es":80,"er":59.95,"velamt":40,"env_timbre":0,"env_index":0,"vel_timbre":0,"vmode":0,"pvoices":4,"legato":1,"hold":0,"glide":0,"bendv":2,"hq":1,"vol":38.67,"tune":0}},{"n":"West Bong","s":{"p_freq":50,"p_fine":0,"p_kbd":1,"p_track":0,"p_sine":35,"p_out":2,"timbre":5,"sym":0,"order":0,"m_range":1,"m_freq":50,"m_fine":0,"m_kbd":0,"m_wave":0,"m_index":0,"m_pitch":0,"m_amp":0,"m_timbre":0,"plock":0,"ea":7.53,"ed":63.6,"es":0,"er":65.05,"velamt":60,"env_timbre":68,"env_index":0,"vel_timbre":40,"vmode":1,"pvoices":4,"legato":1,"hold":0,"glide":0,"bendv":2,"hq":1,"vol":44.72,"tune":0}},{"n":"Wood Bar","s":{"p_freq":50,"p_fine":0,"p_kbd":1,"p_track":0,"p_sine":35,"p_out":2,"timbre":8,"sym":0,"order":0,"m_range":1,"m_freq":55.81,"m_fine":0,"m_kbd":1,"m_wave":0,"m_index":0,"m_pitch":0,"m_amp":1,"m_timbre":0,"plock":0,"ea":7.53,"ed":56.38,"es":0,"er":57.53,"velamt":60,"env_timbre":0,"env_index":70,"vel_timbre":0,"vmode":1,"pvoices":4,"legato":1,"hold":0,"glide":0,"bendv":2,"hq":1,"vol":52.18,"tune":0}},{"n":"M Harp","s":{"p_freq":50,"p_fine":0,"p_kbd":1,"p_track":0,"p_sine":35,"p_out":2,"timbre":5,"sym":60,"order":75,"m_range":1,"m_freq":50,"m_fine":0,"m_kbd":0,"m_wave":0,"m_index":0,"m_pitch":0,"m_amp":0,"m_timbre":0,"plock":0,"ea":7.53,"ed":69.45,"es":0,"er":69.45,"velamt":40,"env_timbre":50,"env_index":0,"vel_timbre":0,"vmode":1,"pvoices":6,"legato":1,"hold":0,"glide":0,"bendv":2,"hq":1,"vol":51.1,"tune":0}}]},{"name":"Keys, Bells & Sequences","presets":[{"n":"Tine Keys","s":{"p_freq":50,"p_fine":0,"p_kbd":1,"p_track":0,"p_sine":35,"p_out":2,"timbre":5,"sym":0,"order":0,"m_range":1,"m_freq":37.5,"m_fine":0,"m_kbd":1,"m_wave":0,"m_index":0,"m_pitch":1,"m_amp":0,"m_timbre":0,"plock":0,"ea":7.53,"ed":78.65,"es":25,"er":67.47,"velamt":60,"env_timbre":0,"env_index":45,"vel_timbre":0,"vmode":1,"pvoices":6,"legato":1,"hold":0,"glide":0,"bendv":2,"hq":1,"vol":29.53,"tune":0}},{"n":"Folded Bell","s":{"p_freq":50,"p_fine":0,"p_kbd":1,"p_track":0,"p_sine":35,"p_out":2,"timbre":12,"sym":0,"order":0,"m_range":1,"m_freq":60.09,"m_fine":0,"m_kbd":1,"m_wave":0,"m_index":0,"m_pitch":1,"m_amp":0,"m_timbre":0,"plock":0,"ea":7.53,"ed":84.95,"es":0,"er":82.53,"velamt":40,"env_timbre":20,"env_index":65,"vel_timbre":0,"vmode":1,"pvoices":6,"legato":1,"hold":0,"glide":0,"bendv":2,"hq":1,"vol":48.93,"tune":0}},{"n":"Ring Glass","s":{"p_freq":50,"p_fine":0,"p_kbd":1,"p_track":0,"p_sine":35,"p_out":2,"timbre":5,"sym":0,"order":0,"m_range":1,"m_freq":43.75,"m_fine":0,"m_kbd":1,"m_wave":0,"m_index":100,"m_pitch":0,"m_amp":1,"m_timbre":0,"plock":0,"ea":7.53,"ed":82.53,"es":0,"er":81.38,"velamt":40,"env_timbre":0,"env_index":0,"vel_timbre":0,"vmode":1,"pvoices":6,"legato":1,"hold":0,"glide":0,"bendv":2,"hq":1,"vol":50.48,"tune":0}},{"n":"Bounce Arp","s":{"p_freq":50,"p_fine":0,"p_kbd":1,"p_track":0,"p_sine":35,"p_out":2,"timbre":12,"sym":0,"order":40,"m_range":1,"m_freq":50,"m_fine":0,"m_kbd":0,"m_wave":0,"m_index":0,"m_pitch":0,"m_amp":0,"m_timbre":0,"plock":0,"ea":7.53,"ed":57.53,"es":10,"er":54.4,"velamt":40,"env_timbre":50,"env_index":0,"vel_timbre":0,"vmode":1,"pvoices":4,"legato":1,"hold":0,"glide":0,"bendv":2,"hq":1,"vol":55.4,"tune":0}},{"n":"Wobble Fold Seq","s":{"p_freq":50,"p_fine":0,"p_kbd":1,"p_track":0,"p_sine":35,"p_out":2,"timbre":25,"sym":-20,"order":0,"m_range":0,"m_freq":53.92,"m_fine":0,"m_kbd":0,"m_wave":0,"m_index":50,"m_pitch":0,"m_amp":0,"m_timbre":1,"plock":0,"ea":7.53,"ed":59.95,"es":40,"er":51.98,"velamt":40,"env_timbre":0,"env_index":0,"vel_timbre":0,"vmode":0,"pvoices":4,"legato":1,"hold":0,"glide":0,"bendv":2,"hq":1,"vol":42.05,"tune":0}},{"n":"Audio Timbre Seq","s":{"p_freq":50,"p_fine":0,"p_kbd":1,"p_track":0,"p_sine":35,"p_out":2,"timbre":20,"sym":0,"order":0,"m_range":1,"m_freq":37.5,"m_fine":0,"m_kbd":1,"m_wave":0,"m_index":30,"m_pitch":0,"m_amp":0,"m_timbre":1,"plock":0,"ea":7.53,"ed":61.93,"es":35,"er":50,"velamt":40,"env_timbre":0,"env_index":40,"vel_timbre":0,"vmode":0,"pvoices":4,"legato":1,"hold":0,"glide":0,"bendv":2,"hq":1,"vol":39.4,"tune":0}}]},{"name":"Textures, Drones & FX","presets":[{"n":"Fold Brass","s":{"p_freq":50,"p_fine":0,"p_kbd":1,"p_track":0,"p_sine":35,"p_out":2,"timbre":18,"sym":15,"order":0,"m_range":1,"m_freq":50,"m_fine":0,"m_kbd":0,"m_wave":0,"m_index":0,"m_pitch":0,"m_amp":0,"m_timbre":0,"plock":0,"ea":48.86,"ed":69.45,"es":70,"er":61.93,"velamt":50,"env_timbre":45,"env_index":0,"vel_timbre":0,"vmode":1,"pvoices":4,"legato":1,"hold":0,"glide":0,"bendv":2,"hq":1,"vol":26.05,"tune":0}},{"n":"Fold Tide","s":{"p_freq":50,"p_fine":0,"p_kbd":1,"p_track":0,"p_sine":35,"p_out":2,"timbre":20,"sym":-30,"order":0,"m_range":0,"m_freq":6.43,"m_fine":0,"m_kbd":0,"m_wave":0,"m_index":65,"m_pitch":0,"m_amp":0,"m_timbre":1,"plock":0,"ea":76.98,"ed":82.53,"es":100,"er":86.93,"velamt":40,"env_timbre":0,"env_index":0,"vel_timbre":0,"vmode":1,"pvoices":4,"legato":1,"hold":0,"glide":0,"bendv":2,"hq":1,"vol":20.7,"tune":0}},{"n":"Locked Drone","s":{"p_freq":63.03,"p_fine":0,"p_kbd":1,"p_track":0,"p_sine":35,"p_out":2,"timbre":35,"sym":0,"order":0,"m_range":1,"m_freq":37.5,"m_fine":0,"m_kbd":1,"m_wave":0,"m_index":12,"m_pitch":0,"m_amp":0,"m_timbre":1,"plock":35,"ea":79.4,"ed":65.05,"es":100,"er":86.93,"velamt":40,"env_timbre":0,"env_index":0,"vel_timbre":0,"vmode":0,"pvoices":4,"legato":1,"hold":0,"glide":0,"bendv":2,"hq":1,"vol":29.73,"tune":0}},{"n":"Ring Drone","s":{"p_freq":50,"p_fine":0,"p_kbd":1,"p_track":0,"p_sine":35,"p_out":2,"timbre":30,"sym":0,"order":0,"m_range":1,"m_freq":37.63,"m_fine":0,"m_kbd":1,"m_wave":0,"m_index":100,"m_pitch":0,"m_amp":1,"m_timbre":0,"plock":0,"ea":79.4,"ed":65.05,"es":100,"er":86.93,"velamt":40,"env_timbre":0,"env_index":0,"vel_timbre":0,"vmode":0,"pvoices":4,"legato":1,"hold":0,"glide":0,"bendv":2,"hq":1,"vol":41.15,"tune":0}},{"n":"Fold Tom","s":{"p_freq":50,"p_fine":0,"p_kbd":1,"p_track":0,"p_sine":35,"p_out":2,"timbre":5,"sym":0,"order":0,"m_range":1,"m_freq":25,"m_fine":0,"m_kbd":1,"m_wave":0,"m_index":0,"m_pitch":1,"m_amp":0,"m_timbre":0,"plock":0,"ea":0,"ed":54.4,"es":0,"er":56.38,"velamt":70,"env_timbre":55,"env_index":50,"vel_timbre":0,"vmode":1,"pvoices":4,"legato":1,"hold":0,"glide":0,"bendv":2,"hq":1,"vol":44.72,"tune":0}},{"n":"Metal Hit","s":{"p_freq":50,"p_fine":0,"p_kbd":1,"p_track":0,"p_sine":35,"p_out":2,"timbre":10,"sym":0,"order":0,"m_range":1,"m_freq":52.75,"m_fine":0,"m_kbd":1,"m_wave":0,"m_index":100,"m_pitch":0,"m_amp":1,"m_timbre":0,"plock":0,"ea":0,"ed":48.86,"es":0,"er":51.98,"velamt":70,"env_timbre":50,"env_index":0,"vel_timbre":0,"vmode":1,"pvoices":4,"legato":1,"hold":0,"glide":0,"bendv":2,"hq":1,"vol":55.05,"tune":0}},{"n":"Saw Siren","s":{"p_freq":50,"p_fine":0,"p_kbd":1,"p_track":0,"p_sine":35,"p_out":2,"timbre":20,"sym":0,"order":0,"m_range":0,"m_freq":28.41,"m_fine":0,"m_kbd":0,"m_wave":2,"m_index":90,"m_pitch":1,"m_amp":0,"m_timbre":0,"plock":0,"ea":42.47,"ed":65.05,"es":100,"er":69.45,"velamt":40,"env_timbre":0,"env_index":0,"vel_timbre":0,"vmode":0,"pvoices":4,"legato":1,"hold":0,"glide":0,"bendv":2,"hq":1,"vol":28.48,"tune":0}}]}];
var SOUND_KEYS = ["p_freq","p_fine","p_kbd","p_track","p_sine","p_out","timbre","sym","order","m_range","m_freq","m_fine","m_kbd","m_wave","m_index","m_pitch","m_amp","m_timbre","plock","ea","ed","es","er","velamt","env_timbre","env_index","vel_timbre","vmode","pvoices","legato","hold","glide","bendv","hq","vol","tune"];
var PRODUCT = 'STS-259', ON_ACCENT = [0.03, 0.06, 0.16];

//
// The STS family look, shared by the devices' faces (v8ui): colours, type, rounded panels, glow strokes, knobs,
// pills, segmented switches, number fields, icon buttons, selectors, the STS mark and wordmark. The device's own
// script defines what these read: R (hit regions), hover, drag, shown / vals / spec (parameter values), fmt()
// (value text), noteFlash, spin, VERSION, STS_MARK.

var LIME = [0.79, 1.0, 0.32], PINK = [1.0, 0.34, 0.56], CYAN = [0.32, 0.84, 1.0], BLUE = [0.47, 0.6, 1.0], AMBER = [1.0, 0.74, 0.32];
var ORANGE = [1.0, 0.56, 0.2], RED = [1.0, 0.38, 0.33], VIOLET = [0.66, 0.5, 1.0];
// each STS device has its own colour (STS-ACID lime): ACCENT, and the gradients of its mark and wordmark
var ACCENT = LIME, MARK_A = LIME, MARK_B = CYAN, WORD_B = [0.45, 1, 0.8];
var INK = [0.92, 0.93, 0.95], DIM = [0.52, 0.54, 0.6], FAINT = [0.33, 0.35, 0.4];
var F_BOLD = 'Ableton Sans Bold', F_MED = 'Ableton Sans Medium', F_LIGHT = 'Ableton Sans Light';
var g = mgraphics;
// where the face runs: 'live' (the Max for Live device) or 'plugin' (the VST3/CLAP build defines HOST_KIND before this file)
var HOST = typeof HOST_KIND !== 'undefined' ? HOST_KIND : 'live';
function rgba(c, a) { g.set_source_rgba(c[0], c[1], c[2], a === undefined ? 1 : a); }
function mix(c, d, t) { return [c[0] + (d[0] - c[0]) * t, c[1] + (d[1] - c[1]) * t, c[2] + (d[2] - c[2]) * t]; }
function clamp01(v) { return v < 0 ? 0 : v > 1 ? 1 : v; }
function rr(x, y, w, h, r) {
  r = Math.min(r, w / 2, h / 2);
  g.new_path(); g.move_to(x + r, y); g.line_to(x + w - r, y); g.arc(x + w - r, y + r, r, -Math.PI / 2, 0); g.line_to(x + w, y + h - r);
  g.arc(x + w - r, y + h - r, r, 0, Math.PI / 2); g.line_to(x + r, y + h); g.arc(x + r, y + h - r, r, Math.PI / 2, Math.PI); g.line_to(x, y + r);
  g.arc(x + r, y + r, r, Math.PI, 1.5 * Math.PI); g.close_path();
}
function vgrad(y0, y1, stops) { var p = g.pattern_create_linear(0, y0, 0, y1); stops.forEach(function (s) { p.add_color_stop_rgba(s[0], s[1][0], s[1][1], s[1][2], s[2]); }); g.set_source(p); }
function font(f, size) { g.select_font_face(f); g.set_font_size(size); }
/** text with letter spacing; align 0 left, 0.5 centre, 1 right; returns the width */
function text(str, x, y, f, size, col, a, align, track) {
  font(f, size); track = track || 0; str = '' + str;
  var w = 0, ws = []; for (var i = 0; i < str.length; i++) { var cw = g.text_measure(str[i])[0]; ws.push(cw); w += cw; } w += track * Math.max(0, str.length - 1);
  var cx = x - w * (align || 0);
  if (col) rgba(col, a);
  if (!track) { g.move_to(cx, y); g.show_text(str); return w; }
  for (var k = 0; k < str.length; k++) { g.move_to(cx, y); g.show_text(str[k]); cx += ws[k] + track; }
  return w;
}
/** stroke the current path as a soft glow + core */
function glowStroke(col, a, width) {
  g.set_line_cap('round');
  rgba(col, 0.06 * a); g.set_line_width(width * 5); g.stroke_preserve();
  rgba(col, 0.14 * a); g.set_line_width(width * 2.6); g.stroke_preserve();
  rgba(col, a); g.set_line_width(width); g.stroke();
}
/** a section of the face: no card around it (v2, flat) — an open zone with a hairline on its left */
function panel(x, y, w, h) {
  if (x > 12) { g.new_path(); g.move_to(x - 3.5, y + 10); g.line_to(x - 3.5, y + h - 10); rgba([1, 1, 1], 0.07); g.set_line_width(1); g.stroke(); }
}
/** a section with its name: a small accent dot and the label, nothing boxed */
function stsSection(x, w, name, col) {
  panel(x, 6, w, 157);
  if (name) { g.new_path(); g.arc(x + 12.5, 17, 1.8, 0, 2 * Math.PI); rgba(col || ACCENT, 0.9); g.fill(); text(name, x + 19, 20, F_BOLD, 7.5, DIM, 1, 0, 1.6); }
}
/** an LED (a lamp with a soft halo when lit) */
function stsLed(cx, cy, on, col) {
  if (on) { var h = g.pattern_create_radial(cx, cy, 0, cx, cy, 7); h.add_color_stop_rgba(0, col[0], col[1], col[2], 0.45); h.add_color_stop_rgba(1, col[0], col[1], col[2], 0); g.set_source(h); g.new_path(); g.arc(cx, cy, 7, 0, 2 * Math.PI); g.fill(); }
  g.new_path(); g.arc(cx, cy, 2.6, 0, 2 * Math.PI); rgba(on ? mix(col, [1, 1, 1], 0.3) : [0.2, 0.21, 0.23], 1); g.fill();
}
/** a flat key: a soft fill, tinted when on (no outline) */
function stsKey(x, y, w, h, on, col, hot) {
  rr(x, y, w, h, Math.min(5, h / 2)); if (on) rgba(col, hot ? 0.24 : 0.17); else rgba([1, 1, 1], hot ? 0.09 : 0.05); g.fill();
}
/** a switch with an LED and its label (the family's on / off control) */
function stsLedSwitch(id, x, y, w, label, on, col, key, value) {
  var hot = hover === id, h = 16; R.push({ id: id, kind: 'toggle', extra: key, x: x, y: y, w: w, h: h });
  stsKey(x, y, w, h, on, col, hot); stsLed(x + 8.5, y + h / 2, on, col);
  if (value) text(value, x + 16 + (w - 20) / 2, y + 11.5, F_MED, 8.5, col, 1, 0.5, 0.2);
  else text(label, x + 16 + (w - 20) / 2, y + 11, F_BOLD, 7.5, on ? INK : DIM, 1, 0.5, 0.8);
}
/** the page tabs: words in a column, the page shown in the accent with a bar beside it (no boxes); the SEQ tab
 *  pulses with the steps while the sequencer runs */
function stsPageTabs(x, w, labels, seqIndex, running, onText) {
  panel(x, 6, w, 157);
  var th = 151 / labels.length;
  for (var i = 0; i < labels.length; i++) {
    var ty = 9 + i * th, sel = page === i, id = 'page:' + i, hot = hover === id;
    R.push({ id: id, kind: 'page', n: i, x: x, y: ty, w: w, h: th });
    if (sel) { rr(x + 1, ty + 5, 2.5, th - 10, 1.25); rgba(ACCENT, 1); g.fill(); rr(x + 5, ty + 2, w - 7, th - 4, 5); rgba(ACCENT, 0.1); g.fill(); }
    var run = i === seqIndex && !sel && running, pl = 0.55 + 0.45 * (seqCur >= 0 ? seqFlash[seqCur] : 0);
    var tc = sel ? ACCENT : run ? ACCENT : hot ? INK : DIM, ta = run ? pl : 1;
    if (th < 36) text(labels[i], x + w / 2 + 2, ty + th / 2 + 2.8, F_BOLD, 7.5, tc, ta, 0.5, 0.4);   // short tabs: the word across
    else { g.save(); g.translate(x + w / 2 + 4.6, ty + th / 2); g.rotate(-Math.PI / 2); text(labels[i], 0, 0, F_BOLD, 7.5, tc, ta, 0.5, 1.4); g.restore(); }
  }
}
/** the sequencer's mode switch — the same control, in the same place (the SEQ header's left end), on every device:
 *  OFF | SEQ (| ARP) */
function stsSeqMode(x, y, k, labels) { segmented('sw:' + k, k, x, y, 34 * labels.length, 16, labels, ACCENT); return x + 34 * labels.length + 4; }
/** the sequencer's clock: FREE (its own tempo) | LIVE (Live's transport; HOST in the plugin), then the tempo field */
function stsSeqSync(x, y, k, live) {
  segmented('sw:' + k, k, x, y, 60, 16, ['FREE', HOST === 'plugin' ? 'HOST' : 'LIVE'], ACCENT);
  field('f:bpm', 'bpm', x + 64, y, 52, 16, live ? 'SYNC' : vals.bpm.toFixed(1), 'BPM', live);
  return x + 120;
}


var A0 = 0.75 * Math.PI, SWEEP = 1.5 * Math.PI;
/** quiet: no label / value text under it (its label is drawn by someone else, e.g. a switch) */
function knob(k, cx, cy, r, label, col, quiet) {
  var p = spec[k], t = clamp01((shown[k] - p.min) / (p.max - p.min)), bip = p.min < 0, id = 'k:' + k;
  var hot = hover === id || (drag && drag.id === id);
  R.push({ id: id, kind: 'knob', k: k, x: cx - r - 6, y: cy - r - 6, w: 2 * r + 12, h: 2 * r + 22 });
  var tr = r + 4.5, a = A0 + t * SWEEP, from = bip ? 1.5 * Math.PI : A0;
  g.set_line_cap('round');
  g.new_path(); g.arc(cx, cy, tr, A0, A0 + SWEEP); rgba([1, 1, 1], hot ? 0.12 : 0.065); g.set_line_width(2.2); g.stroke();
  if (Math.abs(a - from) > 0.01) { g.new_path(); if (a >= from) g.arc(cx, cy, tr, from, a); else g.arc(cx, cy, tr, a, from); glowStroke(col, hot ? 1 : 0.92, 2.2); }
  // body: a flat disc, lit softly from above (v2: no rim, no drop shadow)
  vgrad(cy - r, cy + r, [[0, [hot ? 0.25 : 0.21, hot ? 0.255 : 0.215, hot ? 0.28 : 0.235], 1], [1, [0.115, 0.12, 0.135], 1]]);
  g.new_path(); g.arc(cx, cy, r, 0, 2 * Math.PI); g.fill();
  // pointer
  var ca = Math.cos(a), sa = Math.sin(a);
  g.new_path(); g.move_to(cx + ca * r * 0.32, cy + sa * r * 0.32); g.line_to(cx + ca * r * 0.78, cy + sa * r * 0.78);
  g.set_line_cap('round'); rgba(INK, 0.95); g.set_line_width(r > 16 ? 2.4 : 2); g.stroke();
  // label, or the value while hovered / dragged
  var ly = cy + r + 15;
  if (quiet) return;
  if (hot) text(fmt(k, vals[k]), cx, ly, F_MED, 9, col, 1, 0.5, 0.3);
  else text(label, cx, ly, F_BOLD, 7.5, DIM, 1, 0.5, 1.2);
}
function pill(id, x, y, w, h, label, on, col, kind, extra, size) {
  var hot = hover === id; R.push({ id: id, kind: kind || 'button', x: x, y: y, w: w, h: h, extra: extra });
  rr(x, y, w, h, h / 2);
  if (on) { vgrad(y, y + h, [[0, col, 0.95], [1, mix(col, [0, 0, 0], 0.18), 0.95]]); g.fill(); rr(x, y, w, h, h / 2); glowStroke(col, 0.5, 1); }
  else { rgba([1, 1, 1], hot ? 0.1 : 0.055); g.fill(); }
  if (label) text(label, x + w / 2, y + h / 2 + (size || 7.5) * 0.4, F_BOLD, size || 7.5, on ? [0.06, 0.07, 0.05] : (hot ? INK : DIM), 1, 0.5, size ? 0.6 : 1);
}
function segmented(id, k, x, y, w, h, labels, col) {
  var n = labels.length, sw = w / n, pos = shown[k], hot = hover === id;
  R.push({ id: id, kind: 'seg', k: k, x: x, y: y, w: w, h: h, n: n });
  rr(x, y, w, h, h / 2); rgba(hot ? [1, 1, 1] : [0, 0, 0], hot ? 0.07 : 0.3); g.fill();
  var kx = x + 2 + pos * sw; rr(kx, y + 2, sw - 4, h - 4, (h - 4) / 2); vgrad(y, y + h, [[0, col, 1], [1, mix(col, [0, 0, 0], 0.2), 1]]); g.fill();
  rr(kx, y + 2, sw - 4, h - 4, (h - 4) / 2); glowStroke(col, 0.35, 1);
  for (var i = 0; i < n; i++) { var on = Math.round(vals[k]) === i; text(labels[i], x + sw * (i + 0.5), y + h / 2 + 3, F_BOLD, 7.5, on ? [0.06, 0.07, 0.05] : DIM, 1, 0.5, 1); }
}
function field(id, k, x, y, w, h, value, unit, dim) {
  var hot = hover === id || (drag && drag.id === id); R.push({ id: id, kind: 'field', k: k, x: x, y: y, w: w, h: h });
  rr(x, y, w, h, 4); rgba([0, 0, 0], 0.3); g.fill(); if (hot) { rr(x + 0.5, y + 0.5, w - 1, h - 1, 4); rgba(ACCENT, 0.5); g.set_line_width(1); g.stroke(); }
  var vw = text(value, x + 7, y + h / 2 + 3.5, F_MED, 10, dim ? FAINT : INK, 1, 0, 0);
  text(unit, x + 11 + vw, y + h / 2 + 3, F_BOLD, 7.5, dim ? FAINT : DIM, 1, 0, 1);
}
function iconButton(id, x, y, w, h, draw) {
  var hot = hover === id; R.push({ id: id, kind: 'button', x: x, y: y, w: w, h: h });
  rr(x, y, w, h, 4); rgba([1, 1, 1], hot ? 0.1 : 0.045); g.fill();
  rgba(hot ? INK : DIM, 1); g.set_line_width(1.4); g.set_line_cap('round'); draw(x + w / 2, y + h / 2);
}
function chevron(cx, cy, d, hot) { g.new_path(); g.move_to(cx - d * 2, cy - 3.5); g.line_to(cx + d * 2, cy); g.line_to(cx - d * 2, cy + 3.5); rgba(hot ? ACCENT : DIM, 1); g.set_line_width(1.4); g.set_line_cap('round'); g.stroke(); }
function arrow(cx, cy, d) { g.new_path(); g.move_to(cx - d * 4, cy); g.line_to(cx + d * 4, cy); g.move_to(cx + d * 1, cy - 3); g.line_to(cx + d * 4, cy); g.line_to(cx + d * 1, cy + 3); g.stroke(); }

var spin = 0;
function stsMark(cx, cy, size, angle) {
  var ca = Math.cos(angle), sa = Math.sin(angle), px = function (u, v) { var X = (u - 0.5) * size, Y = (v - 0.5) * size; return [cx + X * ca - Y * sa, cy + X * sa + Y * ca]; };
  g.new_path();
  for (var i = 0; i < STS_MARK.length; i++) {
    var c = STS_MARK[i], a1, a2, a3;
    if (c[0] === 'M') { a1 = px(c[1], c[2]); g.move_to(a1[0], a1[1]); }
    else if (c[0] === 'L') { a1 = px(c[1], c[2]); g.line_to(a1[0], a1[1]); }
    else if (c[0] === 'C') { a1 = px(c[1], c[2]); a2 = px(c[3], c[4]); a3 = px(c[5], c[6]); g.curve_to(a1[0], a1[1], a2[0], a2[1], a3[0], a3[1]); }
    else g.close_path();
  }
}
function markFill(cx, cy, size) { var p = g.pattern_create_linear(cx - size / 2, cy - size / 2, cx + size / 2, cy + size / 2); p.add_color_stop_rgba(0, MARK_A[0], MARK_A[1], MARK_A[2], 1); p.add_color_stop_rgba(1, MARK_B[0], MARK_B[1], MARK_B[2], 1); g.set_source(p); }
function logo(x, y, word) {
  var cx = x + 11, cy = y + 11.5, size = 22.5;
  R.push({ id: 'logo', kind: 'button', x: x - 4, y: y - 4, w: 138, h: 28 });
  if (noteFlash > 0.02) { stsMark(cx, cy, size * (1.06 + 0.12 * (1 - noteFlash)), spin); rgba(ACCENT, 0.3 * noteFlash); g.fill(); }
  stsMark(cx, cy, size, spin); markFill(cx, cy, size); g.fill();
  // wordmark
  var tx = x + 28, by = y + 17.5;
  var w1 = text('STS', tx, by, F_LIGHT, 15, INK, 0.95, 0, 1.2);
  rr(tx + w1 + 2.5, by - 6.2, 5, 2.2, 1.1); rgba(ACCENT, 0.9); g.fill();
  var ax = tx + w1 + 10, lg = g.pattern_create_linear(ax, 0, ax + 44, 0); lg.add_color_stop_rgba(0, ACCENT[0], ACCENT[1], ACCENT[2], 1); lg.add_color_stop_rgba(1, WORD_B[0], WORD_B[1], WORD_B[2], 1);
  rgba(ACCENT, 0.08 + 0.3 * noteFlash); [[-0.7, 0], [0.7, 0], [0, -0.7], [0, 0.7]].forEach(function (d) { text(word, ax + d[0], by + d[1], F_BOLD, 15, null, 1, 0, 1.4); });
  g.set_source(lg); var wA = text(word, ax, by, F_BOLD, 15, null, 1, 0, 1.4);
  text('v' + VERSION.split('.').slice(0, 2).join('.'), ax + wA + 5, by - 0.5, F_BOLD, 7.5, DIM, 1, 0, 0.6);
}
function fit(t, maxw, f, size, track) {
  font(f, size); var wOf = function (q) { return g.text_measure(q)[0] + track * Math.max(0, q.length - 1); };
  if (wOf(t) <= maxw) return t; while (t.length > 1 && wOf(t + '…') > maxw) t = t.slice(0, -1); return t + '…';
}
// the browser, over the display: bank tabs, a two-column list, actions
function selector(id, x, y, w, h, label, col) {
  var hot = hover === id + ':prev' || hover === id + ':next' || hover === id;
  R.push({ id: id + ':prev', kind: 'gsel', key: id, d: -1, x: x, y: y, w: 18, h: h }, { id: id + ':next', kind: 'gsel', key: id, d: 1, x: x + w - 18, y: y, w: 18, h: h }, { id: id, kind: 'gsel', key: id, d: 1, x: x + 18, y: y, w: w - 36, h: h });
  rr(x, y, w, h, h / 2); rgba(hot ? col : [0, 0, 0], hot ? 0.12 : 0.3); g.fill();
  chevron(x + 10, y + h / 2, -1, hover === id + ':prev'); chevron(x + w - 10, y + h / 2, 1, hover === id + ':next');
  text(fit(label, w - 34, F_BOLD, h < 18 ? 7.5 : 8, 0.9), x + w / 2, y + h / 2 + 3, F_BOLD, h < 18 ? 7.5 : 8, col, 1, 0.5, 0.9);
}
function hz(f) { return f >= 1000 ? (f / 1000).toFixed(f >= 10000 ? 1 : 2) + ' kHz' : Math.round(f) + ' Hz'; }
function noteName(n) { n = Math.round(n); return NAMES[((n % 12) + 12) % 12] + (Math.floor(n / 12) - 2); }

//
// STS-259 — the keyboard brain: which voice plays which key.
//   MONO   one voice, the last key (the instrument's way). With LEGATO on, a key played while another is held only
//          moves the pitch (the envelope goes on, GLIDE slides); letting go returns to the last key still held the
//          same way. With LEGATO off every key strikes again.
//   POLY   POLY VOICES (2 … 8) in turn: a key held again takes its own voice, else the voice let go the longest ago.
//   HOLD keeps the released keys sounding until it is switched off.
// io: { get(k) → the parameter's value, write(i, [note, vel, gate, 0]) (no new attack), trigger(i, […]) (a new
// attack), active(i) → the voice still sounds, set(name, v) → an engine parameter }
function c9Brain(io) {
  var NV = 8, clock = 0, V = [], held = [], phys = {}, i;
  for (i = 0; i < NV; i++) V.push({ note: -1, vel: 0, gate: 0, at: 0, off: 0 });
  function poly() { return Math.round(io.get('vmode')) === 1; }
  function nvo() { return poly() ? Math.max(2, Math.min(NV, Math.round(io.get('pvoices')))) : 1; }
  function put(v, attack) { var x = V[v], row = [x.note < 0 ? 60 : x.note, x.vel, x.gate, 0]; if (attack) io.trigger(v, row); else io.write(v, row); }
  function start(v, note, vel) { V[v].note = note; V[v].vel = vel; V[v].gate = 1; V[v].at = ++clock; put(v, true); }
  function stop(v) { if (V[v].gate) { V[v].gate = 0; V[v].off = ++clock; put(v, false); } }
  /** the engine's share: how many voice rows run */
  function mode() { io.set('voices', nvo()); }
  function mono(k, strike) {
    if (!k) { stop(0); return; }
    if (!strike && V[0].gate && io.get('legato') > 0.5) { V[0].note = k.n; put(0, false); } else start(0, k.n, k.v);
  }
  function oldestHeld(n) { var v = 0, j; for (j = 1; j < n; j++) if (V[j].at < V[v].at) v = j; return v; }
  function polyOn(note, vel) {
    var n = nvo(), v = -1, j;
    for (j = 0; j < n && v < 0; j++) if (V[j].note === note && (V[j].gate || io.active(j))) v = j;   // the same key again
    if (v < 0) { for (j = 0; j < n; j++) if (!V[j].gate && (v < 0 || V[j].off < V[v].off)) v = j; } // the voice let go the longest ago
    if (v < 0) v = oldestHeld(n);
    start(v, note, vel);
  }
  function polyOff(note) { for (var j = 0; j < NV; j++) if (V[j].gate && V[j].note === note) stop(j); }
  function down(note, vel) {
    held = held.filter(function (k) { return k.n !== note; }); held.push({ n: note, v: vel });
    if (poly()) polyOn(note, vel); else mono(held[held.length - 1], held.length < 2);
  }
  function up(note) {
    var sounding = V[0].gate ? V[0].note : -1;
    held = held.filter(function (k) { return k.n !== note; });
    if (poly()) polyOff(note);
    else if (!held.length) mono(null, false);
    else if (sounding === note) mono(held[held.length - 1], false);   // the sounding key let go: back to the last one held
  }
  return {
    voices: V,
    noteOn: function (n, vel) { phys[n] = 1; down(n, vel); },
    noteOff: function (n) { if (!phys[n]) return; delete phys[n]; if (io.get('hold') > 0.5) return; up(n); },
    /** HOLD switched off: let go of every key no finger is on */
    holdChanged: function () { if (io.get('hold') > 0.5) return; held.slice().forEach(function (k) { if (!phys[k.n]) up(k.n); }); },
    /** a change of voice mode or count: everything off, the engine's share refreshed */
    reset: function () { held = []; phys = {}; for (var j = 0; j < NV; j++) stop(j); mode(); },
    allOff: function () { held = []; phys = {}; for (var j = 0; j < NV; j++) stop(j); },
    refresh: mode,
  };
}

//
// STS-259 — the whole device face + brain (one embedded v8ui), drawn with the STS kit. Adapted from
// STS-TX8's.
// Injected by the build: VERSION, STS_MARK, Q (the engine's layout), PARAMS, CELLS, DIRECT, KDRIVE.
// The Live parameters stay as hidden live.* objects; this script draws every control, edits them through those
// objects, forwards them to gen~ (value × scale + off), plays MIDI through the keyboard brain (MONO,
// POLY, HOLD), writes the voice table and animates the display from the engine's meter buffer.
// The display: the FINAL wave as it plays, and the folder's curve with the sine's foldSwing riding across it (the
// operating point moves as TIMBRE, the modulation and the envelope's cable open the folds).
//
// Messages in:  bufnames <meter> <voice table> <pattern> · tplay <0/1> · midinote <pitch> <velocity> · bend <value> · cc <number> <value>
// Messages out: outlet 0 <gen param> <value> (to gen~) · outlet 1 (the preset dialogs)

inlets = 1;
outlets = 2;
var PATCHER = this.patcher;
mgraphics.init();
mgraphics.relative_coords = 0;
mgraphics.autofill = 0;

// STS-259's colours in the family: cobalt blue (its accent), black (the second colour), a pale ice blue and silver
var BLUE = [0.3, 0.53, 1.0], ICE2 = [0.7, 0.82, 1.0], SILVER = [0.8, 0.83, 0.88], SCR_BG = [0.012, 0.02, 0.045];
var COBALT = BLUE, ICE = ICE2, SKY = SILVER;   // the names the shared pages draw with
ACCENT = BLUE; MARK_A = BLUE; MARK_B = ICE2; WORD_B = [0.6, 0.78, 1];
var PRODUCT = PRODUCT || 'STS-259';

// ==== brain =============================================================================================
var vals = {}, spec = {}, buf = { meter: null, vt: null, pat: null }, listeners = [];
var NAMES = ['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B'];
PARAMS.forEach(function (p) { vals[p.k] = p.init; spec[p.k] = p; });
var B = c9Brain({
  get: function (k) { return vals[k]; },
  set: function (k, v) { outlet(0, k, v); },
  active: function (i) { if (!buf.meter) return false; var e = buf.meter.peek(1, Q.M_VOICE + i * Q.M_VSTRIDE, 1); e = Array.isArray(e) ? e[0] : e; return e > 0.00001; },
  write: function (i, r) { if (buf.vt) { buf.vt.poke(1, i * Q.VT_STRIDE, [r[0], r[1], r[2]]); buf.vt.poke(1, i * Q.VT_STRIDE + 4, r[3]); } },
  trigger: function (i, r) { if (buf.vt) { var t = buf.vt.peek(1, i * Q.VT_STRIDE + 3, 1); t = Array.isArray(t) ? t[0] : t; buf.vt.poke(1, i * Q.VT_STRIDE, [r[0], r[1], r[2], (t | 0) + 1, r[3]]); } noteFlash = 1; },
});
function bufnames(m, v, pt) {
  buf.meter = new Buffer(m); outlet(0, 'meter', m);
  buf.vt = new Buffer(v); outlet(0, 'vtab', v);
  for (var i = 0; i < Q.VOICES; i++) buf.vt.poke(1, i * Q.VT_STRIDE, [60, 0, 0, 0, 0]);
  if (pt) { buf.pat = new Buffer(pt); outlet(0, 'pat', pt); }
  attach(); PARAMS.forEach(function (q) { forward(q); }); B.reset(); writePattern(); writeArp(); seqVoices(); startPresets();
  mgraphics.redraw();
}
function changed(k) {
  if (k === 'vmode' || k === 'pvoices') B.reset();
  else if (k === 'hold') B.holdChanged();
  seqParam(k);
}
function attach() {
  if (listeners.length) return;
  PARAMS.forEach(function (p) { listen('g_' + p.k, function (v) { var was = vals[p.k]; vals[p.k] = v; forward(p); if (was !== v) changed(p.k); dirty = true; }); });
  attachSteps();
}
function listen(name, fn) {
  var obj = PATCHER ? PATCHER.getnamed(name) : null; if (!obj) return;
  listeners.push(new MaxobjListener(obj, function (d) { fn(Array.isArray(d.value) ? d.value[0] : d.value); }));
  var v = obj.getvalueof(); fn(Array.isArray(v) ? v[0] : v);
}
function forward(p) { if (!p.gen) return; var v = vals[p.k]; outlet(0, p.gen, v * (p.scale === undefined ? 1 : p.scale) + (p.off || 0)); }
/** set a Live parameter (through its object, so Live records automation and undo) */
function setVal(k, v) {
  var p = spec[k]; v = p.type === 'enum' ? Math.max(0, Math.min(p.e.length - 1, Math.round(v))) : Math.max(p.min, Math.min(p.max, v));
  if (p.unit === 'int' || p.unit === 'note' || p.unit === 'st') v = Math.round(v);
  var obj = PATCHER ? PATCHER.getnamed('g_' + k) : null;
  if (obj) obj.message('float', v); else { var was = vals[k]; vals[k] = v; forward(p); if (was !== v) changed(k); }
  dirty = true;
}
function midinote(n, v) { if (seqMidi(n, v)) { if (v > 0) noteFlash = 1; return; } if (v > 0) B.noteOn(n, v / 127); else B.noteOff(n); }
/** pitch bend: 0..127 (MSB) or 0..16383 → −1..1 (the engine scales it by its range) */
function bend(v) { var c = v > 127 ? (v - 8192) / 8192 : (v - 64) / 64; outlet(0, 'bend', Math.max(-1, Math.min(1, c))); }
var wheelPos = 0;
function cc(n, v) { if (n === 1) { wheelPos = v / 127; outlet(0, 'wheel', wheelPos); dirty = true; } else if (n === 64) { } else if ((n === 123 || n === 120) && v === 0) B.allOff(); }
var liveReady = false;
function liveready() { liveReady = true; }

// ==== help ==============================================================================================
var lastInfo = '';
var INFO = {
  p_freq: 'Pitch: with KEYBOARD on, ±4 octaves around the key (the middle = the key); off, a fixed 27.5 Hz … 7 kHz.', p_fine: 'Fine tune, ± a fifth.',
  p_kbd: 'Keyboard: the principal follows the keys (1 V/oct). Off, it drones at PITCH.',
  p_track: 'Tracking: the top end runs a little sharp, as an exponential converter does (up to +20 cents an octave above A5).',
  p_sine: 'Sine shape: a pure sine (0) or the slightly uneven sine of the hardware, a little second harmonic (it makes the folds richer).',
  p_out: 'Output: the sine, the square, FINAL (the timbre section) or the modulation oscillator on its own.',
  timbre: 'Timbre: how hard the sine drives the five folding cells. More = more folds, more harmonics; near the top the brightness comes back down, as on the circuit.',
  sym: 'Symmetry: DC added before the folder, so the folds lean to one side and the even harmonics come in. With ORDER to the right it chooses saw (left) or the "M" wave (right).',
  order: 'Order: the last crossfade. Left: the folder. Right: TIMBRE takes the sine into the saw / "M" mix that SYMMETRY chooses.',
  m_range: 'Range: LOW 0.1 … 55 Hz (a slow modulator) or HIGH 27.5 Hz … 7 kHz (audio).', m_freq: 'The modulation oscillator\'s frequency (with MOD KBD on, a ratio to the key).',
  m_fine: 'The modulation oscillator\'s fine tune, ± a fifth.', m_kbd: 'Mod keyboard: the modulation oscillator follows the keys, so audio-rate sounds keep their timbre up and down.',
  m_wave: 'The modulation oscillator\'s wave: triangle, square or saw up.',
  m_index: 'Mod index: how much the modulation oscillator does to the switched-on destinations (negative = inverted).',
  m_pitch: 'Pitch: linear FM of the principal, in proportion to its frequency (the timbre holds across the keys; it never goes through zero).',
  m_amp: 'Amplitude: AM of the principal — full AM at half index, ring modulation at full.', m_timbre: 'Timbre: the modulation oscillator moves TIMBRE (the folder\'s drive). The module\'s own trick.',
  plock: 'Phase lock: pulls the principal into step with the modulation oscillator — onto it, or onto a subharmonic when it is higher. Kills beating; makes soft-sync timbres.',
  ea: 'Attack, 1 ms … 10 s.', ed: 'Decay, 1 ms … 10 s (to −60 dB).', es: 'Sustain level.', er: 'Release, 1 ms … 10 s (to −60 dB).', velamt: 'How much velocity sets the level.',
  env_timbre: 'Envelope → TIMBRE: the envelope opens (or closes) the folds, as a patch cable would.', env_index: 'Envelope → MOD INDEX: the envelope sets how much modulation.',
  vel_timbre: 'Velocity → TIMBRE: harder = more folds.',
  vmode: 'MONO: one voice, the last key (with LEGATO, keys played over a held one only slide). POLY: up to eight voices.', pvoices: 'How many voices in POLY.',
  legato: 'Legato (MONO): a key played while another is held moves the pitch without a new attack.', hold: 'Keeps the keys sounding after you let go.',
  glide: 'Glide: how long the pitch takes to slide to a new key.', bendv: 'Pitch bend range in semitones.',
  hq: 'Oversampling: 4× keeps the brightest folds clean (−89 dB of aliasing at A5); 2× uses less CPU.',
  vol: 'Output level (25 % = 0 dB; 100 % = +24 dB).', tune: 'Master tune, ±1 semitone.',
};
function infoOf(k) { return INFO[k]; }
function setInfo(id) {
  var k = !id ? '' : /^(k|sw|st):/.test(id) ? id.split(':')[1] : '';
  var t = spec[k] ? [spec[k].n, infoOf(k) || ''] : ['STS-259', 'A west-coast complex oscillator: a principal with a five-cell wavefolder, a modulation oscillator and three ways to use it. Drag knobs (Shift = fine, double-click = reset).'];
  var si = seqInfo(id); if (si) t = si; else if (id && (id.indexOf('p:') === 0 || id.indexOf('br:') === 0)) t = BANK_INFO;
  if (t[0] + t[1] === lastInfo) return; lastInfo = t[0] + t[1];
  try { box.message('annotation_name', t[0]); box.message('annotation', t[1]); } catch (e) { }
}

// ==== animation state ====================================================================================
var W = 1706, H = 169, dirty = true, R = [], hover = null, drag = null, about = false, page = 0;
var shown = {}; PARAMS.forEach(function (p) { shown[p.k] = p.init; });
var eng = { fs: 48000, active: 0, foldv: 0, drv: 0, v: [] }, scope = [], noteFlash = 0, overlay = { text: '', label: '', a: 0 }, foldSwing = 0, foldPeak = 0;
for (var ev = 0; ev < 8; ev++) eng.v.push({ env: 0, hz: 0, fv: 0, mod: 0 });
function readEngine() {
  if (!buf.meter) return;
  var h = buf.meter.peek(1, 0, Q.SCOPE); if (!Array.isArray(h)) return;
  for (var i = 0; i < Q.VOICES; i++) { var b = Q.M_VOICE + i * Q.M_VSTRIDE; eng.v[i] = { env: h[b], hz: h[b + 1], fv: h[b + 2], mod: h[b + 3] }; }
  readSeq(h);
  eng.fs = h[Q.M_FS] || 48000; eng.active = h[Q.M_ACTIVE]; eng.foldv = h[Q.M_FOLDV]; eng.drv = h[Q.M_DRV];
  var raw = buf.meter.peek(1, Q.SCOPE, Q.SCOPE_LEN);
  if (Array.isArray(raw)) { var pos = h[Q.M_SCPOS] | 0; scope = []; for (var j = 0; j < Q.SCOPE_LEN; j++) scope.push(raw[(pos + 1 + j) % Q.SCOPE_LEN]); }
}
/** the loudest voice (the display follows it) */
function leadVoice() { var b = -1; for (var i = 0; i < Q.VOICES; i++) if (eng.v[i].env > 0.002 && (b < 0 || eng.v[i].env > eng.v[b].env)) b = i; return b; }
function tick() {
  readEngine();
  var moving = false;
  PARAMS.forEach(function (p) { var d = vals[p.k] - shown[p.k], span = p.type === 'enum' ? 1 : p.max - p.min; if (Math.abs(d) > 1e-3 * span) { shown[p.k] += d * 0.38; moving = true; } else shown[p.k] = vals[p.k]; });
  if (noteFlash > 0.004) { noteFlash *= 0.86; moving = true; } else noteFlash = 0;
  // the sine's foldSwing into the folder (volts), eased so the display breathes
  var tgt = eng.active > 0 ? eng.drv : 0, d2 = tgt - foldSwing; if (Math.abs(d2) > 0.01) { foldSwing += d2 * 0.4; moving = true; } else foldSwing = tgt;
  if (!drag && overlay.a > 0.004) { overlay.a *= 0.9; moving = true; } else if (!drag) overlay.a = 0;
  if (seqTick()) moving = true;
  if (eng.active > 0 || moving || dirty) { dirty = false; mgraphics.redraw(); }
}
var task = new Task(tick, this); task.interval = 40; task.repeat();

// ==== formatting ========================================================================================
function secs(t) { return t < 1 ? Math.round(t * 1000) + ' ms' : t.toFixed(t < 10 ? 2 : 1) + ' s'; }
function envT(v) { return 0.001 * Math.pow(10000, v / 100); }
function modHz(v) { return Math.round(vals.m_range) ? 27.5 * Math.pow(2, 8 * v / 100) : 0.1 * Math.pow(2, KDRIVE.LOW_OCT * v / 100); }
function fmt(k, v) {
  var p = spec[k];
  if (p && p.type === 'enum') return p.e[Math.round(v)];
  v = Math.round(v * 100) / 100;
  if (k === 'p_freq') { if (vals.p_kbd > 0.5) { var o = (v / 100 - 0.5) * 8; return (o > 0.005 ? '+' : o < -0.005 ? '−' : '') + Math.abs(o).toFixed(2) + ' oct'; } return hz(27.5 * Math.pow(2, 8 * v / 100)); }
  if (k === 'p_fine' || k === 'm_fine') { var c = v * 7; return (c > 0.5 ? '+' : c < -0.5 ? '−' : '') + Math.abs(Math.round(c)) + ' ct'; }
  if (k === 'm_freq') { var f = modHz(v); if (vals.m_kbd > 0.5) return '× ' + (f / 220).toFixed(f / 220 < 10 ? 3 : 1); return f < 10 ? f.toFixed(f < 1 ? 2 : 1) + ' Hz' : hz(f); }
  if (k === 'p_track') return '+' + Math.round(v / 100 * KDRIVE.TRACK_C) + ' ct/oct²';
  if (k === 'ea' || k === 'ed' || k === 'er') return secs(envT(v));
  if (k === 'glide') return v < 0.5 ? 'OFF' : secs(1.5 * (v / 100) * (v / 100));
  if (k === 'bendv') return '±' + Math.round(v) + ' st';
  if (k === 'pvoices') return '' + Math.round(v);
  if (k === 'tune') return (v > 0.5 ? '+' : v < -0.5 ? '−' : '') + Math.abs(Math.round(v)) + ' ct';
  if (k === 'vol') { if (v < 0.5) return '−∞ dB'; var dbv = 40 * Math.log(v / 25) / Math.LN10; return (dbv > 0.05 ? '+' : dbv < -0.05 ? '−' : '') + Math.abs(dbv).toFixed(1) + ' dB'; }
  if (p && p.min < 0) return (v > 0.5 ? '+' : v < -0.5 ? '−' : '') + Math.abs(Math.round(v)) + '%';
  return Math.round(v) + '%';
}

// ==== controls ===========================================================================================
// The family's grid: big knobs on row A, small ones on row B, labels on y 100 and y 156, a hairline between the rows,
// header switches on y 11.
var LABEL_A = 100, LABEL_B = 156, RULE_Y = 108.5, SMALL = 12.5, PX = 364;
function cyA(r) { return LABEL_A - 15 - r; }
function cyB(r) { return LABEL_B - 15 - r; }
function rowRule(x, w) { g.new_path(); g.move_to(x + 14, RULE_Y); g.line_to(x + w - 14, RULE_Y); rgba([1, 1, 1], 0.05); g.set_line_width(1); g.stroke(); }
/** a vertical fader: a slot, a lit level, a flat cap; drags like a knob */
function fader(k, cx, label, col) {
  var p = spec[k], t = clamp01((shown[k] - p.min) / (p.max - p.min)), id = 'k:' + k, hot = hover === id || (drag && drag.id === id);
  var top = 38, bot = 138, cy = bot - t * (bot - top);
  R.push({ id: id, kind: 'knob', k: k, x: cx - 13, y: top - 8, w: 26, h: bot - top + 32 });
  rr(cx - 1.5, top, 3, bot - top, 1.5); rgba([1, 1, 1], hot ? 0.1 : 0.06); g.fill();
  if (t > 0.003) { g.new_path(); g.move_to(cx, bot); g.line_to(cx, cy); glowStroke(col, hot ? 1 : 0.9, 2.4); }
  for (var i = 0; i <= 10; i++) { var ty = Math.round(bot - (i / 10) * (bot - top)) + 0.5; g.new_path(); g.move_to(cx + 7, ty); g.line_to(cx + (i % 5 ? 9.5 : 11.5), ty); rgba([1, 1, 1], i % 5 ? 0.08 : 0.16); g.set_line_width(1); g.stroke(); }
  rr(cx - 9, cy - 5, 18, 10, 3); vgrad(cy - 5, cy + 5, [[0, [hot ? 0.33 : 0.28, hot ? 0.34 : 0.29, hot ? 0.37 : 0.32], 1], [1, [0.14, 0.145, 0.16], 1]]); g.fill();
  g.new_path(); g.move_to(cx - 6, cy + 0.5); g.line_to(cx + 6, cy + 0.5); rgba(hot ? col : INK, 0.9); g.set_line_width(1.2); g.stroke();
  if (hot) text(fmt(k, vals[k]), cx, LABEL_B, F_MED, 9, col, 1, 0.5, 0.3);
  else text(label, cx, LABEL_B, F_BOLD, 7.5, DIM, 1, 0.5, 1.1);
}
/** an on / off switch with its LED */
function sw(k, x, y, w, label, col) { stsLedSwitch('sw:' + k, x, y, w, label, vals[k] > 0.5, col || BLUE, k); }
function cap(t, x, y, col) { text(t, x, y, F_BOLD, 7.5, col || DIM, 1, 0.5, 1.2); }

// ---- OSC: the principal oscillator and the timbre section --------------------------------------------------
function oscPage() {
  var x = PX, w;
  w = 560; stsSection(x, w, 'PRINCIPAL OSCILLATOR'); sw('p_kbd', x + w - 104, 11, 96, 'KEYBOARD');
  knob('p_freq', x + 60, cyA(24), 24, 'PITCH', BLUE); knob('p_fine', x + 156, cyA(18), 18, 'FINE', BLUE);
  segmented('sw:p_out', 'p_out', x + 220, 52, 320, 20, ['SINE', 'SQUARE', 'FINAL', 'MOD OSC'], BLUE); cap('OUTPUT', x + 380, 88);
  rowRule(x, w);
  knob('p_sine', x + 60, cyB(SMALL), SMALL, 'SINE SHAPE', ICE2); knob('p_track', x + 156, cyB(SMALL), SMALL, 'TRACKING', SILVER);
  text(vals.p_kbd > 0.5 ? 'FOLLOWS THE KEYS · PITCH = OFFSET' : 'DRONES AT PITCH · KEYS IGNORED', x + 380, 132, F_BOLD, 7.5, vals.p_kbd > 0.5 ? BLUE : FAINT, 1, 0.5, 0.8);
  x += w + 6;
  w = 774; stsSection(x, w, 'TIMBRE · FIVE-CELL FOLDER', BLUE);
  knob('timbre', x + 90, cyA(28), 28, 'TIMBRE', BLUE); knob('sym', x + 230, cyA(24), 24, 'SYMMETRY', ICE2); knob('order', x + 370, cyA(24), 24, 'ORDER', ICE2);
  // the order crossfade drawn: folder ← → saw / M (SYMMETRY's pick)
  var ox = x + 470, ow = 280, oy = 62, t = clamp01(shown.order / 100), ws = clamp01((shown.sym + 100) / 200);
  rr(ox, oy - 2, ow, 4, 2); rgba([1, 1, 1], 0.07); g.fill(); rr(ox, oy - 2, ow * t, 4, 2); rgba(BLUE, 0.85); g.fill();
  text('FOLDER', ox, oy - 10, F_BOLD, 7.5, t < 0.5 ? BLUE : DIM, 1, 0, 1); text(ws < 0.5 ? 'SAW' : '"M"', ox + ow, oy - 10, F_BOLD, 7.5, t > 0.5 ? BLUE : DIM, 1, 1, 1);
  text('SAW ◂ SYMMETRY ▸ M', ox + ow, oy + 18, F_BOLD, 7.5, t > 0.5 ? ICE2 : FAINT, 1, 1, 0.8);
  rowRule(x, w);
  segmented('sw:hq', 'hq', x + 30, 126, 110, 16, ['2×', '4×'], ICE2); cap('OVERSAMPLING', x + 85, 156);
  text('FIVE FOLDING CELLS · SYMMETRY BRINGS THE EVEN HARMONICS', x + 470, 136, F_BOLD, 7.5, FAINT, 1, 0, 0.6);
}
// ---- MOD: the modulation oscillator, the modulation section, phase lock and the envelope's cables -------------
function modPage() {
  var x = PX, w;
  w = 450; stsSection(x, w, 'MODULATION OSCILLATOR'); sw('m_kbd', x + w - 104, 11, 96, 'MOD KBD');
  segmented('sw:m_range', 'm_range', x + 14, 54, 110, 18, ['LOW', 'HIGH'], BLUE); cap('RANGE', x + 69, 88);
  knob('m_freq', x + 210, cyA(24), 24, 'FREQUENCY', BLUE); knob('m_fine', x + 330, cyA(18), 18, 'FINE', SILVER);
  rowRule(x, w);
  segmented('sw:m_wave', 'm_wave', x + 14, 126, 170, 16, ['TRI', 'SQR', 'SAW'], ICE2); cap('WAVE', x + 99, 156);
  var lv = leadVoice(); stsLed(x + 240, 134, lv >= 0 && eng.v[lv].mod > 0.2, BLUE); text('MOD', x + 256, 137, F_BOLD, 7.5, FAINT, 1, 0, 1);
  x += w + 6;
  w = 470; stsSection(x, w, 'MODULATION', BLUE);
  knob('m_index', x + 70, cyA(28), 28, 'INDEX', BLUE); knob('plock', x + 380, cyA(22), 22, 'PHASE LOCK', ICE2);
  sw('m_pitch', x + 150, 40, 140, 'PITCH (FM)', BLUE); sw('m_amp', x + 150, 64, 140, 'AMPLITUDE', BLUE); sw('m_timbre', x + 150, 88, 140, 'TIMBRE', BLUE);
  rowRule(x, w); text('ONE INDEX, THREE DESTINATIONS · FM LINEAR · AM TO RING AT FULL INDEX', x + w / 2, 136, F_BOLD, 7.5, FAINT, 1, 0.5, 0.6);
  x += w + 6;
  w = 408; stsSection(x, w, 'CABLES');
  knob('env_timbre', x + 70, cyA(22), 22, 'ENV › TIMBRE', BLUE); knob('env_index', x + 204, cyA(22), 22, 'ENV › INDEX', BLUE); knob('vel_timbre', x + 338, cyA(22), 22, 'VEL › TIMBRE', ICE2);
  rowRule(x, w); text('THE ENVELOPE AND VELOCITY PATCHED IN · MOD WHEEL OPENS TIMBRE', x + w / 2, 132, F_BOLD, 7.5, FAINT, 1, 0.5, 0.6);
  rr(x + w / 2 - 40, 142, 80, 4, 2); rgba([1, 1, 1], 0.06); g.fill(); if (wheelPos > 0.003) { rr(x + w / 2 - 40, 142, 80 * wheelPos, 4, 2); rgba(ICE2, 0.8); g.fill(); }
}
// ---- PLAY: envelope, voices, glide, output --------------------------------------------------------------------
function playPage() {
  var x = PX, w;
  w = 400; stsSection(x, w, 'ENVELOPE · VCA', BLUE);
  [['ea', 'A'], ['ed', 'D'], ['es', 'S'], ['er', 'R']].forEach(function (d, j) { fader(d[0], x + 30 + j * 40, d[1], d[0] === 'es' ? ICE2 : BLUE); });
  envSketch(x + 196, 40, 180, 56, BLUE);
  knob('velamt', x + 286, cyB(SMALL), SMALL, 'VELOCITY', SILVER);
  x += w + 6;
  w = 420; stsSection(x, w, 'VOICES');
  segmented('sw:vmode', 'vmode', x + 14, 52, 160, 18, ['MONO', 'POLY'], BLUE); cap('MODE', x + 94, 86);
  knob('pvoices', x + 240, cyA(18), 18, 'POLY VOICES', vals.vmode > 0.5 ? BLUE : SILVER); sw('legato', x + 300, 44, 100, 'LEGATO', ICE2);
  rowRule(x, w); sw('hold', x + 14, 124, 70, 'HOLD');
  for (var i = 0; i < Q.VOICES; i++) { var vx = x + 120 + i * 22, e = eng.v[i]; stsLed(vx, 128, e.env > 0.002, BLUE); text('' + (i + 1), vx, 146, F_BOLD, 7.5, FAINT, 1, 0.5, 0); }
  x += w + 6;
  w = 300; stsSection(x, w, 'GLIDE · BEND');
  knob('glide', x + 80, cyA(22), 22, 'GLIDE', BLUE); knob('bendv', x + 220, cyA(18), 18, 'BEND', SILVER);
  rowRule(x, w); text(vals.vmode < 0.5 && vals.legato > 0.5 ? 'MONO LEGATO: KEYS OVER A HELD ONE SLIDE' : 'EVERY KEY STRIKES', x + w / 2, 132, F_BOLD, 7.5, FAINT, 1, 0.5, 0.8);
  x += w + 6;
  w = 208; stsSection(x, w, 'OUT'); knob('vol', x + w / 2, cyA(22), 22, 'VOLUME', BLUE); rowRule(x, w); knob('tune', x + w / 2, cyB(SMALL), SMALL, 'TUNE', SILVER);
}
/** the ADSR, on a square-root time scale so short and long both read */
function envSketch(x, y, w, h, col) {
  var tA = envT(vals.ea), tD = envT(vals.ed) / 2, s = vals.es / 100, tH = 0.4, tR = envT(vals.er) / 2, sx = function (t) { return Math.sqrt(Math.min(t, 6)); };
  var segs = [[tA, 1], [tD, s], [tH, s], [tR, 0]], tot = 0; segs.forEach(function (q) { tot += sx(q[0]); }); tot = Math.max(tot, 0.01);
  var acc = 0, pts = [[0, h]]; segs.forEach(function (q) { acc += sx(q[0]); pts.push([w * acc / tot, h - h * q[1]]); });
  g.new_path(); pts.forEach(function (p, i) { if (i) g.line_to(x + p[0], y + p[1]); else g.move_to(x + p[0], y + p[1]); }); glowStroke(col, 0.95, 1.6);
  g.new_path(); g.move_to(x, y + h + 0.5); g.line_to(x + w, y + h + 0.5); rgba([1, 1, 1], 0.08); g.set_line_width(1); g.stroke();
}

// ---- the display: the FINAL wave as it plays, and the folder's curve with the sine's foldSwing across it -------------
var SX = 16, SY = 31, SW = 304, SH = 132;
function foldCurve(v) { var s = v >= 0 ? 1 : -1, o = DIRECT * v; for (var i = 0; i < CELLS.length; i++) { var c = CELLS[i]; if (Math.abs(v) > c[2]) o += c[3] * (c[0] * v - c[1] * s); } return o; }
function screen() {
  var x = SX, y = SY, w = SW, h = SH, C = BLUE;
  rr(x, y, w, h, 7); vgrad(y, y + h, [[0, [0.02, 0.035, 0.075], 1], [1, SCR_BG, 1]]); g.fill();
  for (var gy = y + 24; gy < y + h - 4; gy += 6) for (var gx = x + 6; gx < x + w - 4; gx += 6) { g.rectangle(gx, gy, 1, 1); } rgba(C, 0.03); g.fill();
  presetBar(x, y - 2, w);
  // left: the FINAL wave (the output scope, about two cycles of the lead voice)
  var lx = x + 10, lw = 132, ly = y + 34, lh = 70, lv = leadVoice();
  g.new_path(); g.move_to(lx, ly + lh / 2 + 0.5); g.line_to(lx + lw, ly + lh / 2 + 0.5); rgba([1, 1, 1], 0.06); g.set_line_width(1); g.stroke();
  if (scope.length && lv >= 0) {
    var per = Math.max(8, Math.min(Q.SCOPE_LEN / 2, eng.fs / Math.max(eng.v[lv].hz, 1))), n = Math.min(Q.SCOPE_LEN, Math.round(per * 2)), st = Q.SCOPE_LEN - n, pk = 1e-6;
    for (var i = st; i < Q.SCOPE_LEN; i++) pk = Math.max(pk, Math.abs(scope[i]));
    g.new_path(); for (i = st; i < Q.SCOPE_LEN; i++) { var px = lx + lw * (i - st) / n, py = ly + lh / 2 - (lh / 2 - 3) * scope[i] / pk; if (i === st) g.move_to(px, py); else g.line_to(px, py); } glowStroke(C, 0.95, 1.4);
  }
  text('FINAL', lx, y + h - 22, F_BOLD, 7.5, C, 0.7, 0, 1);
  // right: the folder's curve over ±10 V, the sine's foldSwing (the drive) lit across it
  var rx = x + 156, rw = w - 214, ry = y + 34, rh = 70, VM = 10, YM = 3.4;
  var X = function (v) { return rx + rw * (v + VM) / (2 * VM); }, Y = function (o) { return ry + rh / 2 - (rh / 2) * Math.max(-1, Math.min(1, o / YM)); };
  g.new_path(); g.move_to(rx, ry + rh / 2 + 0.5); g.line_to(rx + rw, ry + rh / 2 + 0.5); g.move_to(X(0) + 0.5, ry); g.line_to(X(0) + 0.5, ry + rh); rgba([1, 1, 1], 0.06); g.set_line_width(1); g.stroke();
  var sv = KDRIVE.SYM_V * vals.sym / 100, a0 = Math.max(-VM, foldSwing * (sv - 1)), a1 = Math.min(VM, foldSwing * (sv + 1));
  if (lv >= 0 && a1 > a0) { rr(X(a0), ry, X(a1) - X(a0), rh, 2); rgba(C, 0.1); g.fill(); }
  g.new_path(); for (var k2 = 0; k2 <= 160; k2++) { var v = -VM + 2 * VM * k2 / 160, q = foldCurve(v); if (k2) g.line_to(X(v), Y(q)); else g.move_to(X(v), Y(q)); } rgba(C, 0.35); g.set_line_width(1); g.stroke();
  if (lv >= 0 && a1 > a0) { g.new_path(); for (k2 = 0; k2 <= 80; k2++) { var v2 = a0 + (a1 - a0) * k2 / 80, q2 = foldCurve(v2); if (k2) g.line_to(X(v2), Y(q2)); else g.move_to(X(v2), Y(q2)); } glowStroke(C, 0.95, 1.6);
    var fv = Math.max(-VM, Math.min(VM, eng.foldv)); g.new_path(); g.arc(X(fv), Y(foldCurve(fv)), 3, 0, 2 * Math.PI); rgba(ICE2, 1); g.fill(); }
  text('FOLDER · ' + (foldSwing > 0 ? foldSwing.toFixed(1) + ' V' : '—'), rx, y + h - 22, F_BOLD, 7.5, C, 0.7, 0, 1);
  text(lv >= 0 ? noteName(69 + 12 * Math.log(Math.max(eng.v[lv].hz, 1) / 440) / Math.LN2) : '—', x + w - 12, y + 46, F_LIGHT, 18, C, lv >= 0 ? 0.95 : 0.35, 1, 0);
  // the three modulation switches and phase lock
  [['m_pitch', 'FM'], ['m_amp', 'AM'], ['m_timbre', 'TIM']].forEach(function (d, j) { var on = vals[d[0]] > 0.5 && Math.abs(vals.m_index) > 0.5; text(d[1], x + 12 + j * 30, y + h - 7, F_BOLD, 7.5, C, on ? 1 : 0.25, 0, 1); });
  if (vals.plock > 0.5) text('LOCK', x + 102, y + h - 7, F_BOLD, 7.5, ICE2, 0.9, 0, 1);
  for (var vv = 0; vv < Q.VOICES; vv++) { var e = eng.v[vv], bx = x + 150 + vv * 13; rr(bx, y + h - 11, 10, 3, 1.5); rgba(C, 0.08); g.fill(); if (e.env > 0.003) { rr(bx, y + h - 11, 10 * clamp01(e.env), 3, 1.5); rgba(C, 0.95); g.fill(); } }
  text(spec.vmode.e[Math.round(vals.vmode)].toUpperCase() + (vals.hold > 0.5 ? ' · HOLD' : ''), x + w - 12, y + h - 7, F_BOLD, 7.5, C, 0.55, 1, 1);
  if (overlay.a > 0.01) {
    font(F_MED, 12); var tw = g.text_measure(overlay.text)[0]; font(F_BOLD, 7.5); var lw2 = g.text_measure(overlay.label)[0] + overlay.label.length * 1.2;
    var ow = Math.max(tw, lw2) + 26, ox = x + (w - ow) / 2, oy = y + h * 0.5 - 10;
    rr(ox, oy, ow, 34, 8); rgba([0.01, 0.015, 0.04], 0.92 * overlay.a); g.fill();
    text(overlay.label, x + w / 2, oy + 12, F_BOLD, 7.5, ICE2, overlay.a * 0.8, 0.5, 1.2); text(overlay.text, x + w / 2, oy + 27, F_MED, 12, C, overlay.a, 0.5, 0.2);
  }
  if (browse) browser(x, y, w, h);
  if (about) aboutPanel(x, y, w, h);
}
function aboutPanel(x, y, w, h) {
  R.push({ id: 'a:bg', kind: 'about', x: x, y: y, w: w, h: h });
  rr(x, y, w, h, 7); vgrad(y, y + h, [[0, [0.02, 0.035, 0.07], 1], [1, SCR_BG, 1]]); g.fill();
  text('COMPLEX OSCILLATOR · v' + VERSION, x + 14, y + 20, F_BOLD, 7.5, ICE2, 1, 0, 0.8);
  [['PRINCIPAL', 'sine · square · FINAL, keys or drone'], ['TIMBRE', 'five-cell folder · symmetry · order'], ['MODULATION', 'one index: pitch (linear FM) · amp · timbre'],
    ['PHASE LOCK', 'onto the modulator or a subharmonic'], ['KNOBS', 'drag · Shift fine · double-click reset']].forEach(function (l, i) {
    var ly = y + 40 + i * 14; text(l[0], x + 14, ly, F_BOLD, 7.5, BLUE, 0.9, 0, 0.6); text(fit(l[1], w - 100, F_MED, 7.5, 0), x + 92, ly, F_MED, 7.5, INK, 0.85, 0, 0); });
  text(fit('© 2026 STEREOTAPE SYNDICATE · STS LABS', w - 20, F_BOLD, 7.5, 0.3), x + w / 2, y + h - 8, F_BOLD, 7.5, FAINT, 1, 0.5, 0.3);
}
function section(x, w, name) { stsSection(x, w, name); }
function paint() {
  R = []; W = mgraphics.size[0]; H = mgraphics.size[1];
  vgrad(0, H, [[0, [0.08, 0.084, 0.1], 1], [1, [0.045, 0.046, 0.056], 1]]); g.rectangle(0, 0, W, H); g.fill();
  logo(16, 7, '259'); screen(); pageTabs(328, 30);
  if (page === 0) oscPage(); else if (page === 1) modPage(); else if (page === 2) playPage();
  else { generatorBox(PX, 196); seqPanel(); patternBrowser(SQX + 6, 32, SQW - 12, 127); }
}

// ==== mouse =============================================================================================
function hit(x, y) { for (var i = R.length - 1; i >= 0; i--) { var r = R[i]; if (x >= r.x && x < r.x + r.w && y >= r.y && y < r.y + r.h) return r; } return null; }
function regions() { return R; }
function showOverlay(label, value) { overlay.label = label; overlay.text = value; overlay.a = 1; }
function onclick(x, y, but, cmd, shiftKey) {
  var r = hit(x, y); drag = null;
  if (about && (!r || r.kind === 'about')) { about = false; dirty = true; return; }
  if (bankClick(r)) return;
  if (page === 3 && patternClick(r)) return;
  if (!r) return;
  if (r.kind === 'page') { page = r.n; dirty = true; return; }
  if (seqClick(r, x, y)) return;
  if (r.id === 'logo') about = !about;
  else if (r.kind === 'knob') { drag = { id: r.id, k: r.k, y: y, v: vals[r.k] }; showOverlay(spec[r.k].n.toUpperCase(), fmt(r.k, vals[r.k])); }
  else if (r.kind === 'seg') { var sp = spec[r.k], iv = Math.min(r.n - 1, Math.floor(((x - r.x) / r.w) * r.n)); setVal(r.k, sp.type === 'enum' ? iv : sp.min + iv); }
  else if (r.kind === 'toggle') setVal(r.extra, vals[r.extra] > 0.5 ? 0 : 1);
  dirty = true;
}
function ondrag(x, y, but, cmd, shiftKey) {
  if (!drag) return;
  if (!but) { drag = null; dirty = true; return; }
  if (seqDrag(x, y, shiftKey)) return;
  var p = spec[drag.k], v = drag.v + ((drag.y - y) / (shiftKey ? 900 : 150)) * (p.max - p.min);
  setVal(drag.k, v); showOverlay(p.n.toUpperCase(), fmt(drag.k, Math.max(p.min, Math.min(p.max, v))));
}
function ondblclick(x, y) { var r = hit(x, y); if (r && r.kind === 'knob') { setVal(r.k, spec[r.k].init); showOverlay(spec[r.k].n.toUpperCase(), fmt(r.k, spec[r.k].init)); drag = null; } }
function onidle(x, y) { var r = hit(x, y), id = r ? r.id : null; if (id !== hover) { hover = id; dirty = true; setInfo(id); } }
function onidleout() { if (hover !== null) { hover = null; dirty = true; } }
function notifydeleted() { task.cancel(); listeners = []; }

//
// The plugins of the line have no sequencer (except STS-ACID, STS-909 and STS-808). Their face is built on the M4L
// device's v8ui code, which keeps its sequencer: the plugin build takes the device's sequencer files out and puts this one
// in their place. It answers the calls the rest of the device's code makes into them — nothing runs, nothing is drawn,
// and every key plays the sound.
var M = typeof M !== 'undefined' && M ? M : Q;   // the family's name for the engine's layout (the device's sequencer file set it)
// SQX / SQW / PX: the sequencer's place on the device's panel (0: nowhere); the SQ80's SQW is its wave ROM, set before: kept
var held = [], seqCur = -1, seqFlash = [], SQX = 0, SQW = typeof SQW !== 'undefined' ? SQW : 0, PX = 0, page = typeof page === 'number' ? page : 0;
function seqMidi() { return false; }      // the keys always play the sound
function seqParam() { }
function seqVoices() { }
function writePattern() { }
function writeArp() { }
function attachSteps() { }
function readSeq() { }
function seqTick() { return false; }      // nothing of the sequencer moves
function seqInfo() { return null; }
function seqClick() { return false; }
function seqDrag() { return false; }
function patternClick() { return false; }
function pageTabs() { }
function generatorBox() { }
function seqPanel() { }
function seqPage() { }
function patternBrowser() { }
function loadSavedPhrase() { }


//
// Presets and banks of the STS family's instruments (STS-MINI, STS-SQ80): the factory banks (built in), User (saved
// by itself next to the device as a .json file) and any bank loaded from a file. A preset is a sound only: the
// sequencer, its pattern and the arpeggiator are never touched. The preset bar sits on top of the display; its name
// opens the browser over it. Concatenated after the device's face. Injected by the build: PRODUCT (the device's
// name: files and messages), ON_ACCENT (text on the accent colour), FACTORY, SOUND_KEYS.

// a factory preset may hold only what differs from Init (the first preset): cleanPreset fills in the rest
var banks = FACTORY.map(function (b) { return { name: b.name, presets: b.presets.map(cleanPreset), factory: true }; });
var userBank = { name: 'User', presets: [], user: true }; banks.push(userBank);
var userLoaded = false, imports = [], curBank = 0, curPreset = 0, presetName = 'Init', snapshot = '', browse = null;
function capture(name) {
  var snd = {}; SOUND_KEYS.forEach(function (k) { snd[k] = Math.round(vals[k] * 100) / 100; });
  var o = { n: name, s: snd };
  if (typeof presetExtra === 'function') { var x = presetExtra(); if (x !== undefined && x !== null) o.x = x; }   // what a device keeps beside the knobs (STS-W8: its USER table)
  return o;
}
function stateKey() { var c = capture(''); return SOUND_KEYS.map(function (k) { return Math.round(c.s[k] * 10); }).join(','); }
function applyPreset(b, i) {
  var pr = banks[b].presets[i]; if (!pr) return;
  if (typeof applyPresetExtra === 'function') applyPresetExtra(pr.x);
  SOUND_KEYS.forEach(function (k) { if (pr.s[k] !== undefined) setVal(k, pr.s[k]); });
  curBank = b; curPreset = i; presetName = pr.n; snapshot = stateKey(); dirty = true;
}
function stepPreset(d) {
  var b = curBank, i = curPreset + d;
  while (i < 0 || i >= banks[b].presets.length) {   // walk on into the neighbouring banks
    if (i < 0) { b = (b - 1 + banks.length) % banks.length; i = banks[b].presets.length - 1; }
    else { b = (b + 1) % banks.length; i = 0; }
    if (banks[b].presets.length) break;
  }
  if (banks[b].presets.length) applyPreset(b, Math.max(0, Math.min(banks[b].presets.length - 1, i)));
}
function say(t) { showOverlay('PRESETS', t); }
// files: Max dictionaries read and write JSON
function readJson(path) { var d = new Dict(); d.import_json(path); return JSON.parse(d.stringify()); }
function writeJson(path, o) { var d = new Dict(); d.parse(JSON.stringify(o)); d.export_json(path); }
function bankDir() { var f = PATCHER && PATCHER.filepath ? '' + PATCHER.filepath : ''; var k = Math.max(f.lastIndexOf('/'), f.lastIndexOf('\\')); return k > 0 ? f.slice(0, k + 1) : ''; }
function userPath() { var d = bankDir(); return d ? d + PRODUCT + ' User Bank.json' : ''; }
var BANK_FORMAT = PRODUCT.toLowerCase() + '-bank';   // sts-mini-bank, sts-sq80-bank
function validBank(o) { return o && o.presets && o.presets.length !== undefined; }
function cleanPreset(p) {
  var init = FACTORY[0].presets[0].s, snd = {}; SOUND_KEYS.forEach(function (k) { snd[k] = p.s && p.s[k] !== undefined && isFinite(+p.s[k]) ? +p.s[k] : init[k]; });
  var o = { n: '' + (p.n || 'Preset'), s: snd }; if (typeof p.x === 'string') o.x = p.x; if (typeof p.c === 'string' && p.c.length < 24) o.c = p.c;
  return o;
}
function loadUserBank() {
  var path = userPath(); if (!path) return;
  try { var f = new File(path, 'read'); var exists = f.isopen; f.close(); if (!exists) return; } catch (e) { }   // nothing saved yet: no 'file not found' in the Max console
  try { var o = readJson(path); if (validBank(o)) { userBank.presets = o.presets.map(cleanPreset); (o.imports || []).forEach(function (q) { importBank(q, true); }); } } catch (e) { }
}
function saveUserBank() {
  var path = userPath(); if (!path) { say('no folder for the User bank — EXPORT it'); return false; }
  try { writeJson(path, { format: BANK_FORMAT, version: 1, name: 'User', presets: userBank.presets, imports: imports }); return true; } catch (e) { say('could not write the User bank'); return false; }
}
function importBank(path, quiet) {
  try {
    var o = readJson(path); if (!validBank(o) || !o.presets.length) { if (!quiet) say('not a ' + PRODUCT + ' bank'); return; }
    var name = '' + (o.name || path.replace(/^.*[\/\\]/, '').replace(/\.json$/i, ''));
    var b = { name: name, presets: o.presets.map(cleanPreset), path: path }, at = -1;
    banks.forEach(function (x, i) { if (x.path === path) at = i; });
    if (at >= 0) banks[at] = b; else banks.push(b);
    if (imports.indexOf(path) < 0) { imports.push(path); if (!quiet) saveUserBank(); }
    if (!quiet) { say('loaded ' + name); if (browse) browse.bank = at >= 0 ? at : banks.length - 1; }
  } catch (e) { if (!quiet) say('could not read that file'); }
}
// the dialogs' answers (from the patch)
function savename() {
  // [dialog] answers "symbol <text>": the word symbol is Max's type tag, not part of the name
  var parts = Array.prototype.slice.call(arguments); if (parts.length && ('' + parts[0]) === 'symbol') parts.shift();
  var name = parts.join(' ').replace(/^\s+|\s+$/g, ''); if (!name) return;
  if (typeof namingPattern !== 'undefined' && namingPattern) { namingPattern = false; savePatternNamed(name); return; }
  var pr = capture(name), at = -1; userBank.presets.forEach(function (p, i) { if (p.n === name) at = i; });
  if (at >= 0) userBank.presets[at] = pr; else { userBank.presets.push(pr); at = userBank.presets.length - 1; }
  var ub = banks.indexOf(userBank); curBank = ub; curPreset = at; presetName = name; snapshot = stateKey();
  if (saveUserBank()) say('saved to User: ' + name);
  if (browse) browse.bank = ub; dirty = true;
}
function loadbank(path) { importBank('' + path, false); dirty = true; }
function exportbank(path) {
  path = '' + path; if (!/\.json$/i.test(path)) path += '.json';
  var b = banks[browse ? browse.bank : curBank];
  try { writeJson(path, { format: BANK_FORMAT, version: 1, name: b.name, presets: b.presets }); say('exported ' + b.name); } catch (e) { say('could not write that file'); }
}
function deletePreset() {
  if (banks[curBank] !== userBank || !userBank.presets[curPreset]) { say('only User presets can be deleted'); return; }
  var n = userBank.presets[curPreset].n; userBank.presets.splice(curPreset, 1); curPreset = Math.max(0, curPreset - 1);
  if (saveUserBank()) say('deleted ' + n);
}
/** after the parameters are attached: the User bank, and whether the set holds Init or its own sound */
function startPresets() {
  if (!userLoaded) { userLoaded = true; loadUserBank(); if (typeof loadUserPatterns === 'function') loadUserPatterns(); }
  snapshot = stateKey(); var init = FACTORY[0].presets[0], same = SOUND_KEYS.every(function (k) { return Math.abs(vals[k] - init.s[k]) < 0.05; });
  presetName = same ? 'Init' : 'Live Set'; if (!same) snapshot = '';
}

// ==== drawing: the bar on the display, the browser over it ======================================================
function presetBar(x, y, w) {
  var by = y + 8, bh = 17, bk = banks[curBank], mod = snapshot && stateKey() !== snapshot, hb = hover === 'p:bank', hn = hover === 'p:name';
  R.push({ id: 'p:bank', kind: 'button', x: x + 8, y: by, w: 56, h: bh }, { id: 'p:prev', kind: 'button', x: x + 66, y: by, w: 16, h: bh },
    { id: 'p:name', kind: 'button', x: x + 82, y: by, w: w - 128, h: bh }, { id: 'p:next', kind: 'button', x: x + w - 46, y: by, w: 16, h: bh }, { id: 'p:save', kind: 'button', x: x + w - 28, y: by, w: 20, h: bh });
  rr(x + 8, by, w - 16, bh, 5); rgba([1, 1, 1], 0.04); g.fill();
  rr(x + 9, by + 1, 54, bh - 2, 4); rgba(browse ? ACCENT : [1, 1, 1], browse ? 0.92 : hb ? 0.12 : 0.07); g.fill();
  text(fit(bk.name.toUpperCase(), 48, F_BOLD, 7.5, 0.6), x + 36, by + 11.5, F_BOLD, 7.5, browse ? ON_ACCENT : DIM, 1, 0.5, 0.6);
  chevron(x + 74, by + 8.5, -1, hover === 'p:prev'); chevron(x + w - 38, by + 8.5, 1, hover === 'p:next');
  text(fit(presetName + (mod ? ' *' : ''), w - 136, F_MED, 9.5, 0), x + 82 + (w - 128) / 2, by + 12, F_MED, 9.5, hn ? ACCENT : INK, 1, 0.5, 0);
  var sx = x + w - 18, sy = by + 8.5, hs = hover === 'p:save'; rgba(hs ? ACCENT : DIM, 1); g.set_line_width(1.2);   // save: a disk
  rr(sx - 4.5, sy - 4.5, 9, 9, 1.5); g.stroke(); g.new_path(); g.rectangle(sx - 2.5, sy - 4.5, 5, 3); g.fill(); g.new_path(); g.rectangle(sx - 2.5, sy + 1, 5, 2.5); g.fill();
}
var PER_PAGE = 10;   // five rows: the page arrows sit under them
function browser(x, y, w, h) {
  var b = banks[browse.bank], ty = y + 30;
  rr(x + 1, y + 28, w - 2, h - 29, 6); rgba([0.025, 0.028, 0.032], 1); g.fill();
  // bank tabs, three at a time
  var first = Math.max(0, Math.min(browse.bank - 1, banks.length - 3));
  R.push({ id: 'br:tabprev', kind: 'button', x: x + 4, y: ty, w: 16, h: 16 }, { id: 'br:tabnext', kind: 'button', x: x + w - 20, y: ty, w: 16, h: 16 });
  if (banks.length > 3) { chevron(x + 12, ty + 8, -1, hover === 'br:tabprev'); chevron(x + w - 12, ty + 8, 1, hover === 'br:tabnext'); }
  for (var t = 0; t < Math.min(3, banks.length); t++) {
    var bi = first + t, tw = (w - 44) / 3, tx = x + 22 + t * tw, sel = bi === browse.bank, id = 'br:tab:' + bi, hot = hover === id;
    R.push({ id: id, kind: 'btab', bank: bi, x: tx, y: ty, w: tw - 3, h: 16 });
    rr(tx, ty, tw - 3, 16, 8); rgba(sel ? ACCENT : [1, 1, 1], sel ? 0.92 : hot ? 0.12 : 0.06); g.fill();
    text(fit(banks[bi].name.toUpperCase(), tw - 10, F_BOLD, 7.5, 0.5), tx + (tw - 3) / 2, ty + 11, F_BOLD, 7.5, sel ? ON_ACCENT : DIM, 1, 0.5, 0.5);
  }
  // the presets, two columns
  var pages = Math.max(1, Math.ceil(b.presets.length / PER_PAGE)); browse.page = Math.min(browse.page, pages - 1);
  var ly = ty + 21;
  if (!b.presets.length) text(b.user ? 'Save a sound with the disk' : 'Empty bank', x + w / 2, ly + 42, F_MED, 9, FAINT, 1, 0.5, 0);
  var onPage = Math.min(PER_PAGE, b.presets.length - browse.page * PER_PAGE), rows = Math.max(1, Math.ceil(onPage / 2));
  for (var k = 0; k < PER_PAGE; k++) {
    var pi = browse.page * PER_PAGE + k, pr = b.presets[pi]; if (!pr) break;
    var col = Math.floor(k / rows), row = k % rows, ix = x + 6 + col * ((w - 12) / 2), iy = ly + row * 13.5, iw = (w - 12) / 2 - 3;
    var cur0 = browse.bank === curBank && pi === curPreset, idp = 'br:p:' + pi, hp = hover === idp;
    R.push({ id: idp, kind: 'preset', bank: browse.bank, i: pi, x: ix, y: iy, w: iw, h: 13 });
    if (cur0 || hp) { rr(ix, iy, iw, 13, 4); rgba(cur0 ? ACCENT : [1, 1, 1], cur0 ? 0.18 : 0.07); g.fill(); }
    text(fit(pr.n, iw - 16, F_MED, 8.5, 0), ix + 6, iy + 9.5, F_MED, 8.5, cur0 ? ACCENT : INK, cur0 ? 1 : 0.88, 0, 0);
  }
  if (pages > 1) {
    var gy0 = y + h - 40;
    R.push({ id: 'br:pgprev', kind: 'button', x: x + w - 66, y: gy0, w: 16, h: 14 }, { id: 'br:pgnext', kind: 'button', x: x + w - 38, y: gy0, w: 16, h: 14 });
    chevron(x + w - 58, gy0 + 7, -1, hover === 'br:pgprev'); chevron(x + w - 30, gy0 + 7, 1, hover === 'br:pgnext');
    text((browse.page + 1) + '/' + pages, x + w - 44, gy0 + 10, F_BOLD, 7.5, DIM, 1, 0.5, 0);
  }
  // actions
  var fy = y + h - 21, ax = x + 6;
  [['br:load', 'LOAD', 40], ['br:export', 'EXPORT', 50], ['br:del', 'DELETE', 48, false, CORAL]].forEach(function (a) {
    if (a[0] === 'br:del' && !b.user) return;
    pill(a[0], ax, fy, a[2], 15, a[1], !!a[3], a[4] || ACCENT, 'button', null, 7); ax += a[2] + 3;
  });
  iconButton('br:close', x + w - 22, fy, 16, 15, function (cx, cy) { g.new_path(); g.move_to(cx - 3, cy - 3); g.line_to(cx + 3, cy + 3); g.move_to(cx + 3, cy - 3); g.line_to(cx - 3, cy + 3); g.stroke(); });
}

// ==== clicks ======================================================================================================
/** a click while the browser is open, or on the bar; true when handled */
function bankClick(r) {
  if (browse && (!r || (r.id.indexOf('br:') !== 0 && r.id.indexOf('p:') !== 0))) { browse = null; dirty = true; return true; }   // a click outside closes it
  if (!r) return false;
  if (r.kind === 'preset') applyPreset(r.bank, r.i);
  else if (r.kind === 'btab') { browse.bank = r.bank; browse.page = 0; }
  else if (r.id === 'br:tabprev') { browse.bank = (browse.bank - 1 + banks.length) % banks.length; browse.page = 0; }
  else if (r.id === 'br:tabnext') { browse.bank = (browse.bank + 1) % banks.length; browse.page = 0; }
  else if (r.id === 'br:pgprev') browse.page = Math.max(0, browse.page - 1);
  else if (r.id === 'br:pgnext') browse.page++;
  else if (r.id === 'br:load') outlet(1, 'open');
  else if (r.id === 'br:export') outlet(1, 'export');
  else if (r.id === 'br:del') deletePreset();
  else if (r.id === 'br:close') browse = null;
  else if (r.id === 'p:bank' || r.id === 'p:name') { browse = browse ? null : { bank: curBank, page: Math.floor(curPreset / PER_PAGE) }; about = false; }
  else if (r.id === 'p:prev') stepPreset(-1);
  else if (r.id === 'p:next') stepPreset(1);
  else if (r.id === 'p:save') { if (typeof namingPattern !== 'undefined') namingPattern = false; outlet(1, 'name'); }
  else return false;
  dirty = true; return true;
}
/** for the tests: what the bar shows */
function presetState() { return { name: presetName, modified: !!(snapshot && stateKey() !== snapshot), bank: banks[curBank].name, preset: curPreset, browsing: !!browse }; }
var BANK_INFO = ['Presets', '‹ › step through the presets; the name opens the browser (banks, LOAD, EXPORT); the disk saves the sound to the User bank. * = changed since loaded. Presets are sounds only: the sequencer is left alone (save patterns with the disk in the SEQ header).'];
