// Trace numbers to 20 and draw shapes. Works just like the letters game.
const Numbers = (() => {
  // strokes in handwriting order. The writing lines are at 0 and 100, and strokes are 15 wide, so their middles stop at 8.3 and 91.7:
  // that keeps the whole number inside the lines
  const DIGIT = [
    ['M34 8.3 C-2 8.3 -2 91.7 34 91.7 C70 91.7 70 8.3 34 8.3'], ['M30 8.3 V91.7'], ['M8 28 C10 1.2 60 1.2 58 31.4 C56 51.5 24 69.9 6 91.7 H62'],
    ['M9 20 C22 1.8 58 5.1 57 28.2 C56 44.8 40 48.1 26 48.1 C44 48.1 62 53.1 62 69.6 C62 96.1 18 99.4 5 76.2'], ['M12 8.3 V56.7 H64', 'M48 8.3 V91.7'], ['M14 8.3 V44.9 C34 31.6 62 41.6 62 64.9 C62 96.5 16 99.8 5 76.5', 'M14 8.3 H58'],
    ['M52 8.3 C22 20 6 43.3 6 66.7 C6 100 62 100 62 66.7 C62 38.3 16 38.3 7 63.3'], ['M6 8.3 H60 L24 91.7'], ['M56 23 C48 2.9 10 2.9 10 26.3 C10 48.1 60 46.5 60 71.6 C60 98.4 6 98.4 6 71.6 C6 46.5 56 48.1 56 23'],
    ['M58 31.5 C58 0.6 6 0.6 6 31.5 C6 61.6 56 61.6 58 31.5 V91.7'],
  ];
  const SHAPE = {
    circle: 'M50 0 C-16 0 -16 100 50 100 C116 100 116 0 50 0', square: 'M0 0 V100 H100 V0 H0', triangle: 'M54 0 L0 100 H108 L54 0', rectangle: 'M0 14 V86 H140 V14 H0',
    oval: 'M70 14 C-22 14 -22 86 70 86 C162 86 162 14 70 14', diamond: 'M38 0 L0 50 L38 100 L76 50 L38 0', star: 'M54 0 L21 100 L107 38 H1 L87 100 L54 0', heart: 'M52 26 C40 -8 0 -4 0 30 C0 60 36 80 52 100 C68 80 104 60 104 30 C104 -4 64 -8 52 26',
  };
  const INK = ['#ff5d4a', '#f58a1f', '#36a43c', '#1d8fba', '#6d5bd6', '#e3548f'], SETS = ['Numbers to 20', 'Shapes'];
  const LIST = [[...Array(20).keys()].map(i => i + 1), TRACE_SHAPES];
  let root, set = 0, at = 0, up = false, busy = false, timers = [], done = new Set();
  const later = (fn, ms) => timers.push(setTimeout(fn, ms)), $ = s => root.querySelector(s), T = Tracer(finish), item = () => LIST[set][at], say = () => Voice.say(String(item()), false, set === 1 ? ['trace-' + item()] : Voice.num('trace-num-', item()));
  const mini = (k, w = 9) => `<svg viewBox="-12 -12 ${{ rectangle: 164, oval: 164 }[k] || 128} 124" aria-hidden="true"><path d="${SHAPE[k]}" fill="none" stroke="#2a1f3d" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"/></svg>`;
  const word = (t, size) => `<svg viewBox="0 0 100 100" aria-hidden="true"><text x="50" y="${50 + size * .36}" font-family="ui-rounded,'SF Pro Rounded',Nunito,'Trebuchet MS',sans-serif" font-weight="900" font-size="${size}" text-anchor="middle" fill="#2a1f3d">${t}</text></svg>`;

  function open(el) {
    root = el; set = at = 0; done.clear();
    root.innerHTML = `<header class="bar"><button class="b home" data-go="home" aria-label="Home">${ICON('home')}</button><button class="b" id="nVoice"></button>
        <div class="tabs">${[word('123', 56), `<svg viewBox="0 0 100 100" aria-hidden="true"><g stroke="#2a1f3d" stroke-width="6" stroke-linejoin="round"><path d="M32 4 L60 52 H4Z" fill="#ffd23f"/><circle cx="70" cy="36" r="22" fill="#7fbaf8"/><rect x="30" y="54" width="40" height="40" rx="4" fill="#ff97c4"/></g></svg>`].map((a, i) => `<button class="b tab" data-set="${i}" aria-label="${SETS[i]}">${a}</button>`).join('')}</div></header>
      <div class="desk"><button class="b" id="lPrev" aria-label="Go back one">${PIC('prev')}</button><div class="paper"></div><button class="b" id="lNext" aria-label="Go to the next one">${PIC('next')}</button></div><div class="chips"></div>`;
    $('.tabs').onclick = e => { const b = e.target.closest('[data-set]'); if (b) { SND.play('tap'); pick(+b.dataset.set); } };
    $('#lPrev').onclick = () => { SND.play('tap'); go(at + LIST[set].length - 1); }; $('#lNext').onclick = () => { SND.play('tap'); go(at + 1); };
    $('.chips').onclick = e => { const b = e.target.closest('[data-i]'); if (b) { SND.play('tap'); go(+b.dataset.i); } };
    Voice.button($('#nVoice'), say); T.open($('.paper')); pick(0);
  }
  function pick(n) {
    set = n; done.clear(); root.querySelectorAll('.tab').forEach((b, i) => b.classList.toggle('on', i === set));
    $('.chips').innerHTML = LIST[set].map((x, i) => `<button class="chip" data-i="${i}" aria-label="${x}">${set === 1 ? mini(x, 14) : x}</button>`).join(''); go(0);
  }
  function close() { stop(); T.close(); Voice.hush(); }
  function stop() { timers.forEach(clearTimeout); timers = []; busy = false; }

  // digits sit side by side; the paper is only as wide as it needs to be, so they are as big as they can be
  function layout(widths, narrow) {
    const all = widths.map(w => Math.max(w, 12)), sum = all.reduce((a, b) => a + b, 0) + 30 * (all.length - 1), w = Math.max(narrow ? 150 : 300, sum + 56); let left = (w - sum) / 2;
    return { w, h: 122, at: all.map(v => { const c = left + v / 2; left += v + 30; return [c, 0]; }), lines: [0], road: 15 };
  }
  function go(i) {
    stop(); at = i % LIST[set].length; up = View.tall(); const x = item();
    T.show(set === 1 ? [[SHAPE[x]]] : [...String(x)].map(d => DIGIT[d]), INK[at % INK.length], widths => ({ ...layout(widths, up), ...(set === 1 ? { lines: [], road: 17 } : {}) }));
    T.chips(root, at, done); say();
  }
  function onward() {
    const n = LIST[set].length; if (done.size === n) { done.clear(); return go(0); }
    let i = at; do i = (i + 1) % n; while (done.has(i)); go(i);
  }
  const dots = (n, col, wait = 0) => `<span class="ten">${Array.from({ length: n }, (_, i) => `<i style="background:${col};animation-delay:${(wait + i * .04).toFixed(2)}s"></i>`).join('')}</span>`;
  function finish() {
    busy = true; done.add(at); T.chips(root, at, done); const x = item(), all = done.size === LIST[set].length;
    later(() => {
      if (set === 1) { T.win(`<div class="face">${face(x)}<b>${x}</b></div>`, onward); Voice.say(`You drew ${x === 'oval' ? 'an' : 'a'} ${x}!`, false, ['trace-drew-' + x]); }
      if (set === 0) { T.win(`<div class="tens few"><b>${x}</b><div>${x > 10 ? dots(10, '#7fbaf8') + dots(x - 10, '#ff97c4', .4) : dots(x, '#7fbaf8')}</div></div>`, onward); say(); }
      if (all) App.confetti();
    }, 700);
    later(onward, 3300);
  }
  // the finished shape, colored in, with a smile
  function face(k) {
    const w = { circle: 100, square: 100, triangle: 108, rectangle: 140, oval: 140, diamond: 76, star: 108, heart: 104 }[k], x = w / 2, y = { triangle: 64, star: 52, heart: 40 }[k] || 46, d = k === 'star' ? 'M54 0 L66.4 38 H107 L74.4 61.7 L87 100 L54 76.4 L21 100 L33.6 61.7 L1 38 H41.6Z' : SHAPE[k];
    return `<svg viewBox="-6 -6 ${w + 12} 112" aria-hidden="true"><g stroke="#2a1f3d" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"><path d="${d}" fill="${['#7fbaf8', '#ffb056', '#8fd06f', '#ff97c4', '#b394f2', '#6fd0c6', '#ffd23f', '#ff5d7a'][at]}"/><path d="M${x - 9} ${y + 11} Q${x} ${y + 21} ${x + 9} ${y + 11}" fill="none" stroke-width="4"/><g fill="#2a1f3d" stroke="none"><circle cx="${x - 11}" cy="${y}" r="4.5"/><circle cx="${x + 11}" cy="${y}" r="4.5"/></g></g></svg>`;
  }
  function resize() { if (root && root.offsetParent !== null && up !== View.tall()) { if (busy) onward(); else go(at); } }
  return { open, close, resize, DIGIT, layout, _state: () => ({ set, at, busy, item: item(), done: [...done], ...T._state() }) };
})();
