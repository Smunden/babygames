// Home screen, moving between games, confetti, and offline setup.
const App = (() => {
  const framed = (() => { try { return window.top !== window.self; } catch (_) { return true; } })();
  const GAMES = { music: () => Music, coloring: () => Coloring, pets: () => Pets, balloons: () => Balloons, match: () => Match, notes: () => Notes, letters: () => Letters, numbers: () => Numbers, counting: () => Counting, math: () => Maths, spelling: () => Spelling, reading: () => Reading, time: () => Time };
  let now = null, newer = false;
  const $ = s => document.querySelector(s);

  function show(name) {
    if (!GAMES[name]) name = 'home';
    if (now && now !== 'home') { GAMES[now]().close(); $('#' + now + '-room').innerHTML = ''; }
    now = name; if (name === 'home' && newer) return restart();
    document.querySelectorAll('.screen').forEach(s => s.hidden = s.id !== name + '-room');
    View.tint({ home: '#bfe9ff', music: '#ff5d4a', coloring: '#ffc93c', pets: '#ff9fb8', balloons: '#a9e0fc', match: '#cdeea6', notes: '#f1c4ee', letters: '#8fdcae', numbers: '#d3c5ff', counting: '#ffe59a', math: '#ffb866', spelling: '#ffb3d1', reading: '#8fe3da', time: '#b5d2ff' }[name]);
    if (name !== 'home') GAMES[name]().open($('#' + name + '-room'));
  }
  // Swap the address instead of adding to it, so there is never a page to swipe back to.
  const go = name => {
    try { history.replaceState(null, '', name === 'home' ? location.pathname + location.search : '#' + name); } catch (_) {}
    show(name);
  };
  addEventListener('hashchange', () => { const n = location.hash.slice(1) || 'home'; if (n !== now) show(n); });

  document.addEventListener('click', e => { const b = e.target.closest('[data-go]'); if (b) { SND.play('tap'); go(b.dataset.go); } });
  document.addEventListener('visibilitychange', () => { if (document.hidden) SND.water(false); });
  document.addEventListener('contextmenu', e => e.preventDefault());
  document.addEventListener('gesturestart', e => e.preventDefault());
  document.addEventListener('dblclick', e => e.preventDefault());
  let rt; addEventListener('resize', () => { clearTimeout(rt); rt = setTimeout(() => { if (now === 'music') Music.resize(); if (now === 'balloons') Balloons.resize(); if (now === 'math') Maths.resize(); if (now === 'letters') Letters.resize(); if (now === 'match') Match.resize(); if (now === 'numbers') Numbers.resize(); if (now === 'counting') Counting.resize(); }, 120); });

  function confetti() {
    if (matchMedia('(prefers-reduced-motion:reduce)').matches) return;
    const w = document.createElement('div'); w.className = 'confetti';
    w.innerHTML = Array.from({ length: 46 }, () => `<i style="left:${Math.random() * 100}%;background:${['#ff5d4a', '#ffc93c', '#45c46b', '#3aa0f0', '#ff5fa2'][Math.random() * 5 | 0]};animation-delay:${Math.random() * .7}s;--x:${(Math.random() * 160 - 80) | 0}px"></i>`).join('');
    $('#app').append(w); setTimeout(() => w.remove(), 3600);
  }

  // ---- home pictures ----
  const at = (n, x, y, s, rot = 0) => `<g transform="translate(${x} ${y}) rotate(${rot}) scale(${s}) translate(-50 -50)" stroke-width="${9 / s}">${ICON.raw(n)}</g>`;
  const noteP = (x, y, s, col, rot = 0) => D.g(x, y, s, D.p('M-20 40 V-40 L40 -56 V24', 'fill="none" stroke-width="13"') + D.e(-34, 42, 20, 15, -20, `fill="${col}"`) + D.e(26, 26, 20, 15, -20, `fill="${col}"`), rot, 9);
  // One entry per app on the home screen. To add an app: add a line here and one in GAMES above.
  const TILES = [
    ['music', 'Music', '#ff5d4a', () => at('guitar', 335, 285, 5, -4) + at('drum', 160, 455, 2.5) + noteP(130, 190, 1.35, '#ffc93c', -12) + noteP(505, 440, 1.1, '#fff', 10)],
    ['coloring', 'Coloring book', '#ffc93c', () => `<g transform="translate(62 70) rotate(-5) scale(.44)"><rect width="1000" height="1000" rx="40" fill="#fff" stroke-width="22"/>${cupArt()}</g>` + at('pen', 455, 420, 3.7, 0)],
    ['pets', 'Take care of pets', '#3fb6e0', () => `<g transform="translate(130 20) scale(.62)">${Pets.art(Pets.PETS[2])}</g><g transform="translate(-125 150) scale(.7)">${Pets.art(Pets.PETS[0])}</g>`],
    ['balloons', 'Pop balloons', '#9b7be8', () => bal(165, 205, 1.35, '#ff5d4a', -10) + bal(440, 190, 1.3, '#ffd23f', 10) + bal(305, 330, 1.75, '#fff', 0) + at('song', 305, 320, 1.95)],
    ['match', 'Matching', '#7cc845', () => [['heart', '#ff5d7a', 42, 60, -10], ['heart', '#ff5d7a', 318, 300, 8], ['star', '#ffd23f', 335, 50, 10], ['circle', '#4fb8f5', 60, 335, 0]].map(([k, col, x, y, t]) => `<g transform="translate(${x} ${y}) rotate(${t} 110 110) scale(2.3)" stroke-width="6">${Match.shape(k, col)}</g>`).join('')],
    ['notes', 'Name that note', '#e06ccb', () => [0, 1, 2].map(i => `<rect x="${78 + i * 148}" y="92" width="148" height="416" rx="24" fill="${i ? '#fff' : '#ff5d4a'}" stroke-width="13"/>`).join('') + [0, 1].map(i => `<rect x="${182 + i * 148}" y="92" width="88" height="220" rx="16" fill="#2a1f3d" stroke-width="13"/>`).join('') + `<g font-family="ui-rounded,'SF Pro Rounded',Nunito,'Trebuchet MS',sans-serif" font-weight="900" font-size="140" text-anchor="middle" fill="#2a1f3d" stroke="none"><text x="152" y="468" fill="#fff" stroke="#2a1f3d" stroke-width="22" paint-order="stroke">C</text><text x="300" y="468">?</text><text x="448" y="468">?</text></g>`],
    ['letters', 'Trace letters', '#45c46b', () => glyph(Letters.UP.A, 60, 150, 3.1) + glyph(Letters.LOW.a, 335, 150, 3.1)],
    ['numbers', 'Trace numbers and shapes', '#8f6be8', () => [1, 2, 3].map((n, i) => glyph(Numbers.DIGIT[n], [48, 200, 392][i], 105, 2.35)).join('') + at('pen', 455, 470, 2.6, 0) + `<path d="M70 480 H330" stroke="#fff" stroke-width="20" stroke-dasharray="2 44"/>`],
    ['counting', 'Count by numbers', '#f0b92b', () => [2, 4, 6].map((n, i) => Array.from({ length: n }, (_, j) => `<rect x="${66 + i * 160}" y="${440 - j * 68}" width="146" height="62" rx="16" fill="${['#4fb8f5', '#ff7fb5', '#6fd06a'][j >> 1]}" stroke="#2a1f3d" stroke-width="12"/>`).join('')).join('')],
    ['math', 'Math', '#ff9f45', () => `<g font-family="ui-rounded,'SF Pro Rounded',Nunito,'Trebuchet MS',sans-serif" font-weight="900" font-size="235" text-anchor="middle" stroke-width="26" paint-order="stroke" fill="#fff"><text x="165" y="290">1</text><text x="440" y="290" fill="#ffe45c">2</text><text x="440" y="535" fill="#b8f0c0">3</text></g><path d="M250 205 H350 M300 155 V255 M110 425 H225 M110 480 H225" stroke-width="34"/>`],
    ['spelling', 'Spelling', '#ff7fb5', () => `<g transform="translate(120 20) scale(3.5)" stroke-width="3">${PIC.raw('bee')}</g>` + ['b', 'e', 'e'].map((c, i) => `<g transform="translate(${62 + i * 162} ${[392, 372, 392][i]}) rotate(${[-7, 0, 7][i]} 76 76)"><rect width="150" height="150" rx="30" fill="${['#ffe45c', '#b8f0c0', '#bfe4ff'][i]}" stroke-width="13"/><text x="75" y="113" font-family="ui-rounded,'SF Pro Rounded',Nunito,'Trebuchet MS',sans-serif" font-weight="900" font-size="128" text-anchor="middle" fill="#2a1f3d" stroke="none">${c}</text></g>`).join('')],
    ['reading', 'Reading', '#25b8a8', () => `<g transform="translate(75 190) scale(4.5)" stroke-width="3">${PIC.raw('book')}</g><g transform="translate(195 35) scale(2.1)" stroke-width="5.5">${PIC.raw('dog')}</g>`],
    ['time', 'Telling time', '#4f86ea', () => `<g transform="translate(75 75) scale(4.5)" stroke-width="0">${Time.face({ h: 10, m: 10 })}</g>`.replace('<svg class="face"', '<svg class="face" width="100" height="100"')],
  ];
  // the second page is for the older kids' games
  // Both pages fill down the first column, then the second, and so on. There are 8 spots and the swipe button takes one,
  // so each page holds 7 games: the button is bottom right on page 1 and bottom left on page 2.
  const PAGE2 = ['letters', 'numbers', 'counting', 'spelling', 'reading', 'math', 'time'];
  const tile = ([id, name, col, art]) => `<button class="tile" data-go="${id}" aria-label="${name}" style="--k:${col}">${Pets.wrap(art(), '0 0 600 600')}</button>`;
  // no words here: ABC 123 leads to the brain games, a music note and paintbrush lead back to the fun ones
  const chunky = (t, y, cols) => [...t].map((c, i) => `<text x="${20 + i * 30}" y="${y}" fill="${cols[i]}" transform="rotate(${[-7, 0, 7][i]} ${20 + i * 30} ${y - 12})">${c}</text>`).join('');
  const SIGN = {
    brain: `<svg class="sign" viewBox="-2 -4 104 80" aria-hidden="true"><g font-family="ui-rounded,'SF Pro Rounded',Nunito,'Trebuchet MS',sans-serif" font-weight="900" font-size="38" text-anchor="middle" stroke="#2a1f3d" stroke-width="6" stroke-linejoin="round" paint-order="stroke">${chunky('ABC', 30, ['#ff6f5e', '#ffd23f', '#5ccb5f'])}${chunky('123', 70, ['#4fb8f5', '#ff8fc4', '#ffa24d'])}</g></svg>`,
    fun: `<svg class="sign" viewBox="0 0 210 150" aria-hidden="true"><g stroke="#2a1f3d" stroke-linecap="round" stroke-linejoin="round">${noteP(66, 76, 1.05, '#ff6f5e', -6)}${at('brush', 152, 78, 1.2, -8)}</g></svg>`,
  };
  const side = (n, name, sign, flip) => `<button class="more${flip ? ' back' : ''}" data-page="${n}" aria-label="${name}">${SIGN[sign]}<svg class="arrows" viewBox="0 0 40 60" aria-hidden="true"><path d="M10 10 L30 30 L10 50" fill="none" stroke="#2a1f3d" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/></svg></button>`;
  // the logo: the poodle and the app's name. Tapping it gets the newest version (see refresh below)
  const inked = (t, x, y, w, cols) => `<text x="${x}" y="${y}" textLength="${w}" lengthAdjust="spacingAndGlyphs">${[...t].map((c, i) => `<tspan fill="${cols[i % cols.length]}">${c}</tspan>`).join('')}</text>`;
  const RAIN = ['#ff6f5e', '#ffd23f', '#5ccb5f', '#4fb8f5', '#ff8fc4', '#ffa24d'];
  const logo = (where, vb, words) => `<button class="logo ${where}" aria-label="Poodle Doodle: get the newest version"><svg class="face0" viewBox="0 0 1000 1000" aria-hidden="true">${$('#wait svg').innerHTML}</svg><svg class="name0" viewBox="${vb}" aria-hidden="true"><g font-family="ui-rounded,'SF Pro Rounded',Nunito,'Trebuchet MS',sans-serif" font-weight="900" font-size="40" stroke="#2a1f3d" stroke-width="8" stroke-linejoin="round" paint-order="stroke">${words}</g></svg></button>`;
  $('#home-room').innerHTML = `
    <svg class="yard" viewBox="0 0 1000 460" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><g fill="#fff" opacity=".85"><path d="M60 120 Q30 120 34 96 Q40 74 66 78 Q76 48 110 54 Q136 38 156 66 Q190 62 192 92 Q192 120 166 120Z"/><path d="M60 120 Q30 120 34 96 Q40 74 66 78 Q76 48 110 54 Q136 38 156 66 Q190 62 192 92 Q192 120 166 120Z" transform="translate(720 -14) scale(1.1)"/><path d="M60 120 Q30 120 34 96 Q40 74 66 78 Q76 48 110 54 Q136 38 156 66 Q190 62 192 92 Q192 120 166 120Z" transform="translate(430 -20) scale(.7)"/></g>
      <path d="M-20 340 Q200 250 450 330 T1020 300 V480 H-20Z" fill="#a6e3a0"/><path d="M-20 400 Q260 320 560 395 T1020 380 V480 H-20Z" fill="#7bd07c"/></svg>
    <div class="track"><div class="shelf"><div class="tiles">${TILES.filter(t => !PAGE2.includes(t[0])).map(tile).join('')}${side(1, 'Brain games', 'brain')}${logo('in', '0 0 160 92', inked('Poodle', 8, 38, 144, RAIN) + inked('Doodle', 8, 82, 144, [...RAIN.slice(3), ...RAIN.slice(0, 3)]))}</div></div>
      <div class="shelf two"><div class="tiles">${side(0, 'Fun games', 'fun', true)}${PAGE2.map(id => tile(TILES.find(t => t[0] === id))).join('')}</div></div></div>
    ${logo('top', '0 0 310 52', inked('Poodle', 6, 39, 142, RAIN) + inked('Doodle', 162, 39, 142, [...RAIN.slice(3), ...RAIN.slice(0, 3)]))}
    <div class="spots3" aria-hidden="true"><i></i><i></i></div>
    ${framed ? '' : `<button class="b tip" id="shareApp" aria-label="Grown-ups: share this app">${ICON('share')}</button>`}
    <button class="b tip" id="tip" aria-label="Grown-ups: put this on your phone" hidden>${ICON('phone')}</button>`;
  // a letter from the tracing game, drawn as a chunky outline
  function glyph(st, x, y, k) { const d = st.join(' '); return `<g transform="translate(${x} ${y}) scale(${k})" fill="none"><path d="${d}" stroke-width="24"/><path d="${d}" stroke="#fff" stroke-width="17"/></g>`; }
  function bal(x, y, s, col, rot) { return D.g(x, y, s, D.l('M0 98 Q22 140 0 170 T4 215') + D.p('M-12 100 L0 82 L12 100Z', `fill="${col}"`) + D.p('M0 -86 C52 -86 76 -48 76 -6 C76 42 32 76 0 86 C-32 76 -76 42 -76 -6 C-76 -48 -52 -86 0 -86Z', `fill="${col}"`) + D.p('M-50 -30 Q-46 -60 -22 -67', 'fill="none" stroke="#fff"'), rot); }
  // the cupcake on the home screen, half colored in
  function cupArt() {
    const { p, e, c, l, eye, smile } = D;
    return e(500, 920, 380, 50, 0, 'fill="#fff"') + p('M260 570 L320 910 Q500 950 680 910 L740 570Z', 'fill="#7fe0dc" stroke-width="16"') + l('M345 600 L385 920 M655 600 L615 920', 'stroke-width="16"')
      + p('M230 600 Q160 480 290 450 H710 Q840 480 770 600 Q735 640 700 600 Q660 650 600 605 Q550 655 500 605 Q450 655 400 605 Q340 650 300 600 Q265 640 230 600Z', 'fill="#ff9fc8" stroke-width="16"')
      + p('M300 460 Q230 350 360 320 H640 Q770 350 700 460 Q600 500 500 480 Q400 500 300 460Z', 'fill="#c99af0" stroke-width="16"')
      + p('M380 330 Q330 230 440 215 Q500 150 560 215 Q670 230 620 330 Q500 365 380 330Z', 'fill="#fff" stroke-width="16"')
      + c(500, 155, 58, 'fill="#ff5d4a" stroke-width="16"') + l('M505 100 Q520 40 590 40', 'stroke-width="16"') + eye(420, 740, 32) + eye(580, 740, 32) + l('M450 790 Q500 850 550 790', 'stroke-width="16"');
  }

  // swiping between the two pages; the icons themselves never scroll or bounce
  {
    const H = $('#home-room'), T = $('.track'); let page = 0, from = null, moved = false;
    const turn = n => { page = Math.max(0, Math.min(1, n)); T.style.transition = ''; T.style.transform = `translateX(${page * -50}%)`; H.querySelectorAll('.spots3 i').forEach((d, i) => d.classList.toggle('on', i === page)); H.querySelectorAll('.shelf').forEach((q, i) => q.inert = i !== page); };
    H.addEventListener('touchmove', e => e.preventDefault(), { passive: false });
    H.addEventListener('pointerdown', e => { if (from) return; from = { id: e.pointerId, p: View.pt(e), t: performance.now(), dx: 0 }; moved = false; });
    addEventListener('pointermove', e => { if (!from || from.id !== e.pointerId) return; const q = View.pt(e), dx = from.dx = q[0] - from.p[0]; if (Math.hypot(dx, q[1] - from.p[1]) > 14) moved = true; if (Math.abs(dx) > 14) { const edge = (page === 0 && dx > 0) || (page === 1 && dx < 0); T.style.transition = 'none'; T.style.transform = `translateX(calc(${page * -50}% + ${edge ? 0 : dx}px))`; } });
    const up = e => { if (!from || from.id !== e.pointerId) return; const f = from, w = H.clientWidth, fast = Math.abs(f.dx) / (performance.now() - f.t) > .35 && Math.abs(f.dx) > 30; from = null; turn(page + (Math.abs(f.dx) > w * .18 || fast ? -Math.sign(f.dx) : 0)); };
    addEventListener('pointerup', up); addEventListener('pointercancel', up);
    H.addEventListener('click', e => { if (moved) { moved = false; e.stopPropagation(); e.preventDefault(); return; } const b = e.target.closest('[data-page]'); if (b) { SND.play('tap'); turn(+b.dataset.page); } }, true); // a swipe never opens a game
    turn(0);
  }

  // ---- share the app's link (grown-ups only, so little hands can't text it to everyone) ----
  if ($('#shareApp')) $('#shareApp').onclick = async () => {
    SND.play('tap'); if (!await Gate.check('share this app')) return;
    const url = new URL('./', location.href).href.split('#')[0];
    try { if (navigator.share) { await navigator.share({ title: 'Poodle Doodle', url }); return; } } catch (e) { if (e.name === 'AbortError') return; }
    let ok = false; try { await navigator.clipboard.writeText(url); ok = true; } catch (_) {}
    const n = document.createElement('div'); n.className = 'toast'; n.textContent = (ok ? 'Link copied: ' : 'Here’s the link: ') + url; $('#app').append(n); setTimeout(() => n.remove(), 6000);
  };

  // ---- tap the logo for the newest version ----
  const toast = t => { document.querySelectorAll('.toast').forEach(n => n.remove()); const n = document.createElement('div'); n.className = 'toast note'; n.textContent = t; $('#app').append(n); setTimeout(() => n.remove(), 2600); };
  const mine = +(/v=(\d+)/.exec((document.querySelector('script[src*="main.js"]') || {}).src) || [])[1] || 0;
  // says 'new' when a newer version is saved on this device and ready to use, 'same', or 'offline'
  async function latest() {
    if (framed || !('serviceWorker' in navigator)) return '';
    const reg = await navigator.serviceWorker.getRegistration(); if (!reg) return navigator.onLine ? '' : 'offline';
    await reg.update(); const w = reg.installing || reg.waiting;
    if (w && await new Promise(ok => { const see = () => { if (w.state === 'activated' || w.state === 'redundant') ok(w.state === 'redundant'); }; w.addEventListener('statechange', see); see(); })) return 'offline';
    return (await caches.keys()).some(k => k.startsWith('playroom-') && +k.slice(9) > mine) ? 'new' : 'same';
  }
  function restart() { pup.className = 'now'; pup.hidden = false; try { sessionStorage.setItem('fresh', 1); } catch (_) {} setTimeout(() => location.reload(), 1300); }
  let asking = false;
  async function refresh() {
    if (asking) return; asking = true; SND.play('bark'); const L = document.querySelectorAll('.logo'), t0 = performance.now(), TURN = 1500;
    L.forEach(b => b.classList.add('tilt'));
    let r; try { r = await Promise.race([latest(), new Promise(ok => setTimeout(ok, 90000, 'offline'))]); } catch (_) { r = 'offline'; }
    const gone = performance.now() - t0; await new Promise(ok => setTimeout(ok, Math.max(1, Math.ceil(gone / TURN)) * TURN - gone)); // always finish the tilt
    L.forEach(b => b.classList.remove('tilt')); asking = false;
    if (r === 'new') { if (now === 'home') restart(); else newer = true; } // never interrupts a game: it waits for the next trip home
    else if (now === 'home' && r) toast(r === 'same' ? 'You have the newest version' : 'Can’t check right now. Is the internet on?');
  }
  document.querySelectorAll('.logo').forEach(b => { b.onclick = refresh; });
  try { if (sessionStorage.getItem('fresh')) { sessionStorage.removeItem('fresh'); setTimeout(toast, 700, 'Updated to the newest version!'); } } catch (_) {}

  // ---- add to home screen help, for grown-ups ----
  let ask = null;
  const standalone = matchMedia('(display-mode: standalone)').matches || matchMedia('(display-mode: fullscreen)').matches || navigator.standalone;
  $('#tip').hidden = framed || standalone;
  addEventListener('beforeinstallprompt', e => { e.preventDefault(); ask = e; });
  $('#tip').onclick = () => { if (ask) { ask.prompt(); ask = null; } else $('#help').hidden = false; };
  $('#help').onclick = e => { if (e.target.id === 'help' || e.target.closest('button')) $('#help').hidden = true; };

  if (!framed && 'serviceWorker' in navigator && location.protocol.startsWith('http')) navigator.serviceWorker.register('sw.js').catch(() => {});
  try { if (!framed && navigator.storage && navigator.storage.persist) navigator.storage.persist().catch(() => {}); } catch (_) {}
  const api = { framed, confetti, go };
  // ---- the logo poodle (drawn in index.html) tilts its head while something is loading ----
  // At the start it covers the screen. After that it is a small one at the bottom that never blocks a tap.
  const pup = $('#wait'); let waits = 0;
  function started() {
    const t = performance.now(), end = () => { pup.classList.add('wbye'); setTimeout(() => { if (!waits) pup.hidden = true; }, 260); };
    if (t > 600 && t < 1500) setTimeout(end, 1500 - t); else end(); // if it only just appeared, let it stay a moment instead of blinking
  }
  api.loading = job => {
    let on = false; const t = setTimeout(() => { on = true; waits++; pup.className = 'wmini'; pup.hidden = false; }, 600);
    const end = () => { clearTimeout(t); if (on && !--waits) pup.hidden = true; }; job.then(end, end); return job;
  };
  setTimeout(() => { show(location.hash.slice(1) || 'home'); started(); });
  return api;
})();
