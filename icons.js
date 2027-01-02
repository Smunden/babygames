// Picture buttons. Every icon is a 100 x 100 drawing, so nothing in the app depends on reading.
const ICON = (() => {
  const { c, e, p, l, r, star, heart, puff, eye, dot, smile, pts } = D;
  const f = (col, x = '') => `fill="${col}" ${x}`;
  const K = '#2a1f3d', W = '#fff';
  const face = (col, inner, ears = '') => ears + c(50, 54, 36, f(col)) + inner;
  const eyes = (y = 48, d = 13, R = 5) => eye(50 - d, y, R) + eye(50 + d, y, R);
  const T = {
    home: p('M10 52 L50 14 L90 52', 'fill="none" stroke-width="9"') + p('M22 48 V88 H78 V48 L50 22Z', f(W)) + r(41, 60, 18, 28, 3, 0, f('#ff5d4a')),
    back: p('M62 16 L28 50 L62 84', 'fill="none" stroke-width="13"'),
    piano: r(8, 18, 84, 64, 8, 0, f(W)) + l('M36 18 V82 M64 18 V82') + r(28, 18, 16, 38, 3, 0, f(K)) + r(56, 18, 16, 38, 3, 0, f(K)),
    xylo: r(10, 14, 16, 72, 7, 0, f('#ff5d4a')) + r(31, 20, 16, 60, 7, 0, f('#ffc93c')) + r(52, 26, 16, 48, 7, 0, f('#45c46b')) + r(73, 32, 16, 36, 7, 0, f('#3aa0f0')),
    rocket: `<g transform="rotate(35 50 50)">` + p('M40 78 Q50 108 60 78Z', f('#ff9f45')) + p('M33 56 L18 78 L36 76Z M67 56 L82 78 L64 76Z', f('#ff5d4a')) + p('M50 -2 Q74 22 66 78 H34 Q26 22 50 -2Z', f(W)) + p('M50 -2 Q63 11 66 26 H34 Q37 11 50 -2Z', f('#ff5d4a')) + c(50, 46, 9, f('#5cc8f0')) + '</g>',
    guitar: `<g transform="rotate(40 50 50)">` + r(45, -8, 10, 56, 2, 0, f('#8a4b2a')) + r(41, -16, 18, 18, 4, 0, f('#5d2f1a')) + p('M50 40 Q72 38 68 56 Q64 62 74 74 Q80 104 50 104 Q20 104 26 74 Q36 62 32 56 Q28 38 50 40Z', f('#f29b38')) + c(50, 68, 9, f(K)) + l('M40 86 H60') + '</g>',
    funny: c(50, 50, 40, f('#ffc93c')) + eye(36, 40, 7) + p('M56 42 L72 36 M56 38 L72 44', 'fill="none"') + p('M26 56 Q50 66 74 56 Q70 82 50 82 Q30 82 26 56Z', f(K)) + p('M42 70 Q50 64 60 70 V88 Q51 98 42 88Z', f('#ff7f9f')),
    song: star(50, 50, 44, .5, 0, f('#ffd84a')) + eyes(50, 9, 4.5) + smile(50, 60, 8),
    rec: c(50, 50, 36, f('#f0352b')), stop: r(20, 20, 60, 60, 12, 0, f('#f0352b')),
    play: p('M26 14 L86 50 L26 86Z', f('#2fb45a')),
    brush: `<g transform="rotate(40 50 50)">` + r(42, -6, 16, 52, 7, 0, f('#ff8a3c')) + r(38, 44, 24, 16, 2, 0, f('#c9ced8')) + p('M36 60 H64 Q70 82 50 104 Q30 82 36 60Z', f('var(--c,#ff5d4a)')) + '</g>',
    pen: `<g transform="rotate(40 50 50)">` + r(40, 0, 20, 68, 4, 0, f('var(--c,#ff5d4a)')) + p('M40 68 H60 L50 98Z', f('#ffe2b8')) + p('M46 86 H54 L50 98Z', f(K)) + r(40, -8, 20, 14, 4, 0, f('#ff9fb8')) + '</g>',
    bucket: p('M18 40 L62 16 L88 60 L44 88 Q34 92 28 82Z', f('#cfd6e2')) + p('M18 40 Q36 46 62 16 L70 30 Q44 60 24 52Z', f('var(--c,#ff5d4a)')) + p('M20 44 Q4 54 8 82 Q16 92 22 80 Q22 62 28 54Z', f('var(--c,#ff5d4a)')) + l('M30 32 Q28 6 52 20'),
    wipe: p('M14 38 L56 12 L82 54 L40 82 Q30 86 24 76Z', f('#cfd6e2')) + p('M14 38 Q32 44 56 12 L64 26 Q40 56 20 50Z', f('#fff')) + p('M16 42 Q2 52 5 80 Q13 90 19 78 Q19 60 24 52Z', f('#fff')) + l('M26 30 Q24 4 47 17') + `<g transform="rotate(-35 70 74)">` + r(44, 60, 52, 28, 7, 0, f('#ff9fb8')) + p('M68 60 H89 Q96 60 96 67 V81 Q96 88 89 88 H68Z', f('#4a90e8')) + '</g>',
    eraser: `<g transform="rotate(-35 50 50)">` + r(10, 30, 80, 40, 8, 0, f('#ff9fb8')) + p('M46 30 H82 Q90 30 90 38 V62 Q90 70 82 70 H46Z', f('#4a90e8')) + '</g>',
    undo: p('M30 22 L12 42 L34 58', 'fill="none" stroke-width="10"') + p('M16 41 H58 Q86 42 86 64 Q86 86 58 86 H38', 'fill="none" stroke-width="10"'),
    paper: p('M20 8 H62 L80 26 V92 H20Z', f(W)) + p('M62 8 V26 H80', f('#d9e2f0')) + star(50, 60, 16, .5, 0, f('#ffd84a')),
    save: p('M50 10 V58 M30 40 L50 60 L70 40', 'fill="none" stroke-width="10"') + p('M14 62 V86 H86 V62', 'fill="none" stroke-width="10"'),
    share: p('M50 62 V12 M30 30 L50 10 L70 30', 'fill="none" stroke-width="9"') + p('M30 44 H16 V92 H84 V44 H70', 'fill="none" stroke-width="9"'),
    yes: p('M16 52 L40 76 L86 24', 'fill="none" stroke="#2fb45a" stroke-width="15"'),
    no: p('M22 22 L78 78 M78 22 L22 78', 'fill="none" stroke="#f0352b" stroke-width="15"'),
    phone: r(26, 6, 48, 88, 9, 0, f(W)) + p('M50 28 V58 M38 48 L50 60 L62 48', 'fill="none" stroke-width="7"') + l('M42 82 H58'),
    // ---- pet care ----
    food: p('M12 52 H88 Q84 86 70 86 H30 Q16 86 12 52Z', f('#3aa0f0')) + p('M18 52 Q24 30 38 36 Q50 20 62 34 Q78 30 82 52Z', f('#a8612f')) + p('M50 82 Q35 72 40 64 Q46 59 50 67 Q54 59 60 64 Q65 72 50 82Z', f(W, 'stroke="none"')),
    bath: p('M8 50 H92 Q90 84 72 84 H28 Q10 84 8 50Z', f(W)) + c(30, 40, 13, f('#d8f3ff')) + c(50, 32, 16, f('#d8f3ff')) + c(70, 40, 12, f('#d8f3ff')) + l('M26 84 L20 94 M74 84 L80 94') + r(4, 46, 92, 10, 5, 0, f('#ff9fb8')),
    comb: `<g transform="rotate(-38 50 50)">` + r(2, 36, 38, 18, 9, 0, f('#a15fd6')) + r(36, 28, 62, 32, 14, 0, f('#a15fd6')) + l('M46 60 V76 M57 60 V78 M68 60 V78 M79 60 V78 M89 58 V74', 'stroke-width="6"') + '</g>',
    ball: c(50, 50, 38, f('#ff5d4a')) + p('M50 12 Q78 50 50 88 Q22 50 50 12Z', f(W)) + p('M50 12 Q62 50 50 88 Q38 50 50 12Z', f('#3aa0f0')),
    yarn: c(48, 48, 36, f('#ff7f9f')) + l('M20 30 Q50 44 78 28 M13 50 Q48 66 84 50 M28 20 Q36 50 24 74 M54 13 Q66 48 54 83 M66 78 Q80 96 94 88'),
    sleep: p('M62 10 A42 42 0 1 0 90 66 A34 34 0 0 1 62 10Z', f('#ffd84a')) + star(76, 30, 11, .5, 0, f(W)),
    dress: p('M50 50 Q8 12 10 34 V66 Q8 88 50 50Z', f('#ff5fa2')) + p('M50 50 Q92 12 90 34 V66 Q92 88 50 50Z', f('#ff5fa2')) + r(41, 38, 18, 24, 7, 0, f('#ff9fc8')),
    soap: r(14, 44, 66, 42, 16, 0, f('#ff9fc8')) + r(28, 56, 38, 18, 9, 0, f('#ffd0e4')) + c(70, 28, 14, f('#e8f8ff')) + c(46, 22, 9, f('#e8f8ff')) + c(88, 46, 7, f('#e8f8ff')),
    shower: l('M14 90 V26 Q14 10 32 10 Q50 10 50 26', 'stroke-width="9"') + p('M26 44 Q28 26 50 26 Q72 26 74 44Z', f('#cfd6e2')) + l('M34 54 L30 66 M50 54 V68 M66 54 L70 66 M40 74 L38 86 M60 74 L62 86', 'stroke="#3aa0f0" stroke-width="7"'),
    towel: p('M20 14 H80 V84 H20Z', f('#7fd8c8')) + l('M20 30 H80 M20 68 H80', `stroke="${W}" stroke-width="7"`) + l('M28 84 V92 M40 84 V92 M52 84 V92 M64 84 V92 M74 84 V92') + p('M20 14 H80 V84 H20Z', 'fill="none"'),
    kibble: p('M12 50 H88 L78 84 H22Z', f('#ff5d4a')) + [[28, 44], [42, 38], [57, 38], [72, 44], [50, 46], [35, 48], [64, 48]].map(q => c(q[0], q[1], 8, f('#a8612f'))).join('') + p('M12 50 H88 L78 84 H22Z', f('#ff5d4a')),
    fish: p('M66 50 L92 28 Q86 50 92 72Z', f('#ff9f45')) + p('M8 50 Q40 14 72 50 Q40 86 8 50Z', f('#ff9f45')) + eye(26, 46, 5) + l('M40 34 Q48 50 40 66'),
    carrot: p('M66 34 Q60 10 74 8 Q74 20 78 22 Q88 12 94 20 Q92 34 70 40Z', f('#45c46b')) + p('M8 92 Q28 34 58 28 Q76 34 72 48 Q64 74 8 92Z', f('#ff8a3c')) + l('M42 44 L52 54 M30 60 L38 68'),
    bone: p('M30 60 Q14 56 12 70 Q14 80 24 78 Q24 90 36 88 Q46 84 40 72 L70 42 Q84 46 88 34 Q88 24 76 24 Q76 12 64 14 Q54 18 60 30Z', f('#fff3dc')),
    greens: p('M50 94 Q6 80 12 44 Q8 26 26 22 Q30 6 50 10 Q70 6 74 22 Q92 26 88 44 Q94 80 50 94Z', f('#7ed957')) + l('M50 92 V30 M50 74 L28 56 M50 74 L72 56 M50 52 L34 38 M50 52 L66 38', 'stroke="#e6ffd0" stroke-width="6"'),
    hay: l('M22 12 L60 90 M40 8 L50 92 M60 8 L42 92 M78 12 L34 90 M12 26 L66 88', 'stroke="#2a1f3d" stroke-width="15"') + l('M22 12 L60 90 M40 8 L50 92 M60 8 L42 92 M78 12 L34 90 M12 26 L66 88', 'stroke="#f2cf5b" stroke-width="7"') + r(26, 50, 46, 15, 7, 0, f('#ff7f9f')),
    berry: p('M50 94 Q12 70 14 40 Q18 22 50 26 Q82 22 86 40 Q88 70 50 94Z', f('#f0354a')) + p('M50 30 L26 32 L36 20 L24 10 L44 14 L50 4 L56 14 L76 10 L64 20 L74 32Z', f('#5ccb5f')) + [[32, 48], [50, 46], [68, 48], [40, 62], [60, 62], [50, 77]].map(q => e(q[0], q[1], 2.6, 4, 0, f('#ffe08a', 'stroke="none"'))).join(''),
    seeds: [[29, 50, -14], [71, 50, 14]].map(([x, y, a]) => `<g transform="translate(${x} ${y}) rotate(${a})">` + p('M0 -42 Q26 -8 23 16 Q18 38 0 38 Q-18 38 -23 16 Q-26 -8 0 -42Z', f('#5b5168')) + l('M-10 -4 Q-13 12 -9 26 M0 -22 V28 M10 -4 Q13 12 9 26', 'stroke="#fff" stroke-width="4.5"') + '</g>').join(''),
    broccoli: p('M40 50 H60 L66 86 Q50 96 34 86Z', f('#b9e38a')) + puff(50, 36, 33, 9, f('#45b854'), 25) + l('M34 34 Q38 28 44 32 M54 26 Q60 22 64 28 M50 44 Q56 38 62 43', 'stroke="#2c8a3c"'),
    jingle: c(50, 52, 37, f('#ffc93c')) + l('M14 46 Q50 60 86 46 M14 57 Q50 71 86 57') + l('M50 66 V86', 'stroke-width="9"') + c(33, 32, 5, f(W, 'stroke="none"')) + r(40, 6, 20, 13, 6, 0, f('#ff7f9f')),
    wheel: l('M50 50 L26 96 M50 50 L74 96 M16 96 H84', 'stroke-width="8"') + c(50, 46, 38, f('#dff5ff')) + c(50, 46, 38, 'fill="none" stroke="#ff7fb5" stroke-width="5"') + l('M50 12 V80 M16 46 H84 M26 22 L74 70 M74 22 L26 70', 'stroke-width="4"') + c(50, 46, 7, f('#ffc93c')),
    water: p('M16 24 H84 L74 88 H26Z', f(W)) + p('M20 44 Q36 36 50 44 T80 44 L74 88 H26Z', f('#58b8f5')),
    bow: p('M50 50 Q8 12 10 34 V66 Q8 88 50 50Z', f('#ff5fa2')) + p('M50 50 Q92 12 90 34 V66 Q92 88 50 50Z', f('#ff5fa2')) + r(41, 38, 18, 24, 7, 0, f('#ff9fc8')),
    party: p('M50 10 L84 88 H16Z', f('#a15fd6')) + c(42, 48, 6, f('#ffd84a')) + c(58, 62, 6, f('#ff9fc8')) + c(36, 74, 6, f('#7fd8c8')) + c(50, 12, 9, f('#ffd84a')),
    crown: p('M12 82 V28 L32 48 L50 16 L68 48 L88 28 V82Z', f('#ffd84a')) + c(50, 64, 8, f('#f0352b')) + c(28, 66, 5, f('#3aa0f0')) + c(72, 66, 5, f('#3aa0f0')),
    shades: p('M6 36 H94 V48 Q92 74 72 74 Q54 72 52 50 H48 Q46 72 28 74 Q8 74 6 48Z', f(K)) + l('M18 46 L28 60 M64 46 L74 60', 'stroke="#fff" stroke-width="5"'),
    scarf: p('M12 30 Q50 52 88 30 Q94 44 86 54 Q50 76 14 54 Q6 44 12 30Z', f('#f0352b')) + p('M58 58 L78 54 L82 92 L60 92Z', f('#f0352b')) + l('M61 74 L80 72', 'stroke="#fff" stroke-width="6"'),
    // ---- funny sounds ----
    boing: l('M24 84 Q80 80 74 68 Q30 72 28 60 Q76 60 72 48 Q32 50 30 38 Q70 38 68 28', 'stroke="#7b8794" stroke-width="7"') + e(50, 20, 32, 10, 0, f('#ff5d4a')) + r(16, 82, 68, 10, 5, 0, f('#ff5d4a')),
    toot: p('M46 62 Q14 62 16 40 Q18 16 46 16 Q76 16 76 40 Q76 60 58 62 L64 84 H40Z', f('#ff7f9f')) + l('M42 72 H62') + p('M74 72 Q88 66 92 76 Q98 90 82 90 Q68 88 74 72Z', f('#b9e36b')) + eye(37, 38, 5) + eye(55, 38, 5) + smile(46, 47, 7),
    duck: c(46, 44, 32, f('#ffd84a')) + p('M62 44 Q94 38 96 50 Q94 58 70 58Z', f('#ff8a3c')) + p('M62 56 Q86 64 90 58 Q84 72 64 66Z', f('#ff8a3c')) + eye(50, 34, 6) + p('M38 14 Q34 2 48 8 Q52 0 56 13Z', f('#ffd84a')) + p('M20 68 Q46 90 72 70 L78 96 H14Z', f('#ffd84a')),
    cow: e(14, 40, 13, 8, 20, f('#fff')) + e(86, 40, 13, 8, -20, f('#fff')) + p('M30 22 Q22 8 30 4 Q40 10 40 20Z M70 22 Q78 8 70 4 Q60 10 60 20Z', f('#ffe2b8')) + r(24, 16, 52, 66, 24, 0, f('#fff')) + p('M56 17 Q76 18 76 42 Q58 48 56 17Z', f(K)) + eye(38, 42, 5) + c(63, 42, 5, f(W, 'stroke="none"')) + e(50, 70, 32, 19, 0, f('#ff9fb8')) + dot(39, 67, 4) + dot(61, 67, 4) + smile(50, 76, 9),
    robot: l('M50 22 V8') + c(50, 8, 6, f('#f0352b')) + r(16, 22, 68, 56, 10, 0, f('#9fb4c9')) + r(5, 40, 10, 22, 3, 0, f('#6c8199')) + r(85, 40, 10, 22, 3, 0, f('#6c8199')) + c(35, 42, 10, f('#ffd84a')) + c(65, 42, 10, f('#ffd84a')) + dot(35, 42, 4) + dot(65, 42, 4) + r(28, 60, 44, 11, 3, 0, f(W)) + l('M39 60 V71 M50 60 V71 M61 60 V71') + r(36, 80, 28, 12, 2, 0, f('#6c8199')),
    whoosh: `<g transform="rotate(35 50 50)">` + p('M38 74 Q30 90 50 104 Q70 90 62 74Z', f('#ff8a3c')) + p('M32 50 L16 74 L34 72Z M68 50 L84 74 L66 72Z', f('#ff5d4a')) + p('M50 -4 Q24 30 34 76 H66 Q76 30 50 -4Z', f(W)) + c(50, 38, 9, f('#3aa0f0')) + '</g>',
    pop: c(44, 54, 32, f('#bdeaff')) + p('M26 46 Q30 34 42 32', 'fill="none" stroke="#fff" stroke-width="7"') + c(82, 24, 12, f('#ffc8e0')) + c(84, 78, 8, f('#d9f7c4')),
    honk: p('M36 38 L82 16 V80 L36 60Z', f('#ffc93c')) + e(82, 48, 9, 33, 0, f('#ffe28a')) + c(24, 49, 19, f('#f0352b')),
    slide: `<g transform="rotate(-25 50 50)">` + r(8, 40, 62, 22, 9, 0, f('#45c46b')) + r(68, 46, 26, 9, 3, 0, f('#cfd6e2')) + c(95, 50, 7, f('#ff5d4a')) + r(22, 40, 12, 10, 2, 0, f(K)) + '</g>' + l('M20 24 V10 L32 7 V20') + c(16, 25, 5, f(K)) + c(28, 21, 5, f(K)),
    ghost: p('M16 92 V46 Q16 8 50 8 Q84 8 84 46 V92 Q74 78 66 90 Q58 78 50 90 Q42 78 34 90 Q26 78 16 92Z', f(W)) + eye(38, 42, 6) + eye(62, 42, 6) + e(50, 62, 8, 10, 0, f(K)),
    frog: c(28, 28, 15, f('#45c46b')) + c(72, 28, 15, f('#45c46b')) + e(50, 58, 42, 32, 0, f('#45c46b')) + eye(28, 27, 8) + eye(72, 27, 8) + l('M22 58 Q50 88 78 58') + e(24, 66, 6, 4, 0, 'fill="#ff9fb8" stroke="none"') + e(76, 66, 6, 4, 0, 'fill="#ff9fb8" stroke="none"'),
    drum: l('M20 8 L46 30 M80 8 L54 30', 'stroke="#a8612f" stroke-width="7"') + p('M12 40 V78 Q50 104 88 78 V40Z', f('#f0352b')) + e(50, 40, 38, 15, 0, f('#fff3dc')) + l('M12 56 L30 86 L50 60 L70 86 L88 56', 'stroke="#ffd84a"'),
    // ---- songs ----
    twinkle: star(42, 54, 36, .5, 0, f('#ffd84a')) + star(80, 22, 15, .5, 0, f('#fff3b8')),
    lamb: puff(50, 52, 32, 10, f(W)) + e(50, 58, 19, 22, 0, f('#5b4a63')) + c(43, 54, 5, f(W, 'stroke="none"')) + c(57, 54, 5, f(W, 'stroke="none"')) + dot(43, 55, 3) + dot(57, 55, 3) + e(26, 50, 9, 5, 25, f('#5b4a63')) + e(74, 50, 9, 5, -25, f('#5b4a63')),
    farm: p('M12 46 L26 22 L50 10 L74 22 L88 46 V90 H12Z', f('#e0402f')) + r(34, 54, 32, 36, 0, 0, f('#fff')) + l('M34 54 L66 90 M66 54 L34 90') + r(41, 26, 18, 14, 2, 0, f('#fff3dc')),
    bridge: p('M4 72 H96 V84 H4Z', f('#c9ced8')) + r(22, 24, 16, 66, 2, 0, f('#8fa6bd')) + r(62, 24, 16, 66, 2, 0, f('#8fa6bd')) + p('M20 24 L30 8 L40 24Z M60 24 L70 8 L80 24Z', f('#3aa0f0')) + l('M4 70 Q18 60 22 40 M38 36 Q50 66 62 36 M78 40 Q82 60 96 70'),
    boat: p('M4 78 Q18 70 32 78 T60 78 T96 78 V94 H4Z', f('#58b8f5')) + p('M10 52 H90 Q80 80 66 80 H34 Q20 80 10 52Z', f('#a8612f')) + l('M34 26 L64 88', 'stroke="#ffc93c" stroke-width="7"') + e(31, 20, 7, 12, -25, f('#ffc93c')),
    bell: p('M50 14 Q78 16 78 54 Q80 68 90 74 H10 Q20 68 22 54 Q22 16 50 14Z', f('#ffc93c')) + c(50, 80, 10, f('#ffc93c')) + p('M50 16 Q26 -4 24 14 Q26 28 50 16 Q74 28 76 14 Q74 -4 50 16Z', f('#f0352b')),
    bun: p('M8 66 Q8 26 50 26 Q92 26 92 66 Q90 84 50 84 Q10 84 8 66Z', f('#d98a3f')) + p('M44 27 H56 V83 H44Z', 'fill="#fff3dc" stroke="none"') + p('M9 52 Q50 46 91 52 L92 63 Q50 57 8 63Z', 'fill="#fff3dc" stroke="none"') + p('M8 66 Q8 26 50 26 Q92 26 92 66 Q90 84 50 84 Q10 84 8 66Z', 'fill="none"'),
    joy: pts(50, 50, 40, 8).map((q, i) => e(q[0], q[1], 9, 5, i * 45 - 90, f('#ff8a3c'))).join('') + c(50, 50, 27, f('#ffd84a')) + eyes(46, 9, 4.5) + smile(50, 54, 10),
  };
  const get = n => `<svg viewBox="-6 -6 112 112" aria-hidden="true"><g stroke="${K}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" fill="${W}">${T[n]}</g></svg>`;
  get.raw = n => T[n];
  get.names = Object.keys(T);
  return get;
})();
