// Graba la vista previa de un juego: node herramientas/grabar.cjs <juego>  → img/<juego>.mp4 y .jpg
// El reloj es falso: cada cuadro avanza 1/24 s exacto, así que el video sale fluido aunque la captura sea lenta.
const { execFileSync } = require('child_process'), fs = require('fs'), os = require('os'), path = require('path');
const W = 960, H = 600, FPS = 24, juego = process.argv[2], dir = fs.mkdtempSync(path.join(os.tmpdir(), 'grabar-'));
const JUEGOS = {
  // [segundo, tecla]: guardar un dato en la pila y sacarlo hacia otro registro.
  ret: { dur: 8, antes: 1, nivel: 0, teclas: [[.8, 'ArrowDown'], [1.7, 'Enter'], [3.6, 'ArrowRight'], [4.5, 'ArrowUp'], [5.5, 'Enter']] },
  // El juego dice cuál es la jugada correcta (hom.now.want) y acá se hace.
  'hit-o-miss': { dur: 11, antes: 13, nivel: 8, cada: .55, jugar: true },
  // Tres dispositivos piden a la vez y el 8259 los ordena: hace la jugada que da inta.good().
  inta: { dur: 10, antes: 2, nivel: 13, cada: .6, actuar: true },
};
const c = JUEGOS[juego];
const reloj = `(() => { let now = 0, q = []; performance.now = () => now; window.requestAnimationFrame = f => q.push(f);
  window.__paso = ms => { now += ms; const r = q; q = []; r.forEach(f => f(now)); }; })()`;
const guion = `async page => {
  const c = ${JSON.stringify(c)}, log = [];
  await page.setViewportSize({ width: ${W}, height: ${H} });
  await page.addInitScript(${JSON.stringify(reloj)});
  await page.goto('file://${path.join(os.homedir(), 'Games/vibes', juego, 'index.html')}#seed=1');
  const paso = () => page.evaluate(ms => __paso(ms), ${1000 / FPS});
  await paso(); await page.evaluate(n => document.querySelector('[data-level="' + n + '"]').click(), c.nivel); await paso();
  let libre = 0;
  for (let n = -c.antes * ${FPS}; n < c.dur * ${FPS}; n++) {
    const t = n / ${FPS};
    while (c.teclas?.length && c.teclas[0][0] <= t) await page.keyboard.press(c.teclas.shift()[1]);
    if (c.jugar) {
      const a = await page.evaluate(() => { const h = hom.now, s = hom.scale(), r = h.want >= 0 && !Array.isArray(h.want) ? hom.slotRect(h.want) : null;
        return { phase: h.phase, lock: h.lock, want: h.want, tij: h.scissors, x: r && (r.x + r.w / 2) * s, y: r && (r.y + r.h / 2) * s, bits: (b => ({ x: b.x * s, y: (b.y + b.h / 2) * s, cell: b.cell * s }))(hom.bitsBox()) }; });
      libre = ['cut', 'find', 'evict'].includes(a.phase) && a.lock <= 0 ? libre + 1 : 0;
      if (libre > c.cada * ${FPS}) { libre = 0;
        const i = a.phase === 'cut' ? a.want.findIndex((w, k) => w !== a.tij[k] && !(k === 0 && w >= a.tij[1]) && !(k === 1 && w <= a.tij[0])) : -1;
        if (i >= 0) { await page.mouse.move(a.bits.x + a.tij[i] * a.bits.cell, a.bits.y); await page.mouse.down(); await page.mouse.move(a.bits.x + a.want[i] * a.bits.cell, a.bits.y); await page.mouse.up(); }
        else if (a.phase === 'cut') await page.keyboard.press('Space');
        else if (a.x) await page.mouse.click(a.x, a.y); else await page.keyboard.press('x');
        log.push(t.toFixed(1) + ' ' + a.phase + ' ' + a.want); }
    }
    if (c.actuar && ++libre > c.cada * ${FPS}) { libre = 0;
      log.push(await page.evaluate(() => { const g = inta.now, a = g.question ? 'answer ' + g.question.options.findIndex(o => o.ok) : inta.good().find(x => x !== 'run') ?? 'run'; inta.act(a); return a + ' ' + g.state + ' vidas ' + inta.now.lives; })); }
    await paso();
    if (n >= 0) await page.screenshot({ path: '${dir}/' + String(n).padStart(4, '0') + '.jpg', type: 'jpeg', quality: 92 });
  }
  return log.join(' | ') + ' · errores: ' + (c.jugar ? await page.evaluate(() => hom.now.errors) : await page.evaluate(() => document.querySelector('#tip').textContent)); }`;
const cli = (...a) => execFileSync('playwright-cli', ['cli', `-s=grabar-${juego}`, ...a], { encoding: 'utf8', env: { ...process.env, PLAYWRIGHT_MCP_ALLOW_UNRESTRICTED_FILE_ACCESS: '1' }, cwd: dir });
fs.writeFileSync(`${dir}/c.json`, JSON.stringify({ browser: { browserName: 'chromium', launchOptions: { executablePath: '/usr/bin/chromium', headless: true } } }));
cli('open', `--config=${dir}/c.json`, 'about:blank');
try { console.log(cli('run-code', guion).split('\n').filter(l => /^"|rror/.test(l)).join('\n').slice(0, 1500)); } finally { cli('close'); }
const ff = (...a) => execFileSync('ffmpeg', ['-y', '-v', 'error', ...a]), img = path.join(__dirname, '../img', juego);
ff('-framerate', String(FPS), '-i', `${dir}/%04d.jpg`, '-c:v', 'libx264', '-crf', '27', '-preset', 'slow', '-pix_fmt', 'yuv420p', '-movflags', '+faststart', `${img}.mp4`);
fs.copyFileSync(`${dir}/0060.jpg`, `${img}.jpg`);
fs.rmSync(dir, { recursive: true });
