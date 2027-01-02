// Trace the alphabet: big letter, then little letter, A to Z.
const Letters = (() => {
  // Each letter is a list of strokes in handwriting order.
  // The writing lines are at 0 (top), 50 (dashed middle) and 100 (bottom). Strokes are ROAD wide, so their middles stop at 5.8, 55.8 and 94.2:
  // that keeps the whole letter inside the lines. Only the tails of g, j, p, q and y hang below, down to 142.
  const ROAD = 10;
  const UP = {
    A: ['M40 5.8 L5 94.2', 'M40 5.8 L75 94.2', 'M19 60.6 H61'], B: ['M10 5.8 V94.2', 'M10 5.8 H34 C66 5.8 66 48.2 34 48.2 H10', 'M10 48.2 H38 C74 48.2 74 94.2 38 94.2 H10'], C: ['M74 22.5 C58 -3.1 6 -3.1 6 50 C6 103.1 58 103.1 74 77.5'], D: ['M10 5.8 V94.2', 'M10 5.8 H28 C90 7.6 90 92.4 28 94.2 H10'],
    E: ['M12 5.8 V94.2', 'M12 5.8 H62', 'M12 50 H54', 'M12 94.2 H62'], F: ['M12 5.8 V94.2', 'M12 5.8 H62', 'M12 50 H54'], G: ['M74 22.5 C58 -3.1 6 -3.1 6 50 C6 106.7 76 108.5 76 57.3 H46'], H: ['M10 5.8 V94.2', 'M66 5.8 V94.2', 'M10 50 H66'],
    I: ['M40 5.8 V94.2', 'M18 5.8 H62', 'M18 94.2 H62'], J: ['M52 5.8 V65.7 C52 102.8 10 102.8 8 71', 'M30 5.8 H74'], K: ['M12 5.8 V94.2', 'M64 5.8 L12 53.5', 'M30 37.6 L66 94.2'], L: ['M14 5.8 V94.2 H64'],
    M: ['M8 5.8 V94.2', 'M8 5.8 L42 69.4 L76 5.8', 'M76 5.8 V94.2'], N: ['M10 5.8 V94.2', 'M10 5.8 L66 94.2', 'M66 5.8 V94.2'], O: ['M42 5.8 C-10 5.8 -10 94.2 42 94.2 C94 94.2 94 5.8 42 5.8'], P: ['M10 5.8 V94.2', 'M10 5.8 H36 C74 5.8 74 53.5 36 53.5 H10'],
    Q: ['M42 5.8 C-10 5.8 -10 94.2 42 94.2 C94 94.2 94 5.8 42 5.8', 'M52 69.4 L78 94.2'], R: ['M10 5.8 V94.2', 'M10 5.8 H36 C74 5.8 74 53.5 36 53.5 H10', 'M34 53.5 L66 94.2'], S: ['M66 21.7 C54 -1.1 8 0.6 10 27 C12 53.4 70 44.6 70 71 C70 101 14 101 6 76.3'], T: ['M40 5.8 V94.2', 'M6 5.8 H74'],
    U: ['M10 5.8 V60.5 C10 105.4 68 105.4 68 60.5 V5.8'], V: ['M6 5.8 L40 94.2 L74 5.8'], W: ['M2 5.8 L24 94.2 L46 19.9 L68 94.2 L90 5.8'], X: ['M8 5.8 L68 94.2', 'M68 5.8 L8 94.2'],
    Y: ['M6 5.8 L38 50', 'M70 5.8 L38 50 V94.2'], Z: ['M8 5.8 H66 L8 94.2 H68'],
  };
  const LOW = {
    a: ['M50.5 75 C50.5 49.4 8.7 49.4 8.7 75 C8.7 100.6 50.5 100.6 50.5 75', 'M50.5 55.8 V94.2'], b: ['M10.4 5.8 V94.2', 'M10.4 75 C10.4 49.4 52.2 49.4 52.2 75 C52.2 100.6 10.4 100.6 10.4 75'], c: ['M48.7 66 C38.3 49.4 7 53.5 7 75 C7 96.5 38.3 100.6 48.7 84'],
    d: ['M50.5 75 C50.5 49.4 8.7 49.4 8.7 75 C8.7 100.6 50.5 100.6 50.5 75', 'M50.5 5.8 V94.2'], e: ['M8.7 74.5 H50.5 C50.5 49.6 8.7 49.6 8.7 74.5 C8.7 98 40 99.3 49.6 84.5'], f: ['M45.2 18.8 C38.3 -2.9 22.6 3.6 22.6 31.9 V94.2', 'M7 55.8 H40'],
    g: ['M50.5 75 C50.5 49.4 8.7 49.4 8.7 75 C8.7 100.6 50.5 100.6 50.5 75', 'M50.5 55.8 V111.2 C50.5 145.2 17.4 147.3 9.6 126.1'], h: ['M10.4 5.8 V94.2', 'M10.4 74.8 C12.2 49.9 47 49.9 47 72.1 V94.2'], i: ['M26.1 55.8 V94.2', 'M26.1 26.5 h1'],
    j: ['M34.8 55.8 V111.2 C34.8 143.1 12.2 145.2 5.2 126.1', 'M34.8 26.5 h1'], k: ['M10.4 5.8 V94.2', 'M43.5 55.8 L10.4 77.1', 'M22.6 69.3 L47 94.2'], l: ['M26.1 5.8 V94.2'],
    m: ['M7 55.8 V94.2', 'M7 71.8 C8.7 50.7 34.8 50.7 34.8 70.4 V94.2', 'M34.8 71.8 C36.5 50.7 62.6 50.7 62.6 70.4 V94.2'], n: ['M10.4 55.8 V94.2', 'M10.4 74.8 C12.2 49.9 47 49.9 47 72.1 V94.2'], o: ['M29.6 55.8 C0 55.8 0 94.2 29.6 94.2 C59.2 94.2 59.2 55.8 29.6 55.8'],
    p: ['M10.4 55.8 V142', 'M10.4 75 C10.4 49.4 52.2 49.4 52.2 75 C52.2 100.6 10.4 100.6 10.4 75'], q: ['M50.5 75 C50.5 49.4 8.7 49.4 8.7 75 C8.7 100.6 50.5 100.6 50.5 75', 'M50.5 55.8 V142 L60 132.4'], r: ['M12.2 55.8 V94.2', 'M12.2 72.9 C13.9 57.5 31.3 50.6 43.5 60.1'],
    s: ['M45.2 63.3 C38.3 52.3 10.4 53.7 10.4 65.4 C10.4 77.1 47 73 47 84 C47 97.8 13.9 96.4 7 86.8'], t: ['M26.1 18.8 V81.4 C26.1 98.4 40 96.3 46.1 88.5', 'M8.7 55.8 H43.5'], u: ['M10.4 55.8 V77.1 C10.4 99.9 47 99.9 47 77.1 V55.8', 'M47 55.8 V94.2'],
    v: ['M7 55.8 L27.8 94.2 L48.7 55.8'], w: ['M3.5 55.8 L19.1 94.2 L34.8 61.5 L50.5 94.2 L66.1 55.8'], x: ['M8.7 55.8 L47 94.2', 'M47 55.8 L8.7 94.2'],
    y: ['M8.7 55.8 L29.6 94.2', 'M50.5 55.8 L13.9 142'], z: ['M8.7 55.8 H47 L8.7 94.2 H48.7'],
  };
  const ABC = [...'ABCDEFGHIJKLMNOPQRSTUVWXYZ'];
  const WORD = 'apple:apple ball:ball cat:cat duck:duck egg:egg fish:fish guitar:guitar house:home ice_cream:icecream jam:jam kite:kite lamb:lamb moon:sleep nest:nest octopus:octopus pig:pig queen:queen robot:robot sun:joy tree:tree umbrella:umbrella van:van watermelon:watermelon xylophone:xylo yarn:yarn zebra:zebra'.split(' ').map(x => x.replace('_', ' ').split(':'));
  const NAME = 'ay bee see dee ee eff gee aitch eye jay kay el em en oh pee cue are ess tee you vee double-you ex why zee'.split(' ');
  const INK = ['#ff5d4a', '#f58a1f', '#36a43c', '#1d8fba', '#6d5bd6', '#e3548f'];
  const LOWER = 136; // upright: how far down the small letter sits under the capital
  let root, at = 0, up = false, busy = false, timers = [], done = new Set();
  const later = (fn, ms) => timers.push(setTimeout(fn, ms));
  const T = Tracer(finish);

  const name = () => Voice.say(NAME[at], false, ['letter-' + ABC[at].toLowerCase()]);
  function open(el) {
    root = el; at = 0; done.clear(); // every visit starts fresh at A
    try { localStorage.removeItem('abc'); } catch (_) {}
    root.innerHTML = `<header class="bar"><button class="b home" data-go="home" aria-label="Home">${ICON('home')}</button><span class="sp"></span><button class="b" id="lVoice"></button></header>
      <div class="desk"><button class="b" id="lPrev" aria-label="Letter before">${PIC('prev')}</button><div class="paper"></div><button class="b" id="lNext" aria-label="Next letter">${PIC('next')}</button></div>
      <div class="chips">${ABC.map((a, i) => `<button class="chip" data-i="${i}">${a}</button>`).join('')}</div>`;
    const q = x => root.querySelector(x);
    q('#lPrev').onclick = () => { SND.play('tap'); go(at + 25); }; q('#lNext').onclick = () => { SND.play('tap'); go(at + 1); };
    q('.chips').onclick = e => { const b = e.target.closest('[data-i]'); if (b) { SND.play('tap'); go(+b.dataset.i); } };
    Voice.button(q('#lVoice'), name);
    T.open(q('.paper')); go(at);
  }
  function close() { stop(); T.close(); Voice.hush(); }
  function stop() { timers.forEach(clearTimeout); timers = []; busy = false; }

  function go(i) {
    stop(); at = i % 26; up = View.tall();
    T.show([UP[ABC[at]], LOW[ABC[at].toLowerCase()]], INK[at % INK.length], () => up ? { w: 170, h: 300, at: [[85, 0], [85, LOWER]], lines: [0, LOWER], road: ROAD } : { w: 300, h: 164, at: [[88, 0], [222, 0]], lines: [0], road: ROAD });
    T.chips(root, at, done); name();
  }
  // after a finished letter: go to the next one not traced yet (from Z it looks back to A); after all 26, start over
  function onward() {
    if (done.size === 26) { done.clear(); return go(0); }
    let i = at; do i = (i + 1) % 26; while (done.has(i)); go(i);
  }
  function finish() {
    busy = true; done.add(at); T.chips(root, at, done);
    later(() => { const [w, n] = WORD[at]; T.win(`<div>${PIC(n)}<b><em>${w[0]}</em>${w.slice(1)}</b></div>`, onward); Voice.say(`${NAME[at]} is for ${w}`, false, ['word-' + ABC[at].toLowerCase()]); if (done.size === 26) App.confetti(); }, 700);
    later(onward, 4600);
  }
  function resize() { if (root && root.offsetParent !== null && up !== View.tall()) { if (busy) onward(); else go(at); } }
  return { open, close, resize, NAME, UP, LOW, _state: () => ({ at, busy, done: [...done], ...T._state() }) };
})();
