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
    T.show([UP[ABC[at]], LOW[ABC[at].toLowerCase()]], INK[at % INK.length], () => up ? { w: 170, h: 312, at: [[85, 0], [85, LOWER]], lines: [0, LOWER] } : { w: 300, h: 176, at: [[88, 0], [222, 0]], lines: [0] });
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
