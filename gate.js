// Grown-up check before sharing a picture: a small spelling puzzle that changes every time.
// It has its own letter keys, so it always faces the same way as the app. To add words, add to WORDS (no letter Y, please:
// it is sometimes a vowel, which would make the vowel puzzles unclear).
const Gate = (() => {
  const WORDS = 'BEETLE ALABAMA PUMPKIN GIRAFFE BLANKET KITCHEN POPCORN PENGUIN DOLPHIN SANDWICH CUPCAKE HAMSTER LANTERN TRACTOR PANCAKE GARDEN MITTENS ELEPHANT TORNADO SUITCASE MAILBOX PEANUT BACKPACK UMBRELLA PRETZEL AVOCADO CRICKET SNOWFLAKE MUSTARD PICTURE OKLAHOMA CHIPMUNK NOODLES DINOSAUR SPAGHETTI TEXAS TIGER LEMON BREAD HORSE'.split(' ');
  const vowel = c => 'AEIOU'.includes(c), flip = s => [...s].reverse().join('');
  const RULES = [
    [w => `Type the word <b>${w}</b> backwards`, flip],
    [w => `Type every other letter in <b>${w}</b>, starting with the first one`, w => [...w].filter((_, i) => i % 2 === 0).join('')],
    [w => `Type every other letter in <b>${w}</b>, starting with the second one`, w => [...w].filter((_, i) => i % 2).join('')],
    [w => `Type <b>${w}</b> without its vowels`, w => [...w].filter(c => !vowel(c)).join('')],
    [w => `Type only the vowels in <b>${w}</b>, in order`, w => [...w].filter(vowel).join('')],
    [w => `Type the last three letters of <b>${w}</b> backwards`, w => flip(w.slice(-3))],
    [w => `Type <b>${w}</b>, but leave off the first and last letters`, w => w.slice(1, -1)],
    [w => `Type the first three letters of <b>${w}</b>, then its last letter`, w => w.slice(0, 3) + w.slice(-1)],
  ];
  const any = n => Math.random() * n | 0;
  let lastRule = -1, lastWord = '';
  function puzzle() {
    let r, w, a; do { r = any(RULES.length); w = WORDS[any(WORDS.length)]; a = RULES[r][1](w); } while (r === lastRule || w === lastWord || a.length < 2 || a === w);
    lastRule = r; lastWord = w; return { ask: RULES[r][0](w), answer: a };
  }
  function check(what = 'share this picture') {
    return new Promise(ok => {
      let q = puzzle(), typed = '';
      const w = document.createElement('div'); w.id = 'gate';
      const key = (k, face = k, name = '') => `<button class="gk${name ? ' ' + name : ''}" data-k="${k}"${name ? ` aria-label="${{ del: 'Delete', yes: 'Done', no: 'Close' }[name]}"` : ''}>${face}</button>`;
      w.innerHTML = `<div><p class="top">For grown-ups, to ${what}:</p>${key('x', ICON('no'), 'no')}<p class="q"></p><p class="typed" aria-live="polite"></p>
        <div class="gkeys">${['QWERTYUIOP', 'ASDFGHJKL', 'ZXCVBNM'].map((row, i) => `<div>${[...row].map(c => key(c)).join('')}${i === 2 ? key('del', ICON('undo'), 'del') + key('go', ICON('yes'), 'yes') : ''}</div>`).join('')}</div></div>`;
      const $ = s => w.querySelector(s), show = () => { $('.typed').textContent = typed; };
      const ask = () => { $('.q').innerHTML = q.ask; typed = ''; show(); };
      const end = v => { removeEventListener('keydown', real); w.remove(); ok(v); };
      const press = k => {
        if (k === 'x') return end(false);
        if (k === 'del') typed = typed.slice(0, -1);
        else if (k === 'go') { if (!typed) return; if (typed === q.answer) return end(true); q = puzzle(); ask(); $('.typed').classList.add('oops'); setTimeout(() => $('.typed') && $('.typed').classList.remove('oops'), 400); return; } // wrong: a whole new puzzle
        else if (typed.length < 12) typed += k;
        show();
      };
      const real = e => { const k = { Backspace: 'del', Enter: 'go', Escape: 'x' }[e.key] || (/^[a-z]$/i.test(e.key) ? e.key.toUpperCase() : ''); if (k) { e.preventDefault(); press(k); } };
      w.onclick = e => { const t = e.target.closest('[data-k]'); if (t) { SND.play('tap'); press(t.dataset.k); } };
      addEventListener('keydown', real); document.getElementById('app').append(w); ask();
    });
  }
  return { check, _puzzle: puzzle, _rules: RULES, _words: WORDS };
})();
