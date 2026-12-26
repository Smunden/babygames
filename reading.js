// Reading: the app never reads the sentence out, so the only way to get it right is to read it. Tap one word for help with it.
const Reading = (() => {
  const LEVELS = ['Words', 'Fill in', 'Do it', 'Stories'], any = n => Math.random() * n | 0, one = a => a[any(a.length)];
  const mix = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = any(i + 1); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const some = (a, n, not = []) => mix(a.filter(x => !not.includes(x))).slice(0, n);
  let root, level = 0, stars = 0, busy = false, timers = [], bags = {}, right = '', misses = 0, story = null, qn = 0, task = null, put = {}, hand = null, drag = null, prev = '';
  try { level = Math.min(3, +localStorage.getItem('read') || 0); } catch (_) {}
  const later = (fn, ms) => timers.push(setTimeout(fn, ms)), $ = s => root.querySelector(s);
  const draw1 = (k, list) => { if (!bags[k] || !bags[k].length) bags[k] = mix(list.map((_, i) => i)); return list[bags[k].pop()]; }; // no repeats until all are used
  // each word can be tapped to hear just that word
  const words = t => t.split(' ').map(w => w === '_' || w.startsWith('_') ? `<i class="gap"></i>${w.slice(1)}` : `<span class="w">${w}</span>`).join(' ');

  function open(el) {
    root = el; stars = 0; bags = {};
    root.innerHTML = `<header class="bar"><button class="b home" data-go="home" aria-label="Home">${ICON('home')}</button><div class="five" aria-hidden="true">${`<span>${PIC('twinkle')}</span>`.repeat(5)}</div>
        <div class="tabs levels">${LEVELS.map((l, i) => `<button class="b lv" data-l="${i}">${l}</button>`).join('')}</div></header><div class="board2 read"></div>`;
    $('.levels').onclick = e => { const b = e.target.closest('[data-l]'); if (!b) return; SND.play('tap'); level = +b.dataset.l; story = null; try { localStorage.setItem('read', level); } catch (_) {} next(); };
    const B = $('.read');
    B.onclick = e => {
      const w = e.target.closest('.w'), c = e.target.closest('[data-a]');
      if (w) { w.classList.add('said'); later(() => w.classList.remove('said'), 700); Voice.say(w.textContent.replace(/[^\w’' ]/g, ''), true); }
      else if (c) answer(c); else if (e.target.closest('#rDone')) check();
    };
    B.addEventListener('pointerdown', grab); score(); next();
  }
  function close() { timers.forEach(clearTimeout); timers = []; busy = false; story = null; drop(); Voice.hush(); }
  const score = () => root.querySelectorAll('.five span').forEach((x, i) => x.classList.toggle('lit', i < stars));

  function next() {
    timers.forEach(clearTimeout); timers = []; busy = false; misses = 0; drop(); if (stars >= 5) { stars = 0; score(); }
    root.querySelectorAll('.lv').forEach((b, i) => b.classList.toggle('on', i === level));
    const B = $('.read'); B.className = 'board2 read r' + level; [matching, filling, doing, telling][level](B);
  }
  // 1: one word, four pictures. The wrong ones start the same way when they can.
  function matching(B) {
    const [w, pic] = draw1('w', READ.words), alike = mix(READ.words.filter(x => x[0] !== w)).sort((a, b) => (b[0][0] === w[0]) - (a[0][0] === w[0]) || Math.abs(a[0].length - w.length) - Math.abs(b[0].length - w.length)).slice(0, 3);
    right = w; B.innerHTML = `<p class="big1">${w}</p><div class="four">${mix([[w, pic], ...alike]).map(x => `<button class="card" data-a="${x[0]}" aria-label="Picture">${PIC(x[1])}</button>`).join('')}</div>`;
  }
  // 2: finish the sentence
  function filling(B) {
    const [t, ok, x, y] = draw1('f', READ.fill); right = ok;
    B.innerHTML = `<p class="line">${words(t)}</p><div class="opts">${mix([ok, x, y]).map(o => `<button class="opt" data-a="${o}">${o}</button>`).join('')}</div>`;
  }
  // 4: a tiny story that stays on the page, with two questions
  function telling(B) {
    if (!story) { story = draw1('s', READ.stories); qn = 0; }
    const [q, ok, x, y] = story[2 + qn]; right = ok;
    B.innerHTML = `<div class="tale">${PIC(story[0])}<p>${story[1].match(/[^.!?]+[.!?]+/g).map(s => words(s.trim())).join('<br>')}</p></div><div class="quiz"><p>${words(q)}</p><div class="opts">${mix([ok, x, y]).map(o => `<button class="opt" data-a="${o}">${o}</button>`).join('')}</div></div>`;
  }
  function answer(b) {
    if (busy || b.classList.contains('no')) return;
    if (b.dataset.a !== right) { b.classList.add('no'); SND.play('nope'); if (level === 0 && !misses++) $('.big1').innerHTML = `<span class="w">${right}</span>`; return; } // after a miss the word can be tapped to hear it
    b.classList.add('yes'); const g = $('.gap'); if (g) { g.textContent = right; g.classList.add('full'); }
    if (level === 3) { qn++; if (qn >= story.length - 2) story = null; } win();
  }
  function win() {
    busy = true; stars++; score();
    if (stars >= 5) { SND.play('big'); App.confetti(); } else SND.play('yay');
    later(next, stars >= 5 ? 3300 : 2000);
  }

  // 3: read it, then do it. Drag things from the tray (or tap one, then tap where it goes), then tap the check mark.
  const art = k => k.startsWith('hat-') ? PIC.hat({ red: '#f0352b', blue: '#3a8df0', yellow: '#ffd23f', green: '#3fb656' }[k.slice(4)]) : PIC(k);
  function makeTask() {
    const A = READ.animals, F = READ.foods, a = some(A, 3), kind = any(5), want = {}; let text, spots, tray;
    if (kind === 0) { const c = one(READ.colors); text = `Put the ${c} hat on the ${a[0]}.`; want[a[0]] = ['hat-' + c]; spots = a; tray = READ.colors.map(x => 'hat-' + x); }
    if (kind === 1) { const f = one(F), n = 2 + any(3); text = `Give the ${a[0]} ${['two', 'three', 'four'][n - 2]} ${f[2]}.`; want[a[0]] = Array(n).fill(f[0]); spots = a; tray = [f[0], ...some(F.map(x => x[0]), 3, [f[0]])]; }
    if (kind === 2) { const [f, g] = some(F, 2); text = `Give the ${a[0]} ${f[1]} and the ${a[1]} ${g[1]}.`; want[a[0]] = [f[0]]; want[a[1]] = [g[0]]; spots = a; tray = [f[0], g[0], ...some(F.map(x => x[0]), 2, [f[0], g[0]])]; }
    if (kind === 3) { const t = one(READ.things), s = one(['box', 'bed']); text = `Put the ${t} ${s === 'box' ? 'in' : 'on'} the ${s}.`; want[s] = [t]; spots = ['box', 'bed', a[0]]; tray = [t, ...some(READ.things, 3, [t])]; }
    if (kind === 4) { const c = one(READ.colors), t = one(READ.things); text = `Put the ${c} hat on the ${a[0]} and the ${t} in the box.`; want[a[0]] = ['hat-' + c]; want.box = [t]; spots = ['box', a[0], a[1]]; tray = ['hat-' + c, ...some(READ.colors.map(x => 'hat-' + x), 1, ['hat-' + c]), t, ...some(READ.things, 1, [t])]; }
    return { text, want, spots: mix(spots), tray: mix(tray) };
  }
  function doing(B) {
    do task = makeTask(); while (task.text === prev); prev = task.text; put = {}; task.spots.forEach(s => put[s] = []); hand = null;
    B.innerHTML = `<p class="line">${words(task.text)}</p><div class="spots2">${task.spots.map(s => `<div class="spot" data-spot="${s}" role="button" aria-label="Place"><div class="load"></div>${PIC(s)}</div>`).join('')}</div>
      <div class="shelf2">${task.tray.map(k => `<button class="card thing" data-k="${k}" aria-label="Thing">${art(k)}</button>`).join('')}<button class="b big" id="rDone" aria-label="Done">${ICON('yes')}</button></div>`;
  }
  const loads = () => root.querySelectorAll('.spot').forEach(s => { s.querySelector('.load').innerHTML = put[s.dataset.spot].map((k, i) => `<i data-i="${i}">${art(k)}</i>`).join(''); });
  const hold = k => { hand = k; root.querySelectorAll('.thing').forEach(b => b.classList.toggle('on', b.dataset.k === k)); };
  function add(s, k) { if (put[s].length < 5) { put[s].push(k); SND.play('bubble'); loads(); } }
  function grab(e) {
    if (level !== 2 || busy) return; const th = e.target.closest('.thing'), sp = e.target.closest('.spot'), it = e.target.closest('.load i');
    if (it) { e.preventDefault(); put[sp.dataset.spot].splice(+it.dataset.i, 1); SND.play('tap'); return loads(); } // tap something to take it back
    if (sp) { if (hand) add(sp.dataset.spot, hand); return; }
    if (!th) return; e.preventDefault(); SND.play('tap'); hold(th.dataset.k); drop();
    const g = document.createElement('div'); g.className = 'carry'; g.innerHTML = art(th.dataset.k); drag = { id: e.pointerId, g, k: th.dataset.k, from: View.pt(e), moved: false };
  }
  const over = e => { const [x, y] = View.pt(e); return [...root.querySelectorAll('.spot')].find(s => { const r = View.rect(s); return x > r.left - 10 && x < r.left + r.width + 10 && y > r.top - 10 && y < r.top + r.height + 10; }); };
  addEventListener('pointermove', e => {
    if (!drag || drag.id !== e.pointerId) return; const [x, y] = View.pt(e);
    if (!drag.moved) { if (Math.hypot(x - drag.from[0], y - drag.from[1]) < 10) return; drag.moved = true; const a = View.rect(document.getElementById('app')); drag.off = [a.left, a.top]; document.getElementById('app').append(drag.g); }
    drag.g.style.transform = `translate(${x - drag.off[0] - 36}px,${y - drag.off[1] - 44}px)`; const s = over(e); root.querySelectorAll('.spot').forEach(q => q.classList.toggle('here', q === s));
  });
  const end = e => { if (!drag || drag.id !== e.pointerId) return; const d = drag, s = d.moved && e.type === 'pointerup' && over(e); drop(); if (s && !busy) { add(s.dataset.spot, d.k); hold(null); } };
  addEventListener('pointerup', end); addEventListener('pointercancel', end);
  function drop() { if (drag) { drag.g.remove(); drag = null; } if (root) root.querySelectorAll('.here').forEach(q => q.classList.remove('here')); }
  function check() {
    if (busy) return; const bad = task.spots.filter(s => [...put[s]].sort().join() !== [...(task.want[s] || [])].sort().join());
    hold(null); if (!bad.length) { root.querySelectorAll('.spot').forEach(s => { if (task.want[s.dataset.spot]) s.classList.add('joy'); }); return win(); }
    SND.play('nope'); misses++; bad.forEach(s => { put[s] = []; const q = $(`[data-spot="${s}"]`); q.classList.remove('oops2'); void q.offsetWidth; q.classList.add('oops2'); if (misses > 1 && task.want[s]) q.classList.add('hint2'); }); loads(); // only the wrong spots are cleared
  }
  return { open, close, _task: makeTask, _state: () => ({ level, right, stars, busy, task, put, misses, story, qn }) };
})();
