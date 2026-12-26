// First math: count the pictures, tap the answer. Starts tiny and grows a little.
const Maths = (() => {
  const OPS = { add: ['+', 'plus', '#ff5d4a'], sub: ['−', 'minus', '#3aa0f0'], mul: ['×', 'times', '#45b35a'], div: ['÷', 'divided by', '#a15fd6'] };
  const THINGS = ['apple', 'duck', 'flower', 'fish', 'cookie', 'ball', 'cat', 'twinkle', 'icecream', 'frog', 'pig', 'watermelon'];
  const rnd = (a, b) => a + (Math.random() * (b - a + 1) | 0);
  let root, op = 'add', q = null, stars = 0, right = { add: 0, sub: 0, mul: 0, div: 0 }, busy = false, pics = true, timers = [], prev = '', thing = '';
  try { Object.assign(right, JSON.parse(localStorage.getItem('math')) || {}); } catch (_) {}
  try { pics = localStorage.getItem('mathpics') !== 'off'; } catch (_) {}
  const later = (fn, ms) => timers.push(setTimeout(fn, ms));

  // How big the numbers get. "more" turns on after a handful of right answers.
  function make() {
    const more = right[op] >= 8; let a, b, n;
    if (op === 'add') { const top = more ? 10 : 5; a = rnd(1, top - 1 > 9 ? 9 : top - 1); b = rnd(1, Math.min(9, top - a)); n = a + b; }
    if (op === 'sub') { a = rnd(2, more ? 9 : 5); b = rnd(1, a - 1); n = a - b; }
    if (op === 'mul') { a = rnd(1, more ? 4 : 3); b = rnd(1, more ? 5 : 3); n = a * b; }
    if (op === 'div') { b = rnd(2, more ? 4 : 3); n = rnd(1, Math.floor((more ? 12 : 9) / b)); a = b * n; } // always shares out evenly
    return { a, b, n };
  }

  function open(el) {
    root = el; stars = 0;
    root.innerHTML = `<header class="bar"><button class="b home" data-go="home" aria-label="Home">${ICON('home')}</button><button class="b" id="mVoice"></button><button class="b" id="mPics"></button><div class="five" aria-hidden="true">${'<i></i>'.repeat(5)}</div>
        <div class="tabs">${Object.entries(OPS).map(([k, o]) => `<button class="b tab op" data-op="${k}" style="--o:${o[2]}" aria-label="${o[1]}">${o[0]}</button>`).join('')}</div></header>
      <div class="board2"><div class="count"></div><div class="ask"><div class="eq"></div><div class="picks"></div></div></div>`;
    root.querySelector('.five').innerHTML = `<span>${PIC('twinkle')}</span>`.repeat(5);
    root.querySelector('.tabs').onclick = e => { const b = e.target.closest('[data-op]'); if (b) { SND.play('tap'); op = b.dataset.op; next(); } };
    root.querySelector('.picks').onclick = e => { const b = e.target.closest('[data-v]'); if (b) answer(b); };
    root.querySelector('.count').onpointerdown = e => { const t = e.target.closest('.it:not(.gone)'); if (t) tally(t); };
    root.querySelector('#mPics').onclick = () => { pics = !pics; try { localStorage.setItem('mathpics', pics ? 'on' : 'off'); } catch (_) {} SND.play('tap'); look(); if (pics) draw(); };
    look(); Voice.button(root.querySelector('#mVoice'), read); score(); next();
  }
  // pictures on: count to find the answer. Pictures off: just the numbers, for older kids
  function look() {
    const b = root.querySelector('#mPics'); b.innerHTML = PIC(pics ? 'pics' : 'nopics'); b.setAttribute('aria-label', pics ? 'Pictures on' : 'Pictures off');
    root.querySelector('.board2').classList.toggle('plain', !pics);
  }
  function close() { timers.forEach(clearTimeout); timers = []; busy = false; Voice.hush(); }
  const read = () => Voice.say(`${q.a} ${OPS[op][1]} ${q.b}`);
  const score = () => root.querySelectorAll('.five span').forEach((x, i) => x.classList.toggle('lit', i < stars));

  function next() {
    timers.forEach(clearTimeout); timers = []; busy = false;
    let k; do { q = make(); k = op + q.a + ',' + q.b; } while (k === prev); prev = k;
    let t; do t = THINGS[rnd(0, THINGS.length - 1)]; while (t === thing); thing = t;
    root.querySelectorAll('.op').forEach(b => b.classList.toggle('on', b.dataset.op === op));
    root.style.setProperty('--o', OPS[op][2]);
    root.querySelector('.eq').innerHTML = `<b>${q.a}</b><i>${OPS[op][0]}</i><b>${q.b}</b><i>=</i><b class="box">?</b>`;
    const set = new Set([q.n]); while (set.size < 3) { const v = q.n + rnd(-3, 3); if (v >= 0) set.add(v); }
    root.querySelector('.picks').innerHTML = [...set].sort((x, y) => x - y).map(v => `<button class="pk" data-v="${v}">${v}</button>`).join('');
    draw(); read();
  }
  // pictures: two groups to join, some to take away, equal groups, or sharing onto plates
  function draw() {
    if (!pics) { root.querySelector('.count').innerHTML = ''; return; }
    const C = root.querySelector('.count'), { a, b, n } = q;
    const groups = op === 'add' ? [a, b] : op === 'sub' ? [a] : op === 'mul' ? Array(a).fill(b) : Array(b).fill(n);
    const big = Math.max(...groups), W = C.clientWidth - 20, H = C.clientHeight - 16, gap = op === 'add' ? 70 : 14;
    let S = 0, cols = 1; // biggest pictures that fit
    for (let k = 1; k <= big; k++) { const per = groups.map(x => Math.min(k, x)).reduce((x, y) => x + y, 0), sz = Math.min((W - gap * (groups.length - 1) - 34 * groups.length) / per, (H - 26) / Math.ceil(big / k), Math.max(96, H * .42)); if (sz > S || (sz === S && k <= 5)) { S = sz; cols = k; } }
    C.className = 'count k-' + op; C.style.gap = gap + 'px'; C.style.setProperty('--s', Math.floor(S) + 'px');
    C.innerHTML = groups.map((x, i) => (op === 'add' && i ? '<em>+</em>' : '') + `<div class="grp" style="grid-template-columns:repeat(${Math.min(cols, x)},var(--s))">${Array.from({ length: x }, (_, j) => `<div class="it${op === 'sub' && j >= a - b ? ' gone' : ''}" style="animation-delay:${(j + i * 2) * .05}s">${PIC(thing)}<u></u></div>`).join('')}</div>`).join('');
  }
  // touching the pictures counts them out loud
  function tally(t) {
    if (t.dataset.c) return; const inside = op === 'div' ? t.parentNode : root.querySelector('.count');
    const k = inside.querySelectorAll('[data-c]').length + 1; t.dataset.c = k; t.querySelector('u').textContent = k; SND.count(k); Voice.say(String(k));
  }
  function answer(b) {
    if (busy || b.classList.contains('no')) return;
    if (+b.dataset.v !== q.n) { b.classList.add('no'); SND.play('nope'); return; } // just fades; try another
    busy = true; b.classList.add('yes'); root.querySelector('.box').textContent = q.n; root.querySelector('.eq').classList.add('ok');
    setTimeout(() => root.querySelector('.eq') && root.querySelector('.eq').classList.remove('ok'), 1500);
    root.querySelector('.count').classList.add('dance'); right[op]++; try { localStorage.setItem('math', JSON.stringify(right)); } catch (_) {}
    stars++; score(); Voice.say(`${q.a} ${OPS[op][1]} ${q.b} is ${q.n}`);
    if (stars >= 5) { SND.play('big'); App.confetti(); later(() => { stars = 0; score(); }, 2600); } else SND.play('yay');
    later(next, stars >= 5 ? 3400 : 2600);
  }
  return { open, close, resize: () => { if (root && q && !busy) draw(); }, make: o => { op = o; return make(); }, _state: () => ({ op, q, stars, right, busy }) };
})();
