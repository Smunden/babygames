// The tracing paper shared by the letters game and the numbers game.
// show(groups, color, layout): groups are lists of strokes traced one after another (capital then small letter, or digit by digit).
// layout(widths) says how big the paper is, where the middle of each group goes, where the writing lines are, how wide the strokes are,
// and how far a finger may wander from the middle of a stroke (near: one number for each group, or one for all).
const Tracer = onDone => {
  const TOP = -11;
  let P, svg, VW = 300, VH = 176, half = 0, parts = [], s = 0, pos = 0, down = null, last = null, busy = false, raf = 0, idle = 0, beat = 0, NEAR = [21];

  function open(paper) { P = paper; down = null; touches(); raf = requestAnimationFrame(demo); }
  function close() { cancelAnimationFrame(raf); raf = 0; svg = null; }

  function show(groups, color, layout) {
    busy = false; half = 0;
    P.innerHTML = `<svg class="trace" fill="none" stroke-linecap="round" stroke-linejoin="round" style="--c:${color}"><g class="lines"></g>
      ${groups.map((g, h) => `<g class="glyph g${h}">${g.map(d => `<g><path class="road" d="${d}"/><path class="mid" d="${d}"/><path class="ink" d="${d}"/></g>`).join('')}</g>`).join('')}
      <circle class="ghost" r="5"/><g class="start"><circle r="10"/><path d="M-3.5 -4.5 L4.5 0 L-3.5 4.5Z"/></g></svg><div class="won" hidden></div>`;
    svg = P.querySelector('svg');
    parts = groups.map((_, h) => [...svg.querySelector('.g' + h).children].map(n => {
      const pa = n.lastChild, len = pa.getTotalLength(), m = Math.max(1, Math.round(len / 3)), pts = Array.from({ length: m + 1 }, (_, k) => { const q = pa.getPointAtLength(len * k / m); return [q.x, q.y]; });
      pa.style.strokeDasharray = len + ' ' + (len + 40); pa.style.strokeDashoffset = len + 20; return { n, pa, len, pts };
    }));
    const span = parts.map(st => { const xs = st.flatMap(x => x.pts.map(q => q[0])); return [Math.min(...xs), Math.max(...xs)]; }), L = layout(span.map(([a, b]) => b - a));
    VW = L.w; VH = L.h; NEAR = L.near || [21]; svg.style.setProperty('--r', L.road); svg.querySelector('.start').innerHTML = `<g transform="scale(${Math.min(1, L.road * .054)})">${svg.querySelector('.start').innerHTML}</g>`; svg.querySelector('.ghost').setAttribute('r', Math.min(5, L.road * .36)); svg.setAttribute('viewBox', `0 ${TOP} ${VW} ${VH}`);
    svg.querySelector('.lines').innerHTML = L.lines.map(y => `<path d="M6 ${y} H${VW - 6} M6 ${y + 100} H${VW - 6}" stroke="#9fd0f0" stroke-width="1.6"/><path d="M6 ${y + 50} H${VW - 6}" stroke="#ff9fb8" stroke-width="1.6" stroke-dasharray="7 6"/>`).join('');
    parts.forEach((st, h) => {
      const dx = L.at[h][0] - (span[h][0] + span[h][1]) / 2, dy = L.at[h][1]; svg.querySelector('.g' + h).setAttribute('transform', `translate(${dx} ${dy})`);
      st.forEach(x => x.pts.forEach(q => { q[0] += dx; q[1] += dy; }));
    });
    begin();
  }
  // the row of little buttons at the bottom: which one is up, and which are finished
  function chips(root, at, done) {
    root.querySelectorAll('.chip').forEach((b, k) => { b.classList.toggle('on', k === at); b.classList.toggle('did', done.has(k)); });
    const chip = root.querySelector('.chip.on'), row = root.querySelector('.chips'); row.scrollLeft = chip.offsetLeft - row.clientWidth / 2 + chip.offsetWidth / 2;
  }
  function win(html, tap) { const W = P.querySelector('.won'); W.innerHTML = html; W.hidden = false; W.onclick = tap; SND.play('surprise'); }

  function begin() { s = 0; pos = 0; svg.querySelectorAll('.glyph').forEach((g, h) => g.classList.toggle('wait', h > half)); mark(); }
  const cur = () => parts[half][s];
  function mark() {
    const c = cur(), st = svg.querySelector('.start'); idle = performance.now(); if (!c || busy) { st.style.display = 'none'; return; }
    const a = c.pts[pos], b = c.pts[Math.min(c.pts.length - 1, pos + 3)], turn = Math.atan2(b[1] - a[1], b[0] - a[0]) * 180 / Math.PI;
    st.style.display = ''; st.setAttribute('transform', `translate(${a[0]} ${a[1]}) rotate(${turn})`);
    c.n.classList.add('now'); c.pa.style.strokeDashoffset = pos ? c.len * (1 - pos / (c.pts.length - 1)) : c.len + 20;
  }
  // when nobody is drawing, a little dot shows which way to go
  function demo(now) {
    raf = requestAnimationFrame(demo); const g = svg && svg.querySelector('.ghost'), c = parts[half] && cur(); if (!g) return;
    const t = now - idle - 900; if (down !== null || busy || !c || t < 0 || c.pts.length < 4) { g.style.opacity = 0; return; }
    const n = c.pts.length - 1 - pos, dur = 500 + n * 28, k = (t % (dur + 700)) / dur; if (k > 1) { g.style.opacity = 0; return; }
    const q = c.pts[pos + Math.round(n * k)]; g.setAttribute('cx', q[0]); g.setAttribute('cy', q[1]); g.style.opacity = 1;
  }
  function touches() {
    const pt = e => { const [x, y, w, h] = View.within(e, svg), k = Math.min(w / VW, h / VH); return [(x - w / 2) / k + VW / 2, (y - h / 2) / k + TOP + VH / 2]; };
    P.addEventListener('pointerdown', e => { if (busy) return; e.preventDefault(); SND.wake(); down = e.pointerId; try { P.setPointerCapture(e.pointerId); } catch (_) {} last = pt(e); feel(last); });
    P.addEventListener('pointermove', e => {
      if (down !== e.pointerId || busy) return; const q = pt(e), d = Math.hypot(q[0] - last[0], q[1] - last[1]), n = Math.max(1, Math.ceil(d / 4));
      for (let i = 1; i <= n && !busy; i++) feel([last[0] + (q[0] - last[0]) * i / n, last[1] + (q[1] - last[1]) * i / n]); last = q;
    });
    const up = e => { if (down === e.pointerId) { down = null; idle = performance.now(); } };
    P.addEventListener('pointerup', up); P.addEventListener('pointercancel', up);
  }
  // move the ink along when the finger is close to the next bit; lifting up is fine
  function feel(q) {
    const c = cur(); if (!c) return; let k = pos;
    const near = i => Math.hypot(c.pts[i][0] - q[0], c.pts[i][1] - q[1]) < (NEAR[half] || NEAR[0]);
    if (!near(Math.min(pos + 1, c.pts.length - 1)) && !near(pos)) return;
    while (k < c.pts.length - 1 && k < pos + 3 && near(k + 1)) k++;
    if (k === pos) return; pos = k; if (++beat % 5 === 0) SND.play('trace'); mark();
    if (pos >= c.pts.length - 1) strokeDone(c);
  }
  function strokeDone(c) {
    c.n.classList.remove('now'); c.n.classList.add('full'); s++; pos = 0; SND.play('bubble');
    if (s < parts[half].length) return mark();
    svg.querySelector('.g' + half).classList.add('win'); SND.play('yay');
    if (half < parts.length - 1) { half++; return begin(); }
    busy = true; mark(); onDone();
  }
  return { open, close, show, chips, win, _state: () => ({ half, s, pos, parts }) };
};
