// Pet care: two dogs, two cats, a bunny, a hamster, a parrot and a turtle. Nothing bad ever happens; pets just ask for fun things to do.
const Pets = (() => {
  const { c, e, p, l, r, m, puff, eye, dot, pts } = D;
  const f = (col, x = '') => `fill="${col}" ${x}`;
  const PETS = [
    { id: 'poodle', name: 'Poodle', cat: 0, fur: '#f3b98a', dark: '#e59a66', lite: '#ffe3c9', bg: '#ff9fb8', wall: '#ffc6d3', floor: '#e08a5b' },
    { id: 'spot', name: 'Spotted puppy', cat: 0, fur: '#ffffff', dark: '#9a5f3a', lite: '#ffe9d6', bg: '#58c4f5', wall: '#a9e0f7', floor: '#d99a5b' },
    { id: 'tabby', name: 'Orange cat', cat: 1, fur: '#ffa24d', dark: '#e0752a', lite: '#fff0dc', bg: '#5ccb8a', wall: '#b5e8c4', floor: '#c98552' },
    { id: 'smoky', name: 'Gray cat', cat: 1, fur: '#9aa7bd', dark: '#6b7894', lite: '#eef2f8', bg: '#ffd23f', wall: '#ffe99a', floor: '#b97f5a' },
    { id: 'bunny', name: 'Bunny', cat: 0, fur: '#fffaf4', dark: '#ffb3c7', lite: '#ffe9ef', bg: '#b18cf0', wall: '#dccbfa', floor: '#c98a5f', talk: 'bunny', soft: 'nuzzle', toy: 'jingle', food: ['greens', 'hay', 'carrot', 'berry', 'water'] },
    { id: 'hamster', name: 'Hamster', cat: 0, fur: '#eda94a', dark: '#c67d2b', lite: '#fff3df', bg: '#35c6bd', wall: '#b4ece6', floor: '#d59a62', talk: 'hamster', soft: 'squeak', toy: 'wheel', food: ['seeds', 'broccoli', 'carrot', 'berry', 'water'] },
    { id: 'parrot', name: 'Parrot', cat: 0, fur: '#f2453d', dark: '#b3261f', lite: '#fff6ea', bg: '#a8dd52', wall: '#dcf3b3', floor: '#c48a5a', talk: 'parrot', soft: 'whistle', toy: 'maraca', food: ['cracker', 'seeds', 'banana', 'berry', 'water'] },
    { id: 'turtle', name: 'Turtle', cat: 0, fur: '#7ecb5f', dark: '#4b8f4a', lite: '#ffe9a8', bg: '#ff9166', wall: '#ffd2bd', floor: '#b98262', talk: 'turtle', soft: 'hum', toy: 'beach', food: ['greens', 'melon', 'carrot', 'worm', 'water'] },
  ];
  const nose = (x, y, s, col) => p(`M${x - 32 * s} ${y - 14 * s} Q${x} ${y - 34 * s} ${x + 32 * s} ${y - 14 * s} Q${x + 24 * s} ${y + 22 * s} ${x} ${y + 24 * s} Q${x - 24 * s} ${y + 22 * s} ${x - 32 * s} ${y - 14 * s}Z`, f(col));

  // what each pet says, how it sounds when petted, and its toy
  PETS.forEach(q => { q.talk = q.talk || (q.cat ? 'meow' : 'bark'); q.soft = q.soft || (q.cat ? 'purr' : 'bark'); q.toy = q.toy || (q.cat ? 'yarn' : 'ball'); });

  // a sleep mask, in the pet's own color, that shows while it's sleeping. w is how far the strap reaches around each head
  const STRAP = { poodle: 196, spot: 172, tabby: 226, smoky: 226, bunny: 208, hamster: 232, parrot: 202, turtle: 214 };
  const mask = o => `<g class="mask">${m(p(`M${500 - STRAP[o.id]} 318 L350 322 V364 L${500 - STRAP[o.id]} 352Z`, f('#fff')))}${p('M500 286 Q420 262 356 280 Q312 296 316 352 Q322 420 394 424 Q452 424 474 384 Q500 360 526 384 Q548 424 606 424 Q678 420 684 352 Q688 296 644 280 Q580 262 500 286Z', f(o.bg))}${p('M500 302 Q422 280 364 296 Q332 308 334 352 Q340 404 394 407 Q442 407 462 374 Q500 340 538 374 Q558 407 606 407 Q660 404 666 352 Q668 308 636 296 Q578 280 500 302Z', 'fill="none" stroke="#fff" stroke-width="5" stroke-dasharray="14 13"')}${m(l('M360 342 Q398 378 436 342 M368 354 L356 368 M398 361 V379 M428 354 L440 368', 'stroke-width="8"'))}</g>`;

  function art(o) {
    if (o.id === 'parrot') return bird(o); if (o.id === 'turtle') return turtle(o);
    if (o.id === 'bunny' || o.id === 'hamster') return small(o);
    const F = f(o.fur), K = f(o.dark), I = f(o.lite), po = o.id === 'poodle';
    const mouthY = o.cat ? 450 : 440, w = o.cat ? 42 : 55;
    const mouth = `<g class="m-shut">${l(`M500 ${mouthY} V${mouthY + 20} M500 ${mouthY + 20} Q${500 - w * .5} ${mouthY + 58} ${500 - w} ${mouthY + 22} M500 ${mouthY + 20} Q${500 + w * .5} ${mouthY + 58} ${500 + w} ${mouthY + 22}`)}</g>
      <g class="m-open">${e(500, mouthY + 42, 44, 34, 0, f('#7a2540'))}${e(500, mouthY + 58, 27, 17, 0, 'fill="#ff7f9f" stroke="none"')}</g>`;
    const eyes = `<g class="look">${eye(405, 345, 34)}${eye(595, 345, 34)}</g><g class="lids">${m(e(405, 345, 42, 42, 0, `fill="${o.id === 'spot' ? '#fff' : o.fur}" stroke="none"`) + l('M365 345 Q405 385 445 345'))}</g>`;
    const tail = o.cat ? p('M660 860 Q900 880 880 660 Q860 560 790 600 Q770 640 810 660 Q830 770 650 760Z', o.id === 'tabby' ? F : K)
      : po ? l('M660 780 Q760 760 790 690', `stroke-width="30"`) + l('M660 780 Q760 760 790 690', `stroke="${o.fur}" stroke-width="14"`) + puff(810, 650, 58, 9, F)
      : p('M670 800 Q850 790 850 640 Q835 590 795 620 Q800 710 650 730Z', K);
    const body = p('M355 540 Q265 860 320 910 H680 Q735 860 645 540Z', F)
      + e(500, 755, 95, 115, 0, I)
      + (o.id === 'spot' ? p('M640 600 Q560 640 610 710 Q650 750 690 720 Q680 650 660 590Z', K) : '')
      + (o.id === 'tabby' ? m(p('M322 660 L385 680 L312 705Z', K) + p('M303 750 L375 770 L300 795Z', K)) : '')
      + (po ? puff(500, 640, 128, 12, F) : '')
      + m((po ? puff(370, 850, 62, 9, F) : '') + p('M300 910 Q290 850 365 845 Q445 850 440 910 Q370 940 300 910Z', o.id === 'smoky' || o.id === 'tabby' ? I : F) + l('M350 890 V915 M390 890 V915'));
    let head;
    if (o.cat) head = m(p('M290 330 Q250 130 290 110 Q340 110 450 215Z', F) + p('M312 280 Q290 180 310 165 Q340 170 395 220Z', f('#ff9fb8')))
      + e(500, 370, 235, 195, 0, F)
      + (o.id === 'tabby' ? p('M445 183 Q465 250 478 262 Q492 210 500 178 Q508 210 522 262 Q535 250 555 183 Q500 168 445 183Z', K) : m(p('M330 235 Q380 185 460 180 Q440 270 350 290 Q300 330 272 340 Q280 280 330 235Z', K)))
      + e(500, 460, 110, 78, 0, I) + eyes
      + p('M478 422 H522 Q517 450 500 452 Q483 450 478 422Z', f('#ff7f9f')) + mouth
      + m(l('M330 430 L200 405 M330 455 L195 465 M335 480 L210 520', 'stroke-width="6"'));
    else if (po) head = m(puff(262, 420, 88, 10, F)) + e(500, 385, 205, 180, 0, F) + puff(500, 180, 112, 11, F)
      + p('M410 270 Q500 300 590 270', 'fill="none" stroke="none"') + e(500, 465, 105, 82, 0, I) + eyes + nose(500, 420, 1.15, '#2a1f3d') + mouth;
    else head = e(500, 370, 225, 200, 0, F) + p('M560 185 Q700 200 722 340 Q720 430 670 455 Q540 440 530 330 Q530 240 560 185Z', K)
      + m(p('M335 225 Q190 200 165 390 Q160 540 245 560 Q325 530 330 380Z', K))
      + eyes.replace(/(<ellipse cx="405"[^>]*fill=")#fff/g, '$1#fff') + e(500, 455, 115, 85, 0, I) + nose(500, 415, 1.2, '#2a1f3d') + mouth;
    return `<g class="tail">${tail}</g><g class="body">${body}</g><g class="head">${head}<g class="cheek">${m(e(318, 425, 30, 19, 0, 'fill="#ff7f9f" opacity=".5" stroke="none"'))}</g><g class="d-face"></g>${mask(o)}<g class="d-hat"></g></g><g class="d-neck"></g>`;
  }
  // the bunny and the hamster: buck teeth, a pink nose, and long ears or round cheeks
  function small(o) {
    const F = f(o.fur), K = f(o.dark), I = f(o.lite), bun = o.id === 'bunny', P = f('#ff8fab');
    const teeth = (y, h) => r(483, y, 17, h, 4, 0, f('#fff', 'stroke-width="6"')) + r(500, y, 17, h, 4, 0, f('#fff', 'stroke-width="6"'));
    const mouth = `<g class="m-shut">${teeth(466, 27)}${l('M500 442 V464 Q478 486 450 468 M500 464 Q522 486 550 468')}</g><g class="m-open">${e(500, 490, 38, 34, 0, f('#7a2540'))}${e(500, 507, 23, 14, 0, 'fill="#ff7f9f" stroke="none"')}${teeth(460, 25)}</g>`;
    const eyes = `<g class="look">${eye(405, 352, 34)}${eye(595, 352, 34)}</g><g class="lids">${m(e(405, 352, 42, 42, 0, `fill="${o.fur}" stroke="none"`) + l('M365 352 Q405 392 445 352'))}</g>`;
    const nose = `<g class="sniff">${p('M474 420 Q500 406 526 420 Q522 444 500 446 Q478 444 474 420Z', P)}</g>`;
    const foot = (x, w) => e(x, 898, w, 36, 0, F) + (bun ? e(x, 902, 26, 15, 0, 'fill="#ffb3c7" stroke="none"') : l(`M${x - 16} 888 V908 M${x + 10} 888 V908`, 'stroke-width="7"'));
    const body = bun
      ? p('M360 540 Q262 850 322 910 H678 Q738 850 640 540Z', F) + e(500, 760, 105, 118, 0, 'fill="#ffe9ef" stroke="none"') + m(foot(372, 92)) + m(p('M424 640 Q396 720 436 742 Q478 744 470 668', F))
      : p('M330 540 Q205 800 300 910 H700 Q795 800 670 540Z', F) + e(500, 745, 140, 142, 0, I) + m(foot(390, 62)) + m(p('M392 622 Q392 696 440 704 Q480 698 462 648', F) + l('M440 704 L434 688 M456 698 L452 682', 'stroke-width="6"'));
    const head = bun
      ? m(`<g class="ear">${p('M330 250 Q262 60 318 24 Q392 10 440 226Z', F)}${p('M350 222 Q304 86 332 62 Q374 62 408 212Z', P)}</g>`) + e(500, 385, 218, 186, 0, F) + e(500, 468, 92, 62, 0, 'fill="#ffe9ef" stroke="none"')
      : m(`<g class="ear">${c(318, 220, 68, F)}${c(322, 226, 38, P)}</g>`) + e(500, 385, 245, 198, 0, F)
        + p('M500 190 Q470 290 482 380 H518 Q530 290 500 190Z', f(o.lite, 'stroke="none"')) + m(p('M432 196 Q442 226 438 262', 'fill="none" stroke="' + o.dark + '" stroke-width="16"'))
        + `<g class="pouch">${m(e(345, 470, 112, 84, 0, f(o.lite)))}</g>` + e(500, 472, 96, 70, 0, f(o.lite, 'stroke="none"'));
    const whisk = m(l('M352 448 L222 426 M350 470 L214 474 M356 492 L230 520', 'stroke-width="6"'));
    const tail = bun ? puff(735, 800, 66, 9, F) : p('M690 850 Q770 850 772 810 Q740 796 690 812Z', P);
    return `<g class="tail">${tail}</g><g class="body">${body}</g><g class="head">${head}${eyes}${whisk}${nose}${mouth}<g class="cheek">${m(e(bun ? 318 : 300, 436, 30, 19, 0, 'fill="#ff7f9f" opacity=".5" stroke="none"'))}</g><g class="d-face"></g>${mask(o)}<g class="d-hat"></g></g><g class="d-neck"></g>`;
  }
  const lids = o => `<g class="look">${eye(405, 350, 34)}${eye(595, 350, 34)}</g><g class="lids">${m(e(405, 350, 42, 42, 0, `fill="${o.id === 'parrot' ? o.lite : o.fur}" stroke="none"`) + l('M365 350 Q405 390 445 350'))}</g>`;
  const extras = (o, x, y) => `<g class="cheek">${m(e(x, y, 28, 18, 0, 'fill="#ff7f9f" opacity=".5" stroke="none"'))}</g><g class="d-face"></g>${mask(o)}<g class="d-hat"></g>`;
  // the parrot: red with yellow and blue wings that flap when it's happy
  function bird(o) {
    const F = f(o.fur), B = f('#3a86e0'), Y = f('#ffd23f'), O = f('#f2a13a');
    const tail = p('M620 800 L830 905 Q856 930 822 938 L620 890Z', B) + p('M620 770 L800 838 Q830 862 798 872 L620 850Z', Y);
    const toes = e(385, 908, 24, 18, 0, O) + e(425, 914, 24, 18, 0, O) + e(463, 908, 24, 18, 0, O);
    const body = m(toes) + p('M370 520 Q265 700 330 840 Q400 915 500 915 Q600 915 670 840 Q735 700 630 520Z', F)
      + p('M500 610 Q395 640 400 760 Q415 870 500 875 Q585 870 600 760 Q605 640 500 610Z', f('#ff8a6b')) + l('M455 690 Q470 712 485 690 M515 690 Q530 712 545 690 M485 745 Q500 767 515 745 M440 770 Q455 792 470 770 M530 770 Q545 792 560 770', 'stroke="#d9483a" stroke-width="7"')
      ; const wing = `${p('M372 560 Q262 640 246 838 Q262 862 284 838 Q292 872 318 842 Q330 868 352 832 Q404 700 372 560Z', B)}${p('M372 560 Q276 630 264 752 Q282 772 300 750 Q312 776 332 750 Q346 768 366 744 Q392 650 372 560Z', Y)}${p('M372 556 Q292 610 284 672 Q304 690 322 670 Q338 690 356 668 Q378 680 386 650Z', F)}`;
    // one wing can lift up and hold the maraca
    const wings = `<g class="wing holds"><g class="mar" transform="translate(296 812) rotate(-120)">${r(-13, -96, 26, 130, 12, 0, f('#a8612f'))}${e(0, -142, 62, 72, 0, f('#ff5d4a'))}${p('M-61 -158 Q0 -130 61 -158 Q66 -140 60 -124 Q0 -96 -60 -124 Q-66 -140 -61 -158Z', f('#ffd84a'))}${[-28, 0, 28].map(x => c(x, -184 + Math.abs(x) * .3, 7, f('#fff', 'stroke="none"'))).join('')}</g>${wing}</g><g transform="matrix(-1 0 0 1 1000 0)"><g class="wing">${wing}</g></g>`;
    const beak = `<g class="m-shut">${p('M462 462 Q500 528 538 462Z', f('#3b3446'))}</g><g class="m-open">${p('M456 462 Q462 560 500 562 Q538 560 544 462Z', f('#3b3446'))}${e(500, 512, 22, 26, 0, 'fill="#ff7f9f" stroke="none"')}</g>` + p('M500 372 Q428 376 430 440 Q432 474 470 472 Q488 476 500 512 Q512 476 530 472 Q568 474 570 440 Q572 376 500 372Z', f('#ffc34d')) + m(dot(478, 404, 5)) + l('M452 428 Q456 408 468 398', 'stroke="#fff" stroke-width="8"');
    const head = m(p('M478 210 Q420 168 396 96 Q440 84 492 190Z', Y)) + p('M470 214 Q464 110 500 52 Q536 110 530 214Z', F) + e(500, 375, 212, 188, 0, F) + m(e(398, 372, 88, 96, 0, f(o.lite, 'stroke-width="6"')) + l('M338 408 Q352 418 366 410 M350 436 Q364 444 378 434', 'stroke="#f2453d" stroke-width="6"')) + lids(o) + beak;
    return `<g class="tail">${tail}</g><g class="body">${body}${wings}</g><g class="head">${head}${extras(o, 330, 470)}</g><g class="d-neck"></g>`;
  }
  // the turtle: its head sits behind its tummy plate, so it can duck into the shell
  function turtle(o) {
    const F = f(o.fur), S = f('#c9793f'), y = 440;
    const shell = e(500, 715, 318, 222, 0, f('#8f5128')) + e(500, 705, 278, 190, 0, S) + m(l('M330 600 L262 660 M250 720 L300 760 M300 760 L270 830 M330 600 L352 560', 'stroke="#8f5128" stroke-width="12"'));
    const limb = m(p('M352 640 Q250 640 226 716 Q226 760 272 752 Q330 740 372 716Z', F) + e(372, 890, 84, 46, 0, F) + l('M340 888 V912 M372 892 V918 M404 888 V912', 'stroke-width="7"'));
    const plate = p('M390 560 Q318 640 334 780 Q356 900 500 900 Q644 900 666 780 Q682 640 610 560 Q500 590 390 560Z', f(o.lite)) + l('M500 576 V898 M346 672 Q500 700 654 672 M338 782 Q500 812 662 782', 'stroke="#d9ae55" stroke-width="8"');
    const mouth = `<g class="m-shut">${l(`M436 ${y} Q500 ${y + 62} 564 ${y}`)}</g><g class="m-open">${p(`M436 ${y} H564 Q560 ${y + 84} 500 ${y + 86} Q440 ${y + 84} 436 ${y}Z`, f('#7a2540'))}${e(500, y + 62, 32, 18, 0, 'fill="#ff7f9f" stroke="none"')}</g>`;
    const head = p('M420 500 H580 L600 640 H400Z', F) + e(500, 375, 222, 186, 0, F) + m(c(372, 246, 15, f('#5fb04a', 'stroke="none"')) + c(420, 222, 11, f('#5fb04a', 'stroke="none"')) + dot(482, 405, 5)) + c(500, 232, 16, f('#5fb04a', 'stroke="none"')) + lids(o) + mouth;
    return `<g class="tail">${p('M745 850 Q850 880 842 905 Q780 920 720 890Z', F)}</g><g class="body">${shell}</g><g class="duck"><g class="head">${head}${extras(o, 336, 430)}</g></g><g class="body">${limb}${plate}</g><g class="d-neck"></g>`;
  }
  const wrap = (s, vb, cls = '') => `<svg class="${cls}" viewBox="${vb}"><g stroke="#2a1f3d" stroke-width="9" stroke-linecap="round" stroke-linejoin="round">${s}</g></svg>`;
  // on the menu each pet is a sticker: a thick outline in its own color with a thin dark edge
  const portrait = i => { const a = art(PETS[i]); return wrap(`<g class="halo ink">${a}</g><g class="halo">${a}</g>${a}`, '120 40 780 920', 'pt'); };

  const SUB = { food: ['kibble', 'fish', 'carrot', 'bone', 'water'], bath: ['soap', 'shower', 'towel'], dress: ['bow', 'party', 'crown', 'shades', 'scarf'] };
  const LAB = { food: 'Food', bath: 'Bath', comb: 'Brush', ball: 'Toy', sleep: 'Sleep', dress: 'Dress up', kibble: 'Pet food', bone: 'Treat', greens: 'Lettuce', hay: 'Hay', berry: 'Strawberry', seeds: 'Sunflower seeds', broccoli: 'Broccoli', cracker: 'Cracker', banana: 'Banana', melon: 'Watermelon', worm: 'Worm', bow: 'Bow', party: 'Party hat', shades: 'Sunglasses' };
  // foods that share a bite sound
  const BITE = { water: 'lap', greens: 'leaf', hay: 'leaf', berry: 'fish', broccoli: 'carrot', cracker: 'carrot', banana: 'fish', melon: 'fish', worm: 'slurp' };
  const menu = n => (n === 'food' && o.food) || SUB[n] || [], isFood = n => menu('food').includes(n);
  const HAT = { bow: [620, 200, 1.7], party: [500, 95, 2.1], crown: [500, 130, 2.5] };
  const MUD = [[380, 260, 1], [655, 440, .9], [420, 640, 1.1], [590, 700, 1.2], [320, 440, .8], [500, 760, .9]];
  const KNOT = [[330, 300], [670, 290], [400, 600], [610, 610], [350, 740], [650, 760], [500, 210]];

  const MOSS = [[262, 650], [738, 655], [410, 640], [610, 720], [390, 830], [640, 840], [500, 280]];
  let root, svg, pet, o, mode = null, tool = null, wish = null, timers = [], mud = [], knots = [], foam = [], drips = 0, drag = null, last = [0, 0], asleep = false, food = null, bites = 0, biteAt = 0, dress = {}, rub = 0, ballRaf = 0, blink = 0, spin = 0, turned = 0, wheelRaf = 0;
  const later = (fn, ms) => { const t = setTimeout(fn, ms); timers.push(t); return t; };
  const g = s => svg.querySelector(s);

  function open(el) { root = el; choose(); }
  function close() { pour(false); drag = null; timers.forEach(clearTimeout); timers = []; clearInterval(blink); cancelAnimationFrame(ballRaf); cancelAnimationFrame(wheelRaf); hushed(); wheelRaf = 0; spin = 0; o = null; }
  function choose() {
    close(); View.tint('#bfe9ff');
    root.innerHTML = `<header class="bar float"><button class="b home" data-go="home" aria-label="Home">${ICON('home')}</button></header>
      ${document.querySelector('.yard').outerHTML}<div class="pick">${PETS.map((q, i) => `<button data-pet="${i}" aria-label="${q.name}" style="--k:${q.bg}">${portrait(i)}</button>`).join('')}</div>`;
    root.querySelector('.pick').onclick = ev => { const b = ev.target.closest('[data-pet]'); if (b) room(PETS[b.dataset.pet]); };
  }

  function room(q) {
    o = q; View.tint(o.wall); mode = tool = wish = null; foam = []; drips = 0; asleep = false; food = null; drag = null; eating = 0;
    try { dress = JSON.parse(localStorage.getItem('dress-' + o.id)) || {}; } catch (_) { dress = {}; }
    const toy = o.toy;
    root.innerHTML = `<header class="bar float"><button class="b" id="pBack" aria-label="All pets">${ICON('back')}</button></header>
      <div class="room" style="--wall:${o.wall};--floor:${o.floor}">${wrap(`
        <g class="set">${r(-3000, -3000, 7000, 3800, 0, 0, f(o.wall, 'stroke="none"'))}${Array.from({ length: 41 }, (_, i) => r(-2000 + i * 125, -3000, 46, 3800, 0, 0, 'fill="#fff" opacity=".28" stroke="none"')).join('')}
          ${r(-3000, 800, 7000, 3000, 0, 0, f(o.floor, 'stroke="none"'))}${r(-3000, 775, 7000, 34, 0, 0, f('#fff'))}
          ${r(40, 90, 230, 270, 14, 0, f('#8fdcff', 'class="sky"'))}${c(205, 160, 34, f('#ffd84a', 'class="orb"'))}${l('M155 90 V360 M40 225 H270')}${r(20, 352, 270, 26, 8, 0, f('#fff'))}
          ${e(500, 915, 440, 78, 0, f(o.bg))}${e(500, 915, 360, 54, 0, 'fill="none" stroke="#fff" stroke-dasharray="26 24"')}</g>
        ${toy === 'wheel' ? `<g id="wheel" style="display:none">${l('M500 500 L250 950 M500 500 L750 950', 'stroke-width="34"')}${l('M500 500 L250 950 M500 500 L750 950', 'stroke="#ffc93c" stroke-width="17"')}<g id="spin">${c(500, 500, 455, f('#dff5ff'))}${l('M500 45 V955 M45 500 H955 M178 178 L822 822 M822 178 L178 822')}${c(500, 500, 440, 'fill="none" stroke-width="44"')}${c(500, 500, 440, 'fill="none" stroke="#ff7fb5" stroke-width="28"')}${[0, 1, 2, 3, 4, 5, 6, 7].map(i => `<g transform="rotate(${22.5 + i * 45} 500 500)">${c(500, 60, 11, f('#ffe45c', 'stroke-width="5"'))}</g>`).join('')}</g></g>` : ''}
        <g id="pet" class="pet">${art(o)}<g id="mud"></g><g id="knots"></g><g id="foam"></g><g id="drips"></g></g>
        <g id="tub"><path d="M150 760 H850 Q840 950 700 960 H300 Q160 950 150 760Z" fill="#fff"/><path d="M190 850 Q230 930 320 930" fill="none" stroke="#cfe6f5" stroke-width="16"/>${r(120, 735, 760, 54, 27, 0, f('#ff9fc8'))}${l('M290 962 L270 1000 M710 962 L730 1000', 'stroke-width="18"')}</g>
        <g id="wish" role="img"><g class="wb">${c(745, 270, 14, f('#fff'))}${c(785, 232, 21, f('#fff'))}${c(872, 140, 104, f('#fff'))}<g id="wi" transform="translate(806 74) scale(1.32)" stroke-width="5"></g></g></g>
        <g id="ball" style="display:none" stroke-width="5">${ICON.raw(toy)}</g>
        <g id="held" style="display:none" stroke-width="5"></g><g id="fx"></g>`, '0 0 1000 1000', 'scene')}<div class="night"></div></div>
      <div class="sub"></div>
      <footer class="bar tray">${['food', 'bath', 'comb', 'ball', 'sleep', 'dress'].map(t => `<button class="b tool" data-m="${t}" aria-label="${LAB[t]}">${ICON(t === 'ball' ? toy : t)}</button>`).join('')}</footer>`;
    svg = root.querySelector('.scene'); pet = g('#pet');
    root.querySelector('#pBack').onclick = () => { SND.play('tap'); choose(); };
    MUDDY(true); TANGLE(true); wear();
    const area = root.querySelector('.room'), tray = root.querySelector('.tray'), sub = root.querySelector('.sub');
    // tools can be tapped and then used, or dragged straight from the tray onto the pet
    const grab = ev => {
      const b = ev.target.closest('[data-m],[data-x]'); if (!b) return; ev.preventDefault(); SND.play('tap');
      if (b.dataset.m) setMode(b.dataset.m); else setTool(b.dataset.x);
      if (tool) begin(ev);
    };
    tray.addEventListener('pointerdown', grab); sub.addEventListener('pointerdown', grab);
    const key = ev => { if (ev.detail === 0) { const b = ev.target.closest('[data-m],[data-x]'); if (b) b.dataset.m ? setMode(b.dataset.m) : setTool(b.dataset.x); } };
    tray.onclick = key; sub.onclick = key;
    area.addEventListener('pointerdown', ev => { ev.preventDefault(); SND.wake(); if (asleep) return wakeUp(); begin(ev); });
    blink = setInterval(() => { if (pet && !asleep) { pet.classList.add('blink'); setTimeout(() => pet.classList.remove('blink'), 140); } }, 3600);
    paint(); hop(); talk(); later(nextWish, 1100);
  }

  // ---- dragging ----
  const pt = ev => { const [x, y, w, h] = View.within(ev, root.querySelector('.room')), s = Math.min(w, h) / 1000; return [(x - w / 2) / s + 500, (y - h / 2) / s + 500]; };
  // the shower keeps running (sound, drops and rinsing) while it is held, even if the hand is still
  let tap = 0;
  function pour(on) { clearInterval(tap); SND.water(on); if (on) tap = setInterval(() => o && drag !== null && tool === 'shower' ? at(last, 9) : pour(false), 70); }
  function begin(ev) { drag = ev.pointerId; last = pt(ev); rub = 0; pour(tool === 'shower'); if (tool === 'ball') { if (o.toy === 'wheel') push(260); else if (o.toy === 'maraca') { shook = 0; sing(); } else { cancelAnimationFrame(ballRaf); g('#ball').style.display = ''; } } if (tool && isFood(tool)) { food = tool; bites = 0; } at(last, 0); }
  addEventListener('pointermove', ev => { if (!o || drag !== ev.pointerId) return; const q = pt(ev), d = Math.hypot(q[0] - last[0], q[1] - last[1]); at(q, d); last = q; });
  const done = ev => { if (!o || drag !== ev.pointerId) return; drag = null; pour(false); g('#held').style.display = 'none'; look(500, 420); pet.classList.remove('open', 'want'); if (tool === 'ball' && o.toy !== 'wheel' && o.toy !== 'maraca') drop(); };
  addEventListener('pointerup', done); addEventListener('pointercancel', done);

  const onPet = ([x, y]) => ((x - 500) / 290) ** 2 + ((y - 370) / 260) ** 2 < 1 || (x > 270 && x < 730 && y > 480 && y < 930);
  const look = (x, y) => { const L = g('.look'); if (L) L.setAttribute('transform', `translate(${Math.max(-13, Math.min(13, (x - 500) / 28)).toFixed(1)} ${Math.max(-10, Math.min(12, (y - 370) / 32)).toFixed(1)})`); };
  const held = (n, x, y, s) => { const h = g('#held'); h.style.display = ''; if (h.dataset.n !== n) { h.dataset.n = n; h.innerHTML = ICON.raw(n); } h.setAttribute('transform', `translate(${x - 50 * s} ${y - 50 * s}) scale(${s})`); };

  function at(q, d) {
    const [x, y] = q, on = onPet(q); look(x, y); rub += on ? d : 0; const tick = rub > 34; if (tick) rub = 0;
    if (!tool) { if (tick) { happy(500); if (Math.random() < .3) fx('heart', x, y - 40); if (Math.random() < .12) SND.play(o.soft); } return; }
    if (tool === 'comb') {
      held('comb', x + 20, y - 10, 2);
      if (tick) { SND.rub('comb'); happy(500);
        for (const k of [...knots]) if (Math.hypot(k.x - x, k.y - y) < 110) { k.hp--; k.el.setAttribute('opacity', .35 + k.hp * .16); if (k.hp <= 0) { k.el.remove(); knots.splice(knots.indexOf(k), 1); fx('spark', k.x, k.y); if (!knots.length) win('comb'); } } }
    } else if (tool === 'soap') {
      held('soap', x, y, 1.9);
      if ((tick || (on && !d)) && foam.length < 60) { SND.rub('soap'); const B = [x + rnd(50), Math.min(730, y + rnd(50)), 24 + Math.random() * 26]; const el = add('#foam', c(0, 0, B[2], 'fill="#fff" stroke="#9fd8f5" stroke-width="5"') + c(-B[2] * .3, -B[2] * .35, B[2] * .2, 'fill="#d6f1ff" stroke="none"')); el.setAttribute('transform', `translate(${B[0]} ${B[1]})`); foam.push({ x: B[0], y: B[1], el }); fade(x, y, .3); }
    } else if (tool === 'shower') {
      held('shower', x + 8, y - 60, 2.2);
      if (Math.random() < .5) { fx('drop', x + rnd(60), y + 10); }
      for (const b of [...foam]) if (Math.abs(b.x - x) < 95 && b.y > y - 60 && b.y < y + 330 && Math.random() < .4) { b.el.remove(); foam.splice(foam.indexOf(b), 1); }
      if (tick) { fade(x, y + 60, .2, 170); if (drips < 9) { drips++; const D1 = add('#drips', p('M0 -20 Q22 12 0 18 Q-22 12 0 -20Z', f('#58b8f5', 'stroke-width="5"'))); D1.setAttribute('transform', `translate(${330 + Math.random() * 340} ${250 + Math.random() * 450})`); }
        if (tick && foam.length < 5) { foam.forEach(b => b.el.remove()); foam = []; }
        if (!foam.length && !mud.length) hint('towel'); }
    } else if (tool === 'towel') {
      held('towel', x, y, 2.2);
      if (tick) { SND.rub('towel'); happy(400); for (const el of [...g('#drips').children]) { const k = el.getAttribute('transform').match(/[\d.]+/g).map(Number); if (Math.hypot(k[0] - x, k[1] - y) < 130) { el.remove(); drips--; if (!drips) { hint(); shake(); SND.play('shake'); if (!foam.length && !mud.length) later(() => win('bath'), 650); } } } }
    } else if (tool === 'ball') { if (o.toy === 'wheel') push(d); else if (o.toy === 'maraca') shaker(d); else ball(x, y); }
    else if (isFood(tool) && food) {
      const near = Math.hypot(x - 500, y - 480) < 170; pet.classList.toggle('want', near || Math.hypot(x - 500, y - 480) < 330);
      held(food, x, y, 1.9 * (1 - bites * .2)); if (near && !eating) chomp();
    }
  }
  let eating = 0;
  function chomp() {
    if (!food || drag === null || !o) { eating = 0; return; }
    eating = 1; bites++; SND.play(BITE[food] || food); pet.classList.add('chew'); later(() => pet.classList.remove('chew'), 300);
    for (let i = 0; i < 3; i++) fx(food === 'water' ? 'drop' : 'crumb', 500 + rnd(70), 500);
    if (bites >= 4) { const food0 = food; food = null; g('#held').style.display = 'none'; pet.classList.remove('want'); later(() => { eating = 0; if (food0 === 'water') SND.play('gulp'); happy(1200); fx('heart', 420, 300); fx('heart', 580, 280); win('food'); }, 320); return; }
    held(food, last[0], last[1], 1.9 * (1 - bites * .2));
    later(() => { if (food && drag !== null && Math.hypot(last[0] - 500, last[1] - 480) < 190) chomp(); else eating = 0; }, 420);
  }
  const rnd = n => (Math.random() * 2 - 1) * n;
  const add = (sel, s) => { const n = document.createElementNS('http://www.w3.org/2000/svg', 'g'); n.innerHTML = s; g(sel).append(n); return n; };
  function fade(x, y, by, R = 125) { for (const k of [...mud]) if (Math.hypot(k.x - x, k.y - y) < R) { k.o -= by; k.el.setAttribute('opacity', Math.max(0, k.o)); if (k.o <= 0) { k.el.remove(); mud.splice(mud.indexOf(k), 1); fx('spark', k.x, k.y); } } }

  function MUDDY(some) { g('#mud').innerHTML = ''; mud = MUD.filter((_, i) => !some || i % 2 === 0).map(([x, y, s]) => { const el = add('#mud', puff(0, 0, 46 * s, 7, f('#7a4f33', 'stroke="none"'), 32 * s) + c(58 * s, 24 * s, 9 * s, f('#7a4f33', 'stroke="none"')) + c(-54 * s, -22 * s, 7 * s, f('#7a4f33', 'stroke="none"'))); el.setAttribute('transform', `translate(${x} ${y})`); return { x, y, o: 1, el }; }); }
  function TANGLE(some) { g('#knots').innerHTML = ''; knots = (o.id === 'turtle' ? MOSS : KNOT).filter((_, i) => !some || i % 2).map(([x, y], i) => { const el = add('#knots', o.id === 'turtle' ? puff(0, 0, 40, 7, f('#2f9e6e', 'stroke-width="6"'), 28) + c(-10, -4, 6, f('#8be0b0', 'stroke="none"')) + c(14, 6, 5, f('#8be0b0', 'stroke="none"')) : o.id === 'parrot' ? [-42, 0, 42].map(a => `<g transform="rotate(${a})">${p('M0 22 Q-20 -14 0 -50 Q20 -14 0 22Z', f('#ff7a5c', 'stroke-width="6"'))}${l('M0 12 V-26', 'stroke-width="4"')}</g>`).join('') : l('M-38 10 Q-30 -40 0 -14 Q30 14 14 -26 Q0 -52 -16 -20 Q-26 20 14 20 Q46 14 36 -20 M-10 -30 L-24 -56 M12 -34 L22 -62 M34 0 L58 -8 M-34 4 L-58 14', `stroke="${o.dark === '#9a5f3a' ? '#5b3620' : '#3d2f52'}" stroke-width="7"`)); el.setAttribute('transform', `translate(${x} ${y}) rotate(${i * 50})`); return { x, y, hp: 4, el }; }); }

  // ---- the hamster's wheel: each tap or swipe makes it go faster, then it slowly stops ----
  function push(d) { spin = Math.min(9, spin + d * .012); if (!wheelRaf) { turned = 0; let t0 = 0, a = +(g('#spin').dataset.a || 0), hit = 0, cheered = false;
    const go = t => {
      if (!o || mode !== 'ball') return stopWheel(); const k = t0 ? Math.min(3, (t - t0) / 16.7) : 1; t0 = t;
      a += spin * k; turned += spin * k; spin *= Math.pow(.986, k); const n = g('#spin'); n.dataset.a = a % 360; n.setAttribute('transform', `rotate(${(a % 360).toFixed(1)} 500 500)`);
      pet.classList.toggle('run', spin > 1.2); if (turned - hit > 45) { hit = turned; SND.play('wheel'); }
      if (!cheered && turned > 420) { cheered = true; love(); }
      if (spin > .15) wheelRaf = requestAnimationFrame(go); else stopWheel();
    };
    wheelRaf = requestAnimationFrame(go); } }
  function stopWheel() { cancelAnimationFrame(wheelRaf); wheelRaf = 0; spin = 0; if (pet) pet.classList.remove('run'); }

  // ---- the parrot holds its maraca, shakes it and sings La Cucaracha. Rubbing the screen shakes it some more ----
  const SONG = (() => { const P = [60, .5, 60, .5, 60, .5, 65, 1.5, 69, 1], Q = [60, .5, 60, .5, 60, .5, 64, 1.5, 67, 1]; return [...P, ...P, 65, 1, 65, .5, 64, .5, 64, .5, 62, .5, 62, .5, 60, 1.5, ...Q, ...Q, 72, 1, 74, .5, 72, .5, 70, .5, 69, .5, 67, .5, 65, 1.5]; })();
  const PACE = 390; let song = [], shook = 0;
  function hushed() { song.forEach(clearTimeout); song = []; if (pet) pet.classList.remove('sing', 'jam'); }
  const rattle = () => { SND.play('maraca'); cls('jam', 200); };
  function sing() {
    if (song.length) return rattle();
    const soon = (fn, ms) => song.push(later(() => o && fn(), ms)); let t = 350;
    for (let i = 0; i < SONG.length; i += 2) {
      const n = SONG[i], d = SONG[i + 1] * PACE;
      soon(() => { SND.sing(n + 12, d * .85 / 1000); cls('sing', d * .6); if (i % 6 === 0) fx('note', 775 + rnd(45), 440); }, t); t += d;
    }
    for (let k = 350, i = 0; k < t; k += PACE / (i % 4 === 2 ? 2 : 1), i++) soon(rattle, k);
    for (let k = 350; k < t - PACE; k += PACE * 2) soon(() => cls('dance', PACE * 1.9), k);
    soon(() => { song = []; love(); }, t + 150);
  }
  function shaker(d) { shook += d; if (shook > 90) { shook = 0; rattle(); } }

  // ---- ball ----
  function ball(x, y, a = 0) { g('#ball').setAttribute('transform', `translate(${x} ${y}) rotate(${a}) scale(1.7) translate(-50 -50)`); }
  // The toy is tossed up and bounces a few times while the pet watches. Then the pet shows it the love.
  function drop() {
    const G = 1.5; let x = Math.max(150, Math.min(850, last[0])), y = Math.max(60, Math.min(860, last[1])), vy = -Math.sqrt(2 * G * Math.max(0, y - 260)), vx = x < 500 ? 7 : -7, a = 0, n = 0, t0 = 0;
    const go = t => {
      if (!o) return; const k = t0 ? Math.min(3, (t - t0) / 16.7) : 1; t0 = t;
      vy += G * k; y += vy * k; x += vx * k; a += vx * 1.6 * k; if (x < 90) vx = Math.abs(vx); if (x > 910) vx = -Math.abs(vx);
      if (y > 890) { y = 890; if (vy > 6) SND.play(o.toy === 'ball' ? 'bounce' : o.toy); vy *= -.78; vx *= .9; if (++n === 1 && o.id === 'turtle') cls('tuck', 1100); if (n === 3) { if (o.id === 'turtle') { pet.classList.remove('tuck'); SND.play('pop'); } love(); } }
      look(x, y); ball(x, y, a); if (n < 11) ballRaf = requestAnimationFrame(go); else look(500, 420);
    };
    cancelAnimationFrame(ballRaf); ballRaf = requestAnimationFrame(go);
  }
  function love() { happy(1100); hop(); talk(); fx('heart', 420, 230); fx('heart', 590, 210); later(() => win('ball'), 700); }

  // ---- moods ----
  const cls = (n, ms) => { pet.classList.remove(n); void pet.getBoundingClientRect(); pet.classList.add(n); clearTimeout(pet['_' + n]); pet['_' + n] = later(() => pet.classList.remove(n), ms); };
  const happy = ms => cls('happy', ms), hop = () => cls('hop', 700), shake = () => { cls('shake', 700); for (let i = 0; i < 8; i++) fx('drop', 500 + rnd(260), 300 + rnd(120)); };
  const talk = () => SND.play(o.talk);
  function fx(k, x, y) {
    const S1 = { heart: p('M0 40 C-70 -10 -45 -55 -15 -45 Q-3 -40 0 -25 Q3 -40 15 -45 C45 -55 70 -10 0 40Z', f('#ff4f7e')), spark: D.star(0, 0, 38, .42, 0, f('#ffe45c')), drop: p('M0 -18 Q18 10 0 15 Q-18 10 0 -18Z', f('#58b8f5', 'stroke-width="4"')), crumb: c(0, 0, 9, f('#a8612f', 'stroke-width="4"')), note: p('M-14 26 V-26 L22 -34 V16', 'fill="none" stroke-width="8"') + e(-24, 28, 13, 10, -20, f('#8f6be8')) + e(12, 18, 13, 10, -20, f('#8f6be8')), z: l('M-22 -24 H22 L-22 24 H22', 'stroke="#fff" stroke-width="13"') };
    const box = g('#fx'); if (box.childElementCount > 40) return; const n = add('#fx', `<g class="f-${k}">${S1[k]}</g>`); n.setAttribute('transform', `translate(${x} ${y})`); setTimeout(() => n.remove(), k === 'z' ? 2400 : 1000);
  }

  // ---- wishes: a gentle idea for what to do next ----
  function nextWish() {
    if (!o) return; let list = ['food', 'bath', 'comb', 'ball', 'sleep'].filter(w => w !== wish && w !== prev); wish = list[Math.random() * list.length | 0];
    if (wish === 'bath' && mud.length < 4) MUDDY(); if (wish === 'comb' && knots.length < 4) TANGLE();
    g('#wi').innerHTML = ICON.raw(wish === 'ball' ? o.toy : wish === 'food' && o.food ? o.food[0] : wish); g('#wish').setAttribute('aria-label', LAB[wish]); g('#wish').classList.add('show');
  }
  let prev = null;
  // all set: stars and the ding, every time a job is finished
  function win(w) {
    if (!o) return; SND.play('yay', .45); hop(); happy(900);
    for (let i = 0; i < 9; i++) later(() => o && fx(i % 4 === 3 ? 'heart' : 'spark', 500 + rnd(330), 330 + rnd(230)), i * 80);
    if (w === wish) { prev = wish; wish = null; g('#wish').classList.remove('show'); later(nextWish, 5000); }
  }
  // gently wiggle the next tool in the bath
  function hint(n) { root.querySelectorAll('.sub .tool').forEach(b => b.classList.toggle('hint', b.dataset.x === n)); }

  function setMode(n) {
    if (asleep && n !== 'sleep') wakeUp();
    if (n === 'sleep') { mode = tool = null; if (o.toy === 'maraca') { pet.classList.remove('hold'); hushed(); } paint(); asleep ? wakeUp() : nap(); return; }
    if (mode === n) { mode = tool = null; } else { mode = n; tool = n === 'comb' || n === 'ball' ? n : n === 'bath' ? 'soap' : n === 'food' ? menu('food')[0] : null; }
    if (n !== 'ball') { cancelAnimationFrame(ballRaf); g('#ball').style.display = 'none'; }
    if (o.toy === 'wheel') { g('#wheel').style.display = mode === 'ball' ? '' : 'none'; if (mode !== 'ball') stopWheel(); }
    if (o.toy === 'maraca') { pet.classList.toggle('hold', mode === 'ball'); if (mode !== 'ball') hushed(); }
    if (mode !== 'bath' && foam.length) { foam.forEach(b => b.el.remove()); foam = []; }
    paint();
  }
  function setTool(x) { if (mode === 'dress') { const slot = HAT[x] ? 'hat' : x === 'shades' ? 'face' : 'neck'; dress[slot] = dress[slot] === x ? null : x; try { localStorage.setItem('dress-' + o.id, JSON.stringify(dress)); } catch (_) {} wear(); SND.play('rustle'); happy(700); hop(); } else tool = x; paint(); }
  function wear() {
    const put = (sel, n, x, y, s) => { g(sel).innerHTML = n ? `<g transform="translate(${x - 50 * s} ${y - 50 * s}) scale(${s})" stroke-width="${9 / s}">${ICON.raw(n)}</g>` : ''; };
    const h = HAT[dress.hat] || [0, 0, 1], up = o.id === 'poodle' && dress.hat !== 'bow' ? -45 : o.id === 'hamster' ? 22 : o.id === 'bunny' ? 18 : o.id === 'turtle' ? 8 : 0;
    put('.d-hat', dress.hat, h[0], h[1] + up, h[2]); put('.d-face', dress.face, 500, 335, 3.7); put('.d-neck', dress.neck, 500, 590, 3.3);
  }
  function paint() {
    root.querySelectorAll('.tray .tool').forEach(b => b.classList.toggle('on', b.dataset.m === mode || (asleep && b.dataset.m === 'sleep')));
    const s = root.querySelector('.sub'), L = menu(mode); s.classList.toggle('show', !!L.length);
    if (L.length && s.dataset.m !== mode) s.innerHTML = L.map(x => `<button class="b tool" data-x="${x}" aria-label="${LAB[x] || x}">${ICON(x)}</button>`).join(''); s.dataset.m = mode || '';
    s.querySelectorAll('.tool').forEach(b => b.classList.toggle('on', mode === 'dress' ? Object.values(dress).includes(b.dataset.x) : b.dataset.x === tool));
    root.querySelector('.room').classList.toggle('bathing', mode === 'bath');
  }
  let zz;
  function nap() { asleep = true; SND.play('yawn'); later(() => asleep && SND.play('lull'), 700); root.querySelector('.room').classList.add('dark'); pet.classList.add('asleep'); zz = setInterval(() => { if (!o || !asleep) return clearInterval(zz); fx('z', 700, 200); }, 1300); paint(); }
  function wakeUp() { if (!asleep) return; asleep = false; clearInterval(zz); root.querySelector('.room').classList.remove('dark'); pet.classList.remove('asleep'); talk(); hop(); win('sleep'); paint(); }
  return { open, close, portrait, art, PETS, wrap };
})();
