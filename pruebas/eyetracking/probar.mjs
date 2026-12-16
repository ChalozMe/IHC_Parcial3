/* ============================================================
   Pruebas del estudio de seguimiento ocular
   1. Análisis con datos sintéticos de resultado conocido.
   2. Recorrido completo en el navegador con el ratón como fuente.
   3. WebGazer con una cámara falsa: carga el modelo, enciende la
      cámara, avisa que no ve una cara y recorre calibración y
      comprobación.
   Uso: node pruebas/eyetracking/probar.mjs [carpeta-de-salida]
   Necesita Playwright (como pruebas/pruebas-interfaz.mjs).
   ============================================================ */
import { createRequire } from 'module';
import http from 'http';
import fs from 'fs';
import path from 'path';
import { execFileSync } from 'child_process';

const require = createRequire(import.meta.url);
const A = require('./analisis.js');
const AQUI = path.dirname(new URL(import.meta.url).pathname);
const ROOT = path.resolve(AQUI, '..', '..');
const OUT = path.resolve(ROOT, process.argv[2] || 'evidencia-eyetracking');
fs.mkdirSync(OUT, { recursive: true });

let fallas = 0;
const ok = (cond, txt) => { console.log(`${cond ? '✓' : '✗'} ${txt}`); if (!cond) fallas += 1; };
const cerca = (v, esperado, tol) => v !== null && Math.abs(v - esperado) <= tol;

/* ------------------------------------------------------------
   1. Análisis con datos sintéticos
   ------------------------------------------------------------ */
console.log('\n1. Análisis con datos sintéticos');
{
    let semilla = 7;
    const azar = () => { semilla = (semilla * 1103515245 + 12345) % 2147483648; return semilla / 2147483648 - 0.5; };
    const m = [];
    const fijar = (t1, t2, x, y) => { for (let t = t1; t < t2; t += 33) m.push([t, Math.round(x + 20 * azar()), Math.round(y + 20 * azar())]); };
    const sacada = (t1, x1, y1, x2, y2) => { m.push([t1, Math.round((x1 + x2) / 2), Math.round((y1 + y2) / 2)]); };
    fijar(0, 1000, 500, 800);          // campo de mensaje
    sacada(1010, 500, 800, 500, 300);
    fijar(1050, 3400, 500, 300);       // arriba del chat; la respuesta aparece a los 3000 ms más abajo
    sacada(3410, 500, 300, 450, 600);
    fijar(3450, 5000, 450, 600);       // sobre la respuesta
    // 5000–5400: se pierde la cara (12 estimaciones nulas)
    fijar(5400, 6400, 1200, 400);      // panel, encima de una marca
    const zonas = { encabezado: [0, 0, 1440, 60], barra: [0, 60, 64, 840], etapas: [64, 60, 900, 40], meta: [64, 100, 900, 40], chat: [64, 140, 900, 600], campo: [64, 740, 900, 160], panel: [964, 60, 476, 840] };
    const resp = { 'writing:abc': [100, 500, 700, 200] };
    const sesion = {
        formato: A.FORMATO, participante: 'S01', tarea: { id: 'producir', nombre: 'Producir' }, fuente: 'webgazer',
        pantalla: { vw: 1440, vh: 900, screenW: 1440, screenH: 900, anchoCm: 30, distanciaCm: 60 },
        validacion: { exactitud: 80, precision: 30 },
        duracion: 6400, perdidas: 12, muestras: m,
        eventos: [{ t: 2500, tipo: 'enviar' }],
        geometria: [
            { t: 0, vista: 'work', modo: 'writing', zonas, respuestas: {}, marcas: [] },
            { t: 3000, vista: 'work', modo: 'writing', zonas, respuestas: resp, marcas: [] },
            { t: 5400, vista: 'work', modo: 'writing', zonas, respuestas: resp, marcas: [[1150, 380, 80, 30]] }
        ]
    };
    const an = A.analizar(sesion);
    const fx = an.fijaciones;
    ok(fx.length === 4, `4 fijaciones detectadas (${fx.length})`);
    ok(fx.length === 4 && cerca(fx[0].x, 500, 15) && cerca(fx[0].y, 800, 15), `1.ª fijación en (500, 800): (${fx[0] && fx[0].x}, ${fx[0] && fx[0].y})`);
    ok(fx.map((f) => f.zona).join(',') === 'campo,chat,chat,panel', `zonas campo, chat, chat, panel (${fx.map((f) => f.zona).join(', ')})`);
    ok(an.parametros.margen === 80, `margen automático = error medido, 80 px (${an.parametros.margen})`);
    ok(an.calidad.perdidaPct !== null && cerca(an.calidad.perdidaPct, 100 * 12 / (m.length + 12), 0.1), `pérdida ${an.calidad.perdidaPct} %`);
    const r = an.respuestas[0];
    ok(an.capitulo5.respuestas.trasAccion === 1 && r.trasAccion && r.esperaMs === 500, `1 respuesta tras enviar, 500 ms de espera (${r && r.esperaMs})`);
    ok(r && cerca(r.distanciaPx, 200, 12), `al aparecer, la mirada estaba a ~200 px (${r && r.distanciaPx} px)`);
    ok(r && cerca(r.distanciaGrados, 2 * Math.atan((200 * 30 / 1440) / 120) * 180 / Math.PI, 0.3), `en grados: ${r && r.distanciaGrados}°`);
    ok(r && cerca(r.latenciaMs, 450, 40), `la miró ~450 ms después (${r && r.latenciaMs} ms)`);
    ok(an.capitulo5.marcas && an.capitulo5.marcas.latenciaMs === 0, `marca vista al aparecer (${an.capitulo5.marcas && an.capitulo5.marcas.latenciaMs} ms)`);
    ok(an.capitulo5.meta && an.capitulo5.meta.vista === false && an.capitulo5.meta.fiable === false, 'no miró “Tu meta” y la franja (40 px) es más angosta que el error (80 px)');
    ok(an.recorrido.map((s) => s.zona).join('→') === 'campo→chat→panel', `recorrido ${an.recorrido.map((s) => s.zona).join(' → ')}`);
    const sinHueco = A.detectarFijaciones([[0, 10, 10], [50, 12, 11], [100, 11, 9], [400, 10, 10], [450, 11, 10], [500, 10, 11]], { duracionMin: 100, huecoMax: 200 });
    ok(sinHueco.length === 2, `un hueco de 300 ms corta la fijación (${sinHueco.length} fijaciones)`);
    const csv = A.fijacionesCSV(an).split('\n');
    ok(csv.length === 5 && csv[0].startsWith('participante,'), 'CSV con cabecera y 4 filas');
    const res = A.resumir([an, Object.assign({}, an, { participante: 'S02', calidad: Object.assign({}, an.calidad, { exactitudPx: 300 }) })]);
    ok(res[0].personas === 1 && res[0].excluidas.length === 1, 'el resumen excluye la sesión con error > 200 px');
}

