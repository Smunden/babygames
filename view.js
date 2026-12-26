// Keeps the app in landscape. On an upright phone or tablet the app is turned on its side;
// in an upright computer window it sits in a wide box. Touch positions are converted to match.
const View = (() => {
  let turned = false, flip = false, W = 0, H = 0;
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
    turned = tall && touch; W = w; H = h;
    // rotation lock off: remember which side was up, so standing the phone upright doesn't turn the game over
    if (!turned && touch && Math.abs(window.orientation) === 90) flip = window.orientation === -90;
    const lw = turned ? h : w, lh = turned ? w : tall ? Math.round(w * .62) : h;
    B.classList.toggle('turned', turned); B.classList.toggle('flip', turned && flip); B.classList.toggle('boxed', tall && !touch);
    B.classList.toggle('short', lh <= 480); B.classList.toggle('large', lw >= 700 && lh >= 600);
    document.documentElement.style.setProperty('--vw', w + 'px'); document.documentElement.style.setProperty('--vh', h + 'px');
    B.style.setProperty('--w', lw + 'px'); B.style.setProperty('--h', lh + 'px');
  }
  // screen position -> position inside the app
  const pt = e => turned ? flip ? [H - e.clientY, e.clientX] : [e.clientY, W - e.clientX] : [e.clientX, e.clientY];
  const rect = el => { const b = el.getBoundingClientRect(); return turned ? { left: flip ? H - b.bottom : b.top, top: flip ? b.left : W - b.right, width: b.height, height: b.width } : b; };
  // position inside an element, in pixels
  const within = (e, el) => { const p = pt(e), b = rect(el); return [p[0] - b.left, p[1] - b.top, b.width, b.height]; };
  // color behind the app: iPhones blend it into the area around the clock, so it follows each page
  function tint(col) { document.body.style.setProperty('--tint', col); const m = document.querySelector('meta[name=theme-color]'); if (m) m.content = col; }
  fit(); addEventListener('resize', fit);
  // phones that allow it stay sideways for real (iPhones ignore this)
  try { screen.orientation.lock('landscape').catch(() => {}); } catch (e) {}
  // iPhones settle on their final size a moment after turning or opening
  const again = () => [80, 350, 900].forEach(t => setTimeout(() => dispatchEvent(new Event('resize')), t));
  addEventListener('orientationchange', again); addEventListener('pageshow', again);

  // With the phone's rotation lock on, the page can't tell which way up it is held, so the tilt sensor decides.
  // iPhones only share the sensor after someone taps the flip button and allows it; if they don't, the button flips by hand.
  let touching = 0, want = null, since = 0, allowed = false;
  const count = e => { touching = e.touches.length; };
  ['touchstart', 'touchend', 'touchcancel'].forEach(t => addEventListener(t, count, { capture: true, passive: true }));
  function setFlip(f) { if (f === flip) return; flip = f; try { localStorage.setItem('flip', f ? 1 : ''); } catch (e) {} fit(); dispatchEvent(new Event('resize')); }
  function tilt(e) {
    if (e.beta == null || e.gamma == null) return;
    document.body.classList.add('auto');
    // which edge of the phone points up: x is its right side, y its top
    const r = Math.PI / 180, x = -Math.cos(e.beta * r) * Math.sin(e.gamma * r), y = Math.sin(e.beta * r);
    if (!turned || Math.abs(x) < .35 || Math.abs(x) < Math.abs(y)) { want = null; return; }  // flat or upright: leave it alone
    const f = x < 0, now = Date.now();
    if (f !== want) { want = f; since = now; }
    if (f !== flip && now - since > 300 && !touching) setFlip(f);  // held that way a moment, and nobody is mid-drawing
  }
  // start over after permission is given, since a listener added before it may stay silent
  function listen() { removeEventListener('deviceorientation', tilt); addEventListener('deviceorientation', tilt); }
  const D = window.DeviceOrientationEvent, ask = D && D.requestPermission;
  listen();
  if (ask) Promise.resolve().then(() => D.requestPermission()).then(s => { if (s === 'granted') { allowed = true; listen(); } }).catch(() => {});
  async function turnOver() {
    let ok = false;
    if (ask && !allowed) try { ok = await D.requestPermission() === 'granted'; } catch (e) {}
    if (ok) { allowed = true; listen(); } else setFlip(!flip);
  }
  try { if (localStorage.getItem('flip')) { flip = true; fit(); } } catch (e) {}
  return { pt, rect, within, fit, tint, turnOver };
})();
