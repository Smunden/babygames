// Every sound but the voices is made live by the browser.
const SND = (() => {
  let ac, out, spray = null, inTap = false, waiting = [], talking = [];
  const strings = {};
  // Phones cut the sound when the app goes to the background, and an old sound engine often stays silent for good, even when
  // it says it is running. So we shut it down on the way out and build a new one on the way back.
  // iPhones only allow that while a tap is FINISHING (touchend or click). An engine started when a finger lands is silent forever,
  // so a sound asked for too early waits here and plays as the finger lifts.
  const session = t => { try { if (navigator.audioSession) navigator.audioSession.type = t; } catch (_) {} };
  function stop() {
    const old = ac; ac = null; spray = null; waiting = []; talking = []; held.clear(); fading = [];
    if (drums) { const d = drums; clearInterval(d.id); drums = null; if (d.tell) d.tell(); }
    if (!old) return;
    old.onstatechange = null; session('auto'); try { const c = old.close(); if (c && c.catch) c.catch(() => {}); } catch (_) {}
  }
  function init(ctx) {
    session('playback'); // lets sound play on iPhones even when the side switch is on silent
    const mine = ac = ctx || new (window.AudioContext || window.webkitAudioContext)();
    mine.onstatechange = () => { if (mine === ac && mine.state === 'interrupted') stop(); }; // a phone call or Siri took the sound
    const comp = ac.createDynamicsCompressor();
    out = ac.createGain(); out.gain.value = 1.3;
    out.connect(comp); comp.connect(ac.destination);
  }
  // a blink of silence through an ordinary audio player makes iPhones switch the speaker back on
  function nudge() {
    try {
      const n = 800, v = new DataView(new ArrayBuffer(44 + n)), w = (o, t) => [...t].forEach((c, i) => v.setUint8(o + i, c.charCodeAt(0)));
      w(0, 'RIFF'); v.setUint32(4, 36 + n, true); w(8, 'WAVEfmt '); v.setUint32(16, 16, true); v.setUint16(20, 1, true); v.setUint16(22, 1, true); v.setUint32(24, 8000, true); v.setUint32(28, 8000, true); v.setUint16(32, 1, true); v.setUint16(34, 8, true); w(36, 'data'); v.setUint32(40, n, true);
      for (let i = 0; i < n; i++) v.setUint8(44 + i, 128);
      const a = new Audio('data:audio/wav;base64,' + btoa(String.fromCharCode(...new Uint8Array(v.buffer)))), p = a.play(); if (p && p.catch) p.catch(() => {});
    } catch (_) {}
  }
  // true when sound can play right now; otherwise remembers what to play as soon as the tap finishes
  function wake(then) {
    if (ac && ac.state === 'running') return true;
    if (inTap) { if (!ac) { init(); nudge(); } const r = ac.resume && ac.resume(); if (r && r.catch) r.catch(() => {}); return true; }
    if (then) { waiting.push({ then, at: Date.now() }); waiting = waiting.slice(-3); }
    return false;
  }
  if (typeof document !== 'undefined') {
    document.addEventListener('visibilitychange', () => { if (document.hidden) stop(); });
    addEventListener('pagehide', stop);
    const tapped = () => {
      inTap = true; setTimeout(() => { inTap = false; }, 0); if (document.hidden) return;
      const list = waiting; waiting = []; wake(); list.forEach(w => { if (Date.now() - w.at < 1500) w.then(); });
      // if the engine's clock isn't moving it is stuck: drop it, so the next tap builds another
      const mine = ac, t = mine.currentTime; setTimeout(() => { if (mine === ac && !document.hidden && mine.currentTime === t) stop(); }, 700);
    };
    ['touchend', 'mousedown', 'click', 'keydown'].forEach(n => addEventListener(n, tapped, { capture: true, passive: true }));
  }
  const hz = n => 440 * Math.pow(2, (n - 69) / 12);

  // f: one frequency or a list to slide through
  function tone(type, f, dur, vol = .3, at = 0, o = {}) {
    const t = ac.currentTime + at, os = ac.createOscillator(), g = ac.createGain(), fs = [].concat(f);
    os.type = type; os.frequency.setValueAtTime(fs[0], t);
    fs.slice(1).forEach((x, i) => os.frequency.exponentialRampToValueAtTime(x, t + dur * (i + 1) / (fs.length - 1)));
    g.gain.setValueAtTime(.0001, t);
    g.gain.exponentialRampToValueAtTime(vol, t + (o.a || .008));
    if (o.hold) g.gain.setValueAtTime(vol, t + dur * o.hold);
    g.gain.exponentialRampToValueAtTime(.0001, t + dur);
    if (o.wob) { const w = ac.createOscillator(), wg = ac.createGain(); w.frequency.value = o.wob[0]; wg.gain.value = o.wob[1]; w.connect(wg); wg.connect(os.frequency); w.start(t); w.stop(t + dur); }
    let end = os;
    if (o.lp) { const b = ac.createBiquadFilter(); b.type = o.ft || 'lowpass'; b.Q.value = o.q || 1; const L = [].concat(o.lp); b.frequency.setValueAtTime(L[0], t); if (L[1]) b.frequency.exponentialRampToValueAtTime(L[1], t + dur); os.connect(b); end = b; }
    end.connect(g); g.connect(dest || out); os.start(t); os.stop(t + dur + .02);
  }
  let nb, flip = false, lastRub = 0;
  function noise(ft, f, dur, vol = .3, at = 0, q = 1, a = .01) {
    if (!nb || nb.sampleRate !== ac.sampleRate) { nb = ac.createBuffer(1, ac.sampleRate * 2, ac.sampleRate); const d = nb.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; }
    const t = ac.currentTime + at, s = ac.createBufferSource(), b = ac.createBiquadFilter(), g = ac.createGain(), F = [].concat(f);
    s.buffer = nb; b.type = ft; b.Q.value = q; b.frequency.setValueAtTime(F[0], t);
    if (F[1]) b.frequency.exponentialRampToValueAtTime(F[1], t + dur);
    g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + a); g.gain.exponentialRampToValueAtTime(.0001, t + dur);
    s.connect(b); b.connect(g); g.connect(dest || out); s.start(t, Math.random()); s.stop(t + dur + .02);
  }
  // one soft brush stroke: "shh", swelling in and fading out smoothly
  function shh() {
    if (!nb) noise('lowpass', 100, .01, .0002);
    flip = !flip; const t = ac.currentTime, s = ac.createBufferSource(), b = ac.createBiquadFilter(), g = ac.createGain();
    s.buffer = nb; b.type = 'bandpass'; b.Q.value = .6; b.frequency.setValueAtTime(flip ? 3000 : 3900, t); b.frequency.linearRampToValueAtTime(flip ? 4200 : 2900, t + .28);
    g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(.26, t + .09); g.gain.linearRampToValueAtTime(.2, t + .17); g.gain.linearRampToValueAtTime(0, t + .29);
    s.connect(b); b.connect(g); g.connect(dest || out); s.start(t, Math.random()); s.stop(t + .3);
  }
  // synthesizer: a note lasts for as long as it is held, or for dur seconds. v picks one of four sounds.
  const held = new Map(); let spare = 0;
  function synth(v, n, id, dur) {
    if (!wake(() => synth(v, n, null, dur || .4))) return; // the finger is already lifting by the time this one can play
    if (id == null) id = 'auto' + spare++; release(id);
    const t = ac.currentTime, g = ac.createGain(), lp = ac.createBiquadFilter(), src = [], end = t + 15; // nothing can get stuck on for longer than this
    const osc = (type, note, vol, cents = 0) => { const o = ac.createOscillator(), q = ac.createGain(); o.type = type; o.frequency.value = hz(note); o.detune.value = cents; q.gain.value = vol; o.connect(q); q.connect(lp); src.push(o); return o; };
    const lfo = (type, rate, depth, to) => { const o = ac.createOscillator(), q = ac.createGain(); o.type = type; o.frequency.value = rate; q.gain.value = depth; o.connect(q); to.forEach(x => q.connect(x)); src.push(o); };
    lp.type = 'lowpass'; let a = .006, vol = .2, fade = .1;
    if (v === 0) { // space: two buzzy waves that open up like a rocket taking off
      osc('sawtooth', n, .6, -8); osc('sawtooth', n, .6, 8); osc('sawtooth', n - 12, .35); lp.Q.value = 7; fade = .14;
      lp.frequency.setValueAtTime(350, t); lp.frequency.exponentialRampToValueAtTime(4200, t + .16); lp.frequency.exponentialRampToValueAtTime(1500, t + .7);
    } else if (v === 1) { // robot: hops between two octaves like an old video game
      const o = osc('square', n, .7, 600); lfo('square', 9, 600, [o.detune]); lp.frequency.value = 3800; fade = .03; vol = .17;
    } else if (v === 2) { // dreamy: swells in softly and floats away
      const o = [osc('triangle', n, .7, -5), osc('triangle', n + 12, .35, 6), osc('sine', n + 7, .16), osc('sine', n, .5)]; lfo('sine', 4.5, 7, o.map(x => x.detune)); lp.frequency.value = 3000; a = .09; vol = .3; fade = .45;
    } else { // underwater: a wobbling wah-wah
      const o = osc('sawtooth', n, .7); osc('square', n - 12, .3); lp.Q.value = 9; lp.frequency.value = 1150; lfo('sine', 5.5, 850, [lp.frequency]); lfo('sine', 5.5, 22, [o.detune]); vol = .21; fade = .12;
    }
    g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(vol * .72, t + a); lp.connect(g); g.connect(out);
    src.forEach(o => { o.start(t); o.stop(end); }); held.set(id, { g, src, fade, a, t, vol, mine: ac });
    if (dur) release(id, t + Math.max(dur, a + .02));
  }
  function release(id, at) {
    const h = held.get(id); if (!h) return; held.delete(id); if (h.mine !== ac) return;
    const now = Math.max(at || 0, ac.currentTime, h.t + h.a), end = now + h.fade * 5; // let the start of a quick tap be heard before it fades
    h.g.gain.setTargetAtTime(0, now, h.fade); h.src.forEach(o => o.stop(end)); if (at) fading.push([h, end]);
  }
  let fading = [];
  function synthOff() {
    [...held.keys()].forEach(id => release(id));
    if (ac) fading.forEach(([h, end]) => { if (h.mine === ac && end > ac.currentTime) { const t = ac.currentTime; h.g.gain.cancelScheduledValues(t); h.g.gain.setTargetAtTime(0, t, .04); } }); fading = [];
  }
  // a drum beat that keeps going until it is turned off; tell() hears about it when it stops by itself
  // the drums and the songs share one speed. BEAT is the length of a beat in ms (130 a minute)
  // wait: ms until the first drum, and from: which beat of the four it starts on
  const BEAT = 60000 / 130, STEP = BEAT / 4000;
  let drums = null;
  function beat(on, tell, wait = 0, from = 0) {
    if (drums) { clearInterval(drums.id); drums = null; }
    if (!on || !wake(() => beat(on, tell, wait, from))) return;
    const mine = ac, d = drums = { tell, at: ac.currentTime + Math.max(.04, wait / 1000), k: from * 4 };
    const more = () => {
      if (mine !== ac || drums !== d) return; const now = ac.currentTime; if (d.at < now) d.at = now + .02; fading = fading.filter(f => f[1] > now);
      while (d.at < now + .25) {
        const w = d.at - now, k = d.k++ % 16; d.at += STEP;
        if (k === 0 || k === 6 || k === 8) tone('sine', [150, 48], .2, .6, w, { a: .003 });
        if (k === 4 || k === 12) { noise('bandpass', 1900, .13, .42, w, .7, .003); tone('triangle', [230, 150], .08, .2, w); }
        if (k % 2 === 0 || k === 15) noise('highpass', 7500, k % 4 === 2 ? .09 : .04, .16, w, 1, .002);
      }
    };
    more(); d.id = setInterval(more, 80);
  }
  // how many ms until a good moment for a song to join the drums (the first or third beat), at least min from now
  function joinBeat(min) {
    if (!drums || !ac) return min;
    let t = (drums.at - ac.currentTime + (8 - drums.k % 8) % 8 * STEP) * 1000; while (t - BEAT * 2 >= min) t -= BEAT * 2; while (t < min) t += BEAT * 2; return t;
  }
  // plucked string
  function pluck(n) {
    const key = n + '@' + ac.sampleRate;
    if (!strings[key]) {
      const sr = ac.sampleRate, N = Math.round(sr / hz(n)), len = Math.floor(sr * 2.2), b = ac.createBuffer(1, len, sr), d = b.getChannelData(0);
      let prev = 0;
      for (let i = 0; i < N; i++) { prev = prev * .45 + (Math.random() * 2 - 1) * .55; d[i] = prev; }
      for (let i = N; i < len; i++) d[i] = (d[i - N] + (i > N ? d[i - N - 1] : 0)) * .498;
      let pk = 0; for (let i = 0; i < len; i++) { d[i] *= Math.min(1, (len - i) / (sr * .3)); pk = Math.max(pk, Math.abs(d[i])); }
      for (let i = 0; i < len; i++) d[i] /= pk;
      strings[key] = b;
    }
    const s = ac.createBufferSource(), g = ac.createGain(); s.buffer = strings[key]; g.gain.value = .5; s.connect(g); g.connect(out); s.start();
  }
  const funny = {
    boing: () => tone('triangle', [140, 520, 200, 420, 240, 330], .75, .5, 0, { wob: [22, 45] }),
    toot: () => tone('sawtooth', [120, 95, 140, 70, 55], .75, .5, 0, { lp: 620, wob: [31, 34], hold: .7 }),
    duck: () => [0, .24].forEach(t => tone('sawtooth', [330, 420, 260], .19, .5, t, { lp: 1150, ft: 'bandpass', q: 3 })),
    cow: () => tone('sawtooth', [125, 185, 180, 110], 1.25, .5, 0, { lp: [320, 700], a: .12, hold: .7, q: 3 }),
    robot: () => [330, 220, 440, 294, 587].forEach((f, i) => tone('square', f, .1, .16, i * .12)),
    whoosh: () => { noise('bandpass', [200, 3200], 1.1, .5, 0, 1.2); tone('sine', [90, 1100], 1.1, .22); },
    pop: () => { tone('sine', [320, 1500], .08, .6); tone('sine', [500, 1900], .07, .35, .15); },
    honk: () => [0, .26].forEach(t => { tone('square', 311, .2, .2, t, { lp: 1600, hold: .8 }); tone('square', 392, .2, .2, t, { lp: 1600, hold: .8 }); }),
    slide: () => { tone('sine', [480, 1700], .5, .35, 0, { hold: .8 }); tone('sine', [1700, 380], .6, .35, .52, { hold: .8 }); },
    ghost: () => tone('sine', [330, 540, 470, 260], 1.5, .4, 0, { wob: [6, 22], a: .15, hold: .6 }),
    frog: () => [0, .22].forEach(t => tone('sawtooth', [150, 250], .17, .55, t, { lp: 850, ft: 'bandpass', q: 2, wob: [48, 70] })),
    drum: () => { [0, .11, .22].forEach(t => { tone('sine', [190, 70], .16, .6, t); noise('highpass', 1800, .09, .22, t); }); noise('highpass', 5000, .7, .3, .38); },
  };
  const fx = {
    tap: () => tone('sine', [520, 760], .07, .16),
    bark: () => [0, .22].forEach(t => { tone('sawtooth', [260, 520, 210], .14, .45, t, { lp: 1300 }); noise('bandpass', 900, .07, .16, t); }),
    meow: () => tone('sawtooth', [440, 760, 700, 430], .62, .34, 0, { lp: [900, 1900], ft: 'bandpass', q: 2, a: .06, hold: .6 }),
    purr: () => tone('sawtooth', 52, .9, .4, 0, { lp: 260, wob: [24, 16], a: .15, hold: .6 }),
    // a bunny: three quick sniffs and a soft foot thump. A hamster: little squeaks
    bunny: () => { [0, .13, .26].forEach(t => noise('bandpass', [2300, 3300], .07, .5, t, 2, .02)); [.46, .62].forEach(t => tone('sine', [170, 85], .12, .6, t, { a: .004 })); },
    nuzzle: () => [0, .12, .24, .36].forEach(t => noise('bandpass', [2000, 2900], .07, .4, t, 2, .025)),
    hamster: () => [0, .15, .3].forEach((t, i) => tone('triangle', [1250, [1900, 2050, 1750][i], 1400], .1, .3, t, { a: .012, hold: .5 })),
    squeak: () => tone('triangle', [1300, 1750, 1350], .12, .25, 0, { a: .015 }),
    // a parrot: a squawk, and a little whistle when petted. A turtle: a slow, low hum and a bubble
    parrot: () => { tone('sawtooth', [620, 1150, 900, 560], .24, .4, 0, { lp: [1500, 2600], ft: 'bandpass', q: 2, a: .015, hold: .7, wob: [38, 70] }); tone('sawtooth', [700, 1300, 1050, 620], .32, .42, .32, { lp: [1700, 2800], ft: 'bandpass', q: 2, a: .015, hold: .7, wob: [42, 80] }); },
    whistle: () => { tone('sine', [1150, 1750], .14, .2, 0, { a: .02 }); tone('sine', [1500, 1050, 1900], .26, .2, .18, { a: .02 }); },
    turtle: () => { tone('triangle', [150, 205, 165], .5, .5, 0, { a: .09, hold: .6 }); tone('sine', [420, 980], .07, .3, .56); },
    hum: () => tone('triangle', [170, 200, 180], .36, .35, 0, { a: .09, hold: .6 }),
    // one bite of each food
    slurp: () => { tone('sine', [340, 1150], .2, .3, 0, { a: .03 }); noise('bandpass', [900, 2600], .2, .5, 0, 1.6, .05); },
    leaf: () => [0, .06, .13, .2].forEach((t, i) => noise('bandpass', [3200, 2300, 3600, 2600][i], .05, .6, t, .9, .004)),
    seeds: () => [0, .08, .15, .24, .31].forEach((t, i) => { noise('bandpass', [3400, 2700, 3800, 3000, 2500][i], .025, .8, t, 2.5, .002); tone('square', [1100, 600], .015, .1, t); }),
    kibble: () => [0, .07, .15, .21].forEach((t, i) => noise('bandpass', [1900, 1300, 2300, 1500][i], .05, .75, t, 1.6)),
    carrot: () => { noise('highpass', 1700, .045, .8, 0, 1, .002); tone('square', [900, 300], .03, .2); noise('bandpass', 2600, .09, .5, .1, 1.2); noise('bandpass', 2000, .08, .4, .22, 1.2); },
    bone: () => [0, .16].forEach(t => { tone('triangle', [420, 180], .05, .5, t); noise('bandpass', 1100, .07, .8, t, 2, .002); }),
    fish: () => [0, .17].forEach(t => { noise('bandpass', [1000, 500], .11, .9, t, 1, .03); tone('sine', [260, 150], .09, .3, t); }),
    lap: () => [0, .15, .3].forEach(t => { tone('sine', [420, 950], .06, .35, t); noise('bandpass', [900, 2200], .08, .4, t, 1.5, .02); }),
    // rubbing sounds: a soapy squish, a muffled towel scrub, brush bristles
    soap: () => { noise('bandpass', [700, 1700], .17, 1.3, 0, 1.6, .06); if (Math.random() < .6) fx.bubble(); },
    towel: () => { flip = !flip; noise('bandpass', flip ? [650, 1050] : [1000, 600], .19, .9, 0, .9, .07); },
    rustle: () => { noise('bandpass', [1400, 2600], .12, .3, 0, .8, .04); noise('bandpass', [2400, 1200], .14, .25, .1, .8, .04); },
    shake: () => [0, .1, .2, .3, .4, .5].forEach((t, i) => noise('bandpass', i % 2 ? 1100 : 800, .1, .5, t, .8, .03)),
    yarn: () => noise('bandpass', [700, 350], .12, 1, 0, 1, .015),
    maraca: () => { noise('highpass', 5200, .05, .4, 0, 1, .012); noise('highpass', 6200, .035, .25, .07, 1, .006); },
    beach: () => { tone('sine', [330, 190], .13, .4); noise('bandpass', 700, .05, .3, 0, 1, .004); },
    pop: () => tone('sine', [260, 900], .1, .4),
    jingle: () => [0, .05, .11].forEach((t, i) => tone('sine', [2100, 2650, 2350][i], .28, .16, t, { a: .002 })),
    wheel: () => { noise('bandpass', 1500, .03, .5, 0, 3, .004); tone('sine', [420, 520], .05, .12); },
    gulp: () => tone('sine', [420, 160], .16, .4),
    bubble: () => tone('sine', [500 + Math.random() * 500, 1200 + Math.random() * 500], .07, .24),
    comb: () => shh(),
    bounce: () => tone('sine', [260, 130], .12, .5),
    yay: () => [72, 76, 79, 84].forEach((n, i) => tone('triangle', hz(n), .28, .26, i * .09)),
    big: () => { [60, 64, 67, 72, 76, 79, 84].forEach((n, i) => tone('triangle', hz(n), .5, .22, i * .08)); noise('highpass', 6000, .9, .13, .5); },
    surprise: () => [72, 76, 79, 84, 88].forEach((n, i) => { tone('sine', hz(n), .9, .16, i * .1); tone('sine', hz(n + 12), .5, .05, i * .1); }),
    tick: () => tone('triangle', 1500, .03, .16),
    trace: () => tone('sine', hz([72, 74, 76, 79, 81][Math.random() * 5 | 0]), .16, .09),
    nope: () => tone('sine', [330, 262], .22, .16, 0, { a: .03 }),
    lull: () => [[67, 0], [64, .6], [64, 1.2], [67, 2.1], [64, 2.7], [60, 3.3]].forEach(([n, t]) => tone('sine', hz(n), 1.1, .2, t, { a: .05 })),
    yawn: () => tone('triangle', [300, 420, 180], .9, .2, 0, { a: .2 }),
    wipe: () => { tone('sine', [640, 260], .2, .2); shh(); },
    fill: () => tone('sine', [280, 700], .18, .22),
  };
  function note(k, n) {
    if (k === 'piano') { const f = hz(n); tone('triangle', f, 1.3, .4); tone('sine', f * 2, .7, .12); tone('sine', f * 3, .3, .05); }
    else if (k === 'xylo') { const f = hz(n + 12); tone('sine', f, .8, .42, 0, { a: .003 }); tone('sine', f * 3.93, .16, .16, 0, { a: .002 }); }
    else if (k === 'guitar') pluck(n);
    else if (funny[n]) funny[n]();
  }
  // running shower water: starts and stops with the shower head
  function water(on) {
    if (!on) { if (spray) { const s = spray, t = ac.currentTime; spray = null; s.g.gain.cancelScheduledValues(t); s.g.gain.setTargetAtTime(0, t, .07); s.src.forEach(x => x.stop(t + .5)); } return; }
    if (spray || !wake(() => water(true))) return;
    const t = ac.currentTime, g = ac.createGain(), src = []; g.gain.setValueAtTime(0, t); g.gain.setTargetAtTime(VOLUME.water || 1, t, .09); g.connect(out);
    if (!nb) noise('lowpass', 100, .01, .0002);
    [['bandpass', 3800, .5, .2], ['bandpass', 1100, .6, .16]].forEach(([ft, f, q, v], i) => {
      const s = ac.createBufferSource(), b = ac.createBiquadFilter(), v1 = ac.createGain();
      s.buffer = nb; s.loop = true; s.playbackRate.value = 1 - i * .13; b.type = ft; b.frequency.value = f; b.Q.value = q; v1.gain.value = v;
      s.connect(b); b.connect(v1); v1.connect(g); s.start(t, i * .7); src.push(s);
    });
    spray = { g, src };
  }
  // a soft balloon pop with a little musical note in it
  // recorded voices: play these clips one after another
  const quiet = () => { talking.forEach(s => { try { s.stop(); } catch (_) {} }); talking = []; };
  // where the word really starts and ends, so several clips in a row sound like one sentence
  const edges = new WeakMap(), edge = b => {
    if (!edges.has(b)) { const d = b.getChannelData(0), n = d.length; let i = 0, j = n - 1; while (i < n && Math.abs(d[i]) < .02) i += 8; while (j > i && Math.abs(d[j]) < .02) j -= 8; edges.set(b, [Math.max(0, i / b.sampleRate - .02), Math.min(b.duration, j / b.sampleRate + .05)]); }
    return edges.get(b);
  };
  function talk(clips) {
    if (!wake(() => talk(clips))) return; quiet(); let t = ac.currentTime + .02;
    talking = clips.map(b => { const s = ac.createBufferSource(); s.buffer = b; s.connect(out); const [a, z] = edge(b); s.start(t, a, z - a); t += z - a + .03; return s; });
  }
  // a recorded sound effect: unlike the voices, these can overlap. or() plays instead if the recording can't be read
  function sample(clip, or) {
    if (!wake(() => sample(clip, or))) return; const mine = ac;
    clip.then(b => { if (mine !== ac) return; const s = ac.createBufferSource(), [a, z] = edge(b); s.buffer = b; s.connect(out); s.start(0, a, z - a); }, () => { if (mine === ac) or(); });
  }
  const balloon = n => { if (!wake(() => balloon(n))) return; noise('bandpass', [1500, 700], .07, .45, 0, .8, .003); tone('sine', [240, 130], .08, .3); tone('sine', hz(n), .7, .2, .02); tone('sine', hz(n + 12), .4, .06, .02); };
  // counting: each number is one step higher
  const count = k => { if (!wake(() => count(k))) return; tone('triangle', hz([60, 62, 64, 65, 67, 69, 71, 72, 74, 76, 77, 79, 81, 83, 84][(k - 1) % 15]), .35, .28); };
  // rubbing sounds, spaced out so fast little hands don't turn them into a buzz
  const rub = n => { const t = Date.now(); if (t - lastRub < (n === 'comb' ? 340 : 130)) return; lastRub = t; play(n); };
  // Pet care sounds, evened out by measuring them (see VOLUME below). soft turns a shared sound down further for one place.
  const VOLUME = { bark: .52, meow: .28, purr: .16, kibble: .5, carrot: .55, bone: .4, fish: .5, lap: .45, gulp: 1, soap: .4, towel: .5, comb: .26, rustle: .7, shake: .5, bounce: .5, yarn: 1, yawn: .45, lull: .29, water: .2, bunny: .32, hamster: .19, squeak: .48, jingle: .32, leaf: .6, seeds: .7, wheel: .7, parrot: .3, whistle: .4, turtle: .22, hum: .26, slurp: .5, maraca: .5, beach: .5, pop: .5 };
  let dest = null; // while a sound effect is being set up, its parts go through its own volume knob
  const play = (n, soft = 1) => {
    if (!wake(() => play(n, soft))) return; const v = (VOLUME[n] || 1) * soft; if (v === 1) return fx[n]();
    dest = ac.createGain(); dest.gain.value = v; dest.connect(out); try { fx[n](); } finally { dest = null; }
  };
  // the parrot singing one note: a whistly "la" with a little wobble
  const sing = (n, dur) => {
    if (!wake(() => sing(n, dur))) return; dest = ac.createGain(); dest.gain.value = .16; dest.connect(out);
    try { const f = hz(n); tone('sawtooth', [f * .9, f, f], dur, .5, 0, { lp: [1100, 2100], ft: 'bandpass', q: 1.4, a: .02, hold: .7, wob: [7, f * .02] }); tone('sine', f * 2, dur, .16, 0, { a: .03, hold: .7, wob: [7, f * .04] }); } finally { dest = null; }
  };
  return { VOLUME, sing, init, wake, talk, sample, quiet, note: function ring(k, n) { if (wake(() => ring(k, n))) note(k, n); }, play, synth, release, synthOff, beat, joinBeat, BEAT, rub, water, balloon, count, funny, fx };
})();
