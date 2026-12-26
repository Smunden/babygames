// Coloring book: pick a page, then brush, pen, bucket or eraser. Pictures save themselves.
const Coloring = (() => {
  const COLORS = ['#e8281e', '#ff5d4a', '#ff8a3c', '#ffb02e', '#ffd83a', '#fff27a', '#c4e84a', '#5ccb4a', '#1f9d4d', '#0d6b4a', '#19b8a6', '#7fe0dc', '#58c4f5', '#2a86e8', '#2747b8', '#5a3fc0', '#9a5fd6', '#c99af0', '#f04fb0', '#ff8fc4', '#ffc9dc', '#ffe0c2', '#f2bd8c', '#c98a58', '#8f5a35', '#5b3620', '#1d1d2b', '#7a8291', '#c9ced8', '#ffffff'];
  const TOOLS = [['bucket', 'Fill bucket', 0], ['brush', 'Paint brush', 44], ['pen', 'Pen', 13], ['eraser', 'Eraser', 62], ['wipe', 'Eraser bucket', 0]];
  const S = 1000, ZOOM = 30; // ZOOM: how much of each edge is trimmed so the picture shows bigger
  let root, page = null, tool = 'bucket', color = COLORS[1], undo = [], dirty = false, timer = 0, cv, cx, wall, token = 0;
  const uri = p => 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(p.svg);

  // ---- saved pictures (kept on this device only) ----
  const mem = {};
  let dbp;
  const db = () => dbp = dbp || new Promise((ok, no) => { const q = indexedDB.open('playroom', 1); q.onupgradeneeded = () => q.result.createObjectStore('art'); q.onsuccess = () => ok(q.result); q.onerror = () => no(q.error); });
  async function put(id, v) { mem[id] = v; try { (await db()).transaction('art', 'readwrite').objectStore('art').put(v, id); } catch (_) {} }
  async function loadAll() { try { const d = await db(); await new Promise(ok => { const q = d.transaction('art').objectStore('art').openCursor(); q.onsuccess = () => { const c = q.result; if (c) { if (!(c.key in mem)) mem[c.key] = c.value; c.continue(); } else ok(); }; q.onerror = ok; }); } catch (_) {} }

  async function open(el) { root = el; await loadAll(); gallery(); }
  function close() { save(); page = null; token++; }

  function gallery() {
    page = null; token++;
    root.innerHTML = `<header class="bar"><button class="b home" data-go="home" aria-label="Home">${ICON('home')}</button></header>
      <div class="gallery">${PAGES.map(p => `<button class="thumb" data-p="${p.id}" aria-label="${p.name}">${mem[p.id] ? `<img class="art" src="${mem[p.id]}" alt="">` : ''}<img src="${uri(p)}" alt="" loading="lazy">${p.group === 'free' ? `<span class="free${mem[p.id] ? ' small' : ''}">${ICON('brush')}</span>` : ''}</button>`).join('')}</div>`;
    root.querySelector('.gallery').onclick = e => { const b = e.target.closest('[data-p]'); if (b) { SND.play('tap'); edit(PAGES.find(p => p.id === b.dataset.p)); } };
  }

  async function edit(p) {
    page = p; undo = []; dirty = false; wall = null; tool = p.group === 'free' ? 'brush' : 'bucket'; const mine = ++token;
    root.innerHTML = `<div class="easel">
      <header class="bar"><button class="b" id="cBack" aria-label="All pages">${ICON('back')}</button><span class="sp"></span>
        <button class="b" id="cUndo" aria-label="Undo">${ICON('undo')}</button><button class="b" id="cNew" aria-label="Start this page over">${ICON('paper')}</button>
        ${App.framed ? '' : `<button class="b" id="cSave" aria-label="Save picture">${ICON('save')}</button>`}</header>
      <div class="board"><div class="sq"><canvas id="cPaint" width="${S}" height="${S}"></canvas><canvas id="cLines" width="1500" height="1500"></canvas></div></div>
      <div class="kit">
        <div class="tools">${TOOLS.map(([t, n]) => `<button class="b tool" data-t="${t}" aria-label="${n}">${ICON(t)}</button>`).join('')}</div>
        <div class="crayons">${COLORS.map((c, i) => `<button class="cr" data-c="${c}" style="--c:${c}" aria-label="Color ${i + 1}"><i></i></button>`).join('')}</div>
      </div></div>`;
    const q = s => root.querySelector(s);
    cv = q('#cPaint'); cx = cv.getContext('2d', { willReadFrequently: true });
    q('#cBack').onclick = async () => { SND.play('tap'); save(); gallery(); };
    q('#cUndo').onclick = () => { SND.play('tap'); const u = undo.pop(); if (u) { cx.putImageData(u, 0, 0); touch(); } state(); };
    q('#cNew').onclick = () => { SND.play('tap'); snap(); cx.clearRect(0, 0, S, S); touch(); };
    if (q('#cSave')) q('#cSave').onclick = share;
    q('.tools').onclick = e => { const b = e.target.closest('[data-t]'); if (b) { tool = b.dataset.t; SND.play('tap'); state(); } };
    q('.crayons').onclick = e => { const b = e.target.closest('[data-c]'); if (b) { color = b.dataset.c; if (tool === 'eraser') tool = 'brush'; if (tool === 'wipe') tool = 'bucket'; SND.play('tap'); state(); } };
    paintEvents(q('.sq')); state();
    const on = q('.cr.on'); if (on) on.scrollIntoView({ inline: 'center', block: 'center' });

    const img = await pic(uri(p)); if (mine !== token) return;
    const lc = q('#cLines'), l = lc.getContext('2d', { willReadFrequently: true }); l.drawImage(img, 0, 0, 1500, 1500);
    ink(l, 1500);
    const t = document.createElement('canvas'); t.width = t.height = S; const tx = t.getContext('2d', { willReadFrequently: true }); tx.drawImage(lc, 0, 0, S, S);
    const a = tx.getImageData(0, 0, S, S).data; wall = new Uint8Array(S * S); for (let i = 0; i < wall.length; i++) wall[i] = a[i * 4 + 3] > 120 ? 1 : 0;
    if (mem[p.id]) { const old = await pic(mem[p.id]); if (mine === token && !dirty) cx.drawImage(old, 0, 0); }
  }
  const pic = src => new Promise((ok, no) => { const i = new Image(); i.onload = () => ok(i); i.onerror = no; i.src = src; });
  // turn the white parts of a line drawing see-through (eye sparkles stay white only if surrounded by paint, which looks fine)
  function ink(c, n) { const d = c.getImageData(0, 0, n, n), a = d.data; for (let i = 0; i < a.length; i += 4) { const L = (a[i] + a[i + 1] + a[i + 2]) / 3, al = a[i + 3] / 255; a[i + 3] = Math.max(0, Math.min(255, (255 - L) * 255 / 222 * al)); a[i] = 29; a[i + 1] = 29; a[i + 2] = 43; } c.putImageData(d, 0, 0); }

  function state() {
    root.style.setProperty('--c', color);
    root.querySelectorAll('.tool').forEach(b => b.classList.toggle('on', b.dataset.t === tool));
    root.querySelectorAll('.cr').forEach(b => b.classList.toggle('on', b.dataset.c === color));
    root.querySelector('#cUndo').classList.toggle('dim', !undo.length);
  }
  function snap() { undo.push(cx.getImageData(0, 0, S, S)); if (undo.length > 8) undo.shift(); state(); }
  function touch() { dirty = true; clearTimeout(timer); timer = setTimeout(save, 1500); }
  function save() { clearTimeout(timer); if (page && dirty) { dirty = false; put(page.id, cv.toDataURL('image/png')); } }

  function paintEvents(sq) {
    const at = new Map();
    const pos = e => { const [x, y, w, h] = View.within(e, sq); return [ZOOM + x / w * (S - 2 * ZOOM), ZOOM + y / h * (S - 2 * ZOOM)]; };
    const seg = (a, m, b) => { const w = TOOLS.find(t => t[0] === tool)[2]; cx.globalCompositeOperation = tool === 'eraser' ? 'destination-out' : 'source-over'; cx.strokeStyle = color; cx.lineWidth = w; cx.lineCap = cx.lineJoin = 'round'; cx.beginPath(); cx.moveTo(...a); cx.quadraticCurveTo(...m, ...b); cx.stroke(); cx.globalCompositeOperation = 'source-over'; };
    sq.addEventListener('pointerdown', e => {
      e.preventDefault(); SND.wake(); const p = pos(e);
      if (tool === 'bucket' || tool === 'wipe') { fill(p[0] | 0, p[1] | 0, tool === 'wipe'); return; }
      try { sq.setPointerCapture(e.pointerId); } catch (_) {}
      if (!at.size) snap(); at.set(e.pointerId, { last: p, mid: p }); seg(p, p, [p[0] + .1, p[1]]); touch();
    });
    sq.addEventListener('pointermove', e => {
      const s = at.get(e.pointerId); if (!s) return;
      let ev = e.getCoalescedEvents ? e.getCoalescedEvents() : []; if (!ev.length) ev = [e];
      for (const c of ev) { const p = pos(c), mid = [(s.last[0] + p[0]) / 2, (s.last[1] + p[1]) / 2]; seg(s.mid, s.last, mid); s.last = p; s.mid = mid; }
      touch();
    });
    const up = e => { const s = at.get(e.pointerId); if (s) { seg(s.mid, s.last, s.last); at.delete(e.pointerId); } };
    sq.addEventListener('pointerup', up); sq.addEventListener('pointercancel', up);
  }

  // The bucket fills everything inside the black lines, even over earlier brush strokes.
  // The eraser bucket uses the same shape but clears it back to white paper.
  // On the blank page there are no printed lines, so the edges are the child's own drawing instead.
  function drawnEdges(x, y) {
    const a = cx.getImageData(0, 0, S, S).data, on = (o, k) => 255 - (255 - a[o + k]) * a[o + 3] / 255, t = (y * S + x) * 4, T = [on(t, 0), on(t, 1), on(t, 2)], w = new Uint8Array(S * S);
    for (let i = 0; i < w.length; i++) { const o = i * 4; if (Math.abs(on(o, 0) - T[0]) + Math.abs(on(o, 1) - T[1]) + Math.abs(on(o, 2) - T[2]) > 40) w[i] = 1; }
    return w;
  }
  function fill(x, y, clear) {
    if (!wall || x < 0 || y < 0 || x >= S || y >= S) return;
    const free = page.group === 'free', wall0 = wall; if (free) wall = drawnEdges(x, y);
    try { pour(x, y, clear, free); } finally { wall = wall0; }
  }
  function pour(x, y, clear, free) {
    if (wall[y * S + x]) { // tapped right on a line: use the nearest open spot
      let best = null, bd = 1e9; for (let j = -22; j <= 22; j++) for (let i = -22; i <= 22; i++) { const u = x + i, v = y + j, d = i * i + j * j; if (u >= 0 && v >= 0 && u < S && v < S && d < bd && !wall[v * S + u]) { bd = d; best = [u, v]; } }
      if (!best) return; [x, y] = best;
    }
    snap();
    const seen = new Uint8Array(S * S); let front = [y * S + x]; seen[front[0]] = 1;
    const st = new Int32Array(S * S); let n = 1; st[0] = front[0]; const edge = [];
    while (n) {
      const i = st[--n], X = i % S;
      for (const [k, ok] of [[i - 1, X > 0], [i + 1, X < S - 1], [i - S, i >= S], [i + S, i < S * S - S]]) if (ok && !seen[k]) { if (wall[k]) { seen[k] = 2; edge.push(k); } else { seen[k] = 1; st[n++] = k; } }
    }
    // tuck the paint a few pixels under the line so no white gap shows
    front = edge; for (let r = 0; r < (free ? 0 : 3); r++) { const nx = []; for (const i of front) { const X = i % S; for (const [k, ok] of [[i - 1, X > 0], [i + 1, X < S - 1], [i - S, i >= S], [i + S, i < S * S - S]]) if (ok && !seen[k] && wall[k]) { seen[k] = 2; nx.push(k); } } front = nx; }
    const d = cx.getImageData(0, 0, S, S), a = d.data, c = parseInt(color.slice(1), 16), R = c >> 16, G = c >> 8 & 255, B = c & 255;
    for (let i = 0; i < seen.length; i++) if (seen[i]) { const o = i * 4; if (free && seen[i] === 2 && !clear) { const k = a[o + 3] / 255; a[o] = a[o] * k + R * (1 - k); a[o + 1] = a[o + 1] * k + G * (1 - k); a[o + 2] = a[o + 2] * k + B * (1 - k); a[o + 3] = 255; continue; } a[o] = R; a[o + 1] = G; a[o + 2] = B; a[o + 3] = clear ? 0 : 255; }
    cx.putImageData(d, 0, 0); SND.play(clear ? 'wipe' : 'fill'); touch();
  }

  // a quick sum for grown-ups, so little hands can't send pictures by accident
  function gate() {
    return new Promise(ok => {
      const a = 3 + Math.random() * 6 | 0, b = 3 + Math.random() * 6 | 0, s = a + b;
      const opts = [s, s + 1 + (Math.random() * 3 | 0), s - 1 - (Math.random() * 3 | 0)].sort(() => Math.random() - .5);
      const w = document.createElement('div'); w.id = 'gate';
      w.innerHTML = `<div><h2>For grown-ups</h2><p>To share this picture, tap the answer.</p><p class="q">${a} + ${b} = ?</p><div class="ans">${opts.map(n => `<button class="b" data-n="${n}">${n}</button>`).join('')}</div><button class="b" data-n="x" aria-label="Close">${ICON('no')}</button></div>`;
      w.onclick = e => { const t = e.target.closest('[data-n]'); if (e.target === w || t) { SND.play('tap'); w.remove(); ok(!!t && +t.dataset.n === s); } };
      document.getElementById('app').append(w);
    });
  }

  async function share() {
    SND.play('tap');
    if (!await gate()) return;
    const c = document.createElement('canvas'); c.width = c.height = 1500; const x = c.getContext('2d'); x.fillStyle = '#fff'; x.fillRect(0, 0, 1500, 1500);
    x.drawImage(cv, 0, 0, 1500, 1500); x.drawImage(root.querySelector('#cLines'), 0, 0);
    const blob = await new Promise(ok => c.toBlob(ok, 'image/png')), name = page.id + '.png', file = new File([blob], name, { type: 'image/png' });
    try { if (matchMedia('(pointer:coarse)').matches && navigator.canShare && navigator.canShare({ files: [file] })) { await navigator.share({ files: [file] }); return; } } catch (err) { if (err.name === 'AbortError') return; }
    const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = name; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 5000);
  }
  addEventListener('pagehide', save); document.addEventListener('visibilitychange', () => { if (document.hidden) save(); });
  return { open, close };
})();
