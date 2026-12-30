// Math at four sizes: easy or hard, with pictures to count or with just numbers.
const Maths = (() => {
  const OPS = { add: ['+', 'plus', '#ff5d4a'], sub: ['−', 'minus', '#3aa0f0'], mul: ['×', 'times', '#45b35a'], div: ['÷', 'divided by', '#a15fd6'] };
  const THINGS = ['apple', 'duck', 'flower', 'fish', 'cookie', 'ball', 'cat', 'twinkle', 'icecream', 'frog', 'pig', 'watermelon'];
  const rnd = (a, b) => a + (Math.random() * (b - a + 1) | 0);
  let root, op = 'add', q = null, stars = 0, hard = false, busy = false, pics = true, timers = [], prev = '', thing = '';
  try { hard = localStorage.getItem('mathlevel') === 'hard'; localStorage.removeItem('math'); } catch (_) {}
  try { pics = localStorage.getItem('mathpics') !== 'off'; } catch (_) {}
  const later = (fn, ms) => timers.push(setTimeout(fn, ms));

  // How big the numbers get. Change these to make a level easier or harder.
  //   add: [smallest, biggest number added, biggest answer]   sub: [smallest, biggest number to start from]
  //   mul: [smallest, biggest first number, biggest second number]   div: [most plates, most on each, biggest total]
  const SIZE = {
    picsEasy: { add: [1, 4, 5], sub: [2, 5], mul: [1, 3, 3], div: [3, 4, 9] },
    picsHard: { add: [1, 9, 10], sub: [3, 9], mul: [1, 4, 5], div: [4, 6, 12] },
    numsEasy: { add: [1, 9, 12], sub: [4, 12], mul: [1, 5, 5], div: [5, 5, 25] },
    numsHard: { add: [3, 9, 18], sub: [10, 18], mul: [2, 9, 9], div: [9, 9, 81] },
  };
  function make() {
    const z = SIZE[(pics ? 'pics' : 'nums') + (hard ? 'Hard' : 'Easy')][op]; let a, b, n;
    if (op === 'add') { do { a = rnd(z[0], z[1]); b = rnd(z[0], z[1]); n = a + b; } while (n > z[2]); }
    if (op === 'sub') { do { a = rnd(z[0], z[1]); b = rnd(1, 9); n = a - b; } while (n < 1 || n > 9 && a > 12); }
    if (op === 'mul') { a = rnd(z[0], z[1]); b = rnd(z[0], z[2]); n = a * b; }
    if (op === 'div') { do { b = rnd(2, z[0]); n = rnd(1, z[1]); a = b * n; } while (a > z[2]); } // always shares out evenly
    return { a, b, n };
  }
  // wrong answers that are close enough to make you think
  function choices() {
    const { a, b, n } = q, near = op === 'mul' && n > 10 ? [a, -a, b, -b, 1, -1, 2, -2, 10] : n > 10 ? [1, -1, 2, -2, 3, -3, 10, -10] : [1, -1, 2, -2, 3, -3], set = new Set([n]);
    while (set.size < 3) { const v = n + near[rnd(0, near.length - 1)]; if (v >= 0) set.add(v); }
    return [...set].sort((x, y) => x - y);
  }

  function open(el) {
    root = el; stars = 0;
    root.innerHTML = `<header class="bar"><button class="b home" data-go="home" aria-label="Home">${ICON('home')}</button><button class="b" id="mVoice"></button><button class="b" id="mPics"></button><button class="b lev" id="mLev"></button><div class="five" aria-hidden="true">${'<i></i>'.repeat(5)}</div>
        <div class="tabs">${Object.entries(OPS).map(([k, o]) => `<button class="b tab op" data-op="${k}" style="--o:${o[2]}" aria-label="${o[1]}">${o[0]}</button>`).join('')}</div></header>
      <div class="board2"><div class="count"></div><div class="ask"><div class="eq"></div><div class="picks"></div></div></div>`;
    root.querySelector('.five').innerHTML = `<span>${PIC('twinkle')}</span>`.repeat(5);
    root.querySelector('.tabs').onclick = e => { const b = e.target.closest('[data-op]'); if (b) { SND.play('tap'); op = b.dataset.op; next(); } };
    root.querySelector('.picks').onclick = e => { const b = e.target.closest('[data-v]'); if (b) answer(b); };
    root.querySelector('.count').onpointerdown = e => { const t = e.target.closest('.it:not(.gone)'); if (t) tally(t); };
    root.querySelector('#mPics').onclick = () => { pics = !pics; try { localStorage.setItem('mathpics', pics ? 'on' : 'off'); } catch (_) {} SND.play('tap'); look(); next(); };
    root.querySelector('#mLev').onclick = () => { hard = !hard; try { localStorage.setItem('mathlevel', hard ? 'hard' : 'easy'); } catch (_) {} SND.play('tap'); look(); next(); };
    look(); Voice.button(root.querySelector('#mVoice'), read); score(); next();
  }
  // pictures on: count to find the answer. Pictures off: just the numbers, for older kids
  function look() {
    const b = root.querySelector('#mPics'); b.innerHTML = PIC(pics ? 'pics' : 'nopics'); b.setAttribute('aria-label', pics ? 'Pictures on' : 'Pictures off');
    const v = root.querySelector('#mLev'); v.textContent = hard ? 'Hard' : 'Easy'; v.classList.toggle('hard', hard); v.setAttribute('aria-label', hard ? 'Level: hard' : 'Level: easy');
    root.querySelector('.board2').classList.toggle('plain', !pics);
  }
  function close() { timers.forEach(clearTimeout); timers = []; busy = false; Voice.hush(); }
  const N = n => Voice.num('num-', n), sum = () => [...N(q.a), 'math-' + { add: 'plus', sub: 'minus', mul: 'times', div: 'divided' }[op], ...N(q.b)];
  const read = () => Voice.say(`${q.a} ${OPS[op][1]} ${q.b}`, false, sum());
  const score = () => root.querySelectorAll('.five span').forEach((x, i) => x.classList.toggle('lit', i < stars));

  function next() {
    View.fresh(root);
    timers.forEach(clearTimeout); timers = []; busy = false; if (stars >= 5) { stars = 0; score(); }
    let k; do { q = make(); k = op + q.a + ',' + q.b; } while (k === prev); prev = k;
    let t; do t = THINGS[rnd(0, THINGS.length - 1)]; while (t === thing); thing = t;
    root.querySelectorAll('.op').forEach(b => b.classList.toggle('on', b.dataset.op === op));
    root.style.setProperty('--o', OPS[op][2]);
    root.querySelector('.eq').innerHTML = `<b>${q.a}</b><i>${OPS[op][0]}</i><b>${q.b}</b><i>=</i><b class="box">?</b>`;
    root.querySelector('.picks').innerHTML = choices().map(v => `<button class="pk" data-v="${v}">${v}</button>`).join('');
    draw(); read();
  }
  // pictures: two groups to join, some to take away, equal groups, or sharing onto plates
  function draw() {
    if (!pics) { root.querySelector('.count').innerHTML = ''; return; }
    const C = root.querySelector('.count'), { a, b, n } = q;
    const groups = op === 'add' ? [a, b] : op === 'sub' ? [a] : op === 'mul' ? Array(a).fill(b) : Array(b).fill(n);
    const big = Math.max(...groups), W = C.clientWidth - 20, H = C.clientHeight - 16, gap = op === 'add' ? 70 : 14;
    let S = 0, cols = 1; // biggest pictures that fit
    const tall = View.tall(), up = tall && op === 'add'; // upright: adding stacks its two groups
    for (let k = 1; k <= big; k++) { const w = groups.map(x => Math.min(k, x)), h = groups.map(x => Math.ceil(x / k)), sum = v => v.reduce((x, y) => x + y, 0), sz = up ? Math.min((W - 34) / Math.max(...w), (H - gap - 96) / sum(h), 130) : Math.min((W - gap * (groups.length - 1) - 34 * groups.length) / sum(w), (H - 26) / Math.ceil(big / k), Math.max(96, tall ? 130 : H * .42)); if (sz > S || (sz === S && k <= 5)) { S = sz; cols = k; } }
    C.className = 'count k-' + op; C.style.gap = gap + 'px'; C.style.setProperty('--s', Math.floor(S) + 'px');
    C.innerHTML = groups.map((x, i) => (op === 'add' && i ? '<em>+</em>' : '') + `<div class="grp" style="grid-template-columns:repeat(${Math.min(cols, x)},var(--s))">${Array.from({ length: x }, (_, j) => `<div class="it${op === 'sub' && j >= a - b ? ' gone' : ''}" style="animation-delay:${(j + i * 2) * .05}s">${PIC(thing)}<u></u></div>`).join('')}</div>`).join('');
  }
  // touching the pictures counts them out loud
  function tally(t) {
    if (t.dataset.c) return; const inside = op === 'div' ? t.parentNode : root.querySelector('.count');
    const k = inside.querySelectorAll('[data-c]').length + 1; t.dataset.c = k; t.querySelector('u').textContent = k; SND.count(k); Voice.say(String(k), false, N(k));
  }
  function answer(b) {
    if (busy || b.classList.contains('no')) return;
    if (+b.dataset.v !== q.n) { b.classList.add('no'); SND.play('nope'); return; } // just fades; try another
    busy = true; b.classList.add('yes'); root.querySelector('.box').textContent = q.n; root.querySelector('.eq').classList.add('ok');
    setTimeout(() => root.querySelector('.eq') && root.querySelector('.eq').classList.remove('ok'), 1500);
    root.querySelector('.count').classList.add('dance');
    const full = [...sum(), 'math-is', ...N(q.n)]; stars++; score(); Voice.say(`${q.a} ${OPS[op][1]} ${q.b} equals ${q.n}`, false, full);
    if (stars >= 5) { SND.play('big'); App.confetti(); later(() => { stars = 0; score(); }, 2600); } else SND.play('yay');
    later(next, Math.max(stars >= 5 ? 3400 : 2600, Voice.length(full) + 300));
  }
  return { open, close, resize: () => { if (root && q && !busy) draw(); }, _make: (o, p, h) => { const old = [op, pics, hard]; [op, pics, hard] = [o, p, h]; const r = make(); [op, pics, hard] = old; return r; }, _state: () => ({ op, q, stars, pics, hard, busy }) };
})();
