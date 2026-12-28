// Telling time: digital clocks first (:00 says "o'clock"), then a clock with hands.
// The hour is always red and the minutes are always blue, in the numbers, the words and the hands.
const Time = (() => {
  const N = 'zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen twenty'.split(' '), TENS = { 2: 'twenty', 3: 'thirty', 4: 'forty', 5: 'fifty' };
  const any = n => Math.random() * n | 0, one = a => a[any(a.length)], mix = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = any(i + 1); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const num = n => n <= 20 ? N[n] : TENS[n / 10 | 0] + (n % 10 ? '-' + N[n % 10] : '');
  const mins = m => m === 0 ? 'o’clock' : m < 10 ? 'oh ' + N[m] : num(m), say = t => `${num(t.h)} ${mins(t.m)}`, same = (a, b) => a.h === b.h && a.m === b.m, key = t => t.h * 60 + t.m;
  const clips = n => Voice.num('time-num-', n), tell = always => Voice.say(say(t), always === true, [...clips(t.h), ...(t.m === 0 ? ['time-oclock'] : t.m < 10 ? ['time-oh', ...clips(t.m)] : clips(t.m))]);
  const words = t => `<span class="hh">${num(t.h)}</span> <span class="mm">${mins(t.m)}</span>`;
  const digital = t => `<span class="digi"><span class="hh">${t.h}</span><i>:</i><span class="mm">${String(t.m).padStart(2, '0')}</span></span>`;
  const LEVELS = [{ digi: 1, m: [0] }, { digi: 1, m: [30, 15, 45, 0, 5, 10, 20, 25, 35, 40, 50, 55] }, { digi: 0, m: [0, 30], step: 30 }, { digi: 0, m: [0, 5, 10, 15, 20, 25, 30, 35, 40, 45, 50, 55], step: 5 }];
  let root, level = 0, stars = 0, asked = 0, busy = false, timers = [], t = { h: 3, m: 0 }, set = null, kind = '', misses = 0, grab = null, prev = -1;
  try { level = Math.min(3, +localStorage.getItem('time') || 0); } catch (_) {}
  const later = (fn, ms) => timers.push(setTimeout(fn, ms)), $ = s => root.querySelector(s);

  // a clock with hands; "five" adds the minutes around the outside
  function face(q, five = false, small = false) {
    const at = (a, r) => [50 + r * Math.sin(a * Math.PI / 180), 50 - r * Math.cos(a * Math.PI / 180)].map(v => v.toFixed(1)), hand = (a, r, c, w) => { const [x, y] = at(a, r); return `<line x1="50" y1="50" x2="${x}" y2="${y}" stroke="#2a1f3d" stroke-width="${w + 2.6}"/><line x1="50" y1="50" x2="${x}" y2="${y}" stroke="${c}" stroke-width="${w}"/>`; };
    return `<svg class="face" viewBox="${five ? '-9 -9 118 118' : '0 0 100 100'}" aria-hidden="true" stroke-linecap="round"><circle cx="50" cy="50" r="46.5" fill="#fff" stroke="#2a1f3d" stroke-width="${small ? 9 : 4}"/>`
      + (small ? '' : Array.from({ length: 60 }, (_, i) => { const [a, b] = at(i * 6, 43.5), [c, d] = at(i * 6, i % 5 ? 42 : 40.5); return `<line x1="${a}" y1="${b}" x2="${c}" y2="${d}" stroke="#2a1f3d" stroke-width="${i % 5 ? .7 : 1.6}"/>`; }).join('')
        + Array.from({ length: 12 }, (_, i) => { const [x, y] = at((i + 1) * 30, 33.5); return `<text x="${x}" y="${+y + 3.9}" font-size="11" font-weight="800" text-anchor="middle" fill="#c92a1e">${i + 1}</text>`; }).join(''))
      + (five ? Array.from({ length: 12 }, (_, i) => { const [x, y] = at(i * 30, 53); return `<text x="${x}" y="${+y + 2.6}" font-size="7.4" font-weight="800" text-anchor="middle" fill="#1f67c9">${String(i * 5).padStart(2, '0')}</text>`; }).join('') : '')
      + hand(q.h * 30 + q.m / 2, small ? 24 : 21, '#f0453a', small ? 8 : 5.4) + hand(q.m * 6, small ? 36 : 36, '#3a8df0', small ? 7 : 3.6) + `<circle cx="50" cy="50" r="${small ? 6 : 4}" fill="#2a1f3d"/></svg>`;
  }

  function open(el) {
    root = el; stars = asked = 0;
    root.innerHTML = `<header class="bar"><button class="b home" data-go="home" aria-label="Home">${ICON('home')}</button><button class="b" id="tVoice"></button><div class="five" aria-hidden="true">${`<span>${PIC('twinkle')}</span>`.repeat(5)}</div>
        <div class="tabs levels"><button class="b lv" data-l="0" aria-label="O’clock">3:00</button><button class="b lv" data-l="1" aria-label="All the minutes">3:15</button><button class="b lv" data-l="2" aria-label="Clock with hands, easy">${face({ h: 3, m: 0 }, false, true)}</button><button class="b lv" data-l="3" aria-label="Clock with hands, all the minutes">${face({ h: 2, m: 20 }, false, true)}</button></div></header><div class="board2 time"></div>`;
    $('.levels').onclick = e => { const b = e.target.closest('[data-l]'); if (!b) return; SND.play('tap'); level = +b.dataset.l; asked = 0; try { localStorage.setItem('time', level); } catch (_) {} next(); };
    const B = $('.time'); B.onclick = e => { const a = e.target.closest('[data-a]'); if (a) answer(a); else if (e.target.closest('#tHear')) tell(true); else if (e.target.closest('#tDone')) check(); };
    B.addEventListener('pointerdown', turn); Voice.button($('#tVoice'), () => kind !== 'read' && tell()); score(); next();
  }
  function close() { timers.forEach(clearTimeout); timers = []; busy = false; grab = null; Voice.hush(); }
  const score = () => root.querySelectorAll('.five span').forEach((x, i) => x.classList.toggle('lit', i < stars));

  // wrong answers are the mix-ups kids really make: the wrong hour, :05 for :50, or the two hands swapped
  function wrong() {
    const L = LEVELS[level], out = [], put = x => { const h = ((x.h + 11) % 12) + 1; if (x.m >= 0 && x.m < 60 && x.m % 5 === 0 && !out.some(y => same(y, { h, m: x.m })) && !same({ h, m: x.m }, t)) out.push({ h, m: x.m }); };
    const c = [{ h: t.h + 1, m: t.m }, { h: t.h - 1, m: t.m }]; if (level === 0) c.push({ h: t.h, m: 30 }, { h: t.h + 2 + any(6), m: 0 }); if (level === 1) c.push({ h: t.h, m: { 5: 50, 50: 5, 15: 50, 0: 30, 30: 0 }[t.m] ?? one(L.m) }, { h: t.h, m: one(L.m) });
    if (level > 1) { const sw = Math.round(t.m / 5) || 12; c.push({ h: sw, m: t.h % 12 * 5 }, { h: t.h, m: level === 2 ? 30 - t.m : one(L.m) }); }
    mix(c).forEach(put); while (out.length < 2) put({ h: 1 + any(12), m: one(L.m) }); return out.slice(0, 2);
  }
  function next() {
    View.fresh(root);
    timers.forEach(clearTimeout); timers = []; busy = false; grab = null; misses = 0; if (stars >= 5) { stars = 0; score(); }
    const L = LEVELS[level]; do t = { h: 1 + any(12), m: level === 1 && Math.random() < .5 ? one([30, 15, 45]) : one(L.m) }; while (key(t) === prev); prev = key(t);
    root.querySelectorAll('.lv').forEach((b, i) => b.classList.toggle('on', i === level));
    kind = L.digi ? asked % 3 === 2 ? 'find' : 'read' : asked % 2 ? 'set' : 'read'; asked++;
    const B = $('.time'), ear = `<button class="b" id="tHear" aria-label="Hear it">${PIC('speaker')}</button>`, tip = (s, on) => `<p class="tip2"${on ? '' : ' hidden'}>${s}</p>`; B.className = 'board2 time ' + kind + (L.digi ? ' dig' : ' ana');
    if (kind === 'read') { // see a clock, pick the time
      const opts = mix([t, ...wrong()]);
      B.innerHTML = `<div class="see">${L.digi ? digital(t) : face(t)}${L.digi ? tip('<b class="mm">:00</b> says <b class="mm">o’clock</b>', level === 0 && asked <= 3) : tip('<b class="hh">short hand</b> = hour, <b class="mm">long hand</b> = minutes', asked <= 2)}</div><div class="opts">${opts.map(o => `<button class="opt" data-a="${key(o)}">${L.digi ? words(o) : digital(o)}</button>`).join('')}</div>`;
    } else if (kind === 'find') { // hear or read a time, pick the clock
      B.innerHTML = `<div class="see">${ear}<p class="said2">${words(t)}</p></div><div class="opts">${mix([t, ...wrong()]).map(o => `<button class="opt clock" data-a="${key(o)}">${digital(o)}</button>`).join('')}</div>`; later(() => tell(), 300);
    } else { // move the hands to match
      do set = { h: 1 + any(12), m: 0 }; while (set.h === t.h);
      B.innerHTML = `<div class="see"><div class="rowx">${ear}${digital(t)}</div><p class="tip2">Move the <b class="hh">hour</b> and <b class="mm">minute</b> hands</p><button class="b big" id="tDone" aria-label="Done">${ICON('yes')}</button></div><div class="dial"></div>`; dial(); later(() => tell(), 300);
    }
  }
  const dial = () => { $('.dial').innerHTML = face(set, level === 3 || misses > 0); };
  function answer(b) {
    if (busy || b.classList.contains('no')) return;
    if (+b.dataset.a !== key(t)) { b.classList.add('no'); SND.play('nope'); misses++; const p = $('.tip2'); if (p && (level !== 1)) p.hidden = false; if (!LEVELS[level].digi && level === 3) $('.see .face').outerHTML = face(t, true); return; }
    b.classList.add('yes'); win();
  }
  function win() { busy = true; stars++; score(); tell(); if (stars >= 5) { SND.play('big'); App.confetti(); } else SND.play('yay'); later(next, stars >= 5 ? 3400 : 2400); }

  // turning the hands: grab the nearer one; the hour hand creeps along by itself as the minutes move
  const angle = e => { const f = $('.dial .face'), [x, y, w, h] = View.within(e, f); return [((Math.atan2(x - w / 2, h / 2 - y) * 180 / Math.PI) + 360) % 360, Math.hypot(x - w / 2, y - h / 2) / (Math.min(w, h) / 2)]; };
  const gap = (a, b) => { const d = Math.abs(a - b) % 360; return Math.min(d, 360 - d); };
  function turn(e) { if (kind !== 'set' || busy || !e.target.closest('.dial')) return; e.preventDefault(); SND.wake(); const [a, r] = angle(e), dh = gap(a, set.h * 30 + set.m / 2), dm = gap(a, set.m * 6); grab = { id: e.pointerId, hour: Math.abs(dh - dm) < 14 ? r < .5 : dh < dm }; move(e); }
  function move(e) {
    if (!grab || grab.id !== e.pointerId || !root) return; const [a] = angle(e), was = key(set), st = LEVELS[level].step;
    if (grab.hour) set.h = ((Math.round((a - set.m / 2) / 30) + 23) % 12) + 1; else set.m = Math.round(a / 6 / st) * st % 60;
    if (key(set) !== was) { SND.play('tick'); dial(); }
  }
  addEventListener('pointermove', move); const off = e => { if (grab && grab.id === e.pointerId) grab = null; }; addEventListener('pointerup', off); addEventListener('pointercancel', off);
  function check() {
    if (busy) return; if (same(set, t)) { $('.dial').classList.add('ok3'); return win(); }
    misses++; SND.play('nope'); dial(); const d = $('.dial'); d.classList.remove('oops2'); void d.offsetWidth; d.classList.add('oops2'); // after a miss the minutes appear around the outside
    $('.tip2').innerHTML = set.h !== t.h && set.m !== t.m ? 'Move <b class="hh">both</b> <b class="mm">hands</b>' : set.h !== t.h ? 'Check the <b class="hh">short hour hand</b>' : 'Check the <b class="mm">long minute hand</b>';
  }
  return { open, close, face, _wrong: (l, q) => { const o = [level, t]; level = l; t = q; const w = wrong(); [level, t] = o; return w; }, _state: () => ({ level, kind, t, set, stars, busy, misses }) };
})();
