// Dibuja la sala de arcade de la portada: node herramientas/dibujos.mjs → img/*.png
// Usa el lienzo de 16 colores de los otros juegos (assets-videogames, al lado de este repo).
import { writeFileSync } from 'node:fs'
import { nuevo, azar } from '../../assets-videogames/mate-rush/herramientas/lienzo.mjs'
const guardar = (n, l) => writeFileSync(new URL(`../img/${n}.png`, import.meta.url), l.png())
// Texto agrandado k veces, con sombra.
const grande = (l, s, x, y, c, k, sombra) => { const t = nuevo(s.length * 6, 9, q => q.texto(s, 0, 0, 'g')); for (const [d, col] of [[k, sombra], [0, c]]) if (col) for (let j = 0; j < t.h; j++) for (let i = 0; i < t.w; i++) if (t.get(i, j) !== '.') l.rect(x + i * k + d, y + j * k + d, k, k, col) }
const caja = (l, x, y, w, h) => l.rect(x, y, w, h, 'a').rect(x + 1, y + 1, w - 2, h - 2, 'd').rect(x + 1, y + 1, w - 2, 1, 'f').rect(x + (w >> 1) - 1, y + 1, 2, h - 2, 'e').rect(x + 2, y + h - 4, 3, 2, 'g')

// Una máquina: 140 px de ancho. Arriba (cartel, pantalla y mandos) en 2 cuadros; el cuerpo se repite hacia abajo.
const MAQUINAS = {
  ret: { main: 'o', luz: 'p', sombra: 'h', cartel: 'a', marca(l, x) {
    grande(l, 'RET', x + 34, 1, 'p', 2, 'o'); l.rect(x + 86, 11, 18, 4, 'm').poli([[x + 78, 13], [x + 88, 6], [x + 88, 20]], 'm')
    for (const i of [0, 1, 2]) l.rect(x + 9, 5 + i * 5, 18, 4, 'opo'[i]).rect(x + 9, 5 + i * 5, 18, 1, 'g').rect(x + 112, 5 + i * 5, 18, 4, 'pop'[i]).rect(x + 112, 5 + i * 5, 18, 1, 'g') } },
  'hit-o-miss': { main: 'l', luz: 'm', sombra: 'b', cartel: 'g', marca(l, x) {
    l.texto('¿HIT', x + 35, 8, 'i').texto('O', x + 65, 8, 'a').texto('MISS?', x + 76, 8, 'l'); caja(l, x + 8, 7, 14, 14); caja(l, x + 118, 7, 14, 14); caja(l, x + 21, 12, 10, 9); caja(l, x + 109, 12, 10, 9) } },
  inta: { main: 'i', luz: 'j', sombra: 'h', cartel: 'a', marca(l, x) {
    grande(l, 'INTA', x + 47, 1, 'n', 2, 'd') // a los lados, la señal que sube y el chip que avisa
    for (const [a, s] of [[42, -1], [97, 1]]) l.linea(x + a, 18, x + a + s * 5, 18, 'j', 2).linea(x + a + s * 5, 18, x + a + s * 5, 10, 'j', 2).linea(x + a + s * 5, 10, x + a + s * 11, 10, 'j', 2)
    for (const c of [10, 114]) { for (const i of [0, 1, 2]) l.rect(x + c + 2 + i * 5, 5, 2, 18, 'g'); l.rect(x + c, 7, 16, 14, 'm').rect(x + c, 7, 16, 1, 'n').rect(x + c + 7, 10, 2, 5, 'a').rect(x + c + 7, 17, 2, 2, 'a') } } },
}
for (const [nombre, m] of Object.entries(MAQUINAS)) {
  guardar(`${nombre}-arriba`, nuevo(280, 142, l => { for (const f of [0, 1]) { const x = f * 140
    // cartel luminoso con lamparitas que se alternan
    l.rect(x + 2, 0, 136, 28, 'a').rect(x + 4, 2, 132, 24, m.main).rect(x + 6, 4, 128, 20, m.cartel); m.marca(l, x)
    for (let i = 0; i < 17; i++) for (const y of [2, 25]) l.rect(x + 5 + i * 8, y, 2, 1, (i + f) % 2 ? 'n' : 'c')
    // parlantes
    l.rect(x + 4, 28, 132, 7, 'a').rect(x + 5, 28, 130, 6, m.sombra); for (let i = 0; i < 12; i++) l.rect(x + 20 + i * 3, 30, 1, 3, 'a').rect(x + 85 + i * 3, 30, 1, 3, 'a')
    // marco de la pantalla: el video va en (10, 38), 120 × 75
    l.rect(x + 2, 34, 136, 84, 'a').rect(x + 3, 34, 134, 84, m.main).rect(x + 3, 34, 2, 84, m.luz).rect(x + 7, 35, 126, 81, 'a')
    // tablero de mandos, que sobresale
    l.poli([[x + 4, 117], [x + 136, 117], [x + 140, 133], [x, 133]], 'a').poli([[x + 5, 118], [x + 135, 118], [x + 138, 132], [x + 2, 132]], m.main).rect(x + 5, 118, 130, 1, m.luz)
    l.rect(x, 132, 140, 10, 'a').rect(x + 1, 133, 138, 6, m.sombra).rect(x + 1, 133, 138, 1, m.luz)
    const px = x + 32 + (f ? 3 : -3); l.elipse(x + 32, 128, 8, 3, 'a').linea(x + 31, 127, px - 1, 118, 'g', 2).elipse(px, 116, 4, 4, 'a').elipse(px, 116, 3, 3, nombre === 'ret' ? 'm' : 'n').rect(px - 2, 114, 2, 1, 'g')
    ;[[78, 124, nombre === 'ret' ? 'l' : 'o'], [92, 122, 'n'], [106, 124, 'j'], [80, 130, 'p'], [94, 128, 'g'], [108, 130, 'm']].forEach(([a, b, c], i) => { const y = b - (i % 4 === f * 2 ? 0 : 1); l.elipse(x + a, b, 4, 2, 'a').elipse(x + a, y - 1, 3, 1, c).set(x + a - 1, y - 2, 'g') })
  } }))
  guardar(`${nombre}-cuerpo`, nuevo(140, 8, l => l.rect(4, 0, 132, 8, 'a').rect(5, 0, 130, 8, m.main).rect(5, 0, 2, 8, m.luz).rect(133, 0, 2, 8, m.sombra).rect(9, 0, 122, 8, 'a')))
  guardar(`${nombre}-pie`, nuevo(140, 12, l => l.rect(4, 0, 132, 9, 'a').rect(5, 0, 130, 8, m.main).rect(5, 0, 2, 8, m.luz).rect(133, 0, 2, 8, m.sombra).rect(9, 0, 122, 1, 'a').rect(9, 1, 122, 1, m.luz).rect(8, 8, 14, 4, 'a').rect(118, 8, 14, 4, 'a')))
}

