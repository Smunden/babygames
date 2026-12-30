// Matching: a pile of things, and exactly two of them go together. Tap both. No counting and no reading.
const Match = (() => {
  const { c, e, p, l, r, eye } = D, K = '#2a1f3d', f = (col, x = '') => `fill="${col}" ${x}`, any = n => Math.random() * n | 0, one = a => a[any(a.length)];
  const mix = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = any(i + 1); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const KINDS = ['color', 'shape', 'letter', 'number'], LEVELS = ['Easy', 'Medium', 'Hard'];
  const MANY = [4, 8, 12];                 // how many things are in the pile at each level (easy grows to 5)
  const WAIT = [8, 20, 40], TRIES = [2, 3, 4]; // the pair wiggles after this many quiet seconds, or this many misses
  let root, kind = 0, level = 0, stars = 0, items = [], first = null, busy = false, misses = 0, prev = '', timers = [], idle = 0;
  try { level = Math.min(2, +localStorage.getItem('matchlevel') || 0); } catch (_) {}
  const later = (fn, ms) => timers.push(setTimeout(fn, ms)), $ = s => root.querySelector(s);
  const svg = s => `<svg viewBox="-6 -6 112 112" aria-hidden="true"><g stroke="${K}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" fill="#fff">${s}</g></svg>`;

  // ---- colors ----
  const COLORS = { red: '#f0352b', orange: '#ff8f1f', yellow: '#ffd21f', green: '#3fb656', blue: '#2f86f0', purple: '#8f55dd', pink: '#ff9bd2', brown: '#8a5530' };
  const CLEAR = ['red', 'yellow', 'green', 'blue', 'purple', 'pink']; // easy: no two that look alike
  const SHADES = [['#c4e2ff', '#7fbaf8', '#3a86e6', '#1d4f9e'], ['#cdeeb9', '#8fd06f', '#47a03f', '#1f6329'], ['#ffd0e4', '#ff97c4', '#e8508f', '#a32360'], ['#ffdcae', '#ffb056', '#ec7c17', '#a34f0c'], ['#ddccff', '#b394f2', '#8152d6', '#4c2a95'], ['#bdeee8', '#6fd0c6', '#24a094', '#0f625b']];
  // everyday things that can be any color; the only other colors in them are white and dark
  const THINGS = [
    k => l('M50 72 Q58 82 50 88 T52 99') + p('M50 4 Q82 4 82 36 Q80 60 50 70 Q20 60 18 36 Q18 4 50 4Z', f(k)) + p('M43 76 L50 67 L57 76Z', f(k)) + l('M30 30 Q32 18 42 15', 'stroke="#fff"'),
    k => p('M24 66 L28 20 Q50 10 72 20 L76 66Z', f(k)) + p('M25 54 L75 54 L76 66 H24Z', f('#fff')) + e(50, 70, 46, 13, 0, f(k)),
    k => p('M70 50 L96 28 Q90 50 96 72Z', f(k)) + p('M4 50 Q22 20 50 20 Q72 24 82 50 Q72 76 50 80 Q22 80 4 50Z', f(k)) + eye(26, 44, 6) + l('M48 34 Q58 50 48 66'),
    k => p('M4 70 V54 Q6 46 18 45 L30 26 Q33 22 40 22 H62 Q68 22 72 27 L84 45 Q96 47 96 58 V70Z', f(k)) + p('M30 45 L38 31 H48 V45Z M55 45 V31 H63 L73 45Z', f('#fff')) + c(27, 72, 12, f('#fff')) + c(73, 72, 12, f('#fff')),
    k => p('M48 48 Q30 4 10 16 Q-2 34 16 50 Q6 70 22 84 Q38 88 48 58Z M52 48 Q70 4 90 16 Q102 34 84 50 Q94 70 78 84 Q62 88 52 58Z', f(k)) + l('M47 28 Q42 12 34 10 M53 28 Q58 12 66 10', 'stroke-width="4"') + e(50, 54, 6, 28, 0, f(K)),
    k => p('M34 6 H70 V52 Q72 62 82 68 Q96 78 86 90 Q76 98 58 90 L40 80 Q32 74 33 62Z', f(k)) + p('M31 6 H73 V22 H31Z', f('#fff')),
    k => p('M70 38 H82 Q96 40 94 56 Q92 72 72 72', 'fill="none" stroke-width="15"') + p('M70 38 H82 Q96 40 94 56 Q92 72 72 72', `fill="none" stroke="${k}" stroke-width="6"`) + p('M14 18 H74 V76 Q74 90 60 90 H28 Q14 90 14 76Z', f(k)) + l('M26 32 V60', 'stroke="#fff"'),
    k => `<g transform="rotate(35 50 50)">${p('M36 24 L45 4 H55 L64 24Z', f(k)) + r(33, 24, 34, 74, 5, 0, f(k)) + r(33, 38, 34, 42, 0, 0, f('#fff'))}</g>`,
    k => [0, 72, 144, 216, 288].map(a => { const t = (a - 90) * Math.PI / 180; return c(+(50 + 25 * Math.cos(t)).toFixed(1), +(50 + 25 * Math.sin(t)).toFixed(1), 19, f(k)); }).join('') + c(50, 50, 14, f('#fff')),
    k => l('M50 14 V80 Q50 94 38 92 Q30 90 32 82', 'stroke-width="6"') + p('M6 54 Q8 14 50 12 Q92 14 94 54 Q83 42 72 54 Q61 42 50 54 Q39 42 28 54 Q17 42 6 54Z', f(k)),
  ];

  // ---- shapes ----
  const star = 'M50 5 L63 36 L97 39 L71 61 L79 94 L50 76 L21 94 L29 61 L3 39 L37 36Z';
  const SHAPES = {
    circle: 'M50 8 A42 42 0 1 1 49.9 8Z', square: 'M12 12 H88 V88 H12Z', triangle: 'M50 8 L95 88 H5Z', star, heart: 'M50 91 C8 62 0 42 6 27 C14 6 40 8 50 30 C60 8 86 6 94 27 C100 42 92 62 50 91Z',
    diamond: 'M50 3 L84 50 L50 97 L16 50Z', moon: 'M64 6 Q18 10 16 52 Q20 94 66 95 Q88 94 94 78 Q58 80 50 50 Q46 22 64 6Z', oval: 'M50 26 C112 26 112 74 50 74 C-12 74 -12 26 50 26Z',
    plus: 'M36 8 H64 V36 H92 V64 H64 V92 H36 V64 H8 V36 H36Z', arrow: 'M4 36 H50 V12 L96 50 L50 88 V64 H4Z', cloud: 'M24 78 Q2 78 6 58 Q8 44 24 46 Q26 22 48 22 Q66 22 72 38 Q94 38 94 58 Q94 78 76 78Z', drop: 'M50 4 Q86 48 84 64 Q80 95 50 95 Q20 95 16 64 Q14 48 50 4Z',
  };
  // hard shapes: silly monsters that are almost, but not quite, twins
  const PARTS = { body: 4, top: 4, eyes: 3, mouth: 3, col: 2 };
  function monster(m) {
    const k = ['#7ed08f', '#b394f2'][m.col], ew = { 1: [[50, 12]], 2: [[37, 8.5], [63, 8.5]], 3: [[29, 7], [50, 7], [71, 7]] }[m.eyes + 1];
    return [p('M28 28 L18 2 L44 20Z M72 28 L82 2 L56 20Z', f('#fff3dc')), l('M36 26 L28 8 M64 26 L72 8') + c(27, 7, 6, f('#ffd23f')) + c(73, 7, 6, f('#ffd23f')), c(24, 22, 14, f(k)) + c(76, 22, 14, f(k)), p('M34 26 L36 2 L46 14 L52 -1 L57 14 L68 3 L66 26Z', f('#ff8a5c'))][m.top]
      + p(['M50 16 A40 40 0 1 1 49.9 16Z', 'M28 18 H72 Q86 18 86 32 V80 Q86 94 72 94 H28 Q14 94 14 80 V32 Q14 18 28 18Z', 'M12 94 Q8 18 50 18 Q92 18 88 94 Q78 82 69 94 Q60 82 50 94 Q40 82 31 94 Q22 82 12 94Z', 'M50 16 Q70 16 94 84 Q94 94 82 94 H18 Q6 94 6 84 Q30 16 50 16Z'][m.body], f(k))
      + ew.map(([x, R]) => c(x, 47, R, f('#fff', 'stroke-width="4"')) + c(x, 48, R * .45, f(K, 'stroke="none"'))).join('')
      + [l('M34 68 Q50 84 66 68'), p('M33 67 H67 Q66 82 50 82 Q34 82 33 67Z', f('#fff')) + l('M44 67 V81 M56 67 V81', 'stroke-width="3.5"'), e(50, 74, 8, 9, 0, f(K))][m.mouth];
  }

  // ---- letters and numbers ----
  const tileArt = (t, col) => r(4, 4, 92, 92, 22, 0, f(col)) + `<text x="50" y="${t.length > 1 ? 69 : /[gjpqy]/.test(t) ? 66 : 74}" font-family="ui-rounded,'SF Pro Rounded',Nunito,'Trebuchet MS',sans-serif" font-weight="800" font-size="${t.length > 1 ? 54 : 68}" text-anchor="middle" fill="${K}" stroke="none">${t}</text>`;
  const PAPER = ['#ffe27a', '#bfe4ff', '#ffc9de', '#c9f0c0', '#ddccff'];
  const FAR = ['A', 'BRP', 'CG', 'EF', 'H', 'KX', 'MW', 'OQD', 'S', 'T', 'Z', 'L', 'JU', 'YV']; // letters that look alike share a group; easy uses one from each
  const PAIRS = 'ABDEGHNQRFTMYJ', SOLO = 'ABDEGHNQRFTMYJPKUW';                                  // hard: capital with its small letter

  // Each maker gives the pile: every thing has a key, and only the pair shares one. say: what the voice calls it.
  const MAKE = {
    color(n) {
      const T = mix(THINGS);
      if (level === 2) { const S = mix(SHADES).slice(0, 3).flat(), t = T.find(x => x !== THINGS[7]); return twin(mix(S).slice(0, n - 1).map(k => ({ key: k, art: () => t(k) }))); }
      const list = twin(mix(level ? Object.keys(COLORS) : CLEAR).slice(0, n - 1).map(k => ({ key: k, say: k, clip: ['match-' + k] })));
      return list.map((x, i) => ({ ...x, art: () => T[level ? i % T.length : 0](COLORS[x.key]) }));
    },
    shape(n) {
      if (level === 2) {
        const base = {}, seen = new Map(); for (const k in PARTS) base[k] = any(PARTS[k]);
        while (seen.size < n - 1) { const m = { ...base }; for (let i = any(2); i >= 0; i--) { const k = one(Object.keys(PARTS)); m[k] = any(PARTS[k]); } seen.set(Object.values(m).join(''), m); }
        return twin([...seen].map(([key, m]) => ({ key, art: () => monster(m) })));
      }
      const names = Object.keys(SHAPES), cols = mix(Object.values(COLORS)), col = COLORS[one(CLEAR)];
      return twin(mix(level ? names : names.slice(0, 7)).slice(0, n - 1).map(k => ({ key: k, say: k, clip: ['match-' + k] }))).map((x, i) => ({ ...x, art: () => p(SHAPES[x.key], f(level ? cols[i % cols.length] : col)) })); // easy: all one color. medium: every color different
    },
    letter(n) {
      const col = one(PAPER), say = a => Letters.NAME[a.charCodeAt(0) - 65];
      if (level === 2) { const a = one([...PAIRS]), rest = mix([...SOLO].filter(x => x !== a)).slice(0, n - 2); return [[a, a], [a, a.toLowerCase()], ...rest.map(x => [x, any(3) ? x.toLowerCase() : x])].map(([k, t]) => ({ key: k, win: say(k), won: ['match-letter-' + k.toLowerCase()], art: () => tileArt(t, col) })); }
      const L = level ? mix([...'ABCDEFGHIJKLMNOPQRSTUVWXYZ']) : mix(FAR).map(g => one([...g]));
      return twin(L.slice(0, n - 1).map(k => ({ key: k, say: say(k), clip: ['match-letter-' + k.toLowerCase()], art: () => tileArt(k, col) })));
    },
    number(n) {
      const col = one(PAPER); let L = mix([...(level ? '0123456789' : '01234578')]);
      if (level === 2) { const d = mix([...'123456789']).slice(0, 4); L = mix(d.flatMap(a => d.map(b => a + b))); } // the same four digits, swapped around
      return twin(L.slice(0, n - 1).map(k => ({ key: k, say: k, clip: Voice.num('match-num-', k), art: () => tileArt(k, col) })));
    },
  };
  const twin = list => [...list, { ...list[any(list.length)] }]; // copy one of them, so exactly two match

  function open(el) {
    root = el; stars = 0;
    root.innerHTML = `<header class="bar"><button class="b home" data-go="home" aria-label="Home">${ICON('home')}</button><button class="b" id="xVoice"></button><button class="b lev" id="xLev"></button><div class="five" aria-hidden="true">${`<span>${PIC('twinkle')}</span>`.repeat(5)}</div>
        <div class="tabs">${KINDS.map((k, i) => `<button class="b tab" data-k="${i}" aria-label="Match by ${k}">${svg(TAB[k])}</button>`).join('')}</div></header><div class="board2 pile"></div>`;
    $('.tabs').onclick = ev => { const b = ev.target.closest('[data-k]'); if (b) { SND.play('tap'); kind = +b.dataset.k; next(); } };
    $('#xLev').onclick = () => { SND.play('tap'); level = (level + 1) % 3; try { localStorage.setItem('matchlevel', level); } catch (_) {} next(); };
    $('.pile').addEventListener('pointerdown', ev => { const b = ev.target.closest('.mt'); if (b) { ev.preventDefault(); tap(+b.dataset.i); } });
    $('.pile').onclick = ev => { const b = ev.target.closest('.mt'); if (b && !ev.detail) tap(+b.dataset.i); }; // keyboards
    Voice.button($('#xVoice'), () => {}); score(); next();
  }
  const TAB = {
    color: c(34, 34, 25, f(COLORS.red)) + c(68, 40, 25, f(COLORS.yellow)) + c(46, 68, 25, f(COLORS.blue)),
    shape: p('M34 4 L64 54 H4Z', f('#ffd23f')) + c(70, 34, 22, f('#7fbaf8')) + r(30, 52, 42, 42, 5, 0, f('#ff97c4')),
    letter: `<text x="50" y="84" font-family="ui-rounded,'SF Pro Rounded',Nunito,'Trebuchet MS',sans-serif" font-weight="900" font-size="98" text-anchor="middle" fill="${K}" stroke="none">A</text>`,
    number: `<text x="50" y="84" font-family="ui-rounded,'SF Pro Rounded',Nunito,'Trebuchet MS',sans-serif" font-weight="900" font-size="98" text-anchor="middle" fill="${K}" stroke="none">3</text>`,
  };
  function close() { timers.forEach(clearTimeout); timers = []; clearTimeout(idle); busy = false; items = []; Voice.hush(); }
  const score = () => root.querySelectorAll('.five span').forEach((x, i) => x.classList.toggle('lit', i < stars));

  function next() {
    timers.forEach(clearTimeout); timers = []; busy = false; first = null; misses = 0; if (stars >= 5) { stars = 0; score(); }
    root.querySelectorAll('.tab').forEach((b, i) => b.classList.toggle('on', i === kind));
    const v = $('#xLev'); v.textContent = LEVELS[level]; v.className = 'b lev d' + level; v.setAttribute('aria-label', 'Level: ' + LEVELS[level]);
    const n = MANY[level] + (level === 0 && stars >= 2 ? 1 : 0); let list, key;
    do { list = MAKE[KINDS[kind]](n); key = pairKey(list); } while (key === prev); prev = key;
    items = mix(list).map(x => ({ ...x, jx: Math.random() * 2 - 1, jy: Math.random() * 2 - 1, turn: Math.random() * 18 - 9 }));
    View.fresh(root); $('.pile').innerHTML = items.map((x, i) => `<button class="mt" data-i="${i}" aria-label="${x.say || 'Thing ' + (i + 1)}" style="--r:${x.turn}deg"><span class="fall" style="animation-delay:${i * .035}s">${svg(x.art())}</span></button>`).join('');
    items.forEach((x, i) => x.el = $(`[data-i="${i}"].mt`)); lay(); nudge();
  }
  const pairKey = list => { const s = new Set(); for (const x of list) { if (s.has(x.key)) return x.key; s.add(x.key); } };
  // spread the pile over the board: as big as will fit, a little crooked, never overlapping
  function lay() {
    const B = $('.pile'), W = B.clientWidth, H = B.clientHeight, n = items.length; let best = 0, C = 1;
    for (let k = 1; k <= n; k++) { const s = Math.min(W / k, H / Math.ceil(n / k)); if (s > best + .5) { best = s; C = k; } }
    const rows = Math.ceil(n / C), cw = W / C, ch = H / rows, S = Math.min(best * .8, 210);
    items.forEach((x, i) => {
      const y = i / C | 0, inRow = y === rows - 1 ? n - C * y : C, room = (a, s) => Math.max(0, (a - s * 1.14) / 2) * .8;
      x.x = W / 2 + (i % C - (inRow - 1) / 2) * cw + x.jx * Math.min(room(cw, S), S * .3); x.y = (y + .5) * ch + x.jy * Math.min(room(ch, S), S * .3); x.s = S;
      Object.assign(x.el.style, { width: S + 'px', height: S + 'px', left: x.x - S / 2 + 'px', top: x.y - S / 2 + 'px' });
    });
  }
  // stuck? after a while the two that match give a little wiggle
  function nudge() { clearTimeout(idle); idle = setTimeout(hint, WAIT[level] * 1000); }
  function hint() { if (!busy) items.filter(x => x.key === prev).forEach(x => x.el.classList.add('psst')); }

  function tap(i) {
    if (busy) return; const x = items[i]; nudge();
    if (first === x) { first = null; x.el.classList.remove('on'); SND.play('tap'); return; }
    x.el.classList.add('on');
    if (!first) { first = x; SND.play('bubble'); if (x.say) Voice.say(x.say, false, x.clip); return; }
    const a = first; first = null;
    if (a.key !== x.key) { // no match: both shake their heads and sit back down
      busy = true; misses++; SND.play('nope'); [a, x].forEach(q => q.el.classList.add('no2'));
      return later(() => { busy = false; [a, x].forEach(q => q.el.classList.remove('on', 'no2')); if (misses >= TRIES[level]) hint(); }, 480);
    }
    busy = true; clearTimeout(idle); stars++; score();
    const B = $('.pile'), W = B.clientWidth, H = B.clientHeight, k = Math.min(1.5, W * .4 / x.s, H * .8 / x.s), side = a.x <= x.x ? [a, x] : [x, a];
    items.forEach(q => q.el.classList.remove('psst')); items.filter(q => q !== a && q !== x).forEach(q => q.el.classList.add('away'));
    side.forEach((q, j) => { q.el.classList.add('pair'); q.el.style.transform = `translate(${W / 2 + (j ? 1 : -1) * x.s * k * .56 - q.x}px,${H / 2 - q.y}px) scale(${k})`; });
    const clips = [...(x.clip || x.won || []), 'match-yes'];
    Voice.say((x.say || x.win ? (x.say || x.win) + '! ' : '') + 'They match!', false, clips);
    if (stars >= 5) { SND.play('big'); App.confetti(); } else SND.play('yay');
    later(next, Math.max(stars >= 5 ? 3400 : 2200, Voice.length(clips) + 300));
  }
  return { open, close, resize: () => { if (root && items.length && !busy) lay(); }, monster, shape: (k, col) => p(SHAPES[k], f(col)), _state: () => ({ kind, level, stars, prev, items, busy, misses }), _make: (k, l, n) => { const o = level; level = l; const x = MAKE[KINDS[k]](n); level = o; return x; } };
})();
