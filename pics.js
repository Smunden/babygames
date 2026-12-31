// Extra little pictures (100 x 100) shared by the letters and math games. PIC(name) also finds the button icons.
const PIC = (() => {
  const { c, e, p, l, r, star, eye, dot, smile } = D;
  const f = (col, x = '') => `fill="${col}" ${x}`, K = '#2a1f3d';
  const T = {
    apple: p('M50 30 Q26 12 14 42 Q10 80 38 91 Q50 85 62 91 Q90 80 86 42 Q74 12 50 30Z', f('#f0452f')) + l('M50 30 Q48 16 56 8') + p('M56 18 Q72 4 86 14 Q74 28 56 18Z', f('#5ccb5f')) + l('M26 40 Q22 50 25 60', 'stroke="#fff" stroke-width="6"'),
    cat: p('M18 44 Q12 10 20 8 Q32 12 42 24Z M82 44 Q88 10 80 8 Q68 12 58 24Z', f('#ffa24d')) + e(50, 54, 38, 34, 0, f('#ffa24d')) + p('M44 21 L50 36 L56 21Z', f('#e0752a')) + e(50, 68, 17, 12, 0, f('#fff0dc')) + eye(35, 50, 6) + eye(65, 50, 6) + p('M46 60 H54 L50 65Z', f('#ff7f9f')) + smile(50, 69, 8) + l('M20 60 L2 56 M20 67 L4 70 M80 60 L98 56 M80 67 L96 70', 'stroke-width="4"'),
    egg: p('M50 8 C78 8 90 48 84 66 C78 98 22 98 16 66 C10 48 22 8 50 8Z', f('#fff3dc')) + c(38, 40, 7, f('#7fd8c8', 'stroke="none"')) + c(62, 32, 6, f('#ff9fc8', 'stroke="none"')) + c(66, 62, 8, f('#ffd84a', 'stroke="none"')) + c(36, 70, 7, f('#a675e6', 'stroke="none"')),
    icecream: p('M28 50 L50 97 L72 50Z', f('#e9b06a')) + l('M38 56 L58 80 M62 56 L42 80', 'stroke-width="3"') + c(34, 42, 19, f('#ffd8e8')) + c(66, 42, 19, f('#b8ecdf')) + c(50, 26, 20, f('#ff9fc8')) + c(50, 6, 6, f('#f0352b')),
    jam: r(24, 10, 52, 16, 5, 0, f('#ffd84a')) + p('M28 26 H72 Q86 34 86 48 V80 Q86 92 74 92 H26 Q14 92 14 80 V48 Q14 34 28 26Z', f('#e8384f')) + r(26, 48, 48, 28, 6, 0, f('#fff')) + p('M50 72 Q36 62 41 55 Q46 51 50 58 Q54 51 59 55 Q64 62 50 72Z', f('#ff4f7e', 'stroke="none"')),
    kite: p('M54 4 L84 36 L46 72 L22 30Z', f('#ff5d4a')) + p('M54 4 L51 33 L84 36Z', f('#ffd84a')) + p('M22 30 L51 33 L46 72Z', f('#3fb6e0')) + l('M46 72 Q60 84 44 88 T34 98') + p('M56 78 l12 -4 l-2 11Z M38 86 l-13 -3 l4 11Z', f('#5ccb5f')),
    nest: e(32, 42, 14, 18, -8, f('#8fdcff')) + e(68, 42, 14, 18, 8, f('#8fdcff')) + e(50, 38, 15, 20, 0, f('#bdeaff')) + p('M8 50 Q50 66 92 50 Q90 90 50 90 Q10 90 8 50Z', f('#b97a45')) + l('M20 62 L36 80 M34 64 L22 78 M50 64 V84 M64 64 L78 78 M80 60 L64 82', 'stroke="#7a4b26"'),
    octopus: p('M20 56 Q8 70 12 84 Q22 92 24 76 M36 64 Q28 82 34 92 Q46 94 42 74 M64 64 Q72 82 66 92 Q54 94 58 74 M80 56 Q92 70 88 84 Q78 92 76 76', f('#a675e6')) + p('M50 8 Q88 8 86 48 Q84 74 50 74 Q16 74 14 48 Q12 8 50 8Z', f('#a675e6')) + eye(36, 42, 7) + eye(64, 42, 7) + smile(50, 54, 10),
    pig: p('M20 34 Q10 10 22 10 Q38 12 42 24Z M80 34 Q90 10 78 10 Q62 12 58 24Z', f('#ff8fb0')) + e(50, 54, 40, 37, 0, f('#ffb3c8')) + eye(33, 44, 5.5) + eye(67, 44, 5.5) + e(50, 62, 18, 13, 0, f('#ff8fb0')) + dot(43, 62, 4) + dot(57, 62, 4) + smile(50, 79, 9),
    queen: p('M20 92 Q8 50 26 36 H74 Q92 50 80 92Z', f('#8f5a35')) + c(50, 60, 27, f('#ffd9b0')) + p('M22 40 L18 8 L36 24 L50 4 L64 24 L82 8 L78 40Z', f('#ffd84a')) + c(50, 28, 5, f('#f0352b')) + eye(40, 60, 5) + eye(60, 60, 5) + smile(50, 71, 9),
    tree: r(42, 62, 16, 32, 3, 0, f('#a8612f')) + p('M50 6 Q74 4 76 26 Q96 34 86 54 Q78 72 50 68 Q22 72 14 54 Q4 34 24 26 Q26 4 50 6Z', f('#5ccb5f')) + c(36, 34, 5, f('#f0452f')) + c(62, 28, 5, f('#f0452f')) + c(56, 52, 5, f('#f0452f')),
    umbrella: l('M50 14 V80 Q50 94 38 92 Q30 90 32 82', 'stroke-width="6"') + p('M6 54 Q8 14 50 12 Q92 14 94 54 Q83 42 72 54 Q61 42 50 54 Q39 42 28 54 Q17 42 6 54Z', f('#3fb6e0')) + p('M28 54 Q30 20 50 12 Q70 20 72 54 Q61 42 50 54 Q39 42 28 54Z', f('#ffd84a')) + l('M50 12 V4'),
    van: p('M6 74 V32 Q6 22 16 22 H62 Q70 22 76 32 L88 48 Q96 50 96 60 V74Z', f('#5ccb5f')) + p('M64 30 H69 L80 47 H64Z', f('#d8f3ff')) + r(16, 31, 18, 16, 3, 0, f('#d8f3ff')) + r(40, 31, 18, 16, 3, 0, f('#d8f3ff')) + l('M6 58 H96', 'stroke="#fff" stroke-width="4"') + c(28, 76, 12, f(K)) + c(74, 76, 12, f(K)) + c(28, 76, 4, f('#cfd6e2', 'stroke="none"')) + c(74, 76, 4, f('#cfd6e2', 'stroke="none"')),
    watermelon: p('M4 34 H96 Q92 88 50 88 Q8 88 4 34Z', f('#45b35a')) + p('M14 34 H86 Q82 76 50 76 Q18 76 14 34Z', f('#ff5d6e')) + [[34, 46], [50, 50], [66, 46], [42, 62], [58, 62]].map(q => e(q[0], q[1], 2.6, 4.4, 0, f(K, 'stroke="none"'))).join(''),
    zebra: p('M26 30 Q16 6 26 6 Q38 10 40 24Z M74 30 Q84 6 74 6 Q62 10 60 24Z', f('#fff')) + p('M24 40 Q26 18 50 18 Q74 18 76 40 L68 76 Q64 94 50 94 Q36 94 32 76Z', f('#fff')) + p('M43 18 L50 40 L57 18Z M25 38 L40 44 L27 50Z M75 38 L60 44 L73 50Z M29 60 L42 62 L31 69Z M71 60 L58 62 L69 69Z', f(K, 'stroke-width="2"')) + eye(39, 53, 5) + eye(61, 53, 5) + e(50, 82, 17, 12, 0, f('#8d86a0')) + dot(44, 80, 3) + dot(56, 80, 3),
    flower: [0, 72, 144, 216, 288].map(a => { const t = (a - 90) * Math.PI / 180; return c(+(50 + 24 * Math.cos(t)).toFixed(1), +(50 + 24 * Math.sin(t)).toFixed(1), 18, f('#ff7fb5')); }).join('') + c(50, 50, 14, f('#ffd84a')),
    cookie: c(50, 50, 40, f('#e0a35c')) + [[36, 36], [62, 32], [68, 58], [44, 62], [30, 56], [54, 78]].map(q => c(q[0], q[1], 5.5, f('#6b3a1c', 'stroke="none"'))).join(''),
    speaker: p('M10 36 H28 L52 14 V86 L28 64 H10Z', f('#ffd84a')) + l('M64 36 Q74 50 64 64 M76 24 Q94 50 76 76', 'stroke-width="7"'),
    hush: p('M10 36 H28 L52 14 V86 L28 64 H10Z', f('#cfd6e2')) + l('M66 38 L88 62 M88 38 L66 62', 'stroke="#f0352b" stroke-width="8"'),
    pics: r(6, 12, 88, 76, 12, 0, f('#d8f3ff')) + p('M34 42 Q22 32 17 48 Q16 68 30 73 Q36 70 42 73 Q56 68 53 48 Q48 32 34 42Z', f('#f0452f')) + l('M34 42 Q34 34 38 30') + p('M70 38 Q62 32 59 43 Q58 58 67 62 Q71 60 75 62 Q84 58 83 43 Q79 32 70 38Z', f('#f0452f')) + l('M70 38 Q70 32 73 28'),
    nopics: r(6, 12, 88, 76, 12, 0, f('#e3e6ee')) + p('M50 38 Q36 26 29 44 Q27 68 43 74 Q50 71 57 74 Q73 68 71 44 Q64 26 50 38Z', f('#b9bfcd')) + l('M16 84 L84 16', 'stroke="#f0352b" stroke-width="9"'),
    peek: p('M4 50 Q50 2 96 50 Q50 98 4 50Z', f('#fff')) + c(50, 50, 20, f('#3fb6e0')) + c(50, 50, 9, f(K)) + c(44, 43, 4.5, f('#fff', 'stroke="none"')),
    bee: e(34, 28, 15, 22, -28, f('#d8f3ff')) + e(60, 26, 15, 22, 22, f('#d8f3ff')) + e(50, 58, 38, 27, 0, f('#ffd23f')) + p('M46 31 Q38 58 46 85 L58 84 Q50 58 58 32Z M70 36 Q64 58 70 80 L79 75 Q75 58 79 42Z', f(K, 'stroke-width="2"')) + eye(25, 53, 6) + smile(27, 64, 7) + l('M22 36 Q14 22 6 26 M32 32 Q28 16 20 14'),
    dog: p('M26 24 Q6 20 6 50 Q8 72 22 70 Q32 62 30 40Z M74 24 Q94 20 94 50 Q92 72 78 70 Q68 62 70 40Z', f('#9a5f3a')) + e(50, 50, 32, 34, 0, f('#f3c79a')) + eye(38, 44, 5.5) + eye(62, 44, 5.5) + e(50, 65, 17, 13, 0, f('#fff0dc')) + p('M43 57 Q50 52 57 57 Q55 65 50 65 Q45 65 43 57Z', f(K)) + smile(50, 69, 7),
    box: p('M10 40 H90 V90 H10Z', f('#d9a05f')) + p('M10 40 L22 22 H78 L90 40Z', f('#8f5a35')) + p('M10 40 L-2 28 L12 16 L22 22Z M90 40 L102 28 L88 16 L78 22Z', f('#eab878')) + r(42, 40, 16, 20, 0, 0, f('#f4d6a8')),
    cup: p('M74 36 Q98 34 94 56 Q90 74 68 70', 'fill="none" stroke-width="8"') + p('M14 24 H76 L70 80 Q68 90 58 90 H32 Q22 90 20 80Z', f('#3fb6e0')) + e(45, 24, 31, 8, 0, f('#fff')) + star(45, 58, 12, .5, 0, f('#ffd84a')),
    bus: r(4, 18, 92, 58, 10, 0, f('#ffc93c')) + [12, 34, 56].map(x => r(x, 28, 17, 18, 3, 0, f('#d8f3ff'))).join('') + r(78, 28, 14, 40, 3, 0, f('#d8f3ff')) + l('M4 56 H76', 'stroke-width="4"') + c(26, 78, 12, f(K)) + c(74, 78, 12, f(K)) + c(26, 78, 4, f('#cfd6e2', 'stroke="none"')) + c(74, 78, 4, f('#cfd6e2', 'stroke="none"')),
    bed: r(4, 18, 9, 72, 4, 0, f('#a8612f')) + r(87, 44, 9, 46, 4, 0, f('#a8612f')) + r(10, 54, 80, 22, 4, 0, f('#fff')) + r(14, 38, 28, 20, 8, 0, f('#fff')) + p('M40 50 H88 V76 H40 Q34 62 40 50Z', f('#a675e6')),
    cake: p('M12 46 H88 V88 H12Z', f('#ffd9a8')) + p('M12 46 Q12 32 26 32 H74 Q88 32 88 46 V56 Q80 66 72 56 Q64 66 56 56 Q48 66 40 56 Q32 66 24 56 Q16 64 12 56Z', f('#ff9fc8')) + r(46, 12, 8, 20, 2, 0, f('#7fe0dc')) + p('M50 -2 Q58 6 50 12 Q42 6 50 -2Z', f('#ffc93c')),
    book: p('M50 26 Q30 12 4 18 V80 Q30 74 50 88 Q70 74 96 80 V18 Q70 12 50 26Z', f('#fff')) + l('M50 26 V88') + l('M14 34 Q28 32 40 38 M14 48 Q28 46 40 52 M14 62 Q28 60 40 66 M60 38 Q72 32 86 34 M60 52 Q72 46 86 48 M60 66 Q72 60 86 62', 'stroke-width="4" stroke="#9aa7bd"'),
    next: p('M36 14 L72 50 L36 86', 'fill="none" stroke-width="14"'), prev: p('M64 14 L28 50 L64 86', 'fill="none" stroke-width="14"'),
  };
  // pictures for the longer reading words
  const leg = (d, w = 6) => l(d, `stroke-width="${w}"`), arc = (R, col) => p(`M${50 - R} 74 A${R} ${R} 0 0 1 ${50 + R} 74`, `fill="none" stroke="${col}" stroke-width="9" stroke-linecap="butt"`);
  Object.assign(T, {
    elephant: e(20, 44, 18, 24, 0, f('#9fb0c8')) + e(80, 44, 18, 24, 0, f('#9fb0c8')) + e(20, 45, 9, 14, 0, f('#ffc2d4', 'stroke="none"')) + e(80, 45, 9, 14, 0, f('#ffc2d4', 'stroke="none"')) + p('M50 14 Q78 14 76 44 Q74 62 60 66 V82 Q60 95 48 95 Q36 94 37 84 L46 84 Q48 74 40 66 Q26 62 24 44 Q22 14 50 14Z', f('#b5c4d9')) + eye(38, 42, 5) + eye(62, 42, 5) + l('M46 72 H59 M47 80 H59', 'stroke-width="3"'),
    butterfly: p('M48 48 Q30 4 10 16 Q-2 34 16 50 Q6 70 22 84 Q38 88 48 58Z', f('#ff8fc4')) + p('M52 48 Q70 4 90 16 Q102 34 84 50 Q94 70 78 84 Q62 88 52 58Z', f('#ff8fc4')) + c(24, 32, 8, f('#ffd84a')) + c(76, 32, 8, f('#ffd84a')) + c(28, 68, 6, f('#8fdcff')) + c(72, 68, 6, f('#8fdcff')) + leg('M47 28 Q42 12 34 10 M53 28 Q58 12 66 10', 4) + e(50, 54, 6, 28, 0, f('#6d5bd6')),
    snowman: c(50, 70, 27, f('#fff')) + c(50, 34, 19, f('#fff')) + r(34, 4, 32, 15, 3, 0, f(K)) + leg('M26 19 H74', 7) + eye(43, 31, 3.6) + eye(57, 31, 3.6) + p('M47 34 L74 41 L48 45Z', f('#ff8a2b', 'stroke-width="3"')) + leg('M24 64 L6 50 M76 64 L94 50', 5) + p('M34 50 Q50 58 66 50 L66 56 Q50 64 34 56Z', f('#f0352b')) + c(50, 72, 3, f(K)) + c(50, 84, 3, f(K)),
    rainbow: p('M3 74 A47 47 0 0 1 97 74 H79 A29 29 0 0 0 21 74Z', f('#fff')) + arc(41, '#f0452f') + arc(33, '#ffd23f') + arc(25, '#5ccb5f') + arc(17, '#4fb8f5') + p('M-1 80 Q-2 66 10 68 Q16 58 26 66 Q40 66 36 80 Q34 86 26 86 H8 Q0 86 -1 80Z M63 80 Q62 66 74 68 Q80 58 90 66 Q104 66 100 80 Q98 86 90 86 H72 Q64 86 63 80Z', f('#fff')),
    penguin: e(22, 58, 9, 22, 18, f('#34405f')) + e(78, 58, 9, 22, -18, f('#34405f')) + e(50, 52, 31, 42, 0, f('#34405f')) + p('M50 34 Q36 18 28 36 Q26 90 50 90 Q74 90 72 36 Q64 18 50 34Z', f('#fff')) + eye(40, 38, 4.6) + eye(60, 38, 4.6) + p('M42 47 H58 L50 57Z', f('#ff9a3d')) + e(36, 92, 12, 6, 0, f('#ff9a3d')) + e(64, 92, 12, 6, 0, f('#ff9a3d')),
    pumpkin: p('M46 24 Q44 8 56 6 L60 14 Q54 16 56 26Z', f('#5a9e3f')) + e(26, 58, 22, 32, 0, f('#ff9a3d')) + e(74, 58, 22, 32, 0, f('#ff9a3d')) + e(50, 58, 20, 35, 0, f('#ffad5c')) + p('M58 22 Q74 10 84 22 Q70 32 58 22Z', f('#5ccb5f')),
    mushroom: p('M36 52 H64 Q62 76 70 90 Q50 98 30 90 Q38 76 36 52Z', f('#fff3dc')) + p('M6 54 Q8 10 50 10 Q92 10 94 54 Q50 68 6 54Z', f('#f0452f')) + c(34, 32, 8, f('#fff')) + c(62, 26, 7, f('#fff')) + c(76, 45, 6, f('#fff')) + c(50, 47, 6, f('#fff')) + eye(43, 74, 3.4) + eye(57, 74, 3.4),
    strawberry: p('M50 94 Q12 70 14 40 Q18 22 50 26 Q82 22 86 40 Q88 70 50 94Z', f('#f0354a')) + p('M50 30 L26 32 L36 20 L24 10 L44 14 L50 4 L56 14 L76 10 L64 20 L74 32Z', f('#5ccb5f')) + [[32, 48], [50, 46], [68, 48], [40, 62], [60, 62], [50, 77]].map(q => e(q[0], q[1], 2.6, 4, 0, f('#ffe08a', 'stroke="none"'))).join(''),
    balloon: l('M50 72 Q58 82 50 88 T52 99') + p('M50 4 Q82 4 82 36 Q80 60 50 70 Q20 60 18 36 Q18 4 50 4Z', f('#ff5d6e')) + p('M43 76 L50 67 L57 76Z', f('#ff5d6e')) + l('M30 30 Q32 18 42 15', 'stroke="#fff" fill="none"'),
    spider: leg('M34 46 Q14 40 6 54 M32 56 Q12 56 8 74 M36 66 Q20 72 20 90 M66 46 Q86 40 94 54 M68 56 Q88 56 92 74 M64 66 Q80 72 80 90', 5) + l('M50 0 V24') + c(50, 50, 28, f('#7b67a5')) + eye(40, 46, 7) + eye(60, 46, 7) + l('M40 62 Q50 71 60 62', 'fill="none"'),
    turtle: e(26, 80, 9, 9, 0, f('#8fdc7a')) + e(62, 80, 9, 9, 0, f('#8fdc7a')) + p('M8 74 L-2 80 L14 82Z', f('#8fdc7a')) + e(84, 54, 14, 14, 0, f('#8fdc7a')) + p('M66 74 Q76 74 82 64', 'fill="none" stroke-width="14"') + p('M64 74 Q76 73 82 64', 'fill="none" stroke="#8fdc7a" stroke-width="7"') + p('M4 76 Q4 28 42 28 Q78 28 78 76Z', f('#3fa35a')) + p('M42 40 L56 50 L51 66 H33 L28 50Z', f('#7ed08f')) + eye(88, 50, 3.6) + l('M86 60 Q91 62 94 58', 'fill="none" stroke-width="3"'),
    castle: p('M8 92 V30 H14 V38 H20 V30 H26 V38 H32 V50 H40 V42 H46 V50 H54 V42 H60 V50 H68 V38 H74 V30 H80 V38 H86 V30 H92 V92Z', f('#c3b8e8')) + p('M40 92 V74 Q40 62 50 62 Q60 62 60 74 V92Z', f('#8f5a35')) + l('M20 30 V10 M80 30 V10') + p('M20 8 L38 14 L20 21Z M80 8 L98 14 L80 21Z', f('#ff5d4a')) + r(16, 52, 9, 14, 4, 0, f('#4a4170')) + r(75, 52, 9, 14, 4, 0, f('#4a4170')),
    candle: r(36, 40, 28, 48, 5, 0, f('#8fdcff')) + l('M50 40 V30') + p('M50 4 Q66 20 50 32 Q34 20 50 4Z', f('#ffb52e')) + p('M37 56 L63 46 M37 72 L63 62', 'fill="none" stroke="#fff" stroke-width="6"') + e(50, 90, 32, 7, 0, f('#ffd84a')),
    pencil: `<g transform="rotate(45 50 50)">${r(39, -4, 22, 14, 5, 0, f('#ff9fc8')) + r(39, 10, 22, 9, 0, 0, f('#cfd6e2')) + r(39, 19, 22, 58, 0, 0, f('#ffd23f')) + p('M39 77 H61 L50 103Z', f('#f3d3a4')) + p('M46.4 94 H53.6 L50 103Z', f(K)) + l('M46 21 V75 M54 21 V75', 'stroke-width="2.5"')}</g>`,
  });
  const raw = n => T[n] || ICON.raw(n);
  const PIC = n => `<svg viewBox="-6 -6 112 112" aria-hidden="true"><g stroke="${K}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" fill="#fff">${raw(n)}</g></svg>`;
  PIC.hat = col => `<svg viewBox="-6 -6 112 112" aria-hidden="true"><g stroke="${K}" stroke-width="5" stroke-linejoin="round">${p('M24 66 L28 20 Q50 10 72 20 L76 66Z', f(col)) + p('M25 54 L75 54 L76 66 H24Z', f('#fff')) + e(50, 70, 46, 13, 0, f(col))}</g></svg>`;
  PIC.raw = raw; PIC.names = Object.keys(T);
  return PIC;
})();