// La máquina que viene, tapada con una sábana.
guardar('tapada', nuevo(84, 132, l => {
  const borde = x => 122 + Math.round(3 * Math.sin(x / 4.2))
  l.cada(0, 0, 84, 130, (x, y) => { const lado = 8 - Math.min(8, Math.floor(y / 15)), techo = x < 14 + lado || x > 69 - lado ? 8 : 4; if (x < lado || x > 83 - lado || y < techo || y > borde(x)) return
    const p = Math.sin(x / 4.2 + y / 60) + (y < 14 ? .6 : 0); return p > .55 ? 'g' : p > -.85 ? 'f' : 'e' })
  l.contorno(); grande(l, '?', 25, 18, 'l', 7, 'd'); l.rect(12, 128, 12, 4, 'a').rect(60, 128, 12, 4, 'a')
}))

// El robot de RET, en 2 cuadros.
const ROBOT = ['kmmk..........................kmmk', 'kmmk..........................kmmk', '.kmmk...kkkkkkkkkkkkkkkkkk...kmmk.', '..kmmkkkwwwwwwwwwwwwwwwwwwkkkmmk..', '...kmmmkwvvvvvvvvvvvvvvvvwkmmmk...', '....kkkkwvvvvvvvvvvvvvvvvwkkkk....', '.......kwvvvvvvvvvvvvvvvvwk.......', '.......kwvvvvvvvvvvvvvvvvwk.......', '.......kwvvvvvvvvvvvvvvvvwk.......', '.......kwvvvvvvvvvvvvvvvvwk.......', '.......kwwwwwwwwwwwwwwwwwwk.......', '.......kssssssssssssssssssk.......', '........kkkkkkkkkkkkkkkkkk........', '............kmmmmmmk..............']
const tono = { k: 'a', w: 'p', s: 'o', m: 'e', v: 'a' }
guardar('robot', nuevo(68, 20, l => { for (const f of [0, 1]) { const x = f * 34
  l.mapa(ROBOT.map(r => [...r].map(c => tono[c] ?? '.').join('')), x, 0)
  for (const e of [11, 20]) l.rect(x + e + 1, 5, 2, 1, 'k').rect(x + e, 6, 1, 2, 'k').rect(x + e + 3, 6, 1, 2, 'k')
  l.rect(x + 13, 14, 6, 2 + f, 'n').rect(x + 14, 16 + f, 4, 1, 'm').rect(x + 15, 17 + f, 2, 1, 'l') } }))

// Pared de ladrillos, alfombra de arcade y guirnalda (2 cuadros, uno abajo del otro).
guardar('pared-sala', nuevo(64, 32, l => { const r = azar(4); l.rect(0, 0, 64, 32, 'b')
  for (let j = 0; j < 4; j++) { l.rect(0, j * 8 + 7, 64, 1, 'a'); for (let i = 0; i < 4; i++) { const x = i * 16 + (j % 2 ? 8 : 0); l.rect(x % 64, j * 8, 1, 8, 'a'); if (r() < .3) l.rect((x + 3) % 64, j * 8 + 1, 5, 1, 'c'); if (r() < .3) l.set((x + 11) % 64, j * 8 + 4, 'a') } } }))
