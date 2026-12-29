// Name that note: one octave of piano with a single C.
// Two ways to play: hear and see a letter and find it on the piano, or see a key light up and pick its letter.
const Notes = (() => {
  const KEYS = [['C', 60], ['D', 62], ['E', 64], ['F', 65], ['G', 67], ['A', 69], ['B', 71]], BLACK = [61, 63, null, 66, 68, 70]; // the black key after each white one
  const COLOR = ['#ff5d4a', '#ff9f45', '#ffd23f', '#5ccb5f', '#2fb5c9', '#4a78e8', '#9a5fd6']; // same colors as the music room
  const SAY = { C: 'see', D: 'dee', E: 'ee', F: 'eff', G: 'jee', A: 'ay', B: 'bee' };
  const mix = a => a.map(x => [Math.random(), x]).sort((x, y) => x[0] - y[0]).map(x => x[1]);
  let root, mode = 0, now = 0, bag = [], stars = 0, misses = 0, busy = false, names = false, timers = [];
  const $ = s => root.querySelector(s), later = (fn, ms) => timers.push(setTimeout(fn, ms));
  const key = i => $(`.key[data-i="${i}"]`), play = n => SND.note('piano', n), tell = always => Voice.say(SAY[KEYS[now][0]], always === true, ['letter-' + KEYS[now][0].toLowerCase()]);

  function open(el) {
    root = el; stars = 0; bag = []; names = false;
    const w = 100 / 7;
    root.innerHTML = `<header class="bar"><button class="b home" data-go="home" aria-label="Home">${ICON('home')}</button><button class="b" id="oVoice"></button><div class="five" aria-hidden="true">${`<span>${PIC('twinkle')}</span>`.repeat(5)}</div>
        <div class="tabs"><button class="b tab" data-m="0" aria-label="Find the note on the piano">${ICON('piano')}</button><button class="b tab abc" data-m="1" aria-label="Name the note">ABC</button></div></header>
      <div class="board2 notes"><div class="nq"><button class="b" id="oPeek" aria-label="Show the letters on the keys">${PIC('peek')}</button><div class="nw"></div><button class="b" id="oHear" aria-label="Hear it again">${PIC('speaker')}</button></div>
        <div class="np"><div class="keys">${KEYS.map(([l], i) => `<div class="key" data-i="${i}" style="--k:${COLOR[i]};width:${w}%"><b>${l}</b></div>`).join('')}${BLACK.map((n, i) => n ? `<div class="key blk" data-n="${n}" style="left:${(i + 1) * w - w * .3}%;width:${w * .6}%"></div>` : '').join('')}</div></div></div>`;
    $('.tabs').onclick = e => { const b = e.target.closest('[data-m]'); if (b) { SND.play('tap'); mode = +b.dataset.m; next(); } };
    $('#oPeek').onclick = () => { SND.play('tap'); names = !names; peek(); };
    $('#oHear').onclick = () => { if (mode) play(KEYS[now][1]); else tell(true); };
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
    if (!bag.length) { bag = mix([0, 1, 2, 3, 4, 5, 6]); if (bag[0] === now) bag.push(bag.shift()); }
    now = bag.shift(); View.fresh(root);
    root.querySelectorAll('.tab').forEach((b, i) => b.classList.toggle('on', i === mode));
    root.querySelectorAll('.key').forEach(k => k.classList.remove('next', 'tell', 'hit', 'yes', 'oops'));
    if (mode) {
      const others = mix(KEYS.map((_, i) => i).filter(i => i !== now)).slice(0, 3);
      $('.nw').innerHTML = `<div class="opts">${[now, ...others].sort((a, b) => KEYS[a][0] < KEYS[b][0] ? -1 : 1).map(i => `<button class="opt" data-a="${i}">${KEYS[i][0]}</button>`).join('')}</div>`;
      key(now).classList.add('next'); later(() => play(KEYS[now][1]), 350);
    } else { $('.nw').innerHTML = `<span class="big2">${KEYS[now][0]}</span>`; later(tell, 350); }
  }
  // every key can be played any time; in the first game it is also the answer
  function press(k) {
    const i = +k.dataset.i; play(k.dataset.n ? +k.dataset.n : KEYS[i][1]);
    k.classList.add('hit'); clearTimeout(k._t); k._t = setTimeout(() => k.classList.remove('hit'), 260);
    if (mode || busy || k.dataset.n) return;
    if (i === now) return win();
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
  return { open, close, _state: () => ({ mode, now: KEYS[now][0], stars, misses, busy, names }) };
})();
