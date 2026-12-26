// Keeps the app in landscape. On an upright phone or tablet the app is turned on its side;
// in an upright computer window it sits in a wide box. Touch positions are converted to match.
const View = (() => {
  let turned = false, W = 0;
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
    const [w, h] = size(), tall = h > w, touch = matchMedia('(pointer:coarse)').matches, B = document.body;
    turned = tall && touch; W = w;
    const lw = turned ? h : w, lh = turned ? w : tall ? Math.round(w * .62) : h;
    B.classList.toggle('turned', turned); B.classList.toggle('boxed', tall && !touch);
    B.classList.toggle('short', lh <= 480); B.classList.toggle('large', lw >= 700 && lh >= 600);
    document.documentElement.style.setProperty('--vw', w + 'px'); document.documentElement.style.setProperty('--vh', h + 'px');
    B.style.setProperty('--w', lw + 'px'); B.style.setProperty('--h', lh + 'px');
  }
  // screen position -> position inside the app
  const pt = e => turned ? [e.clientY, W - e.clientX] : [e.clientX, e.clientY];
  const rect = el => { const b = el.getBoundingClientRect(); return turned ? { left: b.top, top: W - b.right, width: b.height, height: b.width } : b; };
  // position inside an element, in pixels
  const within = (e, el) => { const p = pt(e), b = rect(el); return [p[0] - b.left, p[1] - b.top, b.width, b.height]; };
  // color behind the app: iPhones blend it into the area around the clock, so it follows each page
  function tint(col) { document.body.style.setProperty('--tint', col); const m = document.querySelector('meta[name=theme-color]'); if (m) m.content = col; }
  fit(); addEventListener('resize', fit);
  // iPhones settle on their final size a moment after turning or opening
  const again = () => [80, 350, 900].forEach(t => setTimeout(() => dispatchEvent(new Event('resize')), t));
  addEventListener('orientationchange', again); addEventListener('pageshow', again);
  return { pt, rect, within, fit, tint };
})();
