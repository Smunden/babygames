// Screen size and shape. The phone turns the app itself; body.tall marks the upright layout.
const View = (() => {
  // An installed iPhone app reports a screen that is too short by the height of the notch area,
  // which left an empty strip at the end. Use the real screen size when it is only a little bigger.
  function size() {
    let w = innerWidth, h = innerHeight;
    if (navigator.standalone === true) {
      const a = Math.min(screen.width, screen.height), b = Math.max(screen.width, screen.height), [sw, sh] = h > w ? [a, b] : [b, a];
      if (sw > w && sw - w < 100) w = sw; if (sh > h && sh - h < 100) h = sh;
    }
    return [w, h];
  }
  function fit() {
    const [w, h] = size(), B = document.body;
    B.classList.toggle('tall', h > w);
    B.classList.toggle('short', h <= 480); B.classList.toggle('large', Math.min(w, h) >= 600 && Math.max(w, h) >= 700);
    document.documentElement.style.setProperty('--vw', w + 'px'); document.documentElement.style.setProperty('--vh', h + 'px');
    B.style.setProperty('--w', w + 'px'); B.style.setProperty('--h', h + 'px');
  }
  // screen position -> position inside the app
  const pt = e => [e.clientX, e.clientY];
  const rect = el => el.getBoundingClientRect();
  // position inside an element, in pixels
  const within = (e, el) => { const p = pt(e), b = rect(el); return [p[0] - b.left, p[1] - b.top, b.width, b.height]; };
  // color behind the app: iPhones blend it into the area around the clock, so it follows each page
  function tint(col) { document.body.style.setProperty('--tint', col); const m = document.querySelector('meta[name=theme-color]'); if (m) m.content = col; }
  fit(); addEventListener('resize', fit);
  // iPhones settle on their final size a moment after turning or opening
  const again = () => [80, 350, 900].forEach(t => setTimeout(() => dispatchEvent(new Event('resize')), t));
  addEventListener('orientationchange', again); addEventListener('pageshow', again);
  const tall = () => document.body.classList.contains('tall');
  // iPhones can leave a sliver of the last answer behind; a change of color too small to see makes them redraw the whole board
  function fresh(root) { const b = root.querySelector('.board2'); if (b) b.style.backgroundColor = b.dataset.f ? (delete b.dataset.f, '#fffdf6') : (b.dataset.f = 1, '#fffdf5'); }
  return { fresh, tall, pt, rect, within, fit, tint };
})();
