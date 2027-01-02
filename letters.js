// Trace the alphabet: big letter, then little letter, A to Z.
const Letters = (() => {
  // Each letter is a list of strokes in handwriting order.
  // The writing lines are at 0 (top), 50 (dashed middle) and 100 (bottom). Strokes are ROAD wide, so their middles stop at 6.8, 56.8 and 93.2:
  // that keeps the whole letter inside the lines. Only the tails of g, j, p, q and y hang below, down to 142.
  const ROAD = 12, NEAR = [21, 18]; // NEAR: how far a finger may wander from the middle of a stroke, for the capital and the small letter
  const UP = {
    A: ['M40 6.8 L5 93.2', 'M40 6.8 L75 93.2', 'M19 60.4 H61'], B: ['M10 6.8 V93.2', 'M10 6.8 H34 C66 6.8 66 48.3 34 48.3 H10', 'M10 48.3 H38 C74 48.3 74 93.2 38 93.2 H10'], C: ['M74 23.1 C58 -1.9 6 -1.9 6 50 C6 101.9 58 101.9 74 76.9'], D: ['M10 6.8 V93.2', 'M10 6.8 H28 C90 8.5 90 91.5 28 93.2 H10'],
    E: ['M12 6.8 V93.2', 'M12 6.8 H62', 'M12 50 H54', 'M12 93.2 H62'], F: ['M12 6.8 V93.2', 'M12 6.8 H62', 'M12 50 H54'], G: ['M74 23.1 C58 -1.9 6 -1.9 6 50 C6 105.4 76 107.2 76 57.1 H46'], H: ['M10 6.8 V93.2', 'M66 6.8 V93.2', 'M10 50 H66'],
    I: ['M40 6.8 V93.2', 'M18 6.8 H62', 'M18 93.2 H62'], J: ['M52 6.8 V65.4 C52 101.6 10 101.6 8 70.5', 'M30 6.8 H74'], K: ['M12 6.8 V93.2', 'M64 6.8 L12 53.5', 'M30 37.9 L66 93.2'], L: ['M14 6.8 V93.2 H64'],
    M: ['M8 6.8 V93.2', 'M8 6.8 L42 69 L76 6.8', 'M76 6.8 V93.2'], N: ['M10 6.8 V93.2', 'M10 6.8 L66 93.2', 'M66 6.8 V93.2'], O: ['M42 6.8 C-10 6.8 -10 93.2 42 93.2 C94 93.2 94 6.8 42 6.8'], P: ['M10 6.8 V93.2', 'M10 6.8 H36 C74 6.8 74 53.5 36 53.5 H10'],
    Q: ['M42 6.8 C-10 6.8 -10 93.2 42 93.2 C94 93.2 94 6.8 42 6.8', 'M52 69 L78 93.2'], R: ['M10 6.8 V93.2', 'M10 6.8 H36 C74 6.8 74 53.5 36 53.5 H10', 'M34 53.5 L66 93.2'], S: ['M66 22.4 C54 0 8 1.7 10 27.5 C12 53.4 70 44.8 70 70.6 C70 99.8 14 99.8 6 75.7'], T: ['M40 6.8 V93.2', 'M6 6.8 H74'],
    U: ['M10 6.8 V60.2 C10 104.2 68 104.2 68 60.2 V6.8'], V: ['M6 6.8 L40 93.2 L74 6.8'], W: ['M2 6.8 L24 93.2 L46 20.6 L68 93.2 L90 6.8'], X: ['M8 6.8 L68 93.2', 'M68 6.8 L8 93.2'],
    Y: ['M6 6.8 L38 50', 'M70 6.8 L38 50 V93.2'], Z: ['M8 6.8 H66 L8 93.2 H68'],
  };
  const LOW = {
    a: ['M50.5 75 C50.5 50.7 8.7 50.7 8.7 75 C8.7 99.3 50.5 99.3 50.5 75', 'M50.5 56.8 V93.2'], b: ['M10.4 6.8 V93.2', 'M10.4 75 C10.4 50.7 52.2 50.7 52.2 75 C52.2 99.3 10.4 99.3 10.4 75'], c: ['M48.7 66.5 C38.3 50.7 7 54.7 7 75 C7 95.3 38.3 99.3 48.7 83.5'],
    d: ['M50.5 75 C50.5 50.7 8.7 50.7 8.7 75 C8.7 99.3 50.5 99.3 50.5 75', 'M50.5 6.8 V93.2'], e: ['M8.7 74.5 H50.5 C50.5 50.9 8.7 50.9 8.7 74.5 C8.7 96.8 40 98.1 49.6 84.1'], f: ['M45.2 19.8 C38.3 -1.9 22.6 4.6 22.6 32.9 V93.2', 'M7 56.8 H40'],
    g: ['M50.5 75 C50.5 50.7 8.7 50.7 8.7 75 C8.7 99.3 50.5 99.3 50.5 75', 'M50.5 56.8 V110.6 C50.5 145.3 17.4 147.4 9.6 125.7'], h: ['M10.4 6.8 V93.2', 'M10.4 74.8 C12.2 51.2 47 51.2 47 72.2 V93.2'], i: ['M26.1 56.8 V93.2', 'M26.1 27.5 h1'],
    j: ['M34.8 56.8 V110.6 C34.8 143.1 12.2 145.3 5.2 125.7', 'M34.8 27.5 h1'], k: ['M10.4 6.8 V93.2', 'M43.5 56.8 L10.4 77', 'M22.6 69.6 L47 93.2'], l: ['M26.1 6.8 V93.2'],
    m: ['M7 56.8 V93.2', 'M7 71.9 C8.7 52 34.8 52 34.8 70.6 V93.2', 'M34.8 71.9 C36.5 52 62.6 52 62.6 70.6 V93.2'], n: ['M10.4 56.8 V93.2', 'M10.4 74.8 C12.2 51.2 47 51.2 47 72.2 V93.2'], o: ['M29.6 56.8 C0 56.8 0 93.2 29.6 93.2 C59.2 93.2 59.2 56.8 29.6 56.8'],
    p: ['M10.4 56.8 V142', 'M10.4 75 C10.4 50.7 52.2 50.7 52.2 75 C52.2 99.3 10.4 99.3 10.4 75'], q: ['M50.5 75 C50.5 50.7 8.7 50.7 8.7 75 C8.7 99.3 50.5 99.3 50.5 75', 'M50.5 56.8 V142 L60 132.2'], r: ['M12.2 56.8 V93.2', 'M12.2 73.4 C13.9 58.5 31.3 51.6 43.5 61'],
    s: ['M45.2 64 C38.3 53.5 10.4 54.8 10.4 65.9 C10.4 77 47 73.1 47 83.6 C47 96.6 13.9 95.3 7 86.2'], t: ['M26.1 19.8 V81.1 C26.1 97.5 40 95.4 46.1 87.8', 'M8.7 56.8 H43.5'], u: ['M10.4 56.8 V77 C10.4 98.6 47 98.6 47 77 V56.8', 'M47 56.8 V93.2'],
    v: ['M7 56.8 L27.8 93.2 L48.7 56.8'], w: ['M3.5 56.8 L19.1 93.2 L34.8 62.2 L50.5 93.2 L66.1 56.8'], x: ['M8.7 56.8 L47 93.2', 'M47 56.8 L8.7 93.2'],
    y: ['M8.7 56.8 L29.6 93.2', 'M50.5 56.8 L13.9 142'], z: ['M8.7 56.8 H47 L8.7 93.2 H48.7'],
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
    T.show([UP[ABC[at]], LOW[ABC[at].toLowerCase()]], INK[at % INK.length], () => up ? { w: 170, h: 300, at: [[85, 0], [85, LOWER]], lines: [0, LOWER], road: ROAD, near: NEAR } : { w: 300, h: 164, at: [[88, 0], [222, 0]], lines: [0], road: ROAD, near: NEAR });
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
