// Spelling: hear a word, then tap letters to build it. Kids pick how long the words are.
const Spelling = (() => {
  const SHOW = { cat: 'cat', pig: 'pig', fish: 'fish', duck: 'duck', frog: 'frog', ball: 'ball', tree: 'tree', moon: 'sleep', house: 'home', apple: 'apple', lamb: 'lamb', umbrella: 'umbrella' };
  const any = n => Math.random() * n | 0, mix = a => { for (let i = a.length - 1; i > 0; i--) { const j = any(i + 1); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  let root, level = 0, word = '', bag = [], tiles = [], slots = [], stars = 0, misses = 0, busy = false, timers = [];
  try { level = Math.min(SPELL.length - 1, +localStorage.getItem('spell') || 0); } catch (_) {}
  const later = (fn, ms) => timers.push(setTimeout(fn, ms));

  function open(el) {
    root = el; stars = 0; bag = [];
    root.innerHTML = `<header class="bar"><button class="b home" data-go="home" aria-label="Home">${ICON('home')}</button><div class="five" aria-hidden="true">${`<span>${PIC('twinkle')}</span>`.repeat(5)}</div>
        <div class="tabs levels">${SPELL.map((l, i) => `<button class="b lv" data-l="${i}" aria-label="Words with ${l.name.replace('–', ' to ')} letters">${l.name}</button>`).join('')}</div></header>
      <div class="board2 spell"><div class="cue"><button class="b big" id="sHear" aria-label="Hear the word">${PIC('speaker')}</button><div class="shown"></div><button class="b big" id="sPeek" aria-label="Peek at the word">${PIC('peek')}</button></div>
        <div class="slots"></div><div class="tiles2"></div></div>`;
    root.querySelector('.levels').onclick = e => { const b = e.target.closest('[data-l]'); if (!b) return; SND.play('tap'); level = +b.dataset.l; bag = []; try { localStorage.setItem('spell', level); } catch (_) {} next(); };
    root.querySelector('#sHear').onclick = hear; root.querySelector('#sPeek').onclick = peek;
    root.querySelector('.tiles2').onclick = e => { const b = e.target.closest('[data-t]'); if (b) place(+b.dataset.t); };
    root.querySelector('.slots').onclick = e => { const b = e.target.closest('[data-s]'); if (b) lift(+b.dataset.s); };
    score(); next();
  }
  function close() { timers.forEach(clearTimeout); timers = []; busy = false; Voice.hush(); }
  const score = () => root.querySelectorAll('.five span').forEach((x, i) => x.classList.toggle('lit', i < stars));
  const hear = () => Voice.say(word, true, ['spell-' + word.toLowerCase()]); // always speaks, since the word is the question

  function next() {
    View.fresh(root);
    timers.forEach(clearTimeout); timers = []; busy = false; misses = 0;
    if (stars >= 5) { stars = 0; score(); }
    if (!bag.length) { bag = mix([...SPELL[level].words]); if (bag[bag.length - 1] === word) bag.reverse(); }
    word = bag.pop();
    const extra = mix([...'abcdefghiklmnoprstuwy'].filter(c => !word.includes(c))).slice(0, level < 2 ? 2 : 3);
    do tiles = mix([...word, ...extra].map(c => ({ c, used: false }))); while (tiles.map(t => t.c).join('').startsWith(word));
    slots = [...word].map(() => ({ t: -1, ok: false }));
    root.querySelectorAll('.lv').forEach((b, i) => b.classList.toggle('on', i === level));
    const s = root.querySelector('.shown'); s.className = 'shown'; s.innerHTML = SHOW[word] ? PIC(SHOW[word]) : '';
    const B = root.querySelector('.board2'); B.classList.remove('won2'); B.style.setProperty('--slots', word.length); B.style.setProperty('--tiles', tiles.length);
    draw(); later(hear, 350);
  }
  function draw() {
    root.querySelector('#sPeek').classList.toggle('later', misses < 3); // the peek button shows up after the third wrong try at a word
    root.querySelector('.slots').innerHTML = slots.map((s, i) => `<button class="slot${s.ok ? ' ok' : ''}${s.bad ? ' bad' : ''}" data-s="${i}" aria-label="Letter ${i + 1}">${s.t < 0 ? '' : tiles[s.t].c}</button>`).join('');
    const at = slots.findIndex(s => s.t < 0), help = misses >= 2 && at >= 0 ? tiles.findIndex(t => !t.used && t.c === word[at]) : -1; // after two misses the next letter glows
    root.querySelector('.tiles2').innerHTML = tiles.map((t, i) => `<button class="tl${t.used ? ' used' : ''}${i === help ? ' glow' : ''}" data-t="${i}"${t.used ? ' disabled' : ''}>${t.c}</button>`).join('');
  }
  function place(i) {
    const at = slots.findIndex(s => s.t < 0); if (busy || at < 0 || tiles[i].used) return;
    tiles[i].used = true; slots[at].t = i; SND.play('tap'); draw();
    if (slots.every(s => s.t >= 0)) { busy = true; later(check, 350); }
  }
  function lift(i) { const s = slots[i]; if (busy || s.t < 0 || s.ok) return; tiles[s.t].used = false; s.t = -1; SND.play('tap'); draw(); }
  // letters in the right spot stay; the others hop back down for another try
  function check() {
    slots.forEach((s, i) => { s.ok = tiles[s.t].c === word[i]; s.bad = !s.ok; });
    if (slots.every(s => s.ok)) {
      draw(); root.querySelector('.board2').classList.add('won2'); stars++; score(); hear();
      if (stars >= 5) { later(() => { SND.play('big'); App.confetti(); }, 500); } else later(() => SND.play('yay'), 500);
      later(next, stars >= 5 ? 3800 : 2700); return;
    }
    misses++; SND.play('nope'); draw();
    later(() => { slots.forEach(s => { if (s.bad) { tiles[s.t].used = false; s.t = -1; s.bad = false; } }); busy = false; draw(); }, 850);
  }
  function peek() {
    const s = root.querySelector('.shown'); if (busy) return; SND.play('tap'); s.classList.add('peek'); s.textContent = word;
    later(() => { s.classList.remove('peek'); s.innerHTML = SHOW[word] ? PIC(SHOW[word]) : ''; }, 1600);
  }
  return { open, close, _state: () => ({ level, word, tiles, slots, stars, busy, misses }) };
})();
