import React from 'react';
import { View, StatusBar, StyleSheet, Platform } from 'react-native';
import { WebView } from 'react-native-webview';

const HTML_CONTENT = `<!DOCTYPE html>
<html lang="tr">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=1, user-scalable=no, viewport-fit=cover">
<title>NeonPulse Beat</title>
<style>
*{box-sizing:border-box;-webkit-tap-highlight-color:transparent;-webkit-user-select:none;user-select:none}
html,body{margin:0;height:100%;overflow:hidden;background:#07031a;color:#fff;font-family:-apple-system,Segoe UI,Roboto,Arial,sans-serif;touch-action:none}
canvas{position:absolute;top:0;left:0;display:block}
#hud,#hpwrap{display:none;position:absolute;left:0;right:0;pointer-events:none;z-index:3}
body.play #hud{display:flex}
body.play #hpwrap{display:block}
#hud{top:0;justify-content:space-between;align-items:flex-start;padding:calc(env(safe-area-inset-top,0px) + 10px) 14px 0}
#score{font-size:28px;font-weight:800;color:#ff2fb3;text-shadow:0 0 12px #ff2fb3}
#acc{font-size:15px;color:#00f5ff;text-shadow:0 0 8px #00f5ff}
#combo{font-size:34px;font-weight:900;color:#fff;text-shadow:0 0 14px #00f5ff;align-self:center}
#quit{pointer-events:auto;background:rgba(255,255,255,.08);border:1px solid #ff2fb3;color:#fff;border-radius:10px;width:38px;height:38px;font-size:18px}
#hpwrap{top:calc(env(safe-area-inset-top,0px) + 70px);margin:0 14px;height:10px;border:1px solid #00f5ff;border-radius:6px;overflow:hidden;background:rgba(0,0,0,.5)}
#hpbar{height:100%;width:100%;background:linear-gradient(90deg,#ff2fb3,#00f5ff);transition:width .12s}
.screen{position:absolute;top:0;left:0;right:0;bottom:0;display:none;flex-direction:column;align-items:center;padding:calc(env(safe-area-inset-top,0px) + 18px) 16px 28px;overflow-y:auto;touch-action:pan-y;z-index:5;background:radial-gradient(circle at 50% 0%,#2a0b4d 0%,#07031a 65%)}
.screen.on{display:flex}
.logo{font-size:34px;font-weight:900;letter-spacing:3px;margin:6px 0 2px;color:#fff;text-shadow:0 0 10px #ff2fb3,0 0 28px #ff2fb3,0 0 40px #00f5ff;text-align:center}
.sub{color:#00f5ff;font-size:13px;letter-spacing:2px;margin-bottom:18px;text-align:center}
h2{margin:22px 0 8px;font-size:16px;letter-spacing:2px;color:#00f5ff;text-shadow:0 0 8px #00f5ff}
.card{width:100%;max-width:460px;display:flex;justify-content:space-between;align-items:center;padding:14px 16px;margin:6px 0;border-radius:14px;border:1px solid #ff2fb3;background:rgba(255,47,179,.08);color:#fff;font-size:17px;font-weight:700;box-shadow:0 0 14px rgba(255,47,179,.35)}
.card:active{background:rgba(0,245,255,.18);border-color:#00f5ff}
.card small{display:block;font-weight:400;color:#9fe;font-size:12px;margin-top:3px}
.badge{padding:4px 10px;border-radius:20px;font-size:12px;background:#00f5ff;color:#07031a;font-weight:800}
.board{width:100%;max-width:460px;border:1px solid rgba(0,245,255,.5);border-radius:14px;padding:8px;background:rgba(0,0,0,.35)}
.row{display:flex;gap:8px;align-items:center;padding:7px 6px;border-bottom:1px solid rgba(255,255,255,.08);font-size:14px}
.row:last-child{border-bottom:0}
.row .rk{width:28px;color:#ff2fb3;font-weight:800}
.row .nm{flex:1;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.row .sg{color:#9fe;font-size:11px;max-width:90px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.row .pt{color:#00f5ff;font-weight:800}
.msg{padding:10px;text-align:center;color:#bbb;font-size:13px}
.btn{border:0;border-radius:12px;padding:13px 22px;font-size:16px;font-weight:800;color:#07031a;background:linear-gradient(90deg,#ff2fb3,#00f5ff);margin:6px}
.btn.alt{background:transparent;color:#fff;border:1px solid #00f5ff}
.btn:disabled{opacity:.5}
#rtitle{font-size:26px;font-weight:900;margin-top:4px;text-shadow:0 0 14px #ff2fb3;text-align:center}
#rank{font-size:70px;font-weight:900;color:#00f5ff;text-shadow:0 0 22px #00f5ff;line-height:1.1}
.stats{display:grid;grid-template-columns:1fr 1fr;gap:8px;width:100%;max-width:460px;margin:8px 0}
.stat{border:1px solid rgba(255,47,179,.6);border-radius:12px;padding:9px;text-align:center;background:rgba(255,47,179,.07)}
.stat b{display:block;font-size:20px;color:#fff}
.stat span{font-size:11px;color:#9fe;letter-spacing:1px}
.form{width:100%;max-width:460px;display:flex;flex-direction:column;align-items:center;margin-top:6px}
input{width:100%;padding:13px;border-radius:12px;border:1px solid #00f5ff;background:rgba(0,0,0,.5);color:#fff;font-size:16px;text-align:center;outline:none;-webkit-user-select:text;user-select:text}
#smsg{min-height:20px;font-size:13px;color:#39ff88;margin-top:4px;text-align:center}
</style>
</head>
<body>
<canvas id="cv"></canvas>
<div id="hud">
  <div><div id="score">0</div><div id="acc">100.00%</div></div>
  <div id="combo">x0</div>
  <button id="quit">✕</button>
</div>
<div id="hpwrap"><div id="hpbar"></div></div>

<div class="screen on" id="menu">
  <div class="logo">NEONPULSE BEAT</div>
  <div class="sub">Tıkla • Sürükle • Ritmi Yakala</div>
  <div id="songs" style="width:100%;max-width:460px"></div>
  <h2>LİDERLİK TABLOSU</h2>
  <div class="board" id="lbMenu"></div>
</div>

<div class="screen" id="res">
  <div id="rtitle">TAMAMLANDI</div>
  <div id="rank">S</div>
  <div class="stats" id="stats"></div>
  <div class="form">
    <input id="pname" maxlength="16" placeholder="Oyuncu adın" autocomplete="off">
    <button class="btn" id="save">Skoru Kaydet</button>
    <div id="smsg"></div>
  </div>
  <h2>LİDERLİK TABLOSU</h2>
  <div class="board" id="lbRes"></div>
  <div style="display:flex;flex-wrap:wrap;justify-content:center;margin-top:10px">
    <button class="btn" id="again">Tekrar Oyna</button>
    <button class="btn alt" id="tomenu">Menü</button>
  </div>
</div>

<script src="https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2"></script>
<script>
const SUPABASE_URL = 'https://qmzbbmwbobcxjtmkwdyv.supabase.co';
const SUPABASE_KEY = 'sb_publishable_RetTNv_vHfu6S462VhJHew_B4fTEZRU';

var sb = null;
try {
  if (window.supabase && SUPABASE_URL !== 'SUPABASE_URL' && SUPABASE_KEY !== 'SUPABASE_KEY') {
    sb = window.supabase.createClient(SUPABASE_URL, SUPABASE_KEY);
  }
} catch (e) { sb = null; }

var LAT = 0;
var $ = function (id) { return document.getElementById(id); };
var COL = { 300: '#00f5ff', 100: '#39ff88', 50: '#ffe600', 0: '#ff3b3b' };

/* ---------- ŞARKI TANIMLARI (BPM ve Tam/Yarım Vuruş Kilitli Beatmap) ---------- */
/* Her ölçü (bar) 4 vuruştur (beat 0, 1, 2, 3). Notalar [vuruşOffseti, sliderSüresiVuruşCinsinden] şeklindedir. */
var SONGS = [
  {
    name: 'Neon Breeze', diff: 'Kolay', bpm: 105, bars: 14, ar: 1.35, win: [0.09, 0.16, 0.24], seed: 11,
    chords: [[57,60,64],[53,57,60],[48,52,55],[55,59,62]],
    lead: [76,72,69,72,74,71,67,71,72,76,79,76,74,72,71,69],
    wave: 'triangle', arp: false,
    barPats: [
      [[0, 0], [1, 0], [2, 1.5]],
      [[0, 0], [1, 1.5], [3, 0]],
      [[0, 1.5], [2, 0], [3, 0]],
      [[0, 0], [1, 0], [2, 0], [3, 0]]
    ]
  },
  {
    name: 'Cyber Sakura', diff: 'Orta', bpm: 128, bars: 18, ar: 1.15, win: [0.075, 0.14, 0.21], seed: 27,
    chords: [[62,65,69],[58,62,65],[60,64,67],[57,60,64]],
    lead: [81,84,86,84,81,79,77,79,81,86,88,86,84,81,79,81],
    wave: 'square', arp: false,
    barPats: [
      [[0, 0], [1, 0], [2, 1.5]],
      [[0, 1.0], [1.5, 0], [2, 0], [3, 0.5]],
      [[0, 0], [0.5, 0], [1, 1.5], [3, 0]],
      [[0, 0], [1, 0], [2, 0], [2.5, 0], [3, 0]]
    ]
  },
  {
    name: 'Midnight Rush', diff: 'Orta-Zor', bpm: 142, bars: 20, ar: 1.05, win: [0.065, 0.125, 0.19], seed: 88,
    chords: [[64,67,71],[60,64,67],[55,59,62],[62,66,69]],
    lead: [83,86,88,91,88,86,83,81,83,86,90,91,90,86,83,79],
    wave: 'sawtooth', arp: true,
    barPats: [
      [[0, 0], [0.5, 0], [1, 1.0], [2.5, 0], [3, 0.5]],
      [[0, 1.0], [1.5, 0], [2, 0], [2.5, 0], [3, 0]],
      [[0, 0], [1, 0], [1.5, 0], [2, 1.5]],
      [[0, 0], [0.5, 0], [1, 0], [1.5, 0], [2, 1.0], [3.5, 0]]
    ]
  }
];

/* ---------- CANVAS ---------- */
var cv = $('cv'), c = cv.getContext('2d');
var W = 0, H = 0, R = 34, PR = { x: 0, y: 0, w: 1, h: 1 };
function resize() {
  var d = window.devicePixelRatio || 1;
  W = window.innerWidth; H = window.innerHeight;
  cv.width = W * d; cv.height = H * d;
  cv.style.width = W + 'px'; cv.style.height = H + 'px';
  c.setTransform(d, 0, 0, d, 0, 0);
  R = Math.max(28, Math.min(44, Math.min(W, H) * 0.082));
  var top = 105;
  PR.x = R * 1.55; PR.y = top + R;
  PR.w = Math.max(50, W - R * 3.1); PR.h = Math.max(50, H - top - R * 2.5);
}
window.addEventListener('resize', resize);
resize();

/* ---------- SES MOTORU (Web Audio API - BPM Kilitli) ---------- */
var actx = null, comp = null, noiseB = null;
function initAudio() {
  if (!actx) {
    var AC = window.AudioContext || window.webkitAudioContext;
    actx = new AC();
    comp = actx.createDynamicsCompressor();
    comp.connect(actx.destination);
    var len = actx.sampleRate, b = actx.createBuffer(1, len, actx.sampleRate), d = b.getChannelData(0);
    for (var i = 0; i < len; i++) d[i] = Math.random() * 2 - 1;
    noiseB = b;
  }
  if (actx.state === 'suspended') actx.resume();
}
function mf(m) { return 440 * Math.pow(2, (m - 69) / 12); }
function tone(ty, f, t, d, v, cut, att, dest) {
  var o = actx.createOscillator(), g = actx.createGain(), fl = actx.createBiquadFilter();
  o.type = ty; o.frequency.value = f;
  fl.type = 'lowpass'; fl.frequency.value = cut || 4000;
  att = att || 0.006;
  g.gain.setValueAtTime(0.0001, t);
  g.gain.linearRampToValueAtTime(v, t + att);
  g.gain.exponentialRampToValueAtTime(0.0001, t + d);
  o.connect(fl); fl.connect(g); g.connect(dest || G.master);
  o.start(t); o.stop(t + d + 0.05);
}
function noise(t, d, v, hp, dest) {
  var s = actx.createBufferSource(), g = actx.createGain(), fl = actx.createBiquadFilter();
  s.buffer = noiseB; fl.type = 'highpass'; fl.frequency.value = hp;
  g.gain.setValueAtTime(v, t); g.gain.exponentialRampToValueAtTime(0.0001, t + d);
  s.connect(fl); fl.connect(g); g.connect(dest || G.master);
  s.start(t, Math.random() * 0.5, d + 0.05);
}
function kick(t) {
  var o = actx.createOscillator(), g = actx.createGain();
  o.type = 'sine';
  o.frequency.setValueAtTime(165, t); o.frequency.exponentialRampToValueAtTime(42, t + 0.12);
  g.gain.setValueAtTime(1.0, t); g.gain.exponentialRampToValueAtTime(0.001, t + 0.26);
  o.connect(g); g.connect(G.master); o.start(t); o.stop(t + 0.28);
}
function snare(t) {
  noise(t, 0.16, 0.45, 1500);
  tone('triangle', 195, t, 0.09, 0.32, 3000);
}
function hat(t, v) { noise(t, 0.045, v, 7500); }

/* Yarım vuruş (half-beat = 0.5 beat) bazlı tam ritim zamanlayıcı */
function playHalfBeat(hb, t) {
  var S = G.S;
  var bar = Math.floor(hb / 8);
  var pos = hb % 8; /* 0,1,2,3,4,5,6,7 -> vuruşlar: 0, 0.5, 1, 1.5, 2, 2.5, 3, 3.5 */
  var ch = S.chords[bar % 4];
  var halfDur = G.beatInterval * 0.5;

  /* Kick tam 0. ve 2. vuruşta (pos 0 ve 4), snare 1. ve 3. vuruşta (pos 2 ve 6) */
  if (pos === 0 || pos === 4) kick(t);
  if (pos === 2 || pos === 6) snare(t);
  hat(t, (pos % 2 === 1) ? 0.15 : 0.07);

  /* Bas ve akor */
  if (pos === 0 || pos === 3 || pos === 4 || pos === 7) {
    var shift = (pos === 7) ? 7 : 0;
    tone('sawtooth', mf(ch[0] - 24 + shift), t, halfDur * 1.4, 0.20, 520);
  }
  if (pos === 0) {
    for (var i = 0; i < 3; i++) {
      tone('triangle', mf(ch[i]), t, G.beatInterval * 3.8, 0.055, 1600, 0.12);
    }
  }

  /* Ekrandaki nota tam bu half-beat anında (targetTime) çalıyorsa melodi notasını ateşle! */
  var noteObj = G.hbMap[hb];
  if (noteObj) {
    var idx = noteObj.k;
    var midi = S.arp
      ? ch[idx % 3] + 12 + 12 * (Math.floor(idx / 3) % 2)
      : S.lead[idx % S.lead.length];
    var noteLen = noteObj.type === 'slider'
      ? Math.max(halfDur * 1.5, noteObj.dur)
      : halfDur * 1.35;
    tone(S.wave, mf(midi), t, noteLen, 0.24, 3800);
  }
}

function schedule() {
  if (!G.running) return;
  var halfDur = G.beatInterval * 0.5;
  while (G.hbIdx < G.totalHB && G.songStartTime + G.hbIdx * halfDur < actx.currentTime + 0.25) {
    playHalfBeat(G.hbIdx, G.songStartTime + G.hbIdx * halfDur);
    G.hbIdx++;
  }
}

function hitSound(kind) {
  var t = actx.currentTime;
  if (kind === 0) { tone('square', 115, t, 0.13, 0.14, 750, 0.005, comp); return; }
  var f = kind === 300 ? 1950 : (kind === 100 ? 1520 : 1220);
  tone('triangle', f, t, 0.065, 0.28, 6200, 0.002, comp);
  tone('sine', f * 1.5, t, 0.045, 0.13, 8000, 0.002, comp);
}

/* ---------- BEATMAP (Sabit BPM & Slider Destekli) ---------- */
function rng32(a) {
  return function () {
    a |= 0; a = a + 0x6D2B79F5 | 0;
    var t = Math.imul(a ^ a >>> 15, 1 | a);
    t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
    return ((t ^ t >>> 14) >>> 0) / 4294967296;
  };
}

function buildMap(S) {
  var r = rng32(S.seed);
  var beatInterval = 60 / S.bpm;
  var notes = [];
  var x = 0.5, y = 0.5, ang = 0, k = 0;

  for (var b = 0; b < S.bars; b++) {
    var pat = b === 0
      ? [[0, 0], [2, 0]]
      : (b === S.bars - 1 ? [[0, 1.5]] : S.barPats[(b - 1) % S.barPats.length]);

    for (var j = 0; j < pat.length; j++) {
      var beatOff = pat[j][0];
      var slideBeats = pat[j][1];
      var beatIndex = b * 4 + beatOff;
      var targetTime = beatIndex * beatInterval; /* songStartTime'a göre kesin vuruş saniyesi */

      ang += (r() - 0.5) * 2.2;
      var stepDist = 0.24 + r() * 0.14;
      x += Math.cos(ang) * stepDist;
      y += Math.sin(ang) * stepDist * 1.15;
      if (x < 0.08 || x > 0.92) { ang = Math.PI - ang; x = Math.max(0.08, Math.min(0.92, x)); }
      if (y < 0.08 || y > 0.92) { ang = -ang; y = Math.max(0.08, Math.min(0.92, y)); }

      if (slideBeats > 0) {
        /* Slider bitiş koordinatı */
        var sAng = ang + (r() - 0.5) * 1.1;
        var sLen = 0.26 + r() * 0.14;
        var ex = x + Math.cos(sAng) * sLen;
        var ey = y + Math.sin(sAng) * sLen * 1.15;
        if (ex < 0.08 || ex > 0.92) ex = x - Math.cos(sAng) * sLen;
        if (ey < 0.08 || ey > 0.92) ey = y - Math.sin(sAng) * sLen * 1.15;
        ex = Math.max(0.08, Math.min(0.92, ex));
        ey = Math.max(0.08, Math.min(0.92, ey));

        var dur = slideBeats * beatInterval;
        notes.push({
          type: 'slider',
          hb: Math.round(beatIndex * 2),
          targetTime: targetTime,
          endTime: targetTime + dur,
          dur: dur,
          nx: x, ny: y,
          ex: ex, ey: ey,
          n: j + 1, k: k++,
          started: false,
          holding: false,
          holdTime: 0,
          done: false
        });
        /* Bir sonraki nota slider'ın bitiş noktasından devam etsin */
        x = ex; y = ey;
      } else {
        notes.push({
          type: 'circle',
          hb: Math.round(beatIndex * 2),
          targetTime: targetTime,
          endTime: targetTime,
          dur: 0,
          nx: x, ny: y,
          n: j + 1, k: k++,
          done: false
        });
      }
    }
  }
  return notes;
}

/* ---------- OYUN DURUMU ---------- */
var G = { running: false };
var curSong = 0;
var pointerDown = false;
var pointerPos = { x: -999, y: -999 };
var activeSlider = null;

function showScreen(id) {
  var list = document.querySelectorAll('.screen');
  for (var i = 0; i < list.length; i++) list[i].classList.remove('on');
  if (id) $(id).classList.add('on');
  document.body.className = id ? '' : 'play';
}

function startGame(i) {
  curSong = i;
  initAudio();
  var S = SONGS[i];
  var beatInterval = 60 / S.bpm;
  var notes = buildMap(S);

  G = {
    running: true, S: S, beatInterval: beatInterval, notes: notes,
    idx: 0, score: 0, combo: 0, maxCombo: 0, hp: 100,
    n300: 0, n100: 0, n50: 0, nMiss: 0, fx: [],
    hbIdx: 0, hbMap: {}, saved: false, now: -2
  };
  for (var q = 0; q < notes.length; q++) {
    G.hbMap[notes[q].hb] = notes[q];
  }
  activeSlider = null;
  pointerDown = false;

  G.master = actx.createGain();
  G.master.gain.value = 0.82;
  G.master.connect(comp);

  G.totalHB = S.bars * 8;
  G.songStartTime = actx.currentTime + 1.5; /* 1.5 sn hazırlık */
  G.endT = notes[notes.length - 1].endTime + 1.4;
  G.timer = setInterval(schedule, 20);

  showScreen(null);
  resize();
  hud();
  requestAnimationFrame(frame);
}

function accuracy() {
  var j = G.n300 + G.n100 + G.n50 + G.nMiss;
  if (!j) return 100;
  return (G.n300 * 300 + G.n100 * 100 + G.n50 * 50) / (j * 300) * 100;
}
function hud() {
  $('score').textContent = G.score;
  $('combo').textContent = 'x' + G.combo;
  $('acc').textContent = accuracy().toFixed(2) + '%';
  $('hpbar').style.width = Math.max(0, G.hp) + '%';
}
function npos(n) { return { x: PR.x + n.nx * PR.w, y: PR.y + n.ny * PR.h }; }
function epos(n) { return { x: PR.x + n.ex * PR.w, y: PR.y + n.ey * PR.h }; }

function award(pts, px, py) {
  if (pts > 0) {
    G.score += Math.round(pts * (1 + G.combo * 0.03));
    G.combo++;
    if (G.combo > G.maxCombo) G.maxCombo = G.combo;
    if (pts === 300) { G.n300++; G.hp = Math.min(100, G.hp + 2.5); }
    else if (pts === 100) { G.n100++; G.hp = Math.min(100, G.hp + 1); }
    else { G.n50++; G.hp -= 1; }
  } else {
    G.nMiss++;
    G.combo = 0;
    G.hp -= 12;
  }
  hitSound(pts);
  G.fx.push({ x: px, y: py, txt: pts > 0 ? String(pts) : 'X', col: COL[pts], born: G.now });
  hud();
}

function judgeCircle(n, adt) {
  n.done = true;
  var w = G.S.win, pts = 0;
  if (adt !== null) pts = adt <= w[0] ? 300 : (adt <= w[1] ? 100 : 50);
  var p = npos(n);
  award(pts, p.x, p.y);
}

function finishSlider(n) {
  if (n.done) return;
  n.done = true;
  if (activeSlider === n) activeSlider = null;
  var ratio = n.dur > 0 ? (n.holdTime / n.dur) : 1;
  var ep = epos(n);
  var pts = 0;
  if (ratio >= 0.72) pts = 300;
  else if (ratio >= 0.42) pts = 100;
  else if (ratio >= 0.18) pts = 50;
  award(pts, ep.x, ep.y);
}

function onDown(px, py) {
  pointerDown = true;
  pointerPos = { x: px, y: py };
  if (!G.running) return;

  var now = actx.currentTime - G.songStartTime - LAT;
  var n = null;
  for (var i = G.idx; i < G.notes.length; i++) {
    if (!G.notes[i].done && !G.notes[i].started) { n = G.notes[i]; break; }
  }
  if (!n) return;

  var dt = now - n.targetTime;
  if (dt < -G.S.win[2]) return;
  var p = npos(n);
  if (Math.hypot(px - p.x, py - p.y) > R * 1.45) return;

  if (n.type === 'circle') {
    judgeCircle(n, Math.abs(dt));
  } else if (n.type === 'slider') {
    n.started = true;
    n.holding = true;
    activeSlider = n;
    hitSound(300);
    /* Başlangıç vuruşu için küçük kombo ve efekt */
    G.combo++;
    if (G.combo > G.maxCombo) G.maxCombo = G.combo;
    G.fx.push({ x: p.x, y: p.y, txt: 'TUT!', col: '#00f5ff', born: G.now });
    hud();
  }
}

function onMove(px, py) {
  pointerPos = { x: px, y: py };
}

function onUp() {
  pointerDown = false;
  if (activeSlider && !activeSlider.done) {
    activeSlider.holding = false;
  }
}

var lastDown = 0;
cv.addEventListener('pointerdown', function (e) {
  e.preventDefault();
  var t = performance.now(); if (t - lastDown < 45) return; lastDown = t;
  onDown(e.clientX, e.clientY);
});
cv.addEventListener('pointermove', function (e) {
  e.preventDefault();
  onMove(e.clientX, e.clientY);
});
window.addEventListener('pointerup', onUp);

cv.addEventListener('touchstart', function (e) {
  e.preventDefault();
  var t = performance.now(); if (t - lastDown < 45) return; lastDown = t;
  var tc = e.changedTouches[0]; onDown(tc.clientX, tc.clientY);
}, { passive: false });
cv.addEventListener('touchmove', function (e) {
  e.preventDefault();
  var tc = e.changedTouches[0]; onMove(tc.clientX, tc.clientY);
}, { passive: false });
window.addEventListener('touchend', onUp);

var prevFrameNow = 0;
function frame() {
  if (!G.running) return;
  var now = actx.currentTime - G.songStartTime - LAT;
  var dtFrame = Math.max(0, now - (G.now > -1.4 ? G.now : now));
  G.now = now;

  var S = G.S, w = S.win, N = G.notes;
  while (G.idx < N.length && N[G.idx].done) G.idx++;

  for (var i = G.idx; i < N.length; i++) {
    var n = N[i];
    if (n.targetTime - now > S.ar) break;
    if (n.done) continue;

    if (n.type === 'circle') {
      if (now - n.targetTime > w[2]) judgeCircle(n, null);
    } else if (n.type === 'slider') {
      if (!n.started) {
        /* Başlangıç çemberi hiç yakalanamadıysa Miss */
        if (now - n.targetTime > w[2]) {
          n.done = true;
          var sp = npos(n);
          award(0, sp.x, sp.y);
        }
      } else {
        /* Slider ilerliyor: topun güncel konumunu hesapla */
        var prog = Math.max(0, Math.min(1, (now - n.targetTime) / n.dur));
        var p1 = npos(n), p2 = epos(n);
        var bx = p1.x + (p2.x - p1.x) * prog;
        var by = p1.y + (p2.y - p1.y) * prog;

        /* Parmak/mouse basılı ve takip çemberi (Follow Circle) içindeyse süreyi say */
        if (pointerDown && Math.hypot(pointerPos.x - bx, pointerPos.y - by) <= R * 2.1) {
          n.holding = true;
          if (now >= n.targetTime) n.holdTime += dtFrame;
        } else {
          n.holding = false;
        }

        if (now >= n.endTime) {
          finishSlider(n);
        }
      }
    }
  }

  if (G.hp <= 0) { finish(true); return; }
  draw(now);
  if (now > G.endT) { finish(false); return; }
  requestAnimationFrame(frame);
}

function drawSliderTrack(p1, p2) {
  c.save();
  c.lineCap = 'round';
  /* Dış neon çerçeve */
  c.beginPath(); c.moveTo(p1.x, p1.y); c.lineTo(p2.x, p2.y);
  c.lineWidth = R * 2 + 8;
  c.strokeStyle = 'rgba(0, 245, 255, 0.75)';
  c.shadowColor = '#00f5ff'; c.shadowBlur = 14;
  c.stroke();

  /* İç koyu boru gövdesi */
  c.shadowBlur = 0;
  c.beginPath(); c.moveTo(p1.x, p1.y); c.lineTo(p2.x, p2.y);
  c.lineWidth = R * 2 - 2;
  c.strokeStyle = '#1b0938';
  c.stroke();

  /* Merkez kılavuz çizgisi */
  c.beginPath(); c.moveTo(p1.x, p1.y); c.lineTo(p2.x, p2.y);
  c.lineWidth = 3;
  c.setLineDash([8, 8]);
  c.strokeStyle = 'rgba(255, 47, 179, 0.55)';
  c.stroke();
  c.restore();
}

function draw(now) {
  var beat = G.beatInterval;
  var ph = ((now % beat) + beat) % beat / beat;
  var pulse = Math.max(0, 1 - ph * 2.5);

  c.fillStyle = '#07031a'; c.fillRect(0, 0, W, H);
  var g = c.createRadialGradient(W / 2, H / 2, 10, W / 2, H / 2, Math.max(W, H) * 0.7);
  g.addColorStop(0, 'rgba(255,47,179,' + (0.10 + pulse * 0.18) + ')');
  g.addColorStop(1, 'rgba(7,3,26,0)');
  c.fillStyle = g; c.fillRect(0, 0, W, H);

  c.strokeStyle = 'rgba(0,245,255,' + (0.05 + pulse * 0.05) + ')'; c.lineWidth = 1;
  for (var gx = 0; gx < W; gx += 48) { c.beginPath(); c.moveTo(gx, 0); c.lineTo(gx, H); c.stroke(); }
  for (var gy = 0; gy < H; gy += 48) { c.beginPath(); c.moveTo(0, gy); c.lineTo(W, gy); c.stroke(); }

  var vis = [];
  for (var i = G.idx; i < G.notes.length; i++) {
    var n = G.notes[i];
    if (n.targetTime - now > G.S.ar) break;
    if (!n.done) vis.push(n);
  }

  for (var v = vis.length - 1; v >= 0; v--) {
    var q = vis[v];
    var dt = q.targetTime - now;
    var p = npos(q);
    var alpha = Math.max(0, Math.min(1, (G.S.ar - dt) / 0.22));
    c.globalAlpha = alpha;

    if (q.type === 'slider') {
      var ep = epos(q);
      drawSliderTrack(p, ep);

      /* Bitiş çemberi */
      c.beginPath(); c.arc(ep.x, ep.y, R * 0.85, 0, 6.2832);
      c.fillStyle = '#2a0d54'; c.fill();
      c.lineWidth = 3; c.strokeStyle = '#00f5ff'; c.stroke();
    }

    /* Başlangıç çemberi (henüz başlanmadıysa çiz) */
    if (!q.started) {
      c.shadowColor = '#ff2fb3'; c.shadowBlur = 16;
      c.beginPath(); c.arc(p.x, p.y, R, 0, 6.2832);
      var cg = c.createRadialGradient(p.x, p.y, R * 0.2, p.x, p.y, R);
      cg.addColorStop(0, '#5a1a8a'); cg.addColorStop(1, '#ff2fb3');
      c.fillStyle = cg; c.fill();
      c.lineWidth = 4; c.strokeStyle = '#fff'; c.stroke();
      c.shadowBlur = 0;

      c.fillStyle = '#fff'; c.font = '800 ' + Math.round(R * 0.8) + 'px sans-serif';
      c.textAlign = 'center'; c.textBaseline = 'middle';
      c.fillText(String(q.n), p.x, p.y + 1);

      /* Approach Circle (tam targetTime anında R yarıçapına oturur) */
      var ratio = Math.max(0, Math.min(1, dt / G.S.ar));
      var ar = R * (1 + 2.8 * ratio);
      c.beginPath(); c.arc(p.x, p.y, ar, 0, 6.2832);
      c.lineWidth = 3; c.strokeStyle = '#00f5ff';
      c.shadowColor = '#00f5ff'; c.shadowBlur = 10;
      c.stroke();
      c.shadowBlur = 0;
    }

    /* Slider Topu (Slider Ball) ve Takip Çemberi (Follow Circle) */
    if (q.type === 'slider' && now >= q.targetTime) {
      var prog = Math.max(0, Math.min(1, (now - q.targetTime) / q.dur));
      var ep2 = epos(q);
      var bx = p.x + (ep2.x - p.x) * prog;
      var by = p.y + (ep2.y - p.y) * prog;

      /* Takip alanı çemberi */
      c.beginPath(); c.arc(bx, by, q.holding ? R * 1.85 : R * 1.25, 0, 6.2832);
      c.fillStyle = q.holding ? 'rgba(0, 245, 255, 0.16)' : 'rgba(255, 59, 59, 0.12)';
      c.fill();
      c.lineWidth = 3;
      c.strokeStyle = q.holding ? '#00f5ff' : '#ff3b3b';
      c.stroke();

      /* Merkez sürükleme topu */
      c.beginPath(); c.arc(bx, by, R * 0.78, 0, 6.2832);
      c.fillStyle = q.holding ? '#00f5ff' : '#ff2fb3';
      c.fill();
      c.lineWidth = 3; c.strokeStyle = '#fff'; c.stroke();
    }

    c.globalAlpha = 1;
  }

  /* İsabet puanı efektleri */
  for (var f = G.fx.length - 1; f >= 0; f--) {
    var e = G.fx[f], age = G.now - e.born;
    if (age > 0.6) { G.fx.splice(f, 1); continue; }
    var al = 1 - age / 0.6;
    c.globalAlpha = al;
    c.beginPath(); c.arc(e.x, e.y, R * (1 + age * 1.6), 0, 6.2832);
    c.lineWidth = 3; c.strokeStyle = e.col; c.stroke();
    c.fillStyle = e.col; c.font = '900 ' + Math.round(R * 0.85) + 'px sans-serif';
    c.textAlign = 'center'; c.textBaseline = 'middle';
    c.shadowColor = e.col; c.shadowBlur = 12;
    c.fillText(e.txt, e.x, e.y - age * 40);
    c.shadowBlur = 0; c.globalAlpha = 1;
  }

  if (now < -0.25) {
    c.globalAlpha = Math.min(1, (-0.25 - now) / 0.5);
    c.fillStyle = '#00f5ff'; c.font = '900 38px sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
    c.shadowColor = '#00f5ff'; c.shadowBlur = 16;
    c.fillText('HAZIR!', W / 2, H / 2);
    c.shadowBlur = 0; c.globalAlpha = 1;
  }
}

function stopAudio() {
  clearInterval(G.timer);
  try { G.master.disconnect(); } catch (e) {}
}

function finish(failed) {
  if (!G.running) return;
  G.running = false;
  stopAudio();
  var acc = accuracy(), rank = 'D';
  if (failed) rank = 'F'; else if (acc >= 95) rank = 'S'; else if (acc >= 90) rank = 'A'; else if (acc >= 80) rank = 'B'; else if (acc >= 70) rank = 'C';
  G.accFinal = acc;
  $('rtitle').textContent = failed ? 'BAŞARISIZ' : 'TAMAMLANDI';
  $('rank').textContent = rank;
  var items = [['PUAN', G.score], ['MAKS KOMBO', G.maxCombo], ['İSABET', acc.toFixed(2) + '%'], ['ŞARKI', G.S.name],
               ['300', G.n300], ['100', G.n100], ['50', G.n50], ['MISS', G.nMiss]];
  var st = $('stats'); st.innerHTML = '';
  items.forEach(function (it) {
    var d = document.createElement('div'); d.className = 'stat';
    var b = document.createElement('b'); b.textContent = it[1];
    var s = document.createElement('span'); s.textContent = it[0];
    d.appendChild(b); d.appendChild(s); st.appendChild(d);
  });
  $('save').disabled = false; $('smsg').textContent = '';
  showScreen('res');
  loadBoard($('lbRes'));
}

/* ---------- SUPABASE ---------- */
function msg(el, t) { var d = document.createElement('div'); d.className = 'msg'; d.textContent = t; el.appendChild(d); }
function span(cls, t) { var s = document.createElement('span'); s.className = cls; s.textContent = t; return s; }

async function loadBoard(el) {
  el.innerHTML = '';
  if (!sb) { msg(el, 'Supabase ayarlı değil. SUPABASE_URL ve SUPABASE_KEY değerlerini gir.'); return; }
  msg(el, 'Yükleniyor...');
  try {
    var r = await sb.from('osu_skorlar').select('*').order('puan', { ascending: false }).limit(10);
    el.innerHTML = '';
    if (r.error) { msg(el, 'Liderlik tablosu alınamadı: ' + r.error.message); return; }
    if (!r.data || !r.data.length) { msg(el, 'Henüz skor yok. İlk sen ol!'); return; }
    r.data.forEach(function (row, i) {
      var d = document.createElement('div'); d.className = 'row';
      d.appendChild(span('rk', '#' + (i + 1)));
      d.appendChild(span('nm', row.oyuncu_adi));
      d.appendChild(span('sg', row.sarki_adi));
      d.appendChild(span('pt', row.puan));
      el.appendChild(d);
    });
  } catch (e) {
    el.innerHTML = ''; msg(el, 'Bağlantı hatası.');
  }
}

$('save').addEventListener('click', async function () {
  if (G.saved) return;
  var name = $('pname').value.trim();
  if (!name) { $('smsg').style.color = '#ff3b3b'; $('smsg').textContent = 'Lütfen adını yaz.'; return; }
  if (!sb) { $('smsg').style.color = '#ff3b3b'; $('smsg').textContent = 'Supabase ayarlı değil.'; return; }
  $('save').disabled = true;
  try {
    var r = await sb.from('osu_skorlar').insert([{
      oyuncu_adi: name, sarki_adi: G.S.name, puan: G.score,
      maks_kombo: G.maxCombo, isabet_orani: Math.round(G.accFinal * 100) / 100
    }]);
    if (r.error) throw r.error;
    G.saved = true;
    $('smsg').style.color = '#39ff88'; $('smsg').textContent = 'Skor kaydedildi!';
    loadBoard($('lbRes'));
  } catch (e) {
    $('save').disabled = false;
    $('smsg').style.color = '#ff3b3b'; $('smsg').textContent = 'Kaydedilemedi: ' + (e.message || 'hata');
  }
});

/* ---------- MENÜ ---------- */
function buildMenu() {
  var box = $('songs'); box.innerHTML = '';
  SONGS.forEach(function (S, i) {
    var b = document.createElement('button'); b.className = 'card';
    var l = document.createElement('div'); l.style.textAlign = 'left';
    l.appendChild(document.createTextNode((i + 1) + '. ' + S.name));
    var sm = document.createElement('small'); sm.textContent = S.bpm + ' BPM • Tıkla & Sürükle'; l.appendChild(sm);
    var bd = document.createElement('span'); bd.className = 'badge'; bd.textContent = S.diff;
    b.appendChild(l); b.appendChild(bd);
    b.addEventListener('click', function () { startGame(i); });
    box.appendChild(b);
  });
}
function toMenu() {
  if (G.running) { G.running = false; stopAudio(); }
  showScreen('menu');
  loadBoard($('lbMenu'));
}
$('quit').addEventListener('click', toMenu);
$('tomenu').addEventListener('click', toMenu);
$('again').addEventListener('click', function () { startGame(curSong); });
buildMenu();
loadBoard($('lbMenu'));
</script>
</body>
</html>`;

export default function App() {
  return (
    <View style={styles.container}>
      <StatusBar hidden />
      {Platform.OS === 'web' ? (
        <iframe
          srcDoc={HTML_CONTENT}
          style={{ width: '100%', height: '100%', border: 'none' }}
          title="NeonPulse Beat"
        />
      ) : (
        <WebView
          originWhitelist={['*']}
          source={{ html: HTML_CONTENT }}
          style={styles.web}
          javaScriptEnabled
          domStorageEnabled
          mediaPlaybackRequiresUserAction={false}
          allowsInlineMediaPlayback
          scrollEnabled={false}
          bounces={false}
          overScrollMode="never"
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#07031a' },
  web: { flex: 1, backgroundColor: '#07031a' },
});
