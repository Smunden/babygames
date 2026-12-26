// Home screen, moving between games, confetti, and offline setup.
const App = (() => {
  const framed = (() => { try { return window.top !== window.self; } catch (_) { return true; } })();
  const GAMES = { music: () => Music, coloring: () => Coloring, pets: () => Pets, balloons: () => Balloons };
  let now = null;
  const $ = s => document.querySelector(s);

  function show(name) {
    if (!GAMES[name]) name = 'home';
    if (now && now !== 'home') { GAMES[now]().close(); $('#' + now + '-room').innerHTML = ''; }
    now = name;
    document.querySelectorAll('.screen').forEach(s => s.hidden = s.id !== name + '-room');
    View.tint({ home: '#ff5d4a', music: '#ff5d4a', coloring: '#ffc93c', pets: '#ff9fb8', balloons: '#a9e0fc' }[name]);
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
  let rt; addEventListener('resize', () => { clearTimeout(rt); rt = setTimeout(() => { if (now === 'music') Music.resize(); if (now === 'balloons') Balloons.resize(); }, 120); });

  function confetti() {
    if (matchMedia('(prefers-reduced-motion:reduce)').matches) return;
    const w = document.createElement('div'); w.className = 'confetti';
    w.innerHTML = Array.from({ length: 46 }, () => `<i style="left:${Math.random() * 100}%;background:${['#ff5d4a', '#ffc93c', '#45c46b', '#3aa0f0', '#ff5fa2'][Math.random() * 5 | 0]};animation-delay:${Math.random() * .7}s;--x:${(Math.random() * 160 - 80) | 0}px"></i>`).join('');
    $('#app').append(w); setTimeout(() => w.remove(), 3600);
  }

  // ---- home pictures ----
  const at = (n, x, y, s, rot = 0) => `<g transform="translate(${x} ${y}) rotate(${rot}) scale(${s}) translate(-50 -50)" stroke-width="${9 / s}">${ICON.raw(n)}</g>`;
  const noteP = (x, y, s, col, rot = 0) => D.g(x, y, s, D.p('M-20 40 V-40 L40 -56 V24', 'fill="none" stroke-width="13"') + D.e(-34, 42, 20, 15, -20, `fill="${col}"`) + D.e(26, 26, 20, 15, -20, `fill="${col}"`), rot, 9);
  $('#home-room').innerHTML = `
    <button class="door d1" data-go="music" aria-label="Music">${Pets.wrap(at('xylo', 255, 285, 4.6, -8) + at('guitar', 690, 260, 4.5, -8) + at('drum', 490, 345, 2.7) + noteP(455, 110, 1, '#ffc93c', -8) + noteP(560, 170, .7, '#fff', 10) + noteP(90, 95, .8, '#fff', -12), '0 0 1000 500', 'wide') + Pets.wrap(at('guitar', 330, 250, 5, -4) + at('xylo', 190, 610, 3.9, -8) + at('drum', 420, 660, 3) + noteP(120, 190, 1.2, '#ffc93c', -12) + noteP(520, 420, .9, '#fff', 10), '0 0 600 830', 'tall')}</button>
    <button class="door d2" data-go="coloring" aria-label="Coloring book">${Pets.wrap(`<g transform="translate(335 24) rotate(-3) scale(.46)"><rect width="1000" height="1000" rx="30" fill="#fff" stroke-width="20"/>${cupArt()}</g>` + at('brush', 215, 270, 3.9, -28) + at('pen', 835, 285, 3.7, 0), '0 0 1000 500', 'wide') + Pets.wrap(`<g transform="translate(75 60) rotate(-3) scale(.46)"><rect width="1000" height="1000" rx="30" fill="#fff" stroke-width="20"/>${cupArt()}</g>` + at('brush', 180, 660, 3.6, -28) + at('pen', 420, 665, 3.5, 0), '0 0 600 830', 'tall')}</button>
    <button class="door d3" data-go="pets" aria-label="Take care of pets">${Pets.wrap(`<g transform="translate(20 42) scale(.62)">${Pets.art(Pets.PETS[0])}</g><g transform="translate(400 40) scale(.62)">${Pets.art(Pets.PETS[2])}</g>`, '0 0 1000 500', 'wide') + Pets.wrap(`<g transform="translate(90 -20) scale(.58)">${Pets.art(Pets.PETS[2])}</g><g transform="translate(-60 285) scale(.6)">${Pets.art(Pets.PETS[0])}</g>`, '0 0 600 830', 'tall')}</button>
 <button class="door d4" data-go="balloons" aria-label="Pop balloons">${Pets.wrap(bal(190, 300, 1.35, '#ff5d4a', -8) + bal(425, 250, 1.3, '#ffd23f', 8) + bal(310, 480, 1.6, '#fff', 0) + at('song', 310, 470, 1.75), '0 0 600 830', 'tall')}</button>
    <button class="b tip" id="tip" aria-label="Grown-ups: put this on your phone" hidden>${ICON('phone')}</button>`;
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
  setTimeout(() => show(location.hash.slice(1) || 'home'));
  return api;
})();
