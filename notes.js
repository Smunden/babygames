// Name that note: one octave of piano with a single C.
// Two ways to play: hear and see a letter and find it on the piano, or see a key light up and pick its letter.
// Six levels say which keys are in play, and a seventh, the final boss, has every key but swaps the two halves: F to E instead of C to B. Black keys have two names (C sharp is also D flat); a question uses either one.
// Inside each level the help fades by itself as a child gets better, and returns if they struggle:
//   stage 0: letters on the keys   stage 1: only the colored dots   stage 2: no dots, and every lit key is the same color
// Guessing doesn't pay: a note that needed the hint earns no star and comes back soon.
const Notes = (() => {
  const KEYS = [['C', 60], ['D', 62], ['E', 64], ['F', 65], ['G', 67], ['A', 69], ['B', 71]], BLACK = [61, 63, null, 66, 68, 70]; // the black key after each white one
  const COLOR = ['#ff5d4a', '#ff9f45', '#ffd23f', '#5ccb5f', '#2fb5c9', '#4a78e8', '#9a5fd6']; // same colors as the music room
  const SAY = { C: 'see', D: 'dee', E: 'ee', F: 'eff', G: 'jee', A: 'ay', B: 'bee' };
  const mix = a => a.map(x => [Math.random(), x]).sort((x, y) => x[0] - y[0]).map(x => x[1]);
  // every key's names by its number; a name is [letter, '' or sharp or flat]
  const NAMES = {}; KEYS.forEach(([l, n], i) => { NAMES[n] = [[l, '']]; if (BLACK[i]) NAMES[BLACK[i]] = [[l, 'sharp'], [KEYS[i + 1][0], 'flat']]; });
  const WHITE = KEYS.map(k => k[1]), DARK = BLACK.filter(Boolean), SIGN = { sharp: '♯', flat: '♭' };
  const show = ([l, s]) => l + (s ? `<sup>${SIGN[s]}</sup>` : ''), speak = ([l, s]) => l + (s ? ' ' + s : ''), anyName = n => NAMES[n][Math.random() * NAMES[n].length | 0];
  const LEVELS = [[60, 62, 64], [65, 67, 69, 71], WHITE, [60, 61, 62, 63, 64], [65, 66, 67, 68, 69, 70, 71], [60, 61, 62, 63, 64, 65, 66, 67, 68, 69, 70, 71]];
  const BOSS = LEVELS.push(LEVELS[5]) - 1;
  // keys keep the same number everywhere; on the boss level C to E sit above B, so they sound an octave higher
  const pitch = (n, l = level) => l === BOSS && n < 65 ? n + 12 : n, row = l => [...WHITE].sort((a, b) => pitch(a, l) - pitch(b, l)), sharpOf = n => DARK.includes(n + 1) ? n + 1 : 0;
  const ABOUT = ['C, D and E', 'F, G, A and B', 'All the white keys', 'C to E with black keys', 'F to B with black keys', 'All the keys', 'Final boss, all the keys from F to E'];
  // what is remembered on this device: the level, and for each level and way to play, [stage, perfect sets in a row at the last stage]
  let level = 0, how = {}, crown = false; try { const o = JSON.parse(localStorage.getItem('notes2')); if (o) { level = Math.min(BOSS, o.level | 0); how = o.how || {}; crown = !!o.crown; } else if (localStorage.getItem('notes') === 'hard') level = 5; } catch (_) {}
  const save = () => { try { localStorage.setItem('notes2', JSON.stringify({ level, how, crown })); } catch (_) {} };
  const at = () => how[level + '-' + mode] || (how[level + '-' + mode] = [level === BOSS ? 2 : 0, 0]), inPlay = n => LEVELS[level].includes(n);
  // a little picture of the piano with a level's keys colored in
  const mini = l => `<svg viewBox="0 0 148 98" aria-hidden="true"><g stroke="#2a1f3d" stroke-width="4">${row(l).map((n, i) => `<rect x="${4 + i * 20}" y="4" width="20" height="90" rx="4" fill="${LEVELS[l].includes(n) ? COLOR[WHITE.indexOf(n)] : '#fff'}"/>`).join('')}${row(l).map((n, i) => sharpOf(n) ? `<rect x="${18 + i * 20}" y="4" width="12" height="52" rx="3" fill="${LEVELS[l].includes(n + 1) ? '#ff6fae' : '#2a1f3d'}"/>` : '').join('')}</g></svg>`;
  let root, mode = 0, now = 60, name = ['C', ''], bag = [], stars = 0, misses = 0, busy = false, wait = 0, timers = [];
  let run = 0, slips = 0, stuck = 0; // since the last change of stage: notes earned, wrong tries, and notes that needed the hint
  const $ = s => root.querySelector(s), later = (fn, ms) => timers.push(setTimeout(fn, ms));
  const key = n => $(`.key[data-n="${n}"]`), play = n => SND.note('piano', pitch(n)), clips = () => { const own = 'note-' + speak(name).toLowerCase().replace(' ', '-'); return [name[1] || VOICES.at[own] ? own : 'letter-' + name[0].toLowerCase()]; }; // until the note game has its own letters, borrow the ones from tracing
  const tell = always => Voice.say(SAY[name[0]] + (name[1] ? ' ' + name[1] : ''), always === true, clips());

  function open(el) {
    root = el; stars = 0; fresh();
    root.innerHTML = `<header class="bar"><button class="b home" data-go="home" aria-label="Home">${ICON('home')}</button><button class="b" id="oVoice"></button><div class="five" aria-hidden="true">${`<span>${PIC('twinkle')}</span>`.repeat(5)}</div>
        <div class="tabs"><button class="b tab" data-m="0" aria-label="Find the note on the piano">${ICON('piano')}</button><button class="b tab abc" data-m="1" aria-label="Name the note">ABC</button></div></header>
      <div class="board2 notes"><div class="nq"><button class="b" id="oLevel"></button><div class="nw"></div><button class="b" id="oHear" aria-label="Hear it again">${PIC('speaker')}</button></div>
        <div class="np"><div class="keys"></div></div><div class="lvls" hidden></div></div>`;
    $('.tabs').onclick = e => { const b = e.target.closest('[data-m]'); if (b) { SND.play('tap'); mode = +b.dataset.m; fresh(); next(); } };
    $('#oLevel').onclick = () => { SND.play('tap'); choose(); };
    $('.lvls').onclick = e => { const b = e.target.closest('[data-lv]'); if (b) { SND.play('tap'); go(+b.dataset.lv); } };
    $('#oHear').onclick = () => { if (mode) play(now); else tell(true); };
    $('.nw').onclick = e => { const b = e.target.closest('[data-a]'); if (b) pick(b); else if (!mode) tell(true); };
    $('.np').onpointerdown = e => { const k = e.target.closest('.key'); if (k) { e.preventDefault(); press(k); } };
    Voice.button($('#oVoice'), () => { if (!mode && $('.lvls').hidden) tell(); }); keys(); score(); next();
  }
  // the seven white keys, then the black ones on top
  function keys() {
    const w = 100 / 7, R = row(level);
    $('.keys').innerHTML = R.map(n => { const i = WHITE.indexOf(n); return `<div class="key" data-i="${i}" data-n="${n}" style="--k:${COLOR[i]};width:${w}%"><b>${KEYS[i][0]}</b></div>`; }).join('')
      + R.map((n, i) => sharpOf(n) ? `<div class="key blk" data-n="${n + 1}" style="left:${(i + 1) * w - w * .3}%;width:${w * .6}%"><b>${NAMES[n + 1].map(show).join('<br>')}</b></div>` : '').join('');
  }
  function close() { timers.forEach(clearTimeout); timers = []; busy = false; Voice.hush(); }
  const score = () => root.querySelectorAll('.five span').forEach((x, i) => x.classList.toggle('lit', i < stars));
  const fresh = () => { bag = []; run = slips = stuck = 0; };
  const letters = on => $('.notes').classList.toggle('named', on);
  function go(l) { if (l !== level) { level = l; stars = 0; score(); fresh(); save(); keys(); } next(); }
  // the six levels as pictures, so there is nothing to read
  function choose() {
    close(); const L = $('.lvls'); L.className = 'lvls'; L.hidden = false;
    L.innerHTML = LEVELS.map((_, i) => `<button class="lvc${i === level ? ' on' : ''}${i === BOSS ? ' boss' : ''}${crown ? ' won3' : ''}" data-lv="${i}" aria-label="Level ${i + 1}: ${ABOUT[i]}"><b>${i === BOSS ? PIC('crown') : i + 1}</b>${mini(i)}</button>`).join('');
  }
  // beating the boss: the crown on its button turns gold for good
  function champion() {
    close(); at()[1] = 0; crown = true; save(); stars = 0; score(); const L = $('.lvls'); L.className = 'lvls more2 champ'; L.hidden = false;
    L.innerHTML = `<p class="line">You did it!</p><div class="ups">${PIC('twinkle')}${PIC('crown')}${PIC('twinkle')}</div><p class="line2">You know every note!</p><div class="opts"><button class="opt yes2" data-lv="${BOSS}">Play again</button></div>`;
    SND.play('big'); App.confetti(); later(() => Voice.say('You did it!', false, ['cheer-you-did-it']), 1100);
  }
  // two perfect sets with no help on the keys: offer the next level. "Not yet" is fine, and it asks again after two more
  function offer() {
    close(); at()[1] = 0; save(); stars = 0; score(); const L = $('.lvls'); L.className = 'lvls more2'; L.hidden = false;
    L.innerHTML = `<p class="line">Ready for more notes?</p><div class="upn">${mini(level)}<i>→</i>${mini(level + 1)}</div><div class="opts"><button class="opt yes2" data-lv="${level + 1}">Yes!</button><button class="opt" data-lv="${level}">Not yet</button></div>`;
    later(() => Voice.say('Ready for more notes?', false, ['note-more']), 350);
  }

  function next() {
    close(); misses = 0; if (stars >= 5) { stars = 0; score(); }
    $('.lvls').hidden = true; wait = 0; const stage = at()[0], N = $('.notes').classList, mine = LEVELS[level];
    // every note in the level comes up once, in a mixed-up order, before any comes back
    if (!bag.length) { bag = mix(mine); if (bag[0] === now) bag.push(bag.shift()); }
    now = bag.shift(); name = anyName(now); View.fresh(root);
    N.toggle('hard', level > 2); root.classList.toggle('bossy', level === BOSS); N.toggle('plain2', stage > 1); letters(stage === 0);
    $('#oLevel').innerHTML = mini(level); $('#oLevel').setAttribute('aria-label', `Level ${level + 1}: ${ABOUT[level]}. Tap to change`);
    root.querySelectorAll('.tab').forEach((b, i) => b.classList.toggle('on', i === mode));
    root.querySelectorAll('.key').forEach(k => { k.classList.remove('next', 'tell', 'hit', 'yes', 'oops'); k.classList.toggle('off', !inPlay(+k.dataset.n)); });
    if (mode) {
      // wrong choices are the closest keys in the level; the first stage has one fewer
      const near = mine.filter(n => n !== now).sort((a, b) => Math.abs(pitch(a) - pitch(now)) - Math.abs(pitch(b) - pitch(now))).slice(0, 5);
      const picks = [[now, name], ...mix(near).slice(0, stage ? 3 : 2).map(n => [n, anyName(n)])].sort((a, b) => speak(a[1]) < speak(b[1]) ? -1 : 1);
      $('.nw').innerHTML = `<div class="opts o${picks.length}">${picks.map(([n, w]) => `<button class="opt" data-a="${n}" aria-label="${speak(w)}">${show(w)}</button>`).join('')}</div>`;
      key(now).classList.add('next'); later(() => play(now), 350);
    } else { $('.nw').innerHTML = `<span class="big2" aria-label="${speak(name)}">${show(name)}</span>`; later(tell, 350); }
  }
  // every key can be played any time; in the first game it is also the answer (keys outside the level just play)
  function press(k) {
    const n = +k.dataset.n; play(n);
    k.classList.add('hit'); clearTimeout(k._t); k._t = setTimeout(() => k.classList.remove('hit'), 260);
    if (mode || busy || !inPlay(n)) return;
    if (Date.now() < wait) return; // a short pause after a miss, so tapping every key fast doesn't work
    if (n === now) return win();
    // a wrong key shows its own name, so a miss still teaches something
    k.classList.remove('oops'); void k.offsetWidth; k.classList.add('tell', 'oops'); later(() => k.classList.remove('tell', 'oops'), 1100);
    if (miss()) key(now).classList.add('next');
  }
  function pick(b) {
    if (busy || b.classList.contains('no') || Date.now() < wait) return;
    if (+b.dataset.a === now) { b.classList.remove('hint'); b.classList.add('yes'); tell(); return win(); }
    b.classList.add('no'); SND.play('nope'); if (miss()) $(`[data-a="${now}"]`).classList.add('hint');
  }
  // counts a wrong try. After the second one the letters come back and the answer lights up
  function miss() { slips++; wait = Date.now() + 700; if (++misses > 1) letters(true); return misses > 1; }
  function win() {
    busy = true; const earned = misses < 2, k = key(now), p = at(); let up = false; k.classList.remove('next'); k.classList.add('yes', 'tell');
    if (earned) { stars++; run++; score(); } else { stuck++; if (bag.length) bag.splice(Math.min(2, bag.length), 0, now); }
    if (stuck >= 3) { p[0] = Math.max(0, p[0] - 1); p[1] = 0; run = slips = stuck = 0; } // having a hard time: bring some help back
    else if (run >= 5) {
      if (p[0] < 2) { if (slips < 3) p[0]++; } else { p[1] = slips ? 0 : p[1] + 1; up = p[1] >= 2; }
      run = slips = stuck = 0;
    }
    save(); const full = earned && stars >= 5;
    if (earned) later(() => { if (full) { SND.play('big'); App.confetti(); } else SND.play('yay'); }, 550);
    later(up ? (level === BOSS ? champion : offer) : next, full ? 3600 : 2000);
  }
  return { open, close, _state: () => ({ mode, now: speak(name), n: now, level, stage: at()[0], perfect: at()[1], stars, misses, busy, crown }) };
})();