/* ------------------------------------------------------------
   Servidor local (la cámara y el iframe necesitan http://localhost)
   ------------------------------------------------------------ */
const TIPOS = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.mjs': 'text/javascript', '.css': 'text/css', '.png': 'image/png', '.svg': 'image/svg+xml', '.json': 'application/json' };
const servidor = http.createServer((req, res) => {
    let p = decodeURIComponent(new URL(req.url, 'http://x').pathname);
    if (p.endsWith('/')) p += 'index.html';
    const f = path.join(ROOT, p);
    if (!f.startsWith(ROOT) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { res.writeHead(404); res.end(); return; }
    res.writeHead(200, { 'Content-Type': TIPOS[path.extname(f)] || 'application/octet-stream' });
    fs.createReadStream(f).pipe(res);
});
await new Promise((r) => servidor.listen(0, '127.0.0.1', r));
const BASE = `http://localhost:${servidor.address().port}`;

let pw;
try { pw = require('playwright'); } catch (e) { pw = createRequire(path.join(process.env.HOME, '.npm/_npx/9833c18b2d85bc59/node_modules/'))('playwright'); }
const navegador = await pw.chromium.launch({ args: ['--use-fake-ui-for-media-stream', '--use-fake-device-for-media-stream'] });
const ctx = await navegador.newContext({ viewport: { width: 1440, height: 900 }, acceptDownloads: true, permissions: ['camera'] });
const consola = [];

/* ------------------------------------------------------------
   2. Recorrido completo con el ratón
   ------------------------------------------------------------ */
console.log('\n2. Recorrido completo con el ratón (Producir)');
{
    const p = await ctx.newPage();
    p.on('pageerror', (e) => consola.push(`página: ${e.message}`));
    p.on('console', (m) => { if (m.type() === 'error') consola.push(`consola: ${m.text()}`); });
    await p.goto(`${BASE}/pruebas/eyetracking/`);
    await p.screenshot({ path: path.join(OUT, '01-preparar.png') });
    await p.fill('#participante', 'PRUEBA');
    await p.check('input[name="fuente"][value="raton"]');
    await p.locator('summary').click();
    await p.uncheck('#pantalla-completa');
    await p.click('#btn-empezar');
    await p.waitForSelector('#paso-consigna:not([hidden])');
    await p.selectOption('#tarea', 'producir');
    await p.screenshot({ path: path.join(OUT, '02-consigna.png') });
    await p.click('[data-accion="grabar"]');
    await p.waitForFunction(() => window.ETEstudio.estado().grabando);
    const fr = p.frame({ url: /\/index\.html$/ });
    ok(!!fr, 'la app carga en el iframe del mismo origen');

    const mirar = async (x, y, ms) => { await p.mouse.move(x, y, { steps: 8 }); await p.waitForTimeout(ms); };
    const centro = async (sel) => { const b = await fr.locator(sel).last().boundingBox(); return b ? [b.x + b.width / 2, b.y + Math.min(b.height / 2, 60)] : null; };
    const campo = await centro('#chat-input');
    await mirar(campo[0], campo[1], 800);
    await fr.locator('#chat-input').click();
    await p.keyboard.type('Tengo que escribirle un correo a mi profesor para pedir una prórroga', { delay: 5 });
    await p.keyboard.press('Enter');
    await mirar(campo[0], campo[1] - 10, 700);
    await fr.waitForSelector('#chat-messages .bubble.ai:not(.typing-bubble):not(.typing)', { timeout: 5000 });
    await p.waitForTimeout(1100);   // la app desplaza el chat hasta la respuesta
    const resp = await centro('#chat-messages .bubble.ai:not(.typing-bubble):not(.typing)');
    await mirar(resp[0], resp[1], 1300);
    const panel = await centro('#side-panel');
    if (panel) await mirar(panel[0], panel[1], 900);
    const meta = await centro('#goal-strip');
    if (meta) await mirar(meta[0], meta[1], 700);
    await mirar(resp[0], resp[1], 600);
    await p.screenshot({ path: path.join(OUT, '03-grabando.png') });
    await p.click('#btn-termine');
    await p.waitForSelector('#paso-resultados:not([hidden])');
    await p.waitForTimeout(300);
    const an = await p.evaluate(() => window.ETEstudio.analisis());
    const ses = await p.evaluate(() => window.ETEstudio.sesion());
    ok(an && an.calidad.fuente === 'raton', 'resultados calculados, fuente marcada como ratón');
    ok(ses.muestras.length > 100, `${ses.muestras.length} muestras a ~${an.calidad.frecuenciaHz} Hz`);
    ok(ses.geometria.length >= 2 && ses.geometria.some((g) => Object.keys(g.respuestas).length), `${ses.geometria.length} registros de geometría, con respuestas`);
    ok(ses.eventos.some((e) => e.tipo === 'enviar'), 'registra el envío del mensaje');
    ok(!JSON.stringify(ses.eventos).includes('prórroga'), 'no guarda el texto que escribe la persona');
    const zonas = an.zonas.filter((z) => z.fijaciones > 0).map((z) => z.id);
    ok(['campo', 'chat'].every((z) => zonas.includes(z)), `fijaciones en ${zonas.join(', ')}`);
    const r5 = an.capitulo5.respuestas;
    ok(r5.trasAccion >= 1 && r5.latenciaMedianaMs !== null, `respuestas tras una acción: ${r5.trasAccion}; mediana hasta mirarla ${r5.latenciaMedianaMs} ms`);
    await p.screenshot({ path: path.join(OUT, '04-resultados-calor.png') });
    await p.selectOption('#capa', 'recorrido');
    await p.waitForTimeout(150);
    await p.screenshot({ path: path.join(OUT, '05-resultados-recorrido.png') });
    await p.click('[data-accion="plegar"]');
    await p.waitForTimeout(200);
    await p.screenshot({ path: path.join(OUT, '06-recorrido-sin-panel.png') });
    await p.click('[data-accion="plegar"]');

    const bajar = async (accion) => { const [d] = await Promise.all([p.waitForEvent('download'), p.click(`[data-accion="${accion}"]`)]); const f = path.join(OUT, d.suggestedFilename()); await d.saveAs(f); return f; };
    const fJson = await bajar('bajar-json');
    const fCsv = await bajar('bajar-csv');
    await p.selectOption('#capa', 'calor');
    const fPng = await bajar('bajar-png');
    ok(fs.statSync(fJson).size > 1000 && fs.readFileSync(fCsv, 'utf8').startsWith('participante,') && fs.statSync(fPng).size > 5000, `descargas: ${path.basename(fJson)}, CSV y PNG`);
    const salida = execFileSync('node', [path.join(AQUI, 'analizar.mjs'), OUT, '--incluir-raton'], { encoding: 'utf8' });
    ok(fs.existsSync(path.join(OUT, 'resumen-eyetracking.md')), `resumen del grupo: ${salida.trim().split('\n')[0]}`);
    await p.close();
}

/* ------------------------------------------------------------
   3. WebGazer con cámara falsa
   ------------------------------------------------------------ */
console.log('\n3. WebGazer con una cámara falsa (sin cara)');
{
    const p = await ctx.newPage();
    p.on('pageerror', (e) => consola.push(`webgazer, página: ${e.message}`));
    await p.goto(`${BASE}/pruebas/eyetracking/`);
    await p.locator('summary').click();
    await p.uncheck('#pantalla-completa');
    await p.click('#btn-empezar');
    await p.waitForSelector('#paso-posicion:not([hidden])', { timeout: 60000 });
    ok(await p.evaluate(() => !!window.webgazer && window.webgazer.isReady()), 'WebGazer 3.5.3 cargado y con video');
    await p.waitForFunction(() => !/Cargando/.test(document.querySelector('#estado-cara').textContent), null, { timeout: 60000 }).catch(() => {});
    const estado = await p.textContent('#estado-cara');
    ok(/No veo tu cara/.test(estado), `con la cámara falsa avisa: “${estado}”`);
    ok(await p.isDisabled('#btn-calibrar'), 'sin cara no deja calibrar');
    await p.screenshot({ path: path.join(OUT, '10-posicion.png') });
    // se fuerza el paso para revisar las pantallas de calibración y comprobación
    await p.evaluate(() => { document.querySelector('#btn-calibrar').disabled = false; });
    await p.click('#btn-calibrar');
    await p.click('[data-accion="empezar-calibracion"]');
    await p.waitForTimeout(200);
    await p.locator('[data-punto="0"]').click(); await p.locator('[data-punto="0"]').click();
    await p.screenshot({ path: path.join(OUT, '11-calibracion.png') });
    for (let i = 0; i < 9; i += 1) {
        const b = p.locator(`[data-punto="${i}"]`);
        await b.waitFor({ state: 'visible' });
        while (!(await b.isDisabled())) await b.click();
    }
    await p.waitForSelector('#paso-validacion:not([hidden])');
    await p.click('[data-accion="empezar-validacion"]');
    await p.waitForTimeout(1200);
    await p.screenshot({ path: path.join(OUT, '12-comprobacion.png') });
    await p.waitForSelector('#paso-exactitud:not([hidden])', { timeout: 30000 });
    const ver = await p.textContent('#veredicto');
    ok(/Sin datos suficientes/.test(ver), `sin cara, la comprobación lo dice: “${ver.replace(/\s+/g, ' ').trim().slice(0, 70)}…”`);
    await p.screenshot({ path: path.join(OUT, '13-exactitud.png') });
    await p.close();
}

await navegador.close();
servidor.close();
const errores = consola.filter((c) => !/favicon|fonts\.g/.test(c));
ok(errores.length === 0, `sin errores en la consola${errores.length ? `: ${errores.slice(0, 3).join(' | ')}` : ''}`);
console.log(`\n${fallas ? `${fallas} fallas` : 'Todo pasa'} · capturas y datos en ${OUT}`);
process.exit(fallas ? 1 : 0);
