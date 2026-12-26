// Shared drawing helpers. Every picture in the app is made from these small SVG pieces.
const D = (() => {
  const c = (x, y, r, a = '') => `<circle cx="${x}" cy="${y}" r="${r}" ${a}/>`;
  const e = (x, y, w, h, rot = 0, a = '') => `<ellipse cx="${x}" cy="${y}" rx="${w}" ry="${h}" transform="rotate(${rot} ${x} ${y})" ${a}/>`;
  const p = (d, a = '') => `<path d="${d}" ${a}/>`;
  const l = (d, a = '') => `<path d="${d}" fill="none" ${a}/>`;
  const r = (x, y, w, h, q = 0, rot = 0, a = '') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${q}" transform="rotate(${rot} ${x + w / 2} ${y + h / 2})" ${a}/>`;
  // mirror a drawing left to right around the middle of a 1000-wide picture
  const m = s => s + `<g transform="matrix(-1 0 0 1 1000 0)">${s}</g>`;
  // place a drawing at x,y at scale s, keeping line thickness the same
  const g = (x, y, s, t, rot = 0, sw = 9) => `<g transform="translate(${x} ${y}) rotate(${rot}) scale(${s})" stroke-width="${sw / s}">${t}</g>`;
  const pts = (x, y, R, n, off = -90) => Array.from({ length: n }, (_, i) => {
    const a = (off + i * 360 / n) * Math.PI / 180;
    return [+(x + R * Math.cos(a)).toFixed(1), +(y + R * Math.sin(a)).toFixed(1)];
  });
  const star = (x, y, R, k = .5, rot = 0, a = '') => {
    const o = pts(x, y, R, 5, -90 + rot), i = pts(x, y, R * k, 5, -54 + rot);
    return p('M' + o.map((q, j) => q + ' L' + i[j]).join(' L') + 'Z', a);
  };
  // bumpy cloud-like outline
  const puff = (x, y, R, n, a = '', ry = R) => {
    const q = pts(0, 0, 1, n).map(([u, v]) => {
      return [u, v];
    });
    const f = Array.from({ length: n }, (_, i) => {
      const t = i * 2 * Math.PI / n;
      return [+(x + R * Math.cos(t)).toFixed(1), +(y + ry * Math.sin(t)).toFixed(1)];
    });
    let d = 'M' + f[0];
    for (let i = 1; i <= n; i++) {
      const A = f[i - 1], B = f[i % n], s = Math.hypot(A[0] - B[0], A[1] - B[1]) * .56;
      d += ` A${s.toFixed(1)} ${s.toFixed(1)} 0 0 1 ${B}`;
    }
    return p(d + 'Z', a);
  };
  const heart = (x, y, s, a = '', rot = 0) => g(x, y, s, p('M0 40 C-70 -10 -45 -55 -15 -45 Q-3 -40 0 -25 Q3 -40 15 -45 C45 -55 70 -10 0 40Z', a), rot);
  const cloud = (x, y, s) => g(x, y, s, p('M-90 40 Q-140 40 -130 0 Q-120 -35 -80 -30 Q-65 -80 -10 -70 Q30 -95 65 -50 Q120 -55 125 0 Q125 40 85 40Z'));
  const flower = (x, y, R, n = 6) => pts(x, y, R, n).map(([a, b]) => c(a, b, R * .55)).join('') + c(x, y, R * .6);
  const eye = (x, y, R) => c(x, y, R, 'fill="#1d1d2b" stroke="none"') + c(x - R * .28, y - R * .32, R * .36, 'fill="#fff" stroke="none"');
  const dot = (x, y, R) => c(x, y, R, 'fill="#1d1d2b" stroke="none"');
  const smile = (x, y, w, h = w * .5) => l(`M${x - w} ${y} Q${x} ${y + h * 2} ${x + w} ${y}`);
  return { c, e, p, l, r, m, g, pts, star, puff, heart, cloud, flower, eye, dot, smile };
})();
