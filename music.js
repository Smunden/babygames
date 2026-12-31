// Music room: a keyboard with piano and synthesizer sounds, xylophone, guitar and funny sounds, with light-up songs and a recorder.
const Music = (() => {
  const N = { C: 60, D: 62, E: 64, F: 65, G: 67, A: 69, B: 71, c: 72 };
  const RAIN = ['#ff5d4a', '#ff9f45', '#ffd23f', '#5ccb5f', '#2fb5c9', '#4a78e8', '#9a5fd6', '#ff6fae'];
  // one color per note name, the same in every octave: C red, D orange, E yellow, F green, G teal, A blue, B purple
  const colorOf = n => RAIN[{ 0: 0, 2: 1, 4: 2, 5: 3, 7: 4, 9: 5, 11: 6 }[n % 12]] || '#ffd84a';
  // letter = note, number = how many beats (1 if left off)
  // each note is a letter and how many beats it lasts. Row your boat swings, so 1.5 of its counts fill one beat
  const SONGS = [
    ['twinkle', 'Twinkle', 'C C G G A A G2 F F E E D D C2 G G F F E E D2 G G F F E E D2 C C G G A A G2 F F E E D D C2'],
    ['lamb', 'Mary’s lamb', 'E D C D E E E2 D D D2 E G G2 E D C D E E E E D D E D C4'],
    ['farm', 'Old MacDonald', 'F F F C D D C2 A A G G F3 C F F F C D D C2 A A G G F3'],
    ['bell', 'Jingle Bells', 'E E E2 E E E2 E G C1.5 D.5 E4 F F F1.5 F.5 F E E E.5 E.5 E D D E D2 G2'],
    ['bridge', 'London Bridge', 'G1.5 A.5 G F E F G2 D E F2 E F G2 G1.5 A.5 G F E F G2 D2 G2 E C3'],
    ['boat', 'Row your boat', 'C1.5 C1.5 C D.5 E1.5 E D.5 E F.5 G3 c.5 c.5 c.5 G.5 G.5 G.5 E.5 E.5 E.5 C.5 C.5 C.5 G F.5 E D.5 C3', 1.5],
    ['bun', 'Hot cross buns', 'E D C2 E D C2 C.5 C.5 C.5 C.5 D.5 D.5 D.5 D.5 E D C2'],
    ['joy', 'Ode to Joy', 'E E F G G F E D C C D E E1.5 D.5 D2 E E F G G F E D C C D E D1.5 C.5 C2'],
  ].map(([id, name, s, per = 1]) => ({ id, name, ms: SND.BEAT / per, notes: s.split(' ').map(x => [N[x[0]], +x.slice(1) || 1]) }));
  const OPEN = [43, 50, 55, 59, 62, 67];            // an open chord, so any strum sounds good
  const TUNE = [60, 62, 64, 65, 67, 69];            // used while a song is lit up
  const INST = ['piano', 'xylo', 'guitar', 'funny'];
  // the keyboard's sounds: number -1 is the piano, the rest are the synthesizer's
  const PLAIN = -1, VOICE = [['piano', 'Piano sound', '#fff2b0'], ['rocket', 'Space sound', '#ff8a3c'], ['robot', 'Robot sound', '#5cc8f0'], ['rainbow', 'Dreamy sound', '#ff9fca'], ['octopus', 'Underwater sound', '#7fdc8a']];
  const LABEL = { piano: 'Keyboard', xylo: 'Xylophone', guitar: 'Guitar', funny: 'Funny sounds' };
  const TILE = ['#ff5d4a', '#ffc93c', '#45c46b', '#3aa0f0', '#a15fd6', '#ff8a3c'];

  let root, stage, inst = 'piano', song = null, step = 0, rec = null, tape = [], timers = [], playing = false, busy = false;
  let strs = [], raf = 0, tune0 = 0, voice = PLAIN, beat = false;
  const held = new Map(); // keys being held down on a synthesizer sound, by finger
  try { tape = JSON.parse(localStorage.getItem('tape')) || []; } catch (_) {}

  function open(el) {
    root = el; inst = inst || 'piano'; voice = PLAIN;
    root.innerHTML = `<header class="bar">
        <button class="b home" data-go="home" aria-label="Home">${ICON('home')}</button>
        <div class="tabs">${INST.map(i => `<button class="b tab" data-inst="${i}" aria-label="${LABEL[i]}">${ICON(i)}</button>`).join('')}</div>
      </header>
      <div class="stage"></div>
      <div class="deck">${SONGS.map((s, i) => `<button class="b tune" data-song="${i}">${ICON(s.id)}<small>${s.name}</small></button>`).join('')}</div>
      <footer class="bar">
        <button class="b big" id="mSong" aria-label="Pick a song"></button>
        <div class="dots" aria-hidden="true"><i></i></div>
        <button class="b big" id="mRec" aria-label="Record"></button>
        <button class="b big" id="mPlay" aria-label="Play it back"></button>
      </footer>
      <div class="sheet" hidden><div class="songs">${SONGS.map((s, i) => `<button class="b song" data-song="${i}">${ICON(s.id)}<small>${s.name}</small></button>`).join('')}</div></div>`;
    stage = root.querySelector('.stage');
    root.querySelector('.tabs').onclick = e => { const b = e.target.closest('[data-inst]'); if (b) { SND.play('tap'); voice = PLAIN; pick(b.dataset.inst); } };
    root.querySelector('#mSong').onclick = () => { SND.play('tap'); if (song) endSong(); else root.querySelector('.sheet').hidden = false; };
    root.querySelector('.sheet').onclick = e => { const b = e.target.closest('[data-song]'); root.querySelector('.sheet').hidden = true; if (b) startSong(SONGS[b.dataset.song]); };
    // held upright, the piano keeps the songs in view under the keys
    root.querySelector('.deck').onclick = e => { const b = e.target.closest('[data-song]'); if (b) { SND.play('tap'); startSong(SONGS[b.dataset.song]); } };
    root.querySelector('#mRec').onclick = toggleRec;
    root.querySelector('#mPlay').onclick = togglePlay;
    pointers();
    pick(inst);
  }
  function close() { letGo(); setBeat(false); stopTimers(); if (rec) toggleRec(); song = null; cancelAnimationFrame(raf); raf = 0; }
  function stopTimers() { timers.forEach(clearTimeout); timers = []; playing = busy = false; SND.synthOff(); Voice.hush(); }

  function pick(i) {
    if (song && (i === 'funny' || (i === 'guitar' && song.id === 'boat'))) endSong();
    inst = i; if (i !== 'piano' && !playing) setBeat(false);
    root.querySelectorAll('.tab').forEach(b => b.classList.toggle('on', b.dataset.inst === i));
    render(); paintBar();
  }
  function render() {
    letGo(); root.classList.toggle('keysup', inst === 'piano'); stage.className = 'stage ' + inst; strs = [];
    if (inst === 'piano') {
      // upright there is room for one octave of good-sized keys, plus the high C that Row Your Boat needs
      const white = [60, 62, 64, 65, 67, 69, 71, 72, ...(View.tall() ? [] : document.body.classList.contains('large') ? [74, 76, 77, 79] : [74, 76])], w = 100 / white.length;
      const panel = `<div class="panel">${VOICE.map(([i, t, c], k) => `<button class="vb" data-v="${k + PLAIN}" style="--k:${c}" aria-label="${t}">${ICON.raw(i) ? ICON(i) : PIC(i)}</button>`).join('')}<button class="vb beat" data-beat style="--k:#ffc93c" aria-label="Drum beat">${ICON('drum')}</button></div>`;
      stage.innerHTML = `${panel}<div class="keys">${white.map(n => `<div class="key" data-n="${n}" style="--k:${colorOf(n)};width:${w}%"></div>`).join('')}
        ${white.slice(0, -1).map((n, i) => white[i + 1] - n === 2 ? `<div class="key blk" data-n="${n + 1}" style="--k:#ffd84a;left:${(i + 1) * w - w * .3}%;width:${w * .6}%"></div>` : '').join('')}</div>`;
    } else if (inst === 'xylo') {
      stage.innerHTML = `<div class="bars"><i class="rail"></i><i class="rail two"></i>${Object.values(N).map((n, i) => `<div class="xb" data-n="${n}" style="--k:${colorOf(n)};--len:${96 - i * 6}%"><i></i><i></i></div>`).join('')}</div>`;
    } else if (inst === 'guitar') {
      stage.innerHTML = `<svg class="gbody" viewBox="0 0 1000 1000" preserveAspectRatio="none" aria-hidden="true"><path d="M-10 60 Q250 -40 480 90 Q640 170 800 60 Q900 0 1010 20 V980 Q900 1000 800 940 Q640 830 480 910 Q250 1040 -10 940Z" fill="#f29b38" stroke="#2a1f3d" stroke-width="8" vector-effect="non-scaling-stroke"/></svg>
        <div class="hole"></div><div class="bridge"></div><svg class="strs" aria-hidden="true"></svg><div class="spots"></div>`;
      const W = stage.clientWidth, H = stage.clientHeight, top = H * .14, gap = H * .72 / 5;
      const sv = stage.querySelector('.strs'); sv.setAttribute('viewBox', `0 0 ${W} ${H}`);
      const tune = song ? TUNE : OPEN;
      strs = tune.map((n, i) => ({ n, y: top + gap * i, amp: 0, ph: 0 }));
      sv.innerHTML = strs.map((s, i) => `<path d="M0 ${s.y} H${W}" stroke="#2a1f3d" stroke-width="${11 - i}"/><path class="st" d="M0 ${s.y} H${W}" stroke="${i < 3 ? '#e9c27a' : '#f4f1ea'}" stroke-width="${7.5 - i * .9}"/>`).join('');
      stage.querySelector('.spots').innerHTML = song ? strs.map(s => `<b data-s="${s.n}" style="top:${s.y}px;--k:${colorOf(s.n)}"></b>`).join('') : '';
      const ps = sv.querySelectorAll('path'); strs.forEach((s, i) => { s.a = ps[i * 2]; s.b = ps[i * 2 + 1]; });
      strs.gap = gap; strs.W = W;
    } else {
      FUNNY.forEach(([n]) => Voice.effect('funny-' + n)); // get the recordings ready, so the first tap is quick
      stage.innerHTML = `<div class="pads">${Object.keys(SND.funny).map((n, i) => `<div class="pad" data-n="${n}" style="--k:${TILE[(i + (i / 3 | 0)) % 6]}" role="button" aria-label="${n}">${ICON(n)}</div>`).join('')}</div>`;
    }
    light(); paintPanel();
  }
  function paintPanel() {
    stage.querySelectorAll('[data-v]').forEach(b => { b.classList.toggle('on', +b.dataset.v === voice); b.setAttribute('aria-pressed', +b.dataset.v === voice); });
    const b = stage.querySelector('[data-beat]'); if (b) { b.classList.toggle('on', beat); b.setAttribute('aria-pressed', beat); }
  }
  function setBeat(on) {
    if (on === beat) return; beat = on; const off = () => { beat = false; paintPanel(); };
    // while a song is being played back, the drums come in on its next beat
    if (on && busy) { const at = performance.now() - tune0, n = Math.ceil((at + 40) / SND.BEAT); SND.beat(true, off, n * SND.BEAT - at, (n % 4 + 4) % 4); } else SND.beat(on, off); if (stage) paintPanel();
  }
  // a button on the keyboard: one of the sounds, or the drums
  function press(b) {
    if (b.dataset.v) { voice = +b.dataset.v; letGo(); paintPanel(); if (voice === PLAIN) SND.note('piano', 72); else SND.synth(voice, 72, null, .3); }
    else { setBeat(!beat); if (rec) rec.ev.push([Date.now() - rec.t0, 'beat', beat ? 1 : 0]); }
  }
  // the note stops when the finger lifts or slides to another key
  function lift(id) {
    const h = held.get(id); if (!h) return; held.delete(id); SND.release(id); if (h.ev) h.ev[4] = Math.max(120, Date.now() - h.t0);
    if (![...held.values()].some(o => o.el === h.el)) h.el.classList.remove('hit');
  }
  const letGo = () => [...held.keys()].forEach(lift);

  function wiggle() {
    let live = false;
    for (const s of strs) {
      if (s.amp < .4) { if (s.amp) { s.amp = 0; draw(s, 0); } continue; }
      live = true; s.ph += 1.9; s.amp *= .94; draw(s, Math.sin(s.ph) * s.amp);
    }
    raf = live ? requestAnimationFrame(wiggle) : 0;
  }
  const draw = (s, o) => { const d = `M0 ${s.y} Q${strs.W / 2} ${s.y + o * 2} ${strs.W} ${s.y}`; s.a.setAttribute('d', d); s.b.setAttribute('d', d); };

  // k: instrument, n: note, by: 'hand' when a child plays it
  // funny sounds use a recording when there is one, and otherwise the ones the app makes itself
  function silly(n) { const c = Voice.effect('funny-' + n); if (c) SND.sample(App.loading(c), () => SND.note('funny', n)); else SND.note('funny', n); }
  const kind = () => inst === 'piano' && voice !== PLAIN ? 'synth' : inst;
  // the synthesizer also needs v: which sound, and dur: how long in ms, or id: the finger holding it down
  function hit(k, n, by, v, dur, id) {
    if (k === 'beat') return setBeat(!!n);
    if (k === 'synth') SND.synth(v || 0, n, id, id == null ? (dur || 300) / 1000 : 0); else if (k === 'funny') silly(n); else SND.note(k, n);
    if (rec && by === 'hand' && rec.ev.length < 600) { const ev = [Date.now() - rec.t0, k, n]; if (k === 'synth') { ev.push(v, 200); held.get(id).ev = ev; } rec.ev.push(ev); }
    if ((k === 'synth' ? 'piano' : k) !== inst || !stage) return;
    if (k === 'guitar') {
      const s = strs.find(q => q.n === n); if (s) { s.amp = Math.min(16, strs.gap * .3); if (!raf) raf = requestAnimationFrame(wiggle); }
      const sp = stage.querySelector(`[data-s="${n}"]`); if (sp) flash(sp);
    } else { const el = stage.querySelector(`[data-n="${n}"]`); if (el && id == null) flash(el, dur); }
    if (song && by === 'hand' && !busy && n === song.notes[step][0]) {
      step++;
      if (step >= song.notes.length) finish(); else light(true);
      paintBar();
    }
  }
  const flash = (el, ms) => { el.classList.remove('hit'); void el.offsetWidth; el.classList.add('hit'); clearTimeout(el._t); el._t = setTimeout(() => el.classList.remove('hit'), Math.max(260, ms || 0)); };

  function pointers() {
    const at = new Map();
    // which key is under the finger (black keys sit on top, so they are checked first)
    const find = e => {
      const [x, y] = View.pt(e), all = [...stage.querySelectorAll('[data-n]')];
      return all.sort((a, b) => b.classList.contains('blk') - a.classList.contains('blk')).find(el => { const r = View.rect(el); return x >= r.left && x < r.left + r.width && y >= r.top && y < r.top + r.height; }) || null;
    };
    const down = (id, el) => { lift(id); clearTimeout(el._t); el.classList.add('hit'); held.set(id, { el, t0: Date.now() }); hit('synth', +el.dataset.n, 'hand', voice, 0, id); };
    const val = el => isNaN(el.dataset.n) ? el.dataset.n : +el.dataset.n;
    stage.addEventListener('pointerdown', e => {
      e.preventDefault(); try { e.target.releasePointerCapture(e.pointerId); } catch (_) {}
      const b = e.target.closest('.vb'); if (b) return press(b);
      if (inst === 'guitar') {
        const y = View.within(e, stage)[1] - stage.clientTop; at.set(e.pointerId, y);
        const s = strs.reduce((a, b) => Math.abs(a.y - y) < Math.abs(b.y - y) ? a : b);
        if (Math.abs(s.y - y) < strs.gap * (song ? .5 : .32)) hit('guitar', s.n, 'hand');
      } else { const el = find(e); at.set(e.pointerId, el); if (el) { if (kind() === 'synth') down(e.pointerId, el); else hit(inst, val(el), 'hand'); } }
    });
    stage.addEventListener('click', e => { const b = e.target.closest('.vb'); if (b && !e.detail) press(b); }); // keyboards; fingers are handled above
    stage.addEventListener('pointermove', e => {
      if (!at.has(e.pointerId)) return;
      if (inst === 'guitar') {
        const y = View.within(e, stage)[1] - stage.clientTop, y0 = at.get(e.pointerId); at.set(e.pointerId, y);
        const x = strs.filter(s => (s.y > y0 && s.y <= y) || (s.y < y0 && s.y >= y));
        if (y < y0) x.reverse(); x.forEach(s => hit('guitar', s.n, 'hand'));
      } else if (inst !== 'funny') { const el = find(e); if (el !== at.get(e.pointerId)) { at.set(e.pointerId, el); if (kind() === 'synth') { if (el) down(e.pointerId, el); else lift(e.pointerId); } else if (el) hit(inst, val(el), 'hand'); } }
    });
    const up = e => { at.delete(e.pointerId); lift(e.pointerId); };
    ['pointerup', 'pointercancel', 'pointerleave'].forEach(t => stage.addEventListener(t, up));
    // in case a phone loses track of a finger: no fingers on the screen means nothing is held
    ['touchend', 'touchcancel'].forEach(t => stage.addEventListener(t, e => { if (!e.touches.length) letGo(); }));
  }

  function startSong(s) {
    stopTimers(); song = s; step = 0;
    voice = PLAIN; pick('piano'); // songs always start on the piano; kids can still switch sounds and instruments
  }
  function endSong() { stopTimers(); song = null; step = 0; if (inst === 'guitar') render(); light(); paintBar(); }
  function light(repeat) {
    stage.querySelectorAll('.next').forEach(x => x.classList.remove('next'));
    if (!song || busy) return;
    const n = song.notes[step][0], el = stage.querySelector(`[data-n="${n}"],[data-s="${n}"]`);
    if (el) { if (repeat) void el.offsetWidth; el.classList.add('next'); }
  }
  // ten cheers in a mixed-up order; each is heard once before any comes around again, and never the same one twice in a row
  let cheers = [], lastCheer = null;
  function nextCheer() {
    if (!cheers.length) { cheers = CHEERS.map(c => [Math.random(), c]).sort((a, b) => a[0] - b[0]).map(x => x[1]); if (cheers[0] === lastCheer) cheers.push(cheers.shift()); }
    return lastCheer = cheers.shift();
  }
  // when a song is done: a little fanfare, a cheer, and then the instrument plays the whole tune back as a reward
  function finish() {
    busy = true; light(); const s = song;
    timers.push(setTimeout(() => { SND.play('big'); App.confetti(); }, 450));
    const c = nextCheer(); timers.push(setTimeout(() => Voice.say(c.say, false, [c.clip]), 1500));
    let t = SND.joinBeat(1500 + (Voice.length([c.clip]) || 1500) + 400); tune0 = performance.now() + t;
    s.notes.forEach(([n, d]) => { timers.push(setTimeout(() => hit(kind(), n, 'show', voice, d * s.ms * .7), t)); t += d * s.ms; });
    timers.push(setTimeout(() => { busy = false; endSong(); }, t + 500));
  }

  function toggleRec() {
    letGo();
    if (rec) { tape = rec.ev; rec = null; if (tape.length) { const t0 = tape[0][0]; tape = tape.map(([t, ...x]) => [t - t0, ...x]); } try { localStorage.setItem('tape', JSON.stringify(tape)); } catch (_) {} }
    else { if (playing) togglePlay(); SND.wake(); rec = { t0: Date.now(), ev: [] }; if (beat) { setBeat(false); setBeat(true); rec.ev.push([0, 'beat', 1]); } }
    paintBar();
  }
  function togglePlay() {
    if (rec) toggleRec();
    if (playing) { stopTimers(); setBeat(false); light(); return paintBar(); }
    if (!tape.length) return;
    if (song) endSong(); stopTimers(); setBeat(false); playing = true; SND.wake();
    tape.forEach(([t, k, n, v, dur]) => timers.push(setTimeout(() => hit(k, n, 'tape', v, dur), t)));
    timers.push(setTimeout(() => { playing = false; setBeat(false); paintBar(); }, Math.max(...tape.map(e => e[0] + (e[4] || 0))) + 700));
    paintBar();
  }
  function paintBar() {
    const q = s => root.querySelector(s);
    q('#mSong').classList.toggle('idle', !song); root.querySelectorAll('.tune').forEach((b, i) => b.classList.toggle('on', SONGS[i] === song));
    q('#mSong').innerHTML = ICON(song ? 'no' : 'song'); q('#mSong').setAttribute('aria-label', song ? 'Stop the song' : 'Pick a song');
    q('#mRec').innerHTML = ICON(rec ? 'stop' : 'rec'); q('#mRec').classList.toggle('live', !!rec); q('#mRec').setAttribute('aria-label', rec ? 'Stop recording' : 'Record');
    q('#mPlay').innerHTML = ICON(playing ? 'stop' : 'play'); q('#mPlay').classList.toggle('dim', !tape.length && !rec);
    q('.dots').classList.toggle('show', !!song); q('.dots i').style.width = song ? step / song.notes.length * 100 + '%' : 0;
  }
  const resize = () => { if (stage && root.offsetParent !== null) render(); };
  return { open, close, resize, SONGS };
})();
