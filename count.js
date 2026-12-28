// Count by 1s, 2s, 3s... up to 10s, all the way to 100 (or as close as it gets: 3s stop at 99).
// Every count fills in the next group on a board of 100 squares and puts the number on the last one, so kids see it grow and see the patterns.
const Counting = (() => {
  const THING = [, 'penguin', 'duck', 'cookie', 'butterfly', 'strawberry', 'turtle', 'balloon', 'spider', 'flower', 'apple'];
  const NAME = COUNT_NAMES, MODES = ['Tap to count', 'Pick what comes next', 'Write the numbers'], last = () => Math.floor(100 / step);
  let root, step = 1, mode = 0, k = 0, busy = false, misses = 0, up = false, hold = 0, writing = false, timers = [], done = new Set();
  const $ = s => root.querySelector(s), later = (fn, ms) => timers.push(setTimeout(fn, ms)), mix = a => a.map(x => [Math.random(), x]).sort((x, y) => x[0] - y[0]).map(x => x[1]);
  const T = Tracer(() => { busy = true; later(() => { add(); if (k < last()) later(ask, 1100); }, 350); });
  const tidy = h => { const d = document.createElement('div'); d.innerHTML = h; return new XMLSerializer().serializeToString(d.firstChild); };
  const art = {}; // each picture is turned into one image, so a hundred of them stay quick
  const pic = n => art[n] || (art[n] = `url("data:image/svg+xml,${encodeURIComponent(tidy(PIC(n)))}")`);
  const word = (t, size) => `<svg viewBox="0 0 100 100" aria-hidden="true"><text x="50" y="${50 + size * .36}" font-family="ui-rounded,'SF Pro Rounded',Nunito,'Trebuchet MS',sans-serif" font-weight="900" font-size="${size}" text-anchor="middle" fill="#2a1f3d">${t}</text></svg>`;

  const total = () => Voice.say(String(k * step), false, Voice.num('count-num-', k * step)), intro = () => Voice.say(`Count by ${NAME[step - 1]}!`, false, ['count-by-' + NAME[step - 1]]);
  const wait = ms => Math.max(ms, Voice.length(Voice.num('count-num-', k * step)) + 80); // let the number be said before moving on
  function open(el) {
    root = el; step = 1; mode = 0; done.clear();
    root.innerHTML = `<header class="bar"><button class="b home" data-go="home" aria-label="Home">${ICON('home')}</button><button class="b" id="cVoice"></button>
        <div class="tabs">${[word('+', 96), word('?', 84), PIC('pencil')].map((a, i) => `<button class="b tab" data-m="${i}" aria-label="${MODES[i]}">${a}</button>`).join('')}</div></header>
      <div class="board2 heap"><div class="stack"></div><div class="side"><p class="sum" aria-live="polite"></p><div class="ctl"></div></div></div>
      <div class="chips">${NAME.map((_, i) => `<button class="chip" data-i="${i}" aria-label="Count by ${NAME[i]}">${i + 1}s</button>`).join('')}</div>`;
    $('.tabs').onclick = e => { const b = e.target.closest('[data-m]'); if (b) { SND.play('tap'); mode = +b.dataset.m; start(); } };
    $('.chips').onclick = e => { const b = e.target.closest('[data-i]'); if (b) { SND.play('tap'); step = +b.dataset.i + 1; start(); } };
    $('.ctl').onclick = e => {
      const b = e.target.closest('button'); if (!b) return;
      if (b.dataset.do === 'again') { SND.play('tap'); return start(); }
      if (b.dataset.do === 'next') { SND.play('tap'); let s = step; do s = s % 10 + 1; while (done.has(s) && done.size < 10); if (done.size === 10) done.clear(); step = s; return start(); }
      if (busy) return;
      if (b.dataset.do === 'add' && !e.detail) return add(); // keyboards; fingers are handled below
      if (b.dataset.n) answer(b);
    };
    // one tap is one count; holding the button down keeps counting
    $('.ctl').addEventListener('pointerdown', e => { if (!e.target.closest('[data-do=add]') || busy) return; e.preventDefault(); letGo(); add(); hold = setTimeout(function more() { if (busy || document.hidden) return; add(); hold = setTimeout(more, wait(850)); }, wait(850)); });
    ['pointerup', 'pointercancel', 'pointerleave'].forEach(n => $('.ctl').addEventListener(n, letGo)); $('.ctl').oncontextmenu = e => e.preventDefault();
    Voice.button($('#cVoice'), () => k ? total() : intro()); start();
  }
  const letGo = () => clearTimeout(hold);
  function close() { stop(); Voice.hush(); }
  function stop() { letGo(); timers.forEach(clearTimeout); timers = []; busy = false; if (writing) { T.close(); writing = false; } }

  function start() {
    stop(); k = 0; up = View.tall(); View.fresh(root);
    root.querySelectorAll('.tab').forEach((b, i) => b.classList.toggle('on', i === mode)); T.chips(root, step - 1, new Set([...done].map(x => x - 1)));
    $('.heap').className = 'board2 heap m' + mode; $('.stack').classList.remove('party'); $('.stack').style.setProperty('--pic', pic(THING[step]));
    $('.stack').innerHTML = `<div class="hundred">${'<i></i>'.repeat(100)}</div>`;
    intro();
    if (mode === 1) group(); // one group to start from
    ask();
  }
  // fill in the next group; its last square gets the number
  function group() {
    const S = $('.hundred').children, from = k * step; k++; root.querySelectorAll('.hundred .new').forEach(x => x.classList.remove('new'));
    for (let i = 0; i < step; i++) { const c = S[from + i], end = i === step - 1; c.className = (k % 2 ? 'odd' : 'even') + ' new' + (end ? ' end' : ''); c.style.animationDelay = i * .03 + 's'; if (end) c.textContent = k * step; }
  }
  const sum = got => { $('.sum').innerHTML = `<span>${(got ? k - 1 : k) * step}</span> <em class="${(got ? k : k + 1) % 2 ? 'odd' : 'even'}">+ ${step}</em> = <span>${got ? k * step : '?'}</span>`; };
  function add() {
    group(); sum(true); SND.count(k); total(); if (k * step >= 50 && (k - 1) * step < 50) later(() => SND.play('yay'), 250); if (k === last()) win();
  }
  // the next turn: a button to tap, three numbers to pick from, or a number to write
  function ask() {
    busy = false; misses = 0; const C = $('.ctl'), n = (k + 1) * step; sum(false);
    if (mode === 0) C.innerHTML = `<button class="b plus" data-do="add" aria-label="Add ${step} more">+${step}</button>`;
    if (mode === 1) { const near = mix([...new Set([n - 1, n + 1, n + step, n - step, n + 2, n + 10])].filter(x => x > 0 && x !== n && x !== k * step)).slice(0, 2); C.innerHTML = `<div class="opts">${mix([n, ...near]).map(x => `<button class="opt" data-n="${x}">${x}</button>`).join('')}</div>`; }
    if (mode === 2) {
      if (!writing) { C.innerHTML = '<div class="paper"></div>'; T.open($('.ctl .paper')); writing = true; }
      T.show([...String(n)].map(d => Numbers.DIGIT[d]), ['#1d8fba', '#e3548f'][k % 2], w => Numbers.layout(w, true));
    }
  }
  function answer(b) {
    if (+b.dataset.n !== (k + 1) * step) {
      b.classList.add('no'); SND.play('nope'); if (++misses > 1) $(`[data-n="${(k + 1) * step}"]`).classList.add('hint'); return;
    }
    busy = true; b.classList.add('yes'); add(); if (k < last()) later(ask, 1000);
  }
  function win() {
    busy = true; letGo(); done.add(step); T.chips(root, step - 1, new Set([...done].map(x => x - 1)));
    later(() => {
      if (writing) { T.close(); writing = false; } SND.play('big'); App.confetti(); Voice.say(`You counted by ${NAME[step - 1]}!`, false, ['count-did-' + NAME[step - 1]]); $('.stack').classList.add('party');
      $('.ctl').innerHTML = `<div class="fin"><button class="b big" data-do="again" aria-label="Count again">${ICON('undo')}</button><button class="b big go" data-do="next" aria-label="Count by the next number">${PIC('next')}</button></div>`;
    }, wait(1100));
  }
  function resize() { if (root && root.offsetParent !== null && up !== View.tall()) { up = View.tall(); if (writing && !busy) ask(); } }
  return { open, close, resize, _state: () => ({ step, mode, k, busy, writing, done: [...done], ...T._state() }) };
})();
