// Name that note: one octave of piano with a single C.
// Two ways to play: hear and see a letter and find it on the piano, or see a key light up and pick its letter.
// The harder level adds the black keys. Each has two names (C sharp is also D flat); a question uses either one.
const Notes = (() => {
  const KEYS = [['C', 60], ['D', 62], ['E', 64], ['F', 65], ['G', 67], ['A', 69], ['B', 71]], BLACK = [61, 63, null, 66, 68, 70]; // the black key after each white one
  const COLOR = ['#ff5d4a', '#ff9f45', '#ffd23f', '#5ccb5f', '#2fb5c9', '#4a78e8', '#9a5fd6']; // same colors as the music room
  const SAY = { C: 'see', D: 'dee', E: 'ee', F: 'eff', G: 'jee', A: 'ay', B: 'bee' };
  const mix = a => a.map(x => [Math.random(), x]).sort((x, y) => x[0] - y[0]).map(x => x[1]);
  // every key's names by its number; a name is [letter, '' or sharp or flat]
  const NAMES = {}; KEYS.forEach(([l, n], i) => { NAMES[n] = [[l, '']]; if (BLACK[i]) NAMES[BLACK[i]] = [[l, 'sharp'], [KEYS[i + 1][0], 'flat']]; });
  const WHITE = KEYS.map(k => k[1]), DARK = BLACK.filter(Boolean), SIGN = { sharp: '♯', flat: '♭' };
  const show = ([l, s]) => l + (s ? `<sup>${SIGN[s]}</sup>` : ''), speak = ([l, s]) => l + (s ? ' ' + s : ''), anyName = n => NAMES[n][Math.random() * NAMES[n].length | 0];
  let hard = false; try { hard = localStorage.getItem('notes') === 'hard'; } catch (_) {}
  let root, mode = 0, now = 60, name = ['C', ''], bag = [], stars = 0, misses = 0, busy = false, names = false, timers = [];
  const $ = s => root.querySelector(s), later = (fn, ms) => timers.push(setTimeout(fn, ms));
  const key = n => $(`.key[data-n="${n}"]`), play = n => SND.note('piano', n), clips = () => { const own = 'note-' + speak(name).toLowerCase().replace(' ', '-'); return [name[1] || VOICES.at[own] ? own : 'letter-' + name[0].toLowerCase()]; }; // until the note game has its own letters, borrow the ones from tracing
  const tell = always => Voice.say(SAY[name[0]] + (name[1] ? ' ' + name[1] : ''), always === true, clips());

  function open(el) {
    root = el; stars = 0; bag = []; names = false;
    const w = 100 / 7;
    root.innerHTML = `<header class="bar"><button class="b home" data-go="home" aria-label="Home">${ICON('home')}</button><button class="b" id="oVoice"></button><div class="five" aria-hidden="true">${`<span>${PIC('twinkle')}</span>`.repeat(5)}</div>
        <div class="tabs"><button class="b tab" data-m="0" aria-label="Find the note on the piano">${ICON('piano')}</button><button class="b tab abc" data-m="1" aria-label="Name the note">ABC</button></div></header>
      <div class="board2 notes"><div class="nq"><button class="b" id="oPeek" aria-label="Show the letters on the keys">${PIC('peek')}</button><button class="b" id="oHard" aria-label="Harder: sharps and flats">♯♭</button><div class="nw"></div><button class="b" id="oHear" aria-label="Hear it again">${PIC('speaker')}</button></div>
        <div class="np"><div class="keys">${KEYS.map(([l, n], i) => `<div class="key" data-i="${i}" data-n="${n}" style="--k:${COLOR[i]};width:${w}%"><b>${l}</b></div>`).join('')}${BLACK.map((n, i) => n ? `<div class="key blk" data-n="${n}" style="left:${(i + 1) * w - w * .3}%;width:${w * .6}%"><b>${NAMES[n].map(show).join('<br>')}</b></div>` : '').join('')}</div></div></div>`;
    $('.tabs').onclick = e => { const b = e.target.closest('[data-m]'); if (b) { SND.play('tap'); mode = +b.dataset.m; next(); } };
    $('#oPeek').onclick = () => { SND.play('tap'); names = !names; peek(); };
    $('#oHard').onclick = () => { SND.play('tap'); hard = !hard; bag = []; try { localStorage.setItem('notes', hard ? 'hard' : 'easy'); } catch (_) {} next(); };
    $('#oHear').onclick = () => { if (mode) play(now); else tell(true); };
    $('.nw').onclick = e => { const b = e.target.closest('[data-a]'); if (b) pick(b); else if (!mode) tell(true); };
    $('.np').onpointerdown = e => { const k = e.target.closest('.key'); if (k) { e.preventDefault(); press(k); } };
    Voice.button($('#oVoice'), () => { if (!mode) tell(); }); peek(); score(); next();
  }
  function close() { timers.forEach(clearTimeout); timers = []; busy = false; Voice.hush(); }
  const score = () => root.querySelectorAll('.five span').forEach((x, i) => x.classList.toggle('lit', i < stars));
  const peek = () => { $('.notes').classList.toggle('named', names); $('#oPeek').classList.toggle('on', names); $('#oPeek').setAttribute('aria-pressed', names); };

  function next() {
    close(); misses = 0; if (stars >= 5) { stars = 0; score(); }
    // every note comes up once, in a mixed-up order, before any comes back
    // on the harder level that is all five black keys and three of the white ones
    if (!bag.length) { bag = mix(hard ? [...DARK, ...mix(WHITE).slice(0, 3)] : WHITE); if (bag[0] === now) bag.push(bag.shift()); }
    now = bag.shift(); name = anyName(now); View.fresh(root); $('.notes').classList.toggle('hard', hard); $('#oHard').classList.toggle('on', hard); $('#oHard').setAttribute('aria-pressed', hard);
    root.querySelectorAll('.tab').forEach((b, i) => b.classList.toggle('on', i === mode));
    root.querySelectorAll('.key').forEach(k => k.classList.remove('next', 'tell', 'hit', 'yes', 'oops'));
    if (mode) {
      // wrong choices: any letters on the easy level, and keys close by on the harder one
      const all = (hard ? [...WHITE, ...DARK] : WHITE).filter(n => n !== now), near = hard ? all.sort((a, b) => Math.abs(a - now) - Math.abs(b - now)).slice(0, 5) : all;
      const picks = [[now, name], ...mix(near).slice(0, 3).map(n => [n, anyName(n)])].sort((a, b) => speak(a[1]) < speak(b[1]) ? -1 : 1);
      $('.nw').innerHTML = `<div class="opts">${picks.map(([n, w]) => `<button class="opt" data-a="${n}" aria-label="${speak(w)}">${show(w)}</button>`).join('')}</div>`;
      key(now).classList.add('next'); later(() => play(now), 350);
    } else { $('.nw').innerHTML = `<span class="big2" aria-label="${speak(name)}">${show(name)}</span>`; later(tell, 350); }
  }
  // every key can be played any time; in the first game it is also the answer (black keys only count on the harder level)
  function press(k) {
    const n = +k.dataset.n; play(n);
    k.classList.add('hit'); clearTimeout(k._t); k._t = setTimeout(() => k.classList.remove('hit'), 260);
    if (mode || busy || (!hard && DARK.includes(n))) return;
    if (n === now) return win();
    // a wrong key shows its own name, so a miss still teaches something
    k.classList.remove('oops'); void k.offsetWidth; k.classList.add('tell', 'oops'); later(() => k.classList.remove('tell', 'oops'), 1100);
    if (++misses > 1) key(now).classList.add('next');
  }
  function pick(b) {
    if (busy || b.classList.contains('no')) return;
    if (+b.dataset.a === now) { b.classList.remove('hint'); b.classList.add('yes'); tell(); return win(); }
    b.classList.add('no'); SND.play('nope'); if (++misses > 1) $(`[data-a="${now}"]`).classList.add('hint');
  }
  function win() {
    busy = true; stars++; score(); const k = key(now); k.classList.remove('next'); k.classList.add('yes', 'tell');
    later(() => { if (stars >= 5) { SND.play('big'); App.confetti(); } else SND.play('yay'); }, 550); later(next, stars >= 5 ? 3600 : 2000);
  }
  return { open, close, _state: () => ({ mode, now: speak(name), n: now, hard, stars, misses, busy, names }) };
})();