guardar('alfombra', nuevo(128, 44, l => { const r = azar(11); l.rect(0, 0, 128, 44, 'a').rect(0, 0, 128, 5, 'c').rect(0, 0, 128, 1, 'e').rect(0, 4, 128, 1, 'b')
  for (let k = 0; k < 26; k++) { const x = 4 + (k % 9) * 14 + Math.floor(r() * 6), y = 9 + Math.floor(k / 9) * 12 + Math.floor(r() * 5), c = 'olimphc'[k % 7]
    k % 4 === 0 ? l.linea(x, y, x + 3, y + 3, c).linea(x + 3, y + 3, x + 6, y, c) : k % 4 === 1 ? l.elipse(x + 2, y + 2, 2, 2, c).elipse(x + 2, y + 2, 1, 1, 'a') : k % 4 === 2 ? l.rect(x, y, 3, 3, c) : l.linea(x, y + 3, x + 4, y, c) } }))
guardar('guirnalda', nuevo(96, 32, l => { for (const f of [0, 1]) { const y = f * 16
  for (let x = 0; x < 96; x++) l.set(x, y + Math.round(7 * Math.sin(Math.PI * (x % 48) / 48)), 'c')
  for (let i = 0; i < 6; i++) { const x = 7 + i * 16, h = y + Math.round(7 * Math.sin(Math.PI * (x % 48) / 48)), on = (i + f) % 2, c = 'nlpjmn'[i]; l.rect(x - 1, h, 3, 2, 'a').rect(x - 1, h + 2, 3, 4, on ? c : 'c').rect(x, h + 6, 1, 1, on ? c : 'c'); if (on) l.rect(x - 1, h + 3, 1, 2, 'g') } } }))

// Pizarrón: marco de 6 px para border-image, tizas y dibujos hechos con tiza.
guardar('marco', nuevo(24, 24, l => l.rect(0, 0, 24, 24, 'a').rect(1, 1, 22, 22, 'd').rect(1, 1, 22, 1, 'f').rect(1, 1, 1, 22, 'e').rect(1, 22, 22, 1, 'c').rect(22, 1, 1, 22, 'c').rect(4, 4, 16, 16, 'c').rect(5, 5, 14, 14, 'a').rect(6, 6, 12, 12, 'h')))
guardar('tizas', nuevo(52, 8, l => l.rect(0, 4, 12, 4, 'a').rect(1, 5, 10, 2, 'g').rect(14, 4, 9, 4, 'a').rect(15, 5, 7, 2, 'n').rect(30, 0, 22, 8, 'a').rect(31, 1, 20, 3, 'd').rect(31, 1, 20, 1, 'f').rect(31, 4, 20, 3, 'g')))
guardar('garabatos', nuevo(172, 46, l => {
  // pila, árbol, mapa de Karnaugh y compuerta
  for (let i = 0; i < 4; i++) l.rect(2, 3 + i * 10, 26, 1, 'g'); l.rect(2, 3, 1, 40, 'g').rect(27, 3, 1, 40, 'g'); l.texto('0005', 4, 3, 'p').texto('0107', 4, 13, 'm').linea(36, 27, 30, 27, 'n').linea(30, 27, 33, 24, 'n').linea(30, 27, 33, 30, 'n').texto('SP', 38, 22, 'n')
  const nodos = [[78, 7, '8'], [66, 22, '3'], [90, 22, 'A'], [58, 38, '1'], [74, 38, '6']]; for (const [a, b] of [[0, 1], [0, 2], [1, 3], [1, 4]]) l.linea(nodos[a][0], nodos[a][1], nodos[b][0], nodos[b][1], 'g')
  for (const [x, y, t] of nodos) l.elipse(x, y, 6, 6, 'g').elipse(x, y, 5, 5, 'h').texto(t, x - 2, y - 5, 'g')
  for (let i = 0; i < 5; i++) l.rect(104 + i * 9, 4, 1, 37, 'g').rect(104, 4 + i * 9, 37, 1, 'g'); for (const [i, j] of [[1, 1], [2, 1], [1, 2], [2, 2], [0, 3]]) l.texto('1', 106 + i * 9, 4 + j * 9, 'g')
  l.rect(114, 14, 17, 1, 'l').rect(114, 30, 17, 1, 'l').rect(114, 14, 1, 17, 'l').rect(130, 14, 1, 17, 'l')
  l.linea(150, 12, 150, 32, 'p').linea(150, 12, 158, 12, 'p').linea(150, 32, 158, 32, 'p'); for (let a = -90; a <= 90; a += 4) l.set(158 + 10 * Math.cos(a * Math.PI / 180), 22 + 10 * Math.sin(a * Math.PI / 180), 'p'); l.rect(144, 17, 6, 1, 'g').rect(144, 27, 6, 1, 'g').rect(168, 22, 4, 1, 'g')
}))
guardar('caja', nuevo(16, 14, l => caja(l, 0, 0, 16, 14)))
