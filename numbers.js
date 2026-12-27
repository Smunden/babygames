// Trace numbers to 20, write by tens, and draw shapes. Works just like the letters game.
const Numbers = (() => {
  // strokes in handwriting order: 0 is the top line, 50 the dashed middle, 100 the bottom line
  const DIGIT = [
    ['M34 0 C-2 0 -2 100 34 100 C70 100 70 0 34 0'], ['M30 0 V100'], ['M8 24 C10 -8 60 -8 58 28 C56 52 24 74 6 100 H62'], ['M9 14 C22 -8 58 -4 57 24 C56 44 40 48 26 48 C44 48 62 54 62 74 C62 106 18 110 5 82'],
    ['M12 0 V58 H64', 'M48 0 V100'], ['M14 0 V44 C34 28 62 40 62 68 C62 106 16 110 5 82', 'M14 0 H58'], ['M52 0 C22 14 6 42 6 70 C6 110 62 110 62 70 C62 36 16 36 7 66'], ['M6 0 H60 L24 100'],
    ['M56 18 C48 -6 10 -6 10 22 C10 48 60 46 60 76 C60 108 6 108 6 76 C6 46 56 48 56 18'], ['M58 28 C58 -9 6 -9 6 28 C6 64 56 64 58 28 V100'],
  ];
  const SHAPE = {
    circle: 'M50 0 C-16 0 -16 100 50 100 C116 100 116 0 50 0', square: 'M0 0 V100 H100 V0 H0', triangle: 'M54 0 L0 100 H108 L54 0', rectangle: 'M0 14 V86 H140 V14 H0',
    oval: 'M70 14 C-22 14 -22 86 70 86 C162 86 162 14 70 14', diamond: 'M38 0 L0 50 L38 100 L76 50 L38 0', star: 'M54 0 L21 100 L107 38 H1 L87 100 L54 0', heart: 'M52 26 C40 -8 0 -4 0 30 C0 60 36 80 52 100 C68 80 104 60 104 30 C104 -4 64 -8 52 26',
  };
  const INK = ['#ff5d4a', '#f58a1f', '#36a43c', '#1d8fba', '#6d5bd6', '#e3548f'], SETS = ['Numbers to 20', 'Count by tens', 'Shapes'];
  const LIST = [[...Array(20).keys()].map(i => i + 1), [10, 20, 30, 40, 50, 60, 70, 80, 90, 100], TRACE_SHAPES];
  let root, set = 0, at = 0, up = false, busy = false, timers = [], done = new Set();
  const later = (fn, ms) => timers.push(setTimeout(fn, ms)), $ = s => root.querySelector(s), T = Tracer(finish), item = () => LIST[set][at], say = () => Voice.say(String(item()));
  const mini = (k, w = 9) => `<svg viewBox="-12 -12 ${{ rectangle: 164, oval: 164 }[k] || 128} 124" aria-hidden="true"><path d="${SHAPE[k]}" fill="none" stroke="#2a1f3d" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"/></svg>`;
  const word = (t, size) => `<svg viewBox="0 0 100 100" aria-hidden="true"><text x="50" y="${50 + size * .36}" font-family="ui-rounded,'SF Pro Rounded',Nunito,'Trebuchet MS',sans-serif" font-weight="900" font-size="${size}" text-anchor="middle" fill="#2a1f3d">${t}</text></svg>`;

  function open(el) {
    root = el; set = at = 0; done.clear();
    root.innerHTML = `<header class="bar"><button class="b home" data-go="home" aria-label="Home">${ICON('home')}</button><button class="b" id="nVoice"></button>
        <div class="tabs">${[word('123', 56), word('10s', 56), `<svg viewBox="0 0 100 100" aria-hidden="true"><g stroke="#2a1f3d" stroke-width="6" stroke-linejoin="round"><path d="M32 4 L60 52 H4Z" fill="#ffd23f"/><circle cx="70" cy="36" r="22" fill="#7fbaf8"/><rect x="30" y="54" width="40" height="40" rx="4" fill="#ff97c4"/></g></svg>`].map((a, i) => `<button class="b tab" data-set="${i}" aria-label="${SETS[i]}">${a}</button>`).join('')}</div></header>
      <div class="desk"><button class="b" id="lPrev" aria-label="Go back one">${PIC('prev')}</button><div class="paper"></div><button class="b" id="lNext" aria-label="Go to the next one">${PIC('next')}</button></div><div class="chips"></div>`;
    $('.tabs').onclick = e => { const b = e.target.closest('[data-set]'); if (b) { SND.play('tap'); pick(+b.dataset.set); } };
    $('#lPrev').onclick = () => { SND.play('tap'); go(at + LIST[set].length - 1); }; $('#lNext').onclick = () => { SND.play('tap'); go(at + 1); };
    $('.chips').onclick = e => { const b = e.target.closest('[data-i]'); if (b) { SND.play('tap'); go(+b.dataset.i); } };
    Voice.button($('#nVoice'), say); T.open($('.paper')); pick(0);
  }
  function pick(n) {
    set = n; done.clear(); root.querySelectorAll('.tab').forEach((b, i) => b.classList.toggle('on', i === set));
    $('.chips').innerHTML = LIST[set].map((x, i) => `<button class="chip" data-i="${i}" aria-label="${x}">${set === 2 ? mini(x, 14) : x}</button>`).join(''); go(0);
  }
  function close() { stop(); T.close(); Voice.hush(); }
  function stop() { timers.forEach(clearTimeout); timers = []; busy = false; }

  function go(i) {
    stop(); at = i % LIST[set].length; up = View.tall(); const x = item();
    // digits sit side by side; the paper is only as wide as it needs to be, so they are as big as they can be
    T.show(set === 2 ? [[SHAPE[x]]] : [...String(x)].map(d => DIGIT[d]), INK[at % INK.length], widths => {
      const all = widths.map(w => Math.max(w, 12)), sum = all.reduce((a, b) => a + b, 0) + 30 * (all.length - 1), w = Math.max(up ? 150 : 300, sum + 56); let left = (w - sum) / 2;
      return { w, h: 136, at: all.map(v => { const c = left + v / 2; left += v + 30; return [c, 0]; }), lines: set === 2 ? [] : [0] };
    });
    T.chips(root, at, done); say();
  }
  function onward() {
    const n = LIST[set].length; if (done.size === n) { done.clear(); return go(0); }
    let i = at; do i = (i + 1) % n; while (done.has(i)); go(i);
  }
  const dots = (n, col, wait = 0) => `<span class="ten">${Array.from({ length: n }, (_, i) => `<i style="background:${col};animation-delay:${(wait + i * .04).toFixed(2)}s"></i>`).join('')}</span>`;
  function finish() {
    busy = true; done.add(at); T.chips(root, at, done); const x = item(), all = done.size === LIST[set].length; let stay = 3300;
    later(() => {
      if (set === 2) { T.win(`<div class="face">${face(x)}<b>${x}</b></div>`, onward); Voice.say(`You drew ${x === 'oval' ? 'an' : 'a'} ${x}!`); }
      if (set === 0) { T.win(`<div class="tens few"><b>${x}</b><div>${x > 10 ? dots(10, '#7fbaf8') + dots(x - 10, '#ff97c4', .4) : dots(x, '#7fbaf8')}</div></div>`, onward); Voice.say(String(x)); }
      if (set === 1) { // count up by tens, one row of ten at a time
        T.win(`<div class="tens"><b></b><div></div></div>`, onward);
        for (let k = 1; k <= x / 10; k++) later(() => { $('.tens b').textContent = k * 10; $('.tens div').insertAdjacentHTML('beforeend', dots(10, k % 2 ? '#7fbaf8' : '#ff97c4')); SND.count(Math.min(k, 10)); Voice.say(String(k * 10)); }, (k - 1) * 850);
      }
      if (all) App.confetti();
    }, 700);
    if (set === 1) stay = 2600 + x / 10 * 850;
    later(onward, stay);
  }
  // the finished shape, colored in, with a smile
  function face(k) {
    const w = { circle: 100, square: 100, triangle: 108, rectangle: 140, oval: 140, diamond: 76, star: 108, heart: 104 }[k], x = w / 2, y = { triangle: 64, star: 52, heart: 40 }[k] || 46, d = k === 'star' ? 'M54 0 L66.4 38 H107 L74.4 61.7 L87 100 L54 76.4 L21 100 L33.6 61.7 L1 38 H41.6Z' : SHAPE[k];
    return `<svg viewBox="-6 -6 ${w + 12} 112" aria-hidden="true"><g stroke="#2a1f3d" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"><path d="${d}" fill="${['#7fbaf8', '#ffb056', '#8fd06f', '#ff97c4', '#b394f2', '#6fd0c6', '#ffd23f', '#ff5d7a'][at]}"/><path d="M${x - 9} ${y + 11} Q${x} ${y + 21} ${x + 9} ${y + 11}" fill="none" stroke-width="4"/><g fill="#2a1f3d" stroke="none"><circle cx="${x - 11}" cy="${y}" r="4.5"/><circle cx="${x + 11}" cy="${y}" r="4.5"/></g></g></svg>`;
  }
  function resize() { if (root && root.offsetParent !== null && up !== View.tall()) { if (busy) onward(); else go(at); } }
  return { open, close, resize, DIGIT, _state: () => ({ set, at, busy, item: item(), done: [...done], ...T._state() }) };
})();
