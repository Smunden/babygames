// Trace the alphabet: big letter, then little letter, A to Z.
const Letters = (() => {
  // Each letter is a list of strokes in handwriting order.
  // 0 is the top line, 50 the dashed middle, 100 the bottom line, 145 the end of a tail.
  const O = 'M58 73 C58 36 10 36 10 73 C10 110 58 110 58 73', B = 'M12 73 C12 36 60 36 60 73 C60 110 12 110 12 73';
  const UP = {
    A: ['M40 0 L5 100', 'M40 0 L75 100', 'M19 62 H61'], B: ['M10 0 V100', 'M10 0 H34 C66 0 66 48 34 48 H10', 'M10 48 H38 C74 48 74 100 38 100 H10'],
    C: ['M74 20 C58 -8 6 -8 6 50 C6 108 58 108 74 80'], D: ['M10 0 V100', 'M10 0 H28 C90 2 90 98 28 100 H10'], E: ['M12 0 V100', 'M12 0 H62', 'M12 50 H54', 'M12 100 H62'],
    F: ['M12 0 V100', 'M12 0 H62', 'M12 50 H54'], G: ['M74 20 C58 -8 6 -8 6 50 C6 112 76 114 76 58 H46'], H: ['M10 0 V100', 'M66 0 V100', 'M10 50 H66'], I: ['M40 0 V100', 'M18 0 H62', 'M18 100 H62'],
    J: ['M52 0 V68 C52 110 10 110 8 74', 'M30 0 H74'], K: ['M12 0 V100', 'M64 0 L12 54', 'M30 36 L66 100'], L: ['M14 0 V100 H64'], M: ['M8 0 V100', 'M8 0 L42 72 L76 0', 'M76 0 V100'], N: ['M10 0 V100', 'M10 0 L66 100', 'M66 0 V100'],
    O: ['M42 0 C-10 0 -10 100 42 100 C94 100 94 0 42 0'], P: ['M10 0 V100', 'M10 0 H36 C74 0 74 54 36 54 H10'], Q: ['M42 0 C-10 0 -10 100 42 100 C94 100 94 0 42 0', 'M52 72 L82 106'], R: ['M10 0 V100', 'M10 0 H36 C74 0 74 54 36 54 H10', 'M34 54 L66 100'],
    S: ['M66 18 C54 -8 8 -6 10 24 C12 54 70 44 70 74 C70 108 14 108 6 80'], T: ['M40 0 V100', 'M6 0 H74'], U: ['M10 0 V62 C10 113 68 113 68 62 V0'], V: ['M6 0 L40 100 L74 0'], W: ['M2 0 L24 100 L46 16 L68 100 L90 0'],
    X: ['M8 0 L68 100', 'M68 0 L8 100'], Y: ['M6 0 L38 50', 'M70 0 L38 50 V100'], Z: ['M8 0 H66 L8 100 H68'],
  };
  const LOW = {
    a: [O, 'M58 46 V100'], b: ['M12 0 V100', B], c: ['M56 60 C44 36 8 42 8 73 C8 104 44 110 56 86'], d: [O, 'M58 0 V100'], e: ['M10 73 H58 C58 36 10 36 10 73 C10 108 46 110 57 88'], f: ['M52 12 C44 -8 26 -2 26 24 V100', 'M8 46 H46'],
    g: [O, 'M58 46 V116 C58 148 20 150 11 130'], h: ['M12 0 V100', 'M12 72 C14 36 54 36 54 68 V100'], i: ['M30 46 V100', 'M30 19 h1'], j: ['M40 46 V116 C40 146 14 148 6 130', 'M40 19 h1'], k: ['M12 0 V100', 'M50 46 L12 76', 'M26 65 L54 100'], l: ['M30 0 V100'],
    m: ['M8 46 V100', 'M8 68 C10 38 40 38 40 66 V100', 'M40 68 C42 38 72 38 72 66 V100'], n: ['M12 46 V100', 'M12 72 C14 36 54 36 54 68 V100'], o: ['M34 46 C0 46 0 100 34 100 C68 100 68 46 34 46'], p: ['M12 46 V145', B], q: [O, 'M58 46 V145 L69 136'],
    r: ['M14 46 V100', 'M14 70 C16 46 36 40 50 52'], s: ['M52 56 C44 40 12 42 12 59 C12 76 54 70 54 86 C54 106 16 104 8 90'], t: ['M30 12 V82 C30 104 46 102 53 92', 'M10 46 H50'], u: ['M12 46 V76 C12 108 54 108 54 76 V46', 'M54 46 V100'], v: ['M8 46 L32 100 L56 46'],
    w: ['M4 46 L22 100 L40 54 L58 100 L76 46'], x: ['M10 46 L54 100', 'M54 46 L10 100'], y: ['M10 46 L34 100', 'M58 46 L16 145'], z: ['M10 46 H54 L10 100 H56'],
  };
  const ABC = [...'ABCDEFGHIJKLMNOPQRSTUVWXYZ'];
  const WORD = 'apple:apple ball:ball cat:cat duck:duck egg:egg fish:fish guitar:guitar house:home ice_cream:icecream jam:jam kite:kite lamb:lamb moon:sleep nest:nest octopus:octopus pig:pig queen:queen robot:robot sun:joy tree:tree umbrella:umbrella van:van watermelon:watermelon xylophone:xylo yarn:yarn zebra:zebra'.split(' ').map(x => x.replace('_', ' ').split(':'));
  const NAME = 'ay bee see dee ee eff gee aitch eye jay kay el em en oh pee cue are ess tee you vee double-you ex why zee'.split(' ');
  const INK = ['#ff5d4a', '#f58a1f', '#36a43c', '#1d8fba', '#6d5bd6', '#e3548f'];
  const VY = -18, NEAR = 17, LOWER = 136, NS = 'http://www.w3.org/2000/svg';

  let VW = 300, VH = 176, up = false; // upright: the small letter goes under the capital
  let root, svg, at = 0, half = 0, parts = [], s = 0, pos = 0, down = null, last = null, busy = false, timers = [], raf = 0, idle = 0, done = new Set(), beat = 0;
  const later = (fn, ms) => timers.push(setTimeout(fn, ms));

  function open(el) {
    root = el; down = null; at = 0; done.clear(); // every visit starts fresh at A
    try { localStorage.removeItem('abc'); } catch (_) {}
    root.innerHTML = `<header class="bar"><button class="b home" data-go="home" aria-label="Home">${ICON('home')}</button><span class="sp"></span><button class="b" id="lVoice"></button></header>
      <div class="desk"><button class="b" id="lPrev" aria-label="Letter before">${PIC('prev')}</button><div class="paper"></div><button class="b" id="lNext" aria-label="Next letter">${PIC('next')}</button></div>
      <div class="chips">${ABC.map((a, i) => `<button class="chip" data-i="${i}">${a}</button>`).join('')}</div>`;
    const q = x => root.querySelector(x);
    q('#lPrev').onclick = () => { SND.play('tap'); go(at + 25); }; q('#lNext').onclick = () => { SND.play('tap'); go(at + 1); };
    q('.chips').onclick = e => { const b = e.target.closest('[data-i]'); if (b) { SND.play('tap'); go(+b.dataset.i); } };
    Voice.button(q('#lVoice'), () => Voice.say(NAME[at]));
    touches(q('.paper')); go(at);
    raf = requestAnimationFrame(demo);
  }
  function close() { stop(); cancelAnimationFrame(raf); raf = 0; Voice.hush(); }
  function stop() { timers.forEach(clearTimeout); timers = []; busy = false; }

  function go(i) {
    stop(); at = i % 26; half = 0;
    up = View.tall(); VW = up ? 170 : 300; VH = up ? 312 : 176;
    const col = INK[at % INK.length], P = root.querySelector('.paper');
    P.innerHTML = `<svg class="trace" viewBox="0 ${VY} ${VW} ${VH}" fill="none" stroke-linecap="round" stroke-linejoin="round" style="--c:${col}">
      ${(up ? [0, LOWER] : [0]).map(y => `<path d="M6 ${y} H${VW - 6} M6 ${y + 100} H${VW - 6}" stroke="#9fd0f0" stroke-width="1.6"/><path d="M6 ${y + 50} H${VW - 6}" stroke="#ff9fb8" stroke-width="1.6" stroke-dasharray="7 6"/>`).join('')}
      ${[0, 1].map(h => `<g class="glyph g${h}">${(h ? LOW[ABC[at].toLowerCase()] : UP[ABC[at]]).map(d => `<g><path class="road" d="${d}"/><path class="mid" d="${d}"/><path class="ink" d="${d}"/></g>`).join('')}</g>`).join('')}
      <circle class="ghost" r="5"/><g class="start"><circle r="10"/><path d="M-3.5 -4.5 L4.5 0 L-3.5 4.5Z"/></g></svg><div class="won" hidden></div>`;
    svg = P.querySelector('svg');
    parts = [0, 1].map(h => {
      const g = svg.querySelector('.g' + h);
      const st = [...g.children].map(n => { const pa = n.lastChild, len = pa.getTotalLength(), m = Math.max(1, Math.round(len / 3)); const pts = Array.from({ length: m + 1 }, (_, k) => { const q = pa.getPointAtLength(len * k / m); return [q.x, q.y]; }); pa.style.strokeDasharray = len + ' ' + (len + 40); pa.style.strokeDashoffset = len + 20; return { n, pa, len, pts }; });
      const xs = st.flatMap(x => x.pts.map(q => q[0])), dx = (up ? 85 : h ? 222 : 88) - (Math.min(...xs) + Math.max(...xs)) / 2, dy = up && h ? LOWER : 0;
      g.setAttribute('transform', `translate(${dx} ${dy})`);
      st.forEach(x => x.pts.forEach(q => { q[0] += dx; q[1] += dy; }));
      return st;
    });
    root.querySelectorAll('.chip').forEach((b, k) => { b.classList.toggle('on', k === at); b.classList.toggle('did', done.has(k)); });
    const chip = root.querySelector('.chip.on'), row = root.querySelector('.chips'); row.scrollLeft = chip.offsetLeft - row.clientWidth / 2 + chip.offsetWidth / 2;
    begin(); Voice.say(NAME[at]);
  }
  // after a finished letter: go to the next one not traced yet (from Z it looks back to A); after all 26, start over
  function onward() {
    if (done.size === 26) { done.clear(); return go(0); }
    let i = at; do i = (i + 1) % 26; while (done.has(i)); go(i);
  }
  function begin() { s = 0; pos = 0; svg.querySelectorAll('.glyph').forEach((g, h) => g.classList.toggle('wait', h !== half)); mark(); }
  const cur = () => parts[half][s];
  function mark() {
    const c = cur(), st = svg.querySelector('.start'); idle = performance.now(); if (!c || busy) { st.style.display = 'none'; return; }
    const a = c.pts[pos], b = c.pts[Math.min(c.pts.length - 1, pos + 3)], turn = Math.atan2(b[1] - a[1], b[0] - a[0]) * 180 / Math.PI;
    st.style.display = ''; st.setAttribute('transform', `translate(${a[0]} ${a[1]}) rotate(${turn})`);
    c.n.classList.add('now'); c.pa.style.strokeDashoffset = pos ? c.len * (1 - pos / (c.pts.length - 1)) : c.len + 20;
  }
  // when nobody is drawing, a little dot shows which way to go
  function demo(now) {
    raf = requestAnimationFrame(demo); const g = svg && svg.querySelector('.ghost'), c = parts[half] && cur(); if (!g) return;
    const t = now - idle - 900; if (down !== null || busy || !c || t < 0 || c.pts.length < 4) { g.style.opacity = 0; return; }
    const n = c.pts.length - 1 - pos, dur = 500 + n * 28, k = (t % (dur + 700)) / dur; if (k > 1) { g.style.opacity = 0; return; }
    const q = c.pts[pos + Math.round(n * k)]; g.setAttribute('cx', q[0]); g.setAttribute('cy', q[1]); g.style.opacity = 1;
  }

  function touches(P) {
    const pt = e => { const [x, y, w, h] = View.within(e, svg), k = Math.min(w / VW, h / VH); return [(x - w / 2) / k + VW / 2, (y - h / 2) / k + VY + VH / 2]; };
    P.addEventListener('pointerdown', e => { if (busy) return; e.preventDefault(); SND.wake(); down = e.pointerId; try { P.setPointerCapture(e.pointerId); } catch (_) {} last = pt(e); feel(last); });
    P.addEventListener('pointermove', e => {
      if (down !== e.pointerId || busy) return; const q = pt(e), d = Math.hypot(q[0] - last[0], q[1] - last[1]), n = Math.max(1, Math.ceil(d / 4));
      for (let i = 1; i <= n && !busy; i++) feel([last[0] + (q[0] - last[0]) * i / n, last[1] + (q[1] - last[1]) * i / n]); last = q;
    });
    const up = e => { if (down === e.pointerId) { down = null; idle = performance.now(); } };
    P.addEventListener('pointerup', up); P.addEventListener('pointercancel', up);
  }
  // move the ink along when the finger is close to the next bit of the letter; lifting up is fine
  function feel(q) {
    const c = cur(); if (!c) return; let k = pos;
    const near = i => Math.hypot(c.pts[i][0] - q[0], c.pts[i][1] - q[1]) < NEAR;
    if (!near(Math.min(pos + 1, c.pts.length - 1)) && !near(pos)) return;
    while (k < c.pts.length - 1 && k < pos + 3 && near(k + 1)) k++;
    if (k === pos) return; pos = k; if (++beat % 5 === 0) SND.play('trace'); mark();
    if (pos >= c.pts.length - 1) strokeDone(c);
  }
  function strokeDone(c) {
    c.n.classList.remove('now'); c.n.classList.add('full'); s++; pos = 0; SND.play('bubble');
    if (s < parts[half].length) return mark();
    svg.querySelector('.g' + half).classList.add('win');
    if (!half) { SND.play('yay'); half = 1; begin(); return; }
    busy = true; mark(); done.add(at); root.querySelectorAll('.chip')[at].classList.add('did');
    SND.play('yay');
    later(() => { const [w, n] = WORD[at], W = root.querySelector('.won'); W.innerHTML = `<div>${PIC(n)}<b><em>${w[0]}</em>${w.slice(1)}</b></div>`; W.hidden = false; W.onclick = onward; SND.play('surprise'); Voice.say(`${NAME[at]} is for ${w}`); if (done.size === 26) App.confetti(); }, 700);
    later(onward, 4600);
  }
  function resize() { if (root && svg && root.offsetParent !== null && up !== View.tall()) { const next = busy; go(at); if (next) onward(); } }
  return { open, close, resize, NAME, UP, LOW, _state: () => ({ at, half, s, pos, busy, parts, done: [...done] }) };
})();