// Reads things out loud: with the family's recordings when a game has them, otherwise with the device's own voice.
// Both work offline. One button turns it off.
const Voice = (() => {
  let on = true; try { on = localStorage.getItem('voice') !== 'off'; } catch (_) {}
  const S = window.speechSynthesis, ready = new Map(); let turn = 0, pack = null;
  // the sound file holds every clip back to back; each one is cut out and unpacked the first time it is needed
  const file = () => pack || (pack = fetch(VOICES.file).then(r => { if (!r.ok) throw 0; return r.arrayBuffer(); }).catch(e => { pack = null; throw e; }));
  function clip(id) {
    if (!ready.has(id)) {
      const p = file().then(b => { const [a, n] = VOICES.at[id], C = window.OfflineAudioContext || window.webkitOfflineAudioContext; return new Promise((ok, no) => new C(1, 1, 44100).decodeAudioData(b.slice(a, a + n), ok, no)); });
      ready.set(id, p); p.catch(() => ready.delete(id)); if (ready.size > 90) ready.delete(ready.keys().next().value);
    }
    return ready.get(id);
  }
  // text: for the device's voice. clips: names of recordings to play in a row. If any is missing, the device says all of it,
  // so two voices never mix in one sentence.
  function say(t, always, clips) {
    if (!(on || always)) return; hush(); const mine = turn;
    if (!clips || !clips.length || !clips.every(id => VOICES.at[id])) return speak(t);
    App.loading(Promise.all(clips.map(clip))).then(b => { if (mine === turn && !document.hidden) SND.talk(b); }, () => { if (mine === turn) speak(t); });
  }
  // about how long (in ms) a row of clips takes, so a game can wait for the end of the sentence
  const length = clips => on && clips.every(id => VOICES.at[id]) ? clips.reduce((t, id) => t + VOICES.at[id][1] / 7, 0) : 0;
  function speak(t) {
    if (!S) return;
    try { S.cancel(); if (S.paused) S.resume(); const u = new SpeechSynthesisUtterance(t); u.lang = 'en-US'; u.rate = .85; u.pitch = 1.15; const v = S.getVoices().find(x => x.lang === 'en-US' && x.localService); if (v) u.voice = v; S.speak(u); } catch (_) {}
  }
  // a recording used as a sound effect, or null if there isn't one
  const effect = id => VOICES.at[id] ? clip(id) : null;
  // clip names for a number: 14 is one clip, 63 is sixty and three
  const num = (pre, n) => { n = +n; return (n < 21 || n % 10 === 0 ? [n] : [n - n % 10, n % 10]).map(x => pre + x); };
  // stop talking when the app goes to the background, so the voice isn't stuck halfway through a word on the way back
  document.addEventListener('visibilitychange', () => { try { if (document.hidden) hush(); else if (S) { S.cancel(); S.resume(); } } catch (_) {} });
  function hush() { turn++; SND.quiet(); try { if (S) S.cancel(); } catch (_) {} }
  addEventListener('load', () => setTimeout(() => file().catch(() => {}), 600));
  function button(b, again) {
    const draw = () => { b.innerHTML = PIC(on ? 'speaker' : 'hush'); b.setAttribute('aria-label', on ? 'Voice on' : 'Voice off'); };
    b.onclick = () => { on = !on; try { localStorage.setItem('voice', on ? 'on' : 'off'); } catch (_) {} SND.play('tap'); draw(); if (on) again(); else hush(); };
    draw();
  }
  return { say, hush, button, num, length, effect };
})();
