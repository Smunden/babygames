// Balloon popping: slow, calm, and nothing to lose. Each round floats a new way under a new sky.
const Balloons = (() => {
  const { c, e, p, l, r, star, eye, smile } = D;
  const f = (col, x = '') => `fill="${col}" ${x}`;
  const COLORS = [['#ff5d4a', '#d93a2b'], ['#ff9f45', '#e07a1c'], ['#ffd23f', '#e8ac10'], ['#5ccb5f', '#36a43c'], ['#3fb6e0', '#1d8fba'], ['#6d8bf5', '#4865d6'], ['#a675e6', '#8250c8'], ['#ff7fb5', '#e3548f']];
  const TUNE = [60, 62, 64, 67, 69, 72, 74, 76, 79]; // five-note scale: any order sounds nice

  // extra surprises drawn just for the balloons (100 x 100, like the icons)
  const TOYS = {
    teddy: c(24, 24, 14, f('#c98a58')) + c(76, 24, 14, f('#c98a58')) + c(24, 24, 6, f('#ffd9b0')) + c(76, 24, 6, f('#ffd9b0')) + c(50, 50, 38, f('#c98a58')) + e(50, 64, 19, 15, 0, f('#ffe6c9')) + eye(36, 44, 5.5) + eye(64, 44, 5.5) + e(50, 58, 6, 4.5, 0, f('#2a1f3d')) + smile(50, 65, 8),
    smiley: c(50, 50, 42, f('#ffd84a')) + eye(35, 42, 7) + eye(65, 42, 7) + p('M26 58 Q50 92 74 58Z', f('#fff')),
    heart: p('M50 90 C-14 48 8 8 32 12 Q46 14 50 28 Q54 14 68 12 C92 8 114 48 50 90Z', f('#ff4f7e')) + p('M26 28 Q18 36 22 48', 'fill="none" stroke="#fff" stroke-width="7"'),
    rainbow: ['#ff5d4a', '#ffc93c', '#5ccb5f', '#3aa0f0'].map((k, i) => l(`M${12 + i * 9} 76 V62 A${38 - i * 9} ${38 - i * 9} 0 0 1 ${88 - i * 9} 62 V76`, `stroke="${k}" stroke-width="9"`)).join('') + e(20, 80, 20, 12, 0, f('#fff')) + e(80, 80, 20, 12, 0, f('#fff')),
    butterfly: p('M48 48 Q30 8 10 22 Q0 46 26 54 Q8 62 20 82 Q40 88 48 56Z', f('#ff9fc8')) + p('M52 48 Q70 8 90 22 Q100 46 74 54 Q92 62 80 82 Q60 88 52 56Z', f('#ff9fc8')) + c(24, 34, 6, f('#ffd84a')) + c(76, 34, 6, f('#ffd84a')) + e(50, 52, 6, 24, 0, f('#8250c8')) + l('M47 28 Q42 14 34 14 M53 28 Q58 14 66 14'),
    cake: p('M22 52 H78 L70 90 H30Z', f('#7fe0dc')) + p('M16 52 Q14 34 32 36 Q36 16 52 18 Q68 18 70 36 Q86 34 84 52Z', f('#ff9fc8')) + c(52, 14, 8, f('#ff5d4a')) + l('M42 58 L45 86 M58 58 L55 86'),
  };
  const SURPRISES = [...Object.keys(TOYS), 'song', 'twinkle', 'duck', 'ball', 'crown', 'robot', 'whoosh', 'frog', 'drum', 'bell', 'joy', 'lamb', 'party'];
  const drawing = n => TOYS[n] || ICON.raw(n);

  let root, sky, layer, W = 0, H = 0, list = [], raf = 0, last = 0, round = 0, left = 0, nextIn = 0, untilToy = 3, way = 'up', bag = [], popped = 0, timers = [], tuneAt = 0;
  const rand = (a, b) => a + Math.random() * (b - a);
  const later = (fn, ms) => timers.push(setTimeout(fn, ms));

  function open(el) {
    root = el; popped = 0; list = []; round = 0; untilToy = 3; last = 0;
    const clouds = [[8, 16, 1.1, 90], [46, 9, .8, 120], [74, 27, 1, 105]].map(([x, y, s, t]) => `<svg class="drift" style="left:${x}%;top:${y}%;width:${s * 19}%;animation-duration:${t}s" viewBox="-150 -95 300 145" aria-hidden="true">${p('M-90 40 Q-140 40 -130 0 Q-120 -35 -80 -30 Q-65 -80 -10 -70 Q30 -95 65 -50 Q120 -55 125 0 Q125 40 85 40Z', 'fill="#fff" opacity=".6"')}</svg>`).join('');
    const stars = Array.from({ length: 26 }, () => `<i style="left:${rand(1, 98)}%;top:${rand(2, 70)}%"></i>`).join('');
    root.innerHTML = `<header class="bar float"><button class="b home" data-go="home" aria-label="Home">${ICON('home')}</button></header>
      <div class="tally"><svg viewBox="0 0 40 48" aria-hidden="true"><path d="M20 3C32 3 37 12 37 20C37 30 28 38 20 40C12 38 3 30 3 20C3 12 8 3 20 3ZM16 45L20 39L24 45Z" fill="#ff5d4a" stroke="#2a1f3d" stroke-width="4" stroke-linejoin="round"/></svg><span>0</span></div>
      <div class="sky" role="application" aria-label="Balloons to pop"><div class="sk s0"></div><div class="sk s1"></div><div class="sk s2"></div><div class="sk s3">${stars}</div>${clouds}
      <svg class="hills" viewBox="0 0 1000 200" preserveAspectRatio="none" aria-hidden="true"><path d="M0 90 Q220 10 470 90 T1000 60 V200 H0Z" fill="#fff" opacity=".28"/><path d="M0 140 Q300 60 620 140 T1000 120 V200 H0Z" fill="#fff" opacity=".35"/></svg>
      <svg class="air" aria-hidden="true"><g class="all" stroke="#2a1f3d" stroke-linecap="round" stroke-linejoin="round"></g></svg></div>`;
    sky = root.querySelector('.sky'); layer = root.querySelector('.all');
    resize(); touches(); startRound();
    raf = requestAnimationFrame(tick);
  }
  function close() { cancelAnimationFrame(raf); raf = 0; timers.forEach(clearTimeout); timers = []; list = []; }
  function resize() { if (!sky) return; W = sky.clientWidth; H = sky.clientHeight; }

  // rounds take turns: bottom to top, then side to side
  function startRound() {
    way = round % 2 === 0 ? 'up' : round % 4 === 1 ? 'right' : 'left';
    sky.querySelectorAll('.sk').forEach((s, i) => s.classList.toggle('on', i === round % 4));
    View.tint(['#a9e0fc', '#ffcc98', '#dabcf0', '#5f60b0'][round % 4]);
    left = 14; nextIn = .3; round++;
  }

  function add() {
    const R = Math.min(W, H) * rand(.105, .15), toy = --untilToy <= 0;
    if (toy) { untilToy = 4 + (Math.random() * 3 | 0); if (!bag.length) bag = [...SURPRISES].sort(() => Math.random() - .5); }
    const b = { R: toy ? R * 1.15 : R, toy: toy ? bag.pop() : null, t: rand(0, 6), sway: rand(.5, .9), amp: rand(.012, .03) * W, sp: rand(.85, 1.2) };
    // choose a starting lane away from the balloon before it
    const btn = root.querySelector('.home'), m = b.R * 1.15, span = way === 'up' ? W : H * .97;
    const from = m + (way === 'up' ? btn.offsetLeft + btn.offsetWidth : btn.offsetTop + btn.offsetHeight); // keep clear of the home button
    let lane; for (let i = 0; i < 8; i++) { lane = rand(from, span - m); if (Math.abs(lane - (add.last || 0)) > b.R * 2.3) break; } add.last = lane;
    if (way === 'up') { b.x0 = lane; b.y0 = H + b.R * 1.5; b.vx = 0; b.vy = -H / 7.5 * b.sp; // about 7 seconds from bottom to top
      }
    else { b.y0 = lane; b.x0 = way === 'right' ? -b.R * 1.4 : W + b.R * 1.4; b.vx = (way === 'right' ? 1 : -1) * W / 15 * b.sp; b.vy = 0; b.amp = H * .025; }
    b.gone = 0; b.x = b.x0; b.y = b.y0; b.col = COLORS[Math.random() * COLORS.length | 0];
    b.el = node(balloon(b)); layer.append(b.el); list.push(b); place(b);
  }
  // drawn around 0,0 with a radius of 100
  function balloon(b) {
    const [A, B] = b.col, body = 'M0 -112 C66 -112 98 -62 98 -8 C98 56 40 100 0 112 C-40 100 -98 56 -98 -8 C-98 -62 -66 -112 0 -112Z';
    const id = 'bc' + (balloon.n = (balloon.n || 0) + 1), pat = Math.random();
    const deco = b.toy ? '' : pat < .25 ? [[-45, -50], [25, -70], [55, -10], [-10, -5], [-60, 25], [20, 50]].map(q => c(q[0], q[1], 13, 'fill="#fff" opacity=".55" stroke="none"')).join('')
      : pat < .45 ? [-55, -5, 45].map(y => p(`M-110 ${y} Q0 ${y + 42} 110 ${y} V${y + 20} Q0 ${y + 62} -110 ${y + 20}Z`, 'fill="#fff" opacity=".45" stroke="none"')).join('') : '';
    return l('M0 126 Q26 170 0 205 T6 285', 'stroke-width="6" opacity=".55"')
      + p('M-15 130 L0 108 L15 130Z', f(B, 'stroke-width="8"'))
      + `<clipPath id="${id}"><path d="${body}"/></clipPath>`
      + p(body, f(b.toy ? '#ffffff' : A, `stroke="none" ${b.toy ? 'opacity=".6"' : ''}`))
      + `<g clip-path="url(#${id})">${deco}${b.toy ? '' : p('M98 -40 C98 56 40 100 0 112 C-30 104 -60 88 -78 60 C-10 90 70 50 60 -70Z', f(B, 'stroke="none" opacity=".45"'))}</g>`
      + (b.toy ? `<g transform="translate(-62 -66) scale(1.24)" stroke-width="5">${drawing(b.toy)}</g>` : '')
      + p(body, `fill="none" stroke-width="8" ${b.toy ? `stroke="${B}"` : ''}`)
      + p('M-66 -40 Q-60 -82 -26 -90', 'fill="none" stroke="#fff" stroke-width="13" opacity=".85"');
  }
  const node = s => { const n = document.createElementNS('http://www.w3.org/2000/svg', 'g'); n.innerHTML = s; return n; };
  const place = b => b.el.setAttribute('transform', `translate(${b.x.toFixed(1)} ${b.y.toFixed(1)}) rotate(${(Math.sin(b.t * b.sway) * 5).toFixed(1)}) scale(${(b.R / 100).toFixed(3)})`);

  function tick(now) {
    const dt = Math.min(.05, last ? (now - last) / 1000 : 0); last = now;
    if (left > 0) { nextIn -= dt; if (nextIn <= 0 && list.length < 9) { add(); left--; nextIn = way === 'up' ? rand(.55, 1.05) : rand(.75, 1.4); } }
    for (const b of [...list]) {
      b.t += dt; const slow = 1 - Math.min(1, b.gone / (b.R * 4)), zip = 1 + 2.2 * slow * slow * (3 - 2 * slow); // quick entrance, easing to a calm float
      b.x0 += b.vx * zip * dt; b.y0 += b.vy * zip * dt; b.gone += Math.abs(b.vx + b.vy) * zip * dt; const s = Math.sin(b.t * b.sway) * b.amp;
      b.x = b.x0 + (b.vx ? 0 : s); b.y = b.y0 + (b.vx ? s : 0); place(b);
      if (b.y < -b.R * 3 || b.x < -b.R * 1.6 || b.x > W + b.R * 1.6) { b.el.remove(); list.splice(list.indexOf(b), 1); }
    }
    if (!left && !list.length) { left = -1; later(startRound, 1500); }
    raf = requestAnimationFrame(tick);
  }

  function touches() {
    const down = new Set();
    const hit = ev => {
      const [x, y] = View.within(ev, sky);
      for (let i = list.length - 1; i >= 0; i--) { const b = list[i]; if (Math.hypot(b.x - x, b.y - y) < b.R * 1.2) { pop(b); return true; } }
      return false;
    };
    sky.addEventListener('pointerdown', ev => { ev.preventDefault(); try { ev.target.releasePointerCapture(ev.pointerId); } catch (_) {} SND.wake(); down.add(ev.pointerId); hit(ev); });
    sky.addEventListener('pointermove', ev => { if (down.has(ev.pointerId)) hit(ev); }); // sliding a finger pops too
    const up = ev => down.delete(ev.pointerId);
    ['pointerup', 'pointercancel', 'pointerleave'].forEach(t => sky.addEventListener(t, up));
  }

  function pop(b) {
    list.splice(list.indexOf(b), 1); b.el.remove();
    root.querySelector('.tally span').textContent = ++popped; // quiet count for bigger kids
    tuneAt = Math.max(0, Math.min(TUNE.length - 1, tuneAt + (Math.random() * 5 | 0) - 2));
    SND.balloon(TUNE[tuneAt]);
    const bits = Array.from({ length: 9 }, (_, i) => { const a = i * 40 + rand(-12, 12), d = rand(120, 190); return `<g class="bit" style="--x:${(Math.cos(a * Math.PI / 180) * d).toFixed(0)}px;--y:${(Math.sin(a * Math.PI / 180) * d).toFixed(0)}px"><path d="M-20 -9 Q4 -24 22 -4 Q10 18 -16 13Z" fill="${i % 3 ? b.col[0] : '#fff'}" stroke-width="6" transform="rotate(${a})"/></g>`; }).join('');
    show(`<circle class="puff" r="90" fill="none" stroke="#fff" stroke-width="16"/>${bits}`, b.x, b.y, b.R / 100, 800);
    if (b.toy) party(b);
  }
  function show(s, x, y, k, ms) { const n = node(s); n.setAttribute('transform', `translate(${x} ${y}) scale(${k})`); n.style.pointerEvents = 'none'; layer.append(n); later(() => n.remove(), ms); return n; }

  // the surprise grows, sparkles, then gently fades away
  function party(b) {
    const k = Math.min(W, H) / 330, m = Math.min(W, H) * .3, x = Math.max(m, Math.min(W - m, b.x)), y = Math.max(m, Math.min(H - m, b.y));
    const rays = Array.from({ length: 12 }, (_, i) => `<path d="M-9 -44 L-17 -108 H17 L9 -44Z" fill="${i % 2 ? '#fff' : '#ffe45c'}" opacity=".8" stroke="none" transform="rotate(${i * 30})"/>`).join('');
    const bits = Array.from({ length: 12 }, (_, i) => { const a = (i * 30 + 15) * Math.PI / 180, d = i % 2 ? 128 : 100; return `<g class="spk" style="--x:${(Math.cos(a) * d).toFixed(0)}px;--y:${(Math.sin(a) * d).toFixed(0)}px;animation-delay:${(i % 4) * .07}s">${i % 3 === 0 ? D.heart(0, 0, .16, f('#ff7fb5', 'stroke-width="18"')) : star(0, 0, 12, .45, 0, f(['#ffd84a', '#7fe0dc', '#ff9fc8'][i % 3], 'stroke-width="3"'))}</g>`; }).join('');
    show(`<g class="yay"><g class="rays">${rays}</g></g>${bits}<g class="prize"><g class="wob"><g transform="translate(-50 -50)" stroke-width="5">${drawing(b.toy)}</g></g></g>`, x, y, k, 2700);
    later(() => SND.play('surprise'), 90);
  }
  return { open, close, resize, _state: () => ({ way, round, left, n: list.length, list, W, H }) };
})();
