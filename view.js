// Keeps the app in landscape. On an upright phone or tablet the app is turned on its side;
// in an upright computer window it sits in a wide box. Touch positions are converted to match.
const View = (() => {
  let turned = false, W = 0;
  function fit() {
    const w = innerWidth, h = innerHeight, tall = h > w, touch = matchMedia('(pointer:coarse)').matches, B = document.body;
    turned = tall && touch; W = w;
    const lw = turned ? h : w, lh = turned ? w : tall ? Math.round(w * .62) : h;
    B.classList.toggle('turned', turned); B.classList.toggle('boxed', tall && !touch);
    B.classList.toggle('short', lh <= 480); B.classList.toggle('large', lw >= 700 && lh >= 600);
    B.style.setProperty('--w', lw + 'px'); B.style.setProperty('--h', lh + 'px');
  }
  // screen position -> position inside the app
  const pt = e => turned ? [e.clientY, W - e.clientX] : [e.clientX, e.clientY];
  const rect = el => { const b = el.getBoundingClientRect(); return turned ? { left: b.top, top: W - b.right, width: b.height, height: b.width } : b; };
  // position inside an element, in pixels
  const within = (e, el) => { const p = pt(e), b = rect(el); return [p[0] - b.left, p[1] - b.top, b.width, b.height]; };
  fit(); addEventListener('resize', fit);
  return { within, fit };
})();
