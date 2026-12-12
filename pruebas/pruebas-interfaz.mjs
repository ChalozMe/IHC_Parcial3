/* ============================================================
   Pruebas de Lingua IA con la skill revision-interfaz-ihc
   Casos de prueba de la Tarea 0 (0.1 Comprender, 0.2 Producir,
   0.3 Revisar), accesibilidad, teclado,
   daltonismo (Machado 2009), KLM y Fitts.
   Uso: node pruebas/pruebas-interfaz.mjs evidencia-pruebas
   Necesita Playwright (npm i -D playwright && npx playwright install chromium).
   ============================================================ */
import { createRequire } from 'module';
import path from 'path';
import fs from 'fs';

const req = createRequire(import.meta.url);
let pw;
try { pw = req('playwright'); } catch (e) { pw = createRequire(path.join(process.env.HOME, '.npm/_npx/9833c18b2d85bc59/node_modules/'))('playwright'); }
const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const URL_ = `file://${ROOT}/index.html`;
const OUT = path.resolve(ROOT, process.argv[2] || 'evidencia-pruebas');
fs.mkdirSync(OUT, { recursive: true });

const R = { fecha: new Date().toISOString(), casos: [], medidas: [], teclado: {}, paleta: {}, klm: [], fitts: [], consola: [] };
let caso = null;
/* Un caso de prueba: estado Pasa | Falla | Parcial */
async function tc(def, fn) {
    caso = Object.assign({ estado: 'Pasa', obtenido: [] }, def);
    R.casos.push(caso);
    try { await fn(); } catch (e) { caso.estado = 'Falla'; caso.obtenido.push(`Se detuvo: ${e.message.split('\n')[0]}`); }
}
const got = (t) => caso.obtenido.push(String(t).replace(/\s+/g, ' ').trim().slice(0, 240));
const check = (ok, t, partial) => { got(`${ok ? '✓' : '✗'} ${t}`); if (!ok) caso.estado = partial && caso.estado !== 'Falla' ? 'Parcial' : 'Falla'; };

const b = await pw.chromium.launch();
const ctx = await b.newContext({ viewport: { width: 1440, height: 900 }, permissions: ['clipboard-read', 'clipboard-write'], acceptDownloads: true });
const p = await ctx.newPage();
p.setDefaultTimeout(5000);
p.on('pageerror', (e) => R.consola.push(e.message));
p.on('console', (m) => { if (m.type() === 'error') R.consola.push(m.text()); });

const shot = (n, full) => p.screenshot({ path: path.join(OUT, `${n}.png`), fullPage: !!full });
const st = () => p.evaluate(() => window.DemoState.get());
const lastAi = async () => (await p.locator('#chat-messages .bubble.ai').last().innerText()).replace(/\s+/g, ' ');
const lastBubble = () => p.locator('#chat-messages .bubble.ai').last();
const send = async (t) => { await p.fill('#chat-input', t); await p.press('#chat-input', 'Enter'); await p.waitForTimeout(150); };
const chip = async (re) => { await lastBubble().locator('button.chip', { hasText: re }).first().click(); await p.waitForTimeout(150); };
const mode = async (m) => { await p.evaluate(() => window.DemoState.set({ view: 'work' })); await p.locator(`.mode-pill[data-mode="${m}"]`).click(); await p.waitForTimeout(200); };
const example = async () => {
    if (!(await p.locator('#chat-messages button.chip', { hasText: /Ver un correo de ejemplo/ }).count())) { await p.locator('#chat-messages button.chip', { hasText: /Un correo formal/ }).last().click(); await p.waitForTimeout(150); }
    await p.locator('#chat-messages button.chip', { hasText: /Ver un correo de ejemplo/ }).last().click(); await p.waitForTimeout(150);
};
const startAsk = async (t) => {
    await p.evaluate(() => window.DemoState.set({ view: 'home', homeMsgs: [], homeTyping: false }));
    await p.fill('#chat-input', t); await p.press('#chat-input', 'Enter'); await p.waitForTimeout(950);
};
const OWN = 'Dear Professor Ramos, I want you give me more time for the essay because I was sick last week. I am agree with the new date. Thanks, Ana';
/* domcontentloaded: la fuente de Google puede tardar y no cambia el comportamiento */
async function reset() { await p.goto(URL_, { waitUntil: 'domcontentloaded' }); await p.evaluate(() => localStorage.clear()); await p.reload({ waitUntil: 'domcontentloaded' }); await p.waitForTimeout(300); }
const exInfo = () => p.evaluate(() => {
    const s = window.DemoState.get().errPractice; const X = window.Exercises; const id = s.items[s.i];
    const e = X.BANK[id.replace(/-\d+$/, '')].find((x) => x.id === id); const bad = [...X.errorTokens(e)];
    return { id, bad, wrong: e.wrong, word: X.words(e.wrong)[bad[0]].replace(/[.,?!]/g, ''), answers: e.answers, rule: e.ruleId };
});

/* ======================================================
   CASOS DE PRUEBA
   Tarea 0 (Causalidad__Cobertura_y_Bugs__Copy_.md):
   0.1 Comprender (modo lessons) · 0.2 Producir (writing) · 0.3 Revisar (errors)
   ====================================================== */
await reset();

/* ---------- Generales ---------- */
await tc({ id: 'G-01', tarea: 'General', titulo: 'Inicio: el chat espera lo que necesito', entrada: 'Abrir la página', esperado: 'El chat con “¿Qué necesitas hacer en inglés?”, el foco en el campo de mensaje, 3 ejemplos y sin etapas ni panel hasta saber la tarea' }, async () => {
    const focus = await p.evaluate(() => document.activeElement && document.activeElement.id); got(`Foco en: ${focus}`);
    check(focus === 'chat-input', 'el campo de mensaje tiene el foco');
    check(/¿Qué necesitas hacer en inglés\?/.test(await p.locator('#chat-messages h1').innerText()), 'la bienvenida está en el chat');
    check(/comprender un texto, producir el tuyo/.test(await p.locator('.home-lead').innerText()), 'nombra las 3 tareas nuevas');
    const ex = await p.locator('#chat-messages [data-action="fill-input"]').allInnerTexts(); got(`Ejemplos: ${ex.join(' / ')}`);
    check(ex.length === 3, '3 ejemplos de prompt');
    const hidden = await p.evaluate(() => ['stagebar', 'goal-strip', 'side-panel'].every((id) => document.getElementById(id).offsetParent === null));
    check(hidden, 'sin etapas, meta ni panel antes de saber la tarea');
    await p.locator('#chat-messages [data-action="fill-input"]').first().click(); await p.waitForTimeout(100);
    check((await p.inputValue('#chat-input')).length > 10, 'un ejemplo rellena el campo sin enviarlo');
    await p.fill('#chat-input', '');
    await shot('01-inicio-1440');
});
await tc({ id: 'G-02', tarea: 'General', titulo: 'Las 3 tareas en la barra superior', entrada: 'Pulsar cada pastilla', esperado: 'Comprender, Producir y Revisar, con las etapas del análisis jerárquico; la activa queda marcada (aria-current)' }, async () => {
    const names = (await p.locator('.mode-pill').allInnerTexts()).map((x) => x.trim()); got(`Pastillas: ${names.join(' / ')}`);
    check(names.join('|') === 'Comprender|Producir|Revisar', 'nombres y orden de la Tarea 0 (0.1 → 0.2 → 0.3)');
    const expect = { lessons: 'Leer/Ideas principales/Vocabulario/Gramática/Comprobar', writing: 'Definir/Preparar/Organizar/Redactar/Versión final', errors: 'Preparar/Identificar/Explicar y aplicar/Registrar/Comprobar' };
    for (const m of ['lessons', 'writing', 'errors']) {
        await mode(m);
        const cur = await p.locator('.mode-pill[aria-current="true"]').getAttribute('data-mode');
        const stages = (await p.locator('.stage').allInnerTexts()).map((x) => x.replace(/\d|\(.*\)/g, '').trim()).join('/');
        got(`${m}: ${stages}`); check(cur === m && stages === expect[m], `${m}: marcada y con sus etapas`);
    }
});
await tc({ id: 'G-03', tarea: 'General', titulo: 'Historial de chats', entrada: 'Pulsar “Chats” en la franja izquierda y luego Escape', esperado: 'Panel con chats agrupados por las 3 tareas; Escape lo cierra' }, async () => {
    await p.locator('.rail-btn[data-action="toggle-history"]').click(); await p.waitForTimeout(150);
    const txt = await p.locator('#history-drawer').innerText(); got(txt.slice(0, 200));
    check(/Comprender/i.test(txt) && /Producir/i.test(txt) && /Revisar/i.test(txt), 'grupos de las 3 tareas');
    await p.keyboard.press('Escape'); await p.waitForTimeout(100);
    check(await p.locator('#history-drawer').isHidden(), 'Escape cierra el panel');
});
await tc({ id: 'G-04', tarea: 'General', titulo: 'Configuración: reducir movimiento', entrada: 'Abrir Configuración y activar “Reducir movimiento”', esperado: 'El interruptor cambia y la página quita animaciones' }, async () => {
    await p.locator('[data-action="open-settings"]').first().click(); await p.waitForTimeout(150);
    await p.locator('[data-setting="reduceMotion"]').click(); await p.waitForTimeout(100);
    check(await p.evaluate(() => document.body.classList.contains('reduce-motion')), 'clase reduce-motion activa');
    const items = await p.locator('#modal .settings-row strong').allInnerTexts(); got(`Opciones: ${items.join(', ')}`);
    check(!items.some((x) => /evaluación/i.test(x)), 'sin opciones de demostración de papers (“Modo evaluación”)', true);
    await p.keyboard.press('Escape'); await p.waitForTimeout(100);
    await p.locator('[data-action="open-settings"]').first().click(); await p.locator('[data-setting="reduceMotion"]').click(); await p.keyboard.press('Escape');
});
await tc({ id: 'G-05', tarea: 'General', titulo: '“Ayuda para este paso” según la tarea', entrada: 'Abrir la ayuda en cada una de las 3 tareas', esperado: 'Un consejo distinto para cada tarea (cap. 7 y 8)' }, async () => {
    const tips = [];
    for (const m of ['lessons', 'writing', 'errors']) {
        await mode(m); await p.locator('#suggestions-btn').click(); await p.waitForTimeout(100);
        const t = (await p.locator('#suggestions-popover').innerText()).replace(/\s+/g, ' '); tips.push(t); got(`${m}: ${t.slice(0, 110)}`);
        await p.locator('#suggestions-btn').click();
    }
    check(new Set(tips).size === 3, 'la ayuda cambia según la tarea', true);
});
await tc({ id: 'G-06', tarea: 'General', titulo: 'Panel “Progreso” con datos reales', entrada: 'Sin haber hecho nada, abrir “Progreso”', esperado: 'Todo en cero o vacío (nada inventado)' }, async () => {
    await mode('lessons'); await p.evaluate(() => window.DemoState.set({ detailsLevel: 3, tab: 'progress' })); await p.waitForTimeout(100);
    const t = (await p.locator('#aside-content').innerText()).replace(/\s+/g, ' '); got(t.slice(0, 220));
    check(!/14|38 min|4 días/.test(t), 'no muestra datos inventados');
    await p.evaluate(() => window.DemoState.set({ detailsLevel: 0, tab: 'reading' }));
});
await tc({ id: 'G-07', tarea: 'General', titulo: 'Sin herramientas simuladas ni jerga', entrada: 'Mirar la barra de etapas y el resumen del correo de ejemplo', esperado: 'Solo controles que hacen algo real; sin “WoZ” ni “mock” a la vista (cap. 6 y 7)' }, async () => {
    await mode('writing'); const btns = (await p.locator('#stagebar button:visible').allInnerTexts()).map((x) => x.trim()); got(`Botones: ${btns.join(' / ')}`);
    check(!btns.some((x) => /Probar otra versión|Reproducir|Ver proceso/.test(x)), 'sin ramas, reproducción ni mapa de proceso simulados', true);
    const src = await p.evaluate(() => document.body.innerText); check(!/WoZ|mock/i.test(src), 'sin jerga técnica en pantalla');
});

/* ---------- Inicio: la IA detecta la tarea y la vista se adapta en el mismo lugar ---------- */
const W_PROMPT = 'Tengo que escribirle un correo a mi profesor para pedir una prórroga';
const S_PROMPT = 'Quiero escribir un cuento corto en inglés para mi clase';
const TXT37 = 'The committee will assess every proposal before the deadline. Stakeholders raised several issues about the budget, and the board decided to postpone the final decision until next term. Students must submit a brief summary of their research.';
const STORY = 'Once upon a time there was a girl who live in a small town.\n\nOne day she find an old house near the forest. She go inside and see a black cat.\n\nIn the end, the cat show her the way home.';
const adapted = async (m) => {
    const s = await st();
    const vis = await p.evaluate(() => ['stagebar', 'goal-strip'].every((id) => { const el = document.getElementById(id); return el && el.offsetParent !== null; }));
    const note = (await p.locator('#chat-messages .mode-note').last().innerText().catch(() => '')).replace(/\s+/g, ' ');
    return { s, vis, note, ok: s.view === 'work' && s.mode === m && vis };
};
await reset();
await tc({ id: 'H-01', tarea: 'Inicio: la vista se adapta', subtarea: 'CU-0 · 0.2.1', titulo: 'Necesito escribir un correo', entrada: `Escribir “${W_PROMPT}” en el campo de siempre`, esperado: 'Sin elegir nada: mismo chat y mismo campo; aparecen etapas, meta y panel de Producir; mi prompt arriba y las características del correo debajo; aviso “Estoy en modo…” con Cambiar' }, async () => {
    await p.evaluate(() => { window.__inp = document.getElementById('chat-input'); });
    await startAsk(W_PROMPT);
    const a = await adapted('writing'); got(`Modo: ${a.s.mode} · vista: ${a.s.view} · etapas y meta visibles: ${a.vis}`);
    check(a.ok, 'la vista se adaptó a Producir sin clics');
    check(await p.evaluate(() => window.__inp === document.getElementById('chat-input') && document.activeElement === window.__inp), 'mismo campo de mensaje y conserva el foco');
    const first = a.s.messages.writing[0]; got(`Primer mensaje: ${first && first.text}`);
    check(first && first.role === 'user' && /prórroga/.test(first.text), 'el chat empieza con mi prompt');
    const r = await p.locator('#chat-messages .bubble.ai').filter({ hasText: 'Destinatario' }).last().innerText(); got(r.replace(/\s+/g, ' ').slice(0, 200));
    check(/Destinatario/.test(r) && /Propósito/.test(r) && /Formalidad/.test(r), 'define el correo: destinatario, propósito, datos y formalidad (0.2.1)');
    got(`Aviso: ${a.note}`); check(/Estoy en modo Producir/.test(a.note) && /Cambiar a/.test(a.note), 'aviso del modo con opción de cambiar');
    await shot('02-inicio-adaptado');
});
await tc({ id: 'H-02', tarea: 'Inicio: la vista se adapta', subtarea: 'CU-0 · 0.2.1.11', titulo: 'Necesito escribir un cuento', entrada: `“${S_PROMPT}”`, esperado: 'Se adapta a Producir y define un cuento: personajes, escenario, conflicto y pasado' }, async () => {
    await startAsk(S_PROMPT);
    const a = await adapted('writing'); check(a.ok, 'se adaptó a Producir');
    const r = await p.locator('#chat-messages .bubble.ai').filter({ hasText: 'cuento' }).last().innerText(); got(r.replace(/\s+/g, ' ').slice(0, 200));
    check(/Personajes/.test(r) && /Conflicto/.test(r) && /pasado/.test(r), 'características del cuento');
    check(/cuento/.test(await p.locator('#goal-strip').innerText()), 'la meta dice que es un cuento');
});
await tc({ id: 'H-03', tarea: 'Inicio: la vista se adapta', subtarea: 'CU-0 · 0.1', titulo: 'Necesito comprender las ideas de un artículo', entrada: '“Tengo que entender las ideas principales de un artículo en inglés”', esperado: 'Se adapta a Comprender y explica que verá ideas, vocabulario, gramática y preguntas' }, async () => {
    await startAsk('Tengo que entender las ideas principales de un artículo en inglés');
    const a = await adapted('lessons'); check(a.ok, 'se adaptó a Comprender');
    const r = await lastAi(); got(r); check(/ideas principales/.test(r) && /gramática/.test(r) && /preguntas/.test(r), 'anuncia los pasos de 0.1');
});
await tc({ id: 'H-04', tarea: 'Inicio: la vista se adapta', subtarea: 'CU-0 · 0.1.6', titulo: 'No entiendo la estructura de una oración', entrada: '“No entiendo la estructura de esta oración: Had I known, I would have come”', esperado: 'Se adapta a Comprender y analiza la oración: sujeto, verbo y tiempo' }, async () => {
    await startAsk('No entiendo la estructura de esta oración: Had I known, I would have come');
    const a = await adapted('lessons'); check(a.ok, 'se adaptó a Comprender');
    const r = (await p.locator('#chat-messages .bubble.ai').filter({ hasText: 'Así se arma' }).last().innerText()).replace(/\s+/g, ' '); got(r.slice(0, 240));
    check(/Condicional perfecto/.test(r) && /If I had known/.test(r), 'tiempo verbal e inversión explicados');
});
await tc({ id: 'H-05', tarea: 'Inicio: la vista se adapta', subtarea: 'CU-0 · 0.3', titulo: 'Pego mi cuento con errores', entrada: 'Pegar un cuento con verbos en presente', esperado: 'Se adapta a Revisar, lo lee como cuento y marca el pasado de la narración' }, async () => {
    await startAsk(STORY);
    const a = await adapted('errors'); check(a.ok, 'se adaptó a Revisar');
    const r = (await p.locator('#chat-messages .bubble.ai').filter({ hasText: 'Lo leo como' }).last().innerText()).replace(/\s+/g, ' '); got(r.slice(0, 220));
    check(/cuento o relato/.test(r) && /found/.test(r) && /went/.test(r) && !/goes/.test(r), 'pasado de la narración, no presente con -s');
});
await tc({ id: 'H-06', tarea: 'Inicio: la vista se adapta', subtarea: 'CU-0 · 0.3.7', titulo: 'Me equivoco con una regla', entrada: '“Siempre me equivoco con have y has” → “Ponme a prueba”', esperado: 'Se adapta a Revisar, explica la regla y ofrece practicar 5 oraciones' }, async () => {
    await startAsk('Siempre me equivoco con have y has');
    const a = await adapted('errors'); check(a.ok, 'se adaptó a Revisar');
    const r = await lastAi(); got(r); check(/Concordancia con be y have/.test(r), 'explica la regla de have/has');
    await chip(/Ponme a prueba/); const pr = (await st()).errPractice; got(`Ronda: ${pr.items.length} oraciones de ${pr.ruleId}`);
    check(pr.items.length === 5 && pr.ruleId === 'concord', 'práctica de 5 oraciones de esa regla');
});
await tc({ id: 'H-07', tarea: 'Inicio: la vista se adapta', subtarea: 'CU-0 · 0.3.7', titulo: 'Escribo una oración con error', entrada: '“I am agree with you”', esperado: 'Se adapta a Revisar, encuentra el error y lo guarda en mi registro' }, async () => {
    await startAsk('I am agree with you');
    const a = await adapted('errors'); check(a.ok, 'se adaptó a Revisar');
    const r = await lastAi(); got(r); check(/Encontré 1 error/.test(r) && /registro/.test(r) && a.s.errBank.agree, 'error encontrado y registrado');
});
await tc({ id: 'H-08', tarea: 'Inicio: la vista se adapta', subtarea: 'CU-0 · 0.1', titulo: 'Pego un texto en inglés sin errores', entrada: 'Pegar el texto de 37 palabras', esperado: 'Se adapta a Comprender y muestra mi texto con palabras tocables' }, async () => {
    await startAsk(TXT37);
    const a = await adapted('lessons'); check(a.ok, 'se adaptó a Comprender');
    const n = await p.locator('#chat-messages button.voc-tok').count(); got(`${n} palabras tocables`); check(n === 37, 'lectura tocable con mi texto');
    await shot('03-inicio-adaptado-comprender');
});
await tc({ id: 'H-09', tarea: 'Inicio: la vista se adapta', subtarea: 'CU-0 · 0.1.5', titulo: 'Pregunto qué significa una palabra', entrada: '“¿Qué significa deadline?”', esperado: 'Se adapta a Comprender y responde con los sentidos del glosario' }, async () => {
    await startAsk('¿Qué significa deadline?');
    const a = await adapted('lessons'); check(a.ok, 'se adaptó a Comprender');
    const r = await lastAi(); got(r); check(/fecha límite/.test(r), 'da el significado');
});
await tc({ id: 'H-10', tarea: 'Inicio: la vista se adapta', subtarea: 'CU-0 · A2, E1', titulo: 'Prompt sin sentido o demasiado general', entrada: '1) “asdf” · 2) “quiero mejorar mi inglés” → elegir “Comprender”', esperado: '1) Dice que no entendió y no cambia la vista · 2) pregunta qué hacer primero; al elegir, se adapta' }, async () => {
    await startAsk('asdf'); let r = await lastAi(); const s = await st(); got(r);
    check(/No entendí/.test(r) && s.view === 'home', 'no adivina una tarea');
    await startAsk('quiero mejorar mi inglés'); r = await lastAi(); got(r);
    check(/¿Qué quieres hacer primero\?/.test(r) && (await lastBubble().locator('button.chip').count()) === 3, 'ofrece las 3 tareas');
    await chip(/^→?\s*Comprender$/); const a = await adapted('lessons'); check(a.ok, 'al elegir, se adapta');
});
await tc({ id: 'H-11', tarea: 'Inicio: la vista se adapta', subtarea: 'CU-0 · A1', titulo: 'La IA se equivocó: cambio de tarea', entrada: `“${W_PROMPT}” → en el aviso, “Cambiar a Comprender”`, esperado: 'Se adapta a la tarea que elijo con mi mismo prompt' }, async () => {
    await startAsk(W_PROMPT);
    await p.locator('#chat-messages .mode-note').last().locator('button.chip', { hasText: /Comprender/ }).click(); await p.waitForTimeout(200);
    const a = await adapted('lessons'); got(`Modo: ${a.s.mode} · primer mensaje: ${a.s.messages.lessons[0] && a.s.messages.lessons[0].text}`);
    check(a.ok && /prórroga/.test(a.s.messages.lessons[0].text), 'respeta mi elección con el mismo prompt');
});
await tc({ id: 'H-12', tarea: 'Inicio: la vista se adapta', subtarea: 'CU-0 · A3, A4', titulo: 'Dentro de una tarea pregunto algo de otra', entrada: '1) En Producir, “¿Qué significa deadline?” · 2) en Comprender, marcando palabras, “¿Cuándo uso since y for?” → “Ir a Revisar”', esperado: '1) Sin ejercicio en curso, se adapta sola a Comprender · 2) a mitad de un ejercicio, ofrece el cambio y no pierde lo hecho' }, async () => {
    await startAsk(W_PROMPT);
    await send('¿Qué significa deadline?'); let a = await adapted('lessons'); got(`1) modo: ${a.s.mode}`);
    check(a.ok && /fecha límite/.test(await lastAi()), 'cambio automático a Comprender con la respuesta');
    await startAsk(TXT37); await p.locator('button.voc-tok', { hasText: /^assess$/ }).click(); await p.waitForTimeout(100);
    await send('¿Cuándo uso since y for?'); const r = await lastAi(); got(`2) ${r}`);
    const s = await st(); check(s.mode === 'lessons' && /Ir a Revisar/.test(r) && s.vocab.marked.length === 1, 'ofrece ir y conserva la palabra marcada');
    await chip(/Ir a Revisar/); a = await adapted('errors'); check(a.ok && /For y since/.test(await lastAi()), 'al aceptar, explica since y for');
});
await tc({ id: 'H-13', tarea: 'Inicio: la vista se adapta', subtarea: 'Escalabilidad', titulo: 'Cada ejemplo del registro llega a su tarea', entrada: 'Para cada tarea registrada en window.Tasks, enrutar sus prompts de ejemplo', esperado: 'Todos los ejemplos se enrutan a la tarea que los declara' }, async () => {
    const res = await p.evaluate(() => window.Tasks.all().flatMap((t) => t.examples.map((e) => ({ t: t.id, e, got: (window.Intent.route(e).task || {}).id || null }))));
    res.forEach((x) => got(`${x.t}: “${x.e}” → ${x.got}`));
    check(res.length >= 6 && res.every((x) => x.got === x.t), `${res.length} ejemplos bien enrutados`);
});
await tc({ id: 'H-14', tarea: 'Inicio: la vista se adapta', subtarea: 'CU-0 · E2', titulo: 'Recargar después de adaptarse', entrada: `“${W_PROMPT}” y recargar la página`, esperado: 'Sigue en Producir con el mismo chat' }, async () => {
    await startAsk(W_PROMPT); await p.waitForTimeout(300); await p.reload({ waitUntil: 'domcontentloaded' }); await p.waitForTimeout(400);
    const a = await adapted('writing'); got(`Modo: ${a.s.mode} · vista: ${a.s.view} · mensajes: ${a.s.messages.writing.length}`);
    check(a.ok && /prórroga/.test(a.s.messages.writing[0].text), 'conserva el modo y la conversación');
});

/* ---------- 0.1 Comprender un texto ---------- */
const TXT = TXT37;
await reset(); await mode('lessons');
await tc({ id: 'C-01', tarea: '0.1 Comprender', subtarea: '0.1.1 Seleccionar · 0.1.2 Primera lectura', titulo: 'Pegar un texto propio y ver qué texto es', entrada: '1) “Too short text.” 2) Texto de 37 palabras', esperado: '1) pide al menos 20 palabras · 2) dice el tipo de texto, extensión, dificultad estimada e intención, y muestra el texto con palabras tocables' }, async () => {
    await send('Too short text.'); got(await lastAi()); check(/al menos 20 palabras \(este tiene 3\)/.test(await lastAi()), 'texto corto');
    await send(TXT); const r = await lastAi(); got(r.slice(0, 260));
    check(/Lo leo como texto expositivo/.test(r) && /37 palabras/.test(r) && /Dificultad estimada/.test(r) && /Intención probable/.test(r), 'tipo, extensión, dificultad e intención (0.1.1.3–0.1.2.5)');
    const n = await p.locator('#chat-messages button.voc-tok').count(); got(`${n} palabras tocables`); check(n === 37, '37 palabras tocables');
});
await tc({ id: 'C-02', tarea: '0.1 Comprender', subtarea: '0.1.4 Vocabulario desconocido', titulo: 'Marcar palabras de 3 formas y desmarcar mientras leo', entrada: 'Tocar assess e issues; escribir “postpone, banana”; flechas y Enter en Stakeholders; tocar y destocar “budget”', esperado: '4 marcadas; avisa que banana no está; desmarcar funciona' }, async () => {
    await p.locator('button.voc-tok', { hasText: /^assess$/ }).click(); await p.locator('button.voc-tok', { hasText: /^issues$/ }).click();
    await send('postpone, banana'); got(await lastAi()); check(/No encuentro en el texto: banana/.test(await lastAi()), 'avisa palabra ajena');
    await p.locator('button.voc-tok', { hasText: /^Stakeholders$/ }).focus(); await p.keyboard.press('ArrowLeft'); await p.keyboard.press('ArrowRight'); await p.keyboard.press('Enter');
    await p.locator('button.voc-tok', { hasText: /^budget$/ }).click(); await p.locator('button.voc-tok', { hasText: /^budget$/ }).click();
    const m = (await st()).vocab.marked.map((x) => x.word); got(`Marcadas: ${m.join(', ')}`);
    check(m.length === 4 && m.includes('Stakeholders') && !m.includes('budget'), '4 marcadas, budget desmarcada');
    await shot('30-comprender-leer');
});
await tc({ id: 'C-03', tarea: '0.1 Comprender', subtarea: '0.1.3 Ideas principales', titulo: 'Escribir la idea central con mis palabras', entrada: '“listo” → “Pista” → escribir “Un comité evalúa propuestas y se pospone una decisión sobre el presupuesto”', esperado: 'Pide la idea de cada parte; la pista marca la oración principal; compara mi idea con las palabras clave y la oración principal; guarda la lista' }, async () => {
    await send('listo'); const r0 = await lastAi(); got(r0.slice(0, 160)); check(/Ideas principales/.test(r0) && /idea central/.test(r0), 'pide la idea central');
    check(/Ideas principales/.test(await p.locator('.stage[aria-current="step"]').innerText()), 'etapa Ideas principales');
    await chip(/Pista/); const h = await lastBubble().locator('mark').innerText(); got(`Pista marca: ${h}`); check(/The committee will assess/.test(h), 'la pista marca la oración principal');
    await send('Un comité evalúa propuestas y se pospone una decisión sobre el presupuesto');
    const fb = (await p.locator('#chat-messages .bubble.ai').filter({ hasText: 'Anoté tu idea' }).last().innerText()).replace(/\s+/g, ' '); got(fb.slice(0, 220));
    check(/palabras clave/.test(fb) && /oración principal/.test(fb), 'compara con palabras clave y oración principal');
    check((await st()).vocab.ideas.length === 1, 'idea guardada');
    await shot('31-comprender-ideas');
});
await tc({ id: 'C-04', tarea: '0.1 Comprender', subtarea: '0.1.5 Consultar el significado', titulo: 'Elegir o escribir el significado según la oración', entrada: 'assess: “evaluar” · Stakeholders: chip · issues: “Ninguno: lo escribo yo” → “cuestiones” · postpone (fuera del glosario): “the meeting is later” y luego “posponer”', esperado: 'Cita la oración de cada palabra; acepta lo escrito; pide español si escribo en inglés; da enlaces a diccionarios' }, async () => {
    check(/assess every proposal/.test(await lastAi()), 'cita la oración original');
    check(/Vocabulario/.test(await p.locator('.stage[aria-current="step"]').innerText()), 'etapa Vocabulario');
    await send('evaluar'); await chip(/parte interesada/);
    await chip(/Ninguno: lo escribo yo/); await send('cuestiones');
    check(/No está en mi glosario/.test(await lastAi()) && await lastBubble().locator('a[href*="cambridge"]').count() === 1, 'postpone con enlaces');
    await send('the meeting is later'); check(/en español/.test(await lastAi()), 'pide español');
    await send('posponer'); got(await lastAi());
    const w = (await st()).vocabWords.map((x) => `${x.word}=${x.meaning}`); got(w.join(' · '));
    check(w.includes('issues=cuestiones') && w.includes('postpone=posponer'), 'significados propios guardados');
});
await tc({ id: 'C-05', tarea: '0.1 Comprender', subtarea: '0.1.5.8 Registrar', titulo: 'Fichas con oración original', entrada: '(automático al terminar los significados)', esperado: '4 fichas en el chat y en “Tus palabras”' }, async () => {
    check(/Registré 4 palabras/.test(await lastAi()), 'mensaje de registro');
    await p.evaluate(() => window.DemoState.set({ detailsLevel: 1, tab: 'vocabulary' })); await p.waitForTimeout(100);
    check(/posponer/.test(await p.locator('#aside-content').innerText()), 'panel “Tus palabras”');
    await p.evaluate(() => window.DemoState.set({ detailsLevel: 0, tab: 'reading' }));
    await shot('32-comprender-registrar');
});
await tc({ id: 'C-06', tarea: '0.1 Comprender', subtarea: '0.1.5.8 Usar la palabra', titulo: 'Oración propia verificada', entrada: '“Practicar con ellas ahora” · copia · sin la palabra · “She have to assess the project.” · “She has to assess the project.” → “No, significa otra cosa” → reescribir → Sí', esperado: 'Rechaza copia y omisión; detecta el error; pregunta el sentido; guarda; el error va al registro' }, async () => {
    await chip(/Practicar con ellas/);
    await send('The committee will assess every proposal before the deadline.'); check(/Corrige lo marcado/.test(await lastAi()), 'copia rechazada');
    await send('I like the weather today.'); check(/Corrige lo marcado/.test(await lastAi()), 'sin la palabra');
    await send('She have to assess the project.'); check(/Encuentro 1 error/.test(await lastAi()), 'error de gramática');
    await send('She has to assess the project.'); check(/significa «evaluar»/.test(await lastAi()), 'pregunta el sentido');
    await chip(/No, significa otra cosa/); check(/reescribe tu oración/.test(await lastAi()), 'A5: pide reescribir');
    await send('Our teacher will assess the final essays next week.'); await chip(/^Sí$/);
    const w = (await st()).vocabWords.find((x) => x.word === 'assess'); got(`Guardada: ${w.own}`);
    check(!!w.practicedAt, 'palabra usada');
    check(!!(await st()).errBank.third, 'el error corregido pasa al registro de Revisar');
    for (let k = 0; k < 3; k += 1) await chip(/Saltar esta palabra/);
    check(/Seguir: gramática/.test(await lastAi()), 'al terminar, vuelve al plan de lectura');
});
await tc({ id: 'C-07', tarea: '0.1 Comprender', subtarea: '0.1.6 Estructuras gramaticales', titulo: 'Analizar una oración del texto', entrada: '“Seguir: gramática” → tocar “Stakeholders raised several issues…”', esperado: 'Sujeto, verbo principal, tiempo verbal (con su equivalente en español), conectores y comparación con el español' }, async () => {
    await chip(/Seguir: gramática/);
    check(/Gramática/.test(await p.locator('.stage[aria-current="step"]').innerText()), 'etapa Gramática');
    await p.locator('.voc-sent', { hasText: /^Stakeholders raised/ }).click(); await p.waitForTimeout(150);
    const r = (await lastAi()); got(r.slice(0, 300));
    check(/Sujeto Stakeholders/.test(r) && /Verbo principal raised/.test(r) && /Pasado simple/.test(r), 'sujeto, verbo y tiempo');
    check(/and \(y: suma\)/.test(r) && /Comparado con el español/.test(r), 'conectores y comparación con el español');
    await shot('33-comprender-gramatica');
});
await tc({ id: 'C-08', tarea: '0.1 Comprender', subtarea: '0.1.7 Comprobar la comprensión', titulo: 'Preguntas hechas con mi texto', entrada: '“Seguir: comprobar” → tema con mis palabras → dato 1 bien → dato 2 “No la recuerdo” → resumen en español → resumen en inglés', esperado: 'Compara el tema con palabras clave; acepta el dato correcto; en el que no recuerdo muestra la respuesta y el fragmento para releer; el resumen se revisa con criterios visibles' }, async () => {
    await chip(/Seguir: comprobar/);
    await send('It is about a committee, the budget and a decision that was postponed.');
    check(/palabras clave del texto/.test(await p.locator('#chat-messages .bubble.ai').nth(-2).innerText()), 'tema comparado con palabras clave');
    const c1 = (await st()).vocab.cz; got(`Dato 1: ${c1.gap} → ${c1.answer}`);
    await send(c1.answer.toUpperCase()); check(/Correcto/.test(await p.locator('#chat-messages .bubble.ai').nth(-2).innerText()), 'dato correcto (sin importar mayúsculas)');
    await chip(/No la recuerdo/); const rr = await p.locator('#chat-messages .bubble.ai').nth(-2).innerText(); got(rr.replace(/\s+/g, ' ').slice(0, 160));
    check(/La palabra era/.test(rr) && /Relee/.test(rr), 'muestra la respuesta y el fragmento para releer (0.1.7.5)');
    await send('El texto habla de un comité y un presupuesto.'); const bad = await lastAi(); got(bad.slice(0, 200));
    check(/Corrige lo marcado/.test(bad), 'el resumen en español no pasa');
    await send('A committee will assess every proposal before the deadline. Stakeholders raised issues about the budget, so the board decided to postpone the decision.');
    const fin = await lastAi(); got(fin.slice(0, 220)); check(/Terminaste la lectura/.test(fin) && /1 de 2 datos/.test(fin), 'cierre con el resultado (0.1.7.6)');
    const panel = await p.locator('#aside-content').innerText(); check(/Ideas principales/.test(panel) && /Tu resumen/.test(panel), 'todo queda en “Tu lectura”');
    await shot('34-comprender-comprobar');
});
await tc({ id: 'C-09', tarea: '0.1 Comprender', subtarea: 'Pérdida de notas', titulo: 'Recargar y descargar CSV', entrada: 'Recargar la página y pulsar “Descargar (CSV)” en “Tus palabras”', esperado: 'Conserva palabras y chat; descarga mis-palabras.csv' }, async () => {
    await p.reload({ waitUntil: 'domcontentloaded' }); await p.waitForTimeout(400); await mode('lessons');
    check((await st()).vocabWords.length === 4, 'palabras conservadas');
    await p.evaluate(() => window.DemoState.set({ detailsLevel: 1, tab: 'vocabulary' })); await p.waitForTimeout(100);
    const [dl] = await Promise.all([p.waitForEvent('download'), p.locator('#aside-content [data-action="vocab-csv"]').click()]);
    const csv = fs.readFileSync(await dl.path(), 'utf8'); got(csv.split('\n')[0]); check(/palabra,significado,oracion_original,mi_oracion,fuente/.test(csv), 'CSV correcto');
    await p.evaluate(() => window.DemoState.set({ detailsLevel: 0, tab: 'reading' }));
});
await reset(); await mode('lessons');
await tc({ id: 'C-10', tarea: '0.1 Comprender', subtarea: 'Excepciones', titulo: 'Texto en español, texto largo, ejemplo y pregunta libre', entrada: 'Texto en español · más de 1500 palabras · artículo de ejemplo · “listo” sin marcar · “¿qué significa deadline?” · “Saltar este paso” · “No”', esperado: 'Rechaza español y texto largo; usa el ejemplo marcado; sin palabras marcadas sigue con las ideas; responde el significado; saltar lleva a vocabulario y gramática' }, async () => {
    await send('El comité evaluará cada propuesta antes de la fecha límite y las partes interesadas plantearon varios problemas sobre el presupuesto de la universidad este año.');
    got(await lastAi()); check(/No parece estar en inglés/.test(await lastAi()), 'texto en español');
    await send(Array(1501).fill('word').join(' ')); check(/Es muy largo/.test(await lastAi()), 'texto largo');
    await p.locator('#chat-messages button.chip', { hasText: /Usar un artículo de ejemplo/ }).last().click(); await p.waitForTimeout(150);
    check(/Texto de ejemplo/.test(await lastAi()), 'ejemplo marcado como tal');
    await send('listo'); check(/párrafo 1 de 2/.test(await lastAi()), 'sin marcar, sigue con las ideas (2 párrafos)');
    await send('¿qué significa deadline?'); check(/fecha límite/.test(await lastAi()), 'pregunta libre');
    await chip(/Saltar este paso/).catch(() => {}); await p.locator('#chat-messages button.chip', { hasText: /Saltar este paso/ }).last().click(); await p.waitForTimeout(150);
    check(/No marcaste palabras/.test(await lastAi()), 'saltar ideas lleva a vocabulario');
    await send('no'); check(/Gramática: elige una oración/.test(await lastAi()), 'sin palabras, sigue con la gramática');
});

/* ---------- 0.2 Producir un texto ---------- */
const STORY_DRAFT = 'Once upon a time, there was a girl called Mia who live near a forest.\n\nOne day she find an old key. Then she go into the forest.\n\nIn the end, she return home.';
await reset(); await mode('writing');
await tc({ id: 'P-01', tarea: '0.2 Producir', subtarea: '0.2.1 Definir el texto', titulo: 'Elegir el tipo de texto y ver sus características', entrada: 'Abrir Producir → “Un cuento”', esperado: 'Pregunta qué tipo de texto (correo, cuento u otro); al elegir cuento, lista propósito, personajes, escenario, conflicto, tiempo y extensión' }, async () => {
    const r0 = await lastAi(); got(r0); check(/¿Qué vas a escribir/.test(r0) && (await lastBubble().locator('button.chip').count()) === 3, '3 tipos de texto');
    await shot('10-producir-1440');
    await chip(/Un cuento/); const r = await lastAi(); got(r.slice(0, 200));
    check(/Personajes/.test(r) && /Escenario/.test(r) && /Conflicto/.test(r) && /Extensión/.test(r), 'características del cuento (0.2.1.11)');
    check(/Definir/.test(await p.locator('.stage[aria-current="step"]').innerText()), 'etapa Definir');
});
await tc({ id: 'P-02', tarea: '0.2 Producir', subtarea: '0.2.1.8 Revisar modelos', titulo: 'Ver un modelo de cuento', entrada: '“Ver un modelo”', esperado: 'Un cuento modelo y en qué fijarse (pasado, conectores, párrafos)' }, async () => {
    await chip(/Ver un modelo/); const r = await lastAi(); got(r.slice(0, 200));
    check(/Once upon a time/.test(r) && /Fíjate en/.test(r) && /pasado/.test(r), 'modelo y convenciones');
});
await tc({ id: 'P-03', tarea: '0.2 Producir', subtarea: '0.2.2 Preparar · 0.2.3 Recursos', titulo: 'Lluvia de ideas con expresiones de apoyo', entrada: '“Siguiente: mis ideas” → “Una niña llamada Mia; vive cerca de un bosque” → “encuentra una llave vieja; al final vuelve a casa”', esperado: 'Muestra conectores y pasados irregulares; anota las ideas y avisa qué le falta a un cuento' }, async () => {
    await chip(/Siguiente: mis ideas/); const r = await lastAi(); got(r.slice(0, 200));
    check(/Once upon a time/.test(r) && /went/.test(r) && /Suddenly/.test(r), 'recursos lingüísticos del cuento (0.2.3)');
    check(/Preparar/.test(await p.locator('.stage[aria-current="step"]').innerText()), 'etapa Preparar');
    await send('Una niña llamada Mia; vive cerca de un bosque'); const r1 = await lastAi(); got(r1.slice(0, 160)); check(/Anoté 2 ideas/.test(r1) && /te falta pensar en: el problema, el final/.test(r1), 'avisa lo que falta');
    await send('encuentra una llave vieja; al final vuelve a casa'); check(/llevas 4/.test(await lastAi()), '4 ideas');
});
await tc({ id: 'P-04', tarea: '0.2 Producir', subtarea: '0.2.4 Organizar', titulo: 'Esquema inicio, nudo y desenlace', entrada: '“Organizar mis ideas” → “Cambiar el orden” → “1, 3, 2, 4” → “Usar este esquema”', esperado: 'Reparte las ideas en las 3 partes; respeta el nuevo orden; deja el esquema en el campo' }, async () => {
    await chip(/Organizar mis ideas/); const r = await lastAi(); got(r.slice(0, 220));
    check(/Inicio/.test(r) && /Nudo/.test(r) && /Desenlace/.test(r) && /al final vuelve a casa/.test(r), 'esquema de 3 partes con mis ideas');
    check(/Organizar/.test(await p.locator('.stage[aria-current="step"]').innerText()), 'etapa Organizar');
    await chip(/Cambiar el orden/); await send('1, 3, 2, 4');
    check((await st()).wp.ideas[1] === 'encuentra una llave vieja', 'nuevo orden aplicado');
    await chip(/Usar este esquema/); const v = await p.inputValue('#chat-input'); got(`Campo: ${v.replace(/\n/g, ' ').slice(0, 120)}`);
    check(/^Once upon a time/.test(v) && /\[/.test(v), 'esquema en el campo de mensaje');
    await send(v); check(/entre corchetes/.test(await lastAi()), 'avisa si quedan corchetes');
    await shot('11-producir-esquema');
});
await tc({ id: 'P-05', tarea: '0.2 Producir', subtarea: '0.2.5 Borrador · 0.2.6–0.2.7 Retroalimentación', titulo: 'Revisar mi cuento según su tipo', entrada: 'Enviar un cuento con verbos en presente', esperado: 'Lo lee como cuento y marca el pasado de la narración (went, found), no “goes”; cada marca con su pista' }, async () => {
    await send(STORY_DRAFT); const r = await lastAi(); got(r.slice(0, 220));
    const items = await lastBubble().locator('.wr-item').allInnerTexts(); items.forEach((x) => got(x.replace(/\s+/g, ' ').slice(0, 90)));
    check(/Lo leo como cuento o relato/.test(r), 'reconoce el tipo de texto');
    check(items.some((x) => /found/.test(x)) && items.some((x) => /went/.test(x)) && !items.some((x) => /goes|finds/.test(x)), 'pasado de la narración');
    check(/Redactar/.test(await p.locator('.stage[aria-current="step"]').innerText()), 'etapa Redactar');
    await shot('12-producir-revision');
});
await tc({ id: 'P-06', tarea: '0.2 Producir', subtarea: '0.2.8 Versión final', titulo: 'Decidir cada sugerencia y copiar mi cuento', entrada: 'Aplicar todas · “Copiar mi cuento”', esperado: 'Versión final con mis decisiones, el error pasa al registro y se copia; etapa Versión final' }, async () => {
    while (await lastBubble().locator('[data-action="writing-accept"]').count()) { await lastBubble().locator('[data-action="writing-accept"]').first().click(); await p.waitForTimeout(80); }
    while (await lastBubble().locator('[data-action="writing-keep"]').count()) { await lastBubble().locator('[data-action="writing-keep"]').first().click(); await p.waitForTimeout(80); }
    check(!!(await st()).errBank.tense, 'el error “Pasado en la narración” pasa al registro');
    await lastBubble().locator('[data-action="writing-copy"]').click(); await p.waitForTimeout(250);
    const clip = await p.evaluate(() => navigator.clipboard.readText()); got(`Copiado: ${clip.replace(/\n/g, ' ').slice(0, 140)}`);
    check(/lived/.test(clip) && /found/.test(clip) && /went/.test(clip), 'texto final con mis cambios');
    check(/Versión final/.test(await p.locator('.stage[aria-current="step"]').innerText()), 'etapa Versión final');
    await shot('13-producir-final');
});
await reset(); await mode('writing');
await tc({ id: 'P-07', tarea: '0.2 Producir', subtarea: '0.2.1.10 Correo formal', titulo: 'Planificar un correo y usar la plantilla', entrada: '“Tengo que escribir un correo a mi jefe” → “Ver una plantilla” → “Usar esta plantilla”', esperado: 'Define destinatario, propósito, datos y formalidad; la plantilla queda en el campo para editarla' }, async () => {
    await send('Tengo que escribir un correo a mi jefe'); const r = await lastAi(); got(r.slice(0, 200));
    check(/Destinatario/.test(r) && /Propósito/.test(r) && /Datos/.test(r), 'planificación del correo');
    await chip(/Ver una plantilla/); await chip(/Usar esta plantilla/);
    const v = await p.inputValue('#chat-input'); got(`Campo: ${v.slice(0, 60)}`); check(/^Dear Professor/.test(v), 'plantilla en el campo de mensaje');
    await p.fill('#chat-input', '');
});
await tc({ id: 'P-08', tarea: '0.2 Producir', subtarea: '0.2.7 Retroalimentación', titulo: 'Revisar mi propio correo', entrada: `Enviar: “${OWN}”`, esperado: 'Lo lee como correo y marca want + to, “I am agree” y el tono' }, async () => {
    await send(OWN); const r = await lastAi(); got(r.slice(0, 200));
    const items = await lastBubble().locator('.wr-item').allInnerTexts();
    check(/Lo leo como correo formal/.test(r) && /Professor Ramos/.test(r), 'revisa el texto que escribí');
    check(items.some((x) => /want/i.test(x)) && items.some((x) => /agree/i.test(x)) && items.some((x) => /Thank you/.test(x)), 'want + to, I am agree y tono');
});
await tc({ id: 'P-09', tarea: '0.2 Producir', subtarea: 'Excepciones', titulo: 'Texto sin sentido y “más formal”', entrada: '“asdf” · “Hazlo más formal”', esperado: 'Dice que no entendió; “más formal” cambia el tono del correo y ofrece revisarlo' }, async () => {
    await send('asdf'); const r = await lastAi(); got(r); check(/No entendí/.test(r) && !/Good answer|Buena/.test(r), 'dice que no entendió');
    await send('Hazlo más formal'); const f = await lastAi(); got(f.slice(0, 160)); check(/Thank you/.test(f) && /Revisar esta versión/.test(f), 'cambia el tono');
});
/* Correo de ejemplo con ayuda gradual (solo para el correo formal) */
await p.evaluate(() => { window.DemoState.get().errBank = {}; window.DemoState.set({}); }); await example();
await tc({ id: 'P-10', tarea: '0.2 Producir', subtarea: '0.2.7.6 Explicaciones', titulo: 'Ayuda gradual en una corrección del correo de ejemplo', entrada: 'Tarjeta “Concordancia verbal”: pulsar Pista, Explicación, Ejemplo y Reescritura completa', esperado: 'Cada nivel muestra más ayuda; la pista no da la respuesta' }, async () => {
    for (const lvl of ['Pista', 'Explicación', 'Ejemplo', 'Reescritura completa']) {
        await p.locator('.help-pill', { hasText: lvl }).first().click(); await p.waitForTimeout(80);
        const t = (await p.locator('.correction-card, [data-card]').first().innerText()).replace(/\s+/g, ' ');
        got(`${lvl}: ${t.slice(0, 120)}`);
    }
    await p.locator('.help-pill', { hasText: 'Pista' }).first().click();
    const pista = (await p.locator('.correction-card, [data-card]').first().innerText()).replace(/\s+/g, ' ');
    check(!/I agree with the course deadline/.test(pista), 'la pista no muestra la oración corregida');
});
await tc({ id: 'P-11', tarea: '0.2 Producir', subtarea: '0.2.8.2 Aplicar', titulo: 'Usar, mantener y deshacer en el correo de ejemplo', entrada: '“Usar esta sugerencia” · “Mantener mi frase” · Deshacer en la vista “Cambios”', esperado: 'Aceptada pasa al registro; mantenida no suma; deshacer vuelve a pendiente y sale del registro' }, async () => {
    await p.getByRole('button', { name: 'Usar esta sugerencia' }).first().click(); await p.waitForTimeout(150);
    let s = await st(); check(s.statuses.c1 === 'accepted' && s.errBank.agree, 'aceptada y registrada');
    const before = Object.keys(s.errBank).length;
    await p.getByRole('button', { name: 'Mantener mi frase' }).first().click(); await p.waitForTimeout(150);
    s = await st(); check(Object.values(s.statuses).includes('rejected') && Object.keys(s.errBank).length === before, 'mantenida sin sumar errores');
    await p.evaluate(() => window.DemoState.set({ detailsLevel: 3, tab: 'changes' })); await p.waitForTimeout(100);
    await p.locator('#aside-content [data-action="correction-undo"][data-id="c1"]').click(); await p.waitForTimeout(100);
    s = await st(); check(s.statuses.c1 === 'pending' && !s.errBank.agree, 'deshecho');
    await p.evaluate(() => window.DemoState.set({ detailsLevel: 0, tab: 'text' }));
});
await tc({ id: 'P-12', tarea: '0.2 Producir', subtarea: '0.2.8.7 Guardar la versión final', titulo: 'Copiar el correo final', entrada: 'Decidir las 4 correcciones y pulsar “Copiar correo final”', esperado: 'El portapapeles tiene el correo con las correcciones aceptadas' }, async () => {
    for (let i = 0; i < 6; i += 1) { const btn = p.getByRole('button', { name: 'Usar esta sugerencia' }); if (await btn.count()) { await btn.first().click(); await p.waitForTimeout(100); } }
    const copyBtn = p.locator('[data-action="copy-final"]');
    check(await copyBtn.count() > 0, 'aparece el botón para copiar');
    if (await copyBtn.count()) {
        await copyBtn.first().click(); await p.waitForTimeout(200);
        const clip = await p.evaluate(() => navigator.clipboard.readText()); got(`Copiado: ${clip.slice(0, 140)}`);
        check(/I agree/.test(clip) && /Could you please/.test(clip), 'texto con las correcciones');
    }
    check(false, 'no hay forma de abrirlo en el programa de correo ni de marcarlo como enviado', true);
});

/* ---------- 0.3 Revisar un texto ---------- */
await reset(); await mode('errors');
await tc({ id: 'V-01', tarea: '0.3 Revisar', subtarea: '0.3.1 Preparar', titulo: 'Empezar una revisión', entrada: 'Abrir Revisar sin nada guardado', esperado: 'Pide pegar el texto (correo, cuento u otro), explica qué revisa y que el original se guarda; ofrece el diagnóstico' }, async () => {
    const r = await lastAi(); got(r); check(/Pega el texto que quieres revisar/.test(r) && /original se guarda/.test(r) && /Diagnóstico/.test(r), 'mensaje y salidas');
    check(/Preparar/.test(await p.locator('.stage[aria-current="step"]').innerText()), 'etapa Preparar');
    await shot('20-revisar-vacio');
});
await tc({ id: 'V-02', tarea: '0.3 Revisar', subtarea: '0.3.1.3 Tipo de texto · 0.3.2–0.3.4 Identificar', titulo: 'Revisar mi cuento por tipo de error', entrada: 'Pegar un cuento de 3 párrafos con verbos en presente y “a old”', esperado: 'Dice cómo lo lee; marca pasado de la narración y el artículo; el panel guarda el original' }, async () => {
    await send(STORY.replace('an old house', 'a old house')); const r = await lastAi(); got(r.slice(0, 220));
    const items = await lastBubble().locator('.wr-item').allInnerTexts(); items.forEach((x) => got(x.replace(/\s+/g, ' ').slice(0, 80)));
    check(/Lo leo como cuento o relato/.test(r), 'tipo de texto');
    check(items.filter((x) => /Pasado en la narración/.test(x)).length >= 4 && items.some((x) => /A \/ an/.test(x)), 'pasado y artículo');
    check(/Identificar/.test(await p.locator('.stage[aria-current="step"]').innerText()), 'etapa Identificar');
    await p.locator('#aside-content [data-version="original"]').click(); await p.waitForTimeout(100);
    check(/who live in/.test(await p.locator('#aside-content .text-box').innerText()), 'el original queda sin tocar (0.3.1.2)');
    await p.locator('#aside-content [data-version="draft"]').click();
    await shot('21-revisar-marcas');
});
await tc({ id: 'V-03', tarea: '0.3 Revisar', subtarea: '0.3.1.3 Tipo de texto', titulo: 'Corregir el tipo de texto que supuso la IA', entrada: '“Revisarlo como otro tipo de texto” y volver a “cuento”', esperado: 'Vuelve a revisar con las reglas de ese tipo; en un cuento vuelven las marcas de pasado' }, async () => {
    await chip(/Revisarlo como otro tipo de texto/); const r = await lastAi(); got(r.slice(0, 160));
    check(/Lo leo como otro tipo de texto/.test(r) && !/Pasado en la narración/.test(r), 'reglas de otro tipo de texto');
    await chip(/Revisarlo como cuento/); check(/Pasado en la narración/.test(await lastAi()), 'de nuevo como cuento');
});
await tc({ id: 'V-04', tarea: '0.3 Revisar', subtarea: '0.3.5 Explicaciones · 0.3.6 Aplicar', titulo: 'Aplicar, mantener y deshacer', entrada: 'Aplicar la 1, mantener la 2, deshacer la 1', esperado: 'Cada marca trae pista y regla; la decisión cambia en su sitio; deshacer saca el error del registro' }, async () => {
    const first = await lastBubble().locator('.wr-item').first().innerText(); check(/Pista:/.test(first), 'pista con la regla');
    await lastBubble().locator('[data-action="review-accept"]').first().click(); await p.waitForTimeout(80);
    check(!!(await st()).errBank.tense, 'aplicada y registrada');
    await lastBubble().locator('[data-action="review-keep"]').first().click(); await p.waitForTimeout(80);
    check(/Explicar y aplicar/.test(await p.locator('.stage[aria-current="step"]').innerText()), 'etapa Explicar y aplicar');
    await lastBubble().locator('[data-action="review-undo"]').first().click(); await p.waitForTimeout(80);
    const s = await st(); got(`Estados: ${s.rv.issues.map((i) => i.status).join(', ')}`);
    check(s.rv.issues[0].status === 'pending' && !s.errBank.tense, 'deshacer devuelve a pendiente y saca del registro');
});
await tc({ id: 'V-05', tarea: '0.3 Revisar', subtarea: '0.3.7 Registrar los errores', titulo: 'Registro al decidir todas', entrada: 'Aplicar todas las pendientes', esperado: 'Dice qué registró (con oración original y corregida) y ofrece practicar; el panel muestra el registro' }, async () => {
    while (await p.locator('#chat-messages [data-action="review-accept"]').count()) { await p.locator('#chat-messages [data-action="review-accept"]').first().click(); await p.waitForTimeout(80); }
    while (await p.locator('#chat-messages [data-action="review-keep"]').count()) { await p.locator('#chat-messages [data-action="review-keep"]').first().click(); await p.waitForTimeout(80); }
    const r = await lastAi(); got(r.slice(0, 200)); check(/Registré \d errores en tu registro/.test(r) && /Practicar mis errores/.test(r), 'anuncia el registro');
    check(/Registrar/.test(await p.locator('.stage[aria-current="step"]').innerText()), 'etapa Registrar');
    const panel = await p.locator('#aside-content').innerText(); check(/Tu registro de errores/.test(panel) && /Pasado en la narración/.test(panel), 'registro en el panel');
    await shot('22-revisar-registro');
});
await tc({ id: 'V-06', tarea: '0.3 Revisar', subtarea: '0.3.8 Comprobar el resultado', titulo: 'Revisar de nuevo la versión final', entrada: '“Revisar de nuevo la versión final” · “Con tus cambios” en el panel', esperado: 'Vuelve a revisar la versión corregida; el panel compara original y final; etapa Comprobar' }, async () => {
    await chip(/Revisar de nuevo la versión final/); const r = await lastAi(); got(r.slice(0, 200));
    check(/Volví a revisar tu versión final/.test(r), 'segunda revisión');
    check(/Comprobar/.test(await p.locator('.stage[aria-current="step"]').innerText()), 'etapa Comprobar', true);
    await p.locator('#aside-content [data-version="final"]').click(); await p.waitForTimeout(80);
    check(/who lived in/.test(await p.locator('#aside-content .text-box').innerText()), 'versión final en el panel');
});
await reset(); await mode('errors');
await tc({ id: 'V-07', tarea: '0.3 Revisar', subtarea: '0.3.7 Registrar', titulo: 'Diagnóstico de 5 oraciones', entrada: 'Pulsar “Diagnóstico de 5 oraciones”, fallar 2 oraciones y acertar 3 (escribiendo la palabra en vez de tocarla)', esperado: '5 oraciones de tipos distintos; los 2 tipos fallados se registran' }, async () => {
    await chip(/Diagnóstico/);
    const types = new Set((await st()).errPractice.items.map((x) => x.replace(/-\d+$/, ''))); got(`Tipos: ${[...types].join(', ')}`);
    for (let k = 0; k < 5; k += 1) { const e = await exInfo(); await send(e.word); await send(k < 2 ? 'I do not know.' : e.answers[0]); }
    const r = await lastAi(); got(r);
    check(types.size === 5 && Object.keys((await st()).errBank).length === 2 && /Guardé 2 tipos/.test(r), '2 tipos registrados');
});
await reset(); await mode('writing'); await example();
await p.getByRole('button', { name: 'Usar esta sugerencia' }).first().click(); await mode('errors');
await tc({ id: 'V-08', tarea: '0.3 Revisar', subtarea: '0.3.7.6 Errores recurrentes', titulo: 'El error aplicado en Producir aparece en el registro', entrada: 'Aceptar “I am agree → I agree” en el correo de ejemplo y abrir “Ver mi registro” en Revisar', esperado: 'Registro con “Agree” sin “be”, 1 vez, Pendiente' }, async () => {
    await p.evaluate(() => { window.DemoState.get().messages.errors = []; window.DemoState.set({}); }); await p.waitForTimeout(150);
    await chip(/Ver mi registro/);
    const r = await lastAi(); got(r); check(/“Agree” sin “be”/.test(r) && /1 vez · Pendiente/.test(r), 'aparece con su estado');
});
await tc({ id: 'V-09', tarea: '0.3 Revisar', subtarea: '0.3.5 Explicaciones', titulo: 'Ver mi oración y la regla', entrada: 'Pulsar “Practicar”', esperado: 'Muestra la oración del correo con la corrección, la regla y un ejemplo' }, async () => {
    await lastBubble().locator('[data-action="errors-pick"]').click(); await p.waitForTimeout(150);
    const r = await lastAi(); got(r); check(/I am agree with the course deadline/.test(r) && /La regla/.test(r), 'oración propia + regla');
    check(/Explicar y aplicar/.test(await p.locator('.stage[aria-current="step"]').innerText()), 'etapa Explicar y aplicar');
});
await tc({ id: 'V-10', tarea: '0.3 Revisar', subtarea: '0.3.7.6 Práctica', titulo: 'Encontrar el error tocando palabras', entrada: '5 oraciones · tocar una palabra correcta, otra correcta', esperado: '1.ª: “Ahí no está”; 2.ª: lo muestra y cuenta como ayuda' }, async () => {
    await chip(/5 oraciones/);
    const e = await exInfo(); const ok = [...Array(10).keys()].filter((k) => !e.bad.includes(k) && k < e.wrong.split(' ').length);
    await lastBubble().locator('.err-tok').nth(ok[0]).click(); await p.waitForTimeout(100); got(await lastAi());
    check(/Ahí no está el error/.test(await lastAi()), 'aviso en el primer intento');
    await lastBubble().locator('.err-tok').nth(ok[1]).click(); await p.waitForTimeout(100); got(await lastAi());
    check(/Está aquí/.test(await lastAi()), 'al segundo intento lo muestra');
    check((await p.inputValue('#chat-input')) === e.wrong, 'deja la oración en el campo para corregirla');
    await shot('23-revisar-practica');
});
await tc({ id: 'V-11', tarea: '0.3 Revisar', subtarea: '0.3.7.6 Práctica', titulo: 'Misma oración, ayuda, pista y variantes', entrada: 'Enviar la misma oración · responder bien (con ayuda) · oración 2 con pista · oración 3 en minúsculas sin punto', esperado: 'Detecta la misma oración; la ayuda y la pista no suman; acepta variantes' }, async () => {
    let e = await exInfo(); await send(e.wrong); check(/Es la misma oración/.test(await lastAi()), 'misma oración');
    await send(e.answers[0]); check(/no suma para el logro/.test(await p.locator('#chat-messages .bubble.ai').nth(-2).innerText()), 'con ayuda no suma');
    e = await exInfo(); await send(e.word); await chip(/Dame una pista/); check(/Pista:/.test(await lastAi()), 'pista');
    await send(e.answers[0]); check(/no suma/.test(await p.locator('#chat-messages .bubble.ai').nth(-2).innerText()), 'con pista no suma');
    e = await exInfo(); await send(e.word); await send(e.answers[0].toLowerCase().replace(/[.?]$/, ''));
    const r = await p.locator('#chat-messages .bubble.ai').nth(-2).innerText(); check(/Correcto\./.test(r) && !/no suma/.test(r), 'variante aceptada sin ayuda');
});
await tc({ id: 'V-12', tarea: '0.3 Revisar', subtarea: '0.3.8 Comprobar', titulo: 'Respuesta distinta y ronda sin logro', entrada: 'Oración 4: “This is different.” · oración 5 bien', esperado: 'Mensaje prudente con la esperada; resultado 2 de 5; pide 4 de 5 y ofrece repetir las falladas' }, async () => {
    let e = await exInfo(); await send(e.word); await send('This is different.');
    const r = (await p.locator('#chat-messages .bubble.ai').nth(-2).innerText()).replace(/\s+/g, ' '); got(r);
    check(/No coincide con las respuestas previstas/.test(r) && r.includes(e.answers[0]) && /anótala para tu docente/.test(r), 'mensaje prudente con la esperada');
    e = await exInfo(); await send(e.word); await send(e.answers[0]);
    const f = await lastAi(); got(f);
    check(/2 de 5/.test(f) && /Necesitas 4 de 5/.test(f) && !/Marcar como superado/.test(f) && /Repetir las 3 falladas/.test(f), 'bloqueo y repaso');
    check(/Comprobar/.test(await p.locator('.stage[aria-current="step"]').innerText()), 'etapa Comprobar');
});
await tc({ id: 'V-13', tarea: '0.3 Revisar', subtarea: '0.3.7.6 Práctica', titulo: 'Repetir falladas, otra ronda y marcar superado', entrada: '“Repetir las 3 falladas” · “Otra ronda” sin ayuda · “Marcar como superado”', esperado: 'El repaso no cuenta; la nueva ronda tiene 5 oraciones; alcanza el logro y el tipo queda Superado' }, async () => {
    await chip(/Repetir las 3 falladas/); let s = (await st()).errPractice; check(s.items.length === 3 && s.retry, 'solo las falladas');
    for (let k = 0; k < 3; k += 1) { const e = await exInfo(); await send(e.word); await send(e.answers[0]); }
    check(/no cuenta para el logro/.test(await lastAi()), 'lo aclara al final');
    await chip(/Otra ronda/); s = (await st()).errPractice; check(s.items.length === 5, 'nueva ronda de 5', true);
    while (!(await st()).errPractice.done) { const e = await exInfo(); await send(e.word); await send(e.answers[e.answers.length - 1]); }
    check(/Alcanzaste el logro/.test(await lastAi()), 'logro alcanzado');
    await chip(/Marcar como superado/); check((await st()).errBank.agree.status === 'done', 'estado superado');
    await shot('24-revisar-superado');
});
await tc({ id: 'V-14', tarea: '0.3 Revisar', subtarea: '0.3.7.6 Errores recurrentes', titulo: 'Un error superado vuelve si se repite', entrada: 'Volver a cometer “I am agree” (nuevo registro del error) y abrir el registro', esperado: 'Pasa a Pendiente con “Volvió a aparecer”' }, async () => {
    await p.evaluate(() => { window.Errors.add({ ruleId: 'agree', key: 'otro-texto', sentence: 'We are agree with you.', fragment: 'are agree', fix: 'We agree with you.', source: 'Otro texto' }); window.DemoState.get().messages.errors = []; window.DemoState.set({}); });
    await p.waitForTimeout(150); await chip(/Ver mi registro/); const r = await lastAi(); got(r); check(/Volvió a aparecer/.test(r), 'vuelve a pendiente');
});

/* ======================================================
   ACCESIBILIDAD: mediciones del DOM
   ====================================================== */
const audit = () => p.evaluate(() => {
    const lum = (c) => { const m = c.match(/[\d.]+/g).map(Number); const f = (v) => { v /= 255; return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; }; return 0.2126 * f(m[0]) + 0.7152 * f(m[1]) + 0.0722 * f(m[2]); };
    const bg = (el) => { while (el) { const c = getComputedStyle(el).backgroundColor; if (c && !/rgba\(.*, 0\)|transparent/.test(c)) return c; el = el.parentElement; } return 'rgb(255,255,255)'; };
    const vis = (el) => { const r = el.getBoundingClientRect(); return r.width > 0 && r.height > 0 && getComputedStyle(el).visibility !== 'hidden' && !el.closest('.sr-only,[hidden]'); };
    const out = { lt12: [], lt14: 0, lowC: [], caps: new Set(), texts: 0 };
    const w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    while (w.nextNode()) {
        const n = w.currentNode; const t = n.textContent.trim(); if (!t) continue; const el = n.parentElement; if (!vis(el)) continue; out.texts += 1;
        const cs = getComputedStyle(el); const fs = parseFloat(cs.fontSize);
        if (fs < 12) out.lt12.push(`${t.slice(0, 20)} (${fs}px)`); if (fs < 14) out.lt14 += 1;
        const a = lum(cs.color); const bb = lum(bg(el)); const r = (Math.max(a, bb) + 0.05) / (Math.min(a, bb) + 0.05);
        if (r < 4.5) out.lowC.push(`${t.slice(0, 18)} ${r.toFixed(2)}`);
        if (cs.textTransform === 'uppercase' || /^[A-ZÁÉÍÓÚÑ ·]{8,}$/.test(t)) out.caps.add(t.slice(0, 30));
    }
    const ctr = [...document.querySelectorAll('button,a[href],input,select,textarea,[role="tab"]')].filter(vis);
    const size = (c) => c.getBoundingClientRect();
    const lt24 = ctr.filter((c) => { const r = size(c); return (r.width < 24 || r.height < 24) && !c.classList.contains('voc-tok'); }).map((c) => (c.textContent.trim() || c.getAttribute('aria-label') || c.className).slice(0, 18));
    const lt32 = ctr.filter((c) => { const r = size(c); return r.height < 32 && !c.classList.contains('voc-tok') && !/^(INPUT|TEXTAREA)$/.test(c.tagName); }).map((c) => (c.textContent.trim() || c.getAttribute('aria-label') || '').slice(0, 18));
    const noname = ctr.filter((c) => !(c.getAttribute('aria-label') || c.textContent.trim() || (c.id && document.querySelector(`label[for="${c.id}"]`)) || c.getAttribute('aria-labelledby') || c.title)).map((c) => c.outerHTML.slice(0, 60));
    const links = [...document.querySelectorAll('a[href]')].filter(vis);
    return {
        textos: out.texts, menores12: out.lt12.length, ej12: out.lt12.slice(0, 3), menores14: out.lt14, contrasteBajo: out.lowC.length, ejContraste: out.lowC.slice(0, 4),
        mayusculas: [...out.caps].slice(0, 5), controles: ctr.length, menores24: lt24.length, ej24: lt24.slice(0, 4), menores32: lt32.length, ej32: [...new Set(lt32)].slice(0, 6),
        sinNombre: noname.length, h1: document.querySelectorAll('h1').length, scrollX: document.documentElement.scrollWidth > innerWidth,
        primarios: [...document.querySelectorAll('.btn-primary')].filter(vis).map((x) => x.textContent.trim().slice(0, 24)),
        enlacesSinSubrayar: links.filter((a) => !/underline/.test(getComputedStyle(a).textDecorationLine)).length
    };
});
await reset();
const VIEWS = [
    ['inicio', async () => { await p.evaluate(() => window.DemoState.set({ view: 'home', homeMsgs: [] })); }],
    ['inicio-pregunta', async () => { await startAsk('quiero mejorar mi inglés'); }],
    ['producir', async () => { await mode('writing'); if (!(await st()).wr) await send(OWN); }],
    ['revisar', async () => { await mode('errors'); if (!(await st()).rv) await send(STORY); }],
    ['comprender', async () => { await mode('lessons'); const v = (await st()).vocab; if (!v || v.stage === 'text') await chip(/Usar un artículo/); }]
];
for (const [w, h] of [[1440, 900], [1024, 768], [720, 450], [390, 844]]) {
    await p.setViewportSize({ width: w, height: h });
    for (const [name, go] of VIEWS) {
        await go(); await p.waitForTimeout(150);
        const a = await audit(); R.medidas.push(Object.assign({ tamaño: `${w}×${h}`, vista: name }, a));
        if (w !== 1440 || name !== 'inicio') await shot(`40-${name}-${w}x${h}`);
    }
}
await p.setViewportSize({ width: 1440, height: 900 });

/* ======================================================
   TECLADO
   ====================================================== */
await reset(); await mode('writing');
R.teclado.recorrido = await (async () => {
    await p.evaluate(() => document.activeElement && document.activeElement.blur());
    const stops = [];
    for (let i = 0; i < 40; i += 1) {
        await p.keyboard.press('Tab');
        const info = await p.evaluate(() => {
            const el = document.activeElement; if (!el || el === document.body) return null;
            const cs = getComputedStyle(el); const box = el.closest('.composer-box'); const wrap = box ? getComputedStyle(box).boxShadow : 'none';
            const visible = (cs.outlineStyle !== 'none' && parseFloat(cs.outlineWidth) > 0) || (cs.boxShadow && cs.boxShadow !== 'none') || wrap !== 'none';
            return { nombre: (el.getAttribute('aria-label') || el.textContent || el.placeholder || el.tagName).trim().replace(/\s+/g, ' ').slice(0, 28), foco: visible, zona: (el.closest('header,nav,main,aside,.chat-rail') || {}).className || '' };
        });
        if (info) stops.push(info);
    }
    return stops;
})();
R.teclado.sinFocoVisible = R.teclado.recorrido.filter((s) => !s.foco).map((s) => s.nombre);
await p.locator('[data-action="open-settings"]').first().focus(); await p.keyboard.press('Enter'); await p.waitForTimeout(150);
R.teclado.modal = await (async () => {
    const res = { focoInicial: await p.evaluate(() => document.activeElement.closest('#modal') ? document.activeElement.textContent.trim() || document.activeElement.getAttribute('aria-label') : 'fuera del modal') };
    let salio = false;
    for (let i = 0; i < 12; i += 1) { await p.keyboard.press('Tab'); if (!(await p.evaluate(() => !!document.activeElement.closest('#modal')))) { salio = true; break; } }
    res.focoSaleDelModal = salio;
    await p.keyboard.press('Escape'); await p.waitForTimeout(100);
    res.escapeCierra = await p.locator('#modal-overlay').isHidden();
    res.focoVuelveAlBoton = await p.evaluate(() => document.activeElement && document.activeElement.dataset.action === 'open-settings');
    return res;
})();

/* ======================================================
   PALETA Y DALTONISMO (Machado 2009, severidad 1; ΔE CIELAB)
   ====================================================== */
const css = fs.readFileSync(path.join(ROOT, 'css/style.css'), 'utf8');
const tok = (n) => (css.match(new RegExp(`--${n}:\\s*(#[0-9A-Fa-f]{6})`)) || [])[1];
const M = {
    protanopia: [[0.152286, 1.052583, -0.204868], [0.114503, 0.786281, 0.099216], [-0.003882, -0.048116, 1.051998]],
    deuteranopia: [[0.367322, 0.860646, -0.227968], [0.280085, 0.672501, 0.047413], [-0.011820, 0.042940, 0.968881]],
    tritanopia: [[1.255528, -0.076749, -0.178779], [-0.078411, 0.930809, 0.147602], [0.004733, 0.691367, 0.303900]],
    normal: [[1, 0, 0], [0, 1, 0], [0, 0, 1]]
};
const lin = (c) => (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4);
const hx = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16) / 255);
const sim = (h, k) => { const l = hx(h).map(lin); return M[k].map((r) => Math.max(0, Math.min(1, r[0] * l[0] + r[1] * l[1] + r[2] * l[2]))); };
const lab = (l) => {
    const X = 0.4124 * l[0] + 0.3576 * l[1] + 0.1805 * l[2]; const Y = 0.2126 * l[0] + 0.7152 * l[1] + 0.0722 * l[2]; const Z = 0.0193 * l[0] + 0.1192 * l[1] + 0.9505 * l[2];
    const f = (t) => (t > 0.008856 ? Math.cbrt(t) : 7.787 * t + 16 / 116); const x = f(X / 0.95047); const y = f(Y); const z = f(Z / 1.08883);
    return [116 * y - 16, 500 * (x - y), 200 * (y - z)];
};
const dE = (a, b, k) => { const A = lab(sim(a, k)); const B = lab(sim(b, k)); return Math.hypot(A[0] - B[0], A[1] - B[1], A[2] - B[2]); };
const L = (h) => { const l = hx(h).map(lin); return 0.2126 * l[0] + 0.7152 * l[1] + 0.0722 * l[2]; };
const cr = (a, b) => { const x = L(a); const y = L(b); return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05); };
const marks = { Gramática: tok('cat-grammar-mark'), Vocabulario: tok('cat-vocab-mark'), Tono: tok('cat-tone-mark'), Claridad: tok('cat-clarity-mark'), 'Error (rojo)': tok('red'), 'Acción principal': tok('accent') };
const fills = { Gramática: tok('cat-grammar-soft'), Vocabulario: tok('cat-vocab-soft'), Tono: tok('cat-tone-soft'), Claridad: tok('cat-clarity-soft') };
const texts = { Gramática: [tok('cat-grammar'), tok('cat-grammar-soft')], Vocabulario: [tok('cat-vocab'), tok('cat-vocab-soft')], Tono: [tok('cat-tone'), tok('cat-tone-soft')], Claridad: [tok('cat-clarity'), tok('cat-clarity-soft')] };
const closest = (set, k) => { let best = null; const ks = Object.keys(set); for (let i = 0; i < ks.length; i += 1) for (let j = i + 1; j < ks.length; j += 1) { const d = dE(set[ks[i]], set[ks[j]], k); if (!best || d < best.dE) best = { dE: +d.toFixed(1), par: `${ks[i]} – ${ks[j]}` }; } return best; };
R.paleta = {
    tokens: { marcas: marks, fondos: fills },
    contrasteMarcaBlanco: Object.fromEntries(Object.entries(marks).map(([k, v]) => [k, +cr(v, '#FFFFFF').toFixed(2)])),
    contrasteTextoCategoria: Object.fromEntries(Object.entries(texts).map(([k, [a, b2]]) => [k, +cr(a, b2).toFixed(2)])),
    contrasteTextoPrincipal: { 'texto sobre blanco': +cr(tok('text'), '#FFFFFF').toFixed(2), 'gris (--muted) sobre blanco': +cr(tok('muted'), '#FFFFFF').toFixed(2), 'blanco sobre botón principal': +cr('#FFFFFF', tok('accent')).toFixed(2) },
    parMasCercano: Object.fromEntries(Object.keys(M).map((k) => [k, { marcas: closest(marks, k), fondos: closest(fills, k) }]))
};
/* Capturas con filtro de daltonismo (feColorMatrix trabaja en RGB lineal, como Machado) */
const FILTERS = {
    protanopia: M.protanopia, deuteranopia: M.deuteranopia, tritanopia: M.tritanopia,
    grises: [[0.2126, 0.7152, 0.0722], [0.2126, 0.7152, 0.0722], [0.2126, 0.7152, 0.0722]]
};
async function withFilter(name, fn) {
    const m = FILTERS[name]; const values = `${m[0].join(' ')} 0 0 ${m[1].join(' ')} 0 0 ${m[2].join(' ')} 0 0 0 0 0 1 0`;
    await p.evaluate((v) => {
        let s = document.getElementById('cvd-svg'); if (!s) { s = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); s.id = 'cvd-svg'; s.setAttribute('style', 'position:absolute;width:0;height:0'); document.body.appendChild(s); }
        s.innerHTML = `<filter id="cvd" color-interpolation-filters="linearRGB"><feColorMatrix type="matrix" values="${v}"/></filter>`;
        document.documentElement.style.filter = 'url(#cvd)';
    }, values);
    await fn();
    await p.evaluate(() => { document.documentElement.style.filter = ''; });
}
await reset(); await mode('writing'); await send(OWN);
await lastBubble().locator('[data-action="writing-accept"]').first().click(); await p.waitForTimeout(100);
for (const f of Object.keys(FILTERS)) await withFilter(f, () => shot(`50-producir-${f}`));
await mode('errors'); await send(STORY);
await lastBubble().locator('[data-action="review-accept"]').first().click(); await p.waitForTimeout(100);
for (const f of Object.keys(FILTERS)) await withFilter(f, () => shot(`51-revisar-${f}`));
await mode('lessons'); await chip(/Usar un artículo/);
for (const w of ['productive', 'flexibility', 'isolation']) await p.locator('button.voc-tok', { hasText: new RegExp(`^${w}$`) }).click();
for (const f of Object.keys(FILTERS)) await withFilter(f, () => shot(`52-comprender-${f}`));

/* ======================================================
   KLM (experto sin errores) y FITTS
   ====================================================== */
const OP = { K: 0.28, P: 1.1, B: 0.2, H: 0.4, M: 1.35 };
const klm = (nombre, seq, nota) => { const t = seq.reduce((s, [o, n]) => s + OP[o] * (n || 1), 0); R.klm.push({ nombre, secuencia: seq.map(([o, n]) => (n > 1 ? `${o}×${n}` : o)).join(' '), segundos: +t.toFixed(1), nota }); };
klm('Llegar a la tarea desde el inicio con un prompt', [['M'], ['K', 40], ['K']], 'Escribir la necesidad (~40 teclas) y Enter: la vista se adapta sola, sin confirmar.');
klm('Aplicar una sugerencia en mi texto (Producir o Revisar)', [['M'], ['P'], ['B']], 'Leer la pista ya incluido en M; un clic en “Aplicar”.');
klm('Escribir la idea central de un párrafo (Comprender)', [['M'], ['K', 45], ['K']], 'Releer el párrafo (M) y escribir una idea de ~45 teclas.');
klm('Analizar una oración del texto (Comprender)', [['M'], ['P'], ['B']], 'Elegir la oración que cuesta y tocarla: el análisis aparece en el chat.');
klm('Resolver una oración del registro (Revisar)', [['M'], ['P'], ['B'], ['H'], ['M'], ['K', 6], ['K']], 'Tocar la palabra, pasar al teclado, corregir ~6 teclas sobre la oración prellenada, Enter.');
klm('Marcar una palabra y elegir su significado', [['M'], ['P'], ['B'], ['H'], ['K', 6], ['H'], ['M'], ['P'], ['B']], 'Tocar la palabra, escribir “listo”, elegir un sentido con un clic.');
await reset(); await mode('errors');
R.fitts = await p.evaluate(() => {
    const c = (el) => { const r = el.getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height / 2, w: r.width, h: r.height }; };
    const from = c(document.getElementById('chat-input'));
    const items = [['Enviar', document.getElementById('send-btn')], ['Chip “Diagnóstico de 5 oraciones”', [...document.querySelectorAll('#chat-messages button.chip')].pop()], ['Pastilla “Comprender”', document.querySelector('.mode-pill[data-mode="lessons"]')], ['Ayuda para este paso', document.getElementById('suggestions-btn')]];
    return items.filter(([, el]) => el).map(([n, el]) => { const t = c(el); const D = Math.hypot(t.x - from.x, t.y - from.y); const W = Math.min(t.w, t.h); return { objetivo: n, D: Math.round(D), W: Math.round(W), ID: +Math.log2(D / W + 1).toFixed(2) }; });
});

await b.close();
fs.writeFileSync(path.join(OUT, 'resultados.json'), JSON.stringify(R, null, 1));

/* ---------- Resumen en consola ---------- */
const by = (e) => R.casos.filter((x) => x.estado === e).length;
console.log(`Casos: ${R.casos.length} · Pasa ${by('Pasa')} · Parcial ${by('Parcial')} · Falla ${by('Falla')}`);
R.casos.forEach((x) => console.log(`${x.estado.padEnd(7)} ${x.id} ${x.titulo}${x.estado !== 'Pasa' ? `\n        ${x.obtenido.filter((o) => o.startsWith('✗') || o.startsWith('Se detuvo')).join(' | ')}` : ''}`));
console.log('\nMedidas (peor caso):', JSON.stringify({
    menores12: Math.max(...R.medidas.map((m) => m.menores12)), contrasteBajo: Math.max(...R.medidas.map((m) => m.contrasteBajo)), menores24: Math.max(...R.medidas.map((m) => m.menores24)),
    menores32: Math.max(...R.medidas.map((m) => m.menores32)), sinNombre: Math.max(...R.medidas.map((m) => m.sinNombre)), scrollX: R.medidas.some((m) => m.scrollX)
}));
console.log('Teclado:', JSON.stringify({ paradas: R.teclado.recorrido.length, sinFoco: R.teclado.sinFocoVisible, modal: R.teclado.modal }));
console.log('Paleta:', JSON.stringify(R.paleta.parMasCercano), JSON.stringify(R.paleta.contrasteMarcaBlanco), JSON.stringify(R.paleta.contrasteTextoCategoria));
console.log('KLM:', R.klm.map((k) => `${k.nombre}: ${k.segundos}s`).join(' · '));
console.log('Fitts:', R.fitts.map((f) => `${f.objetivo}: ID ${f.ID}`).join(' · '));
console.log(`Consola: ${R.consola.length ? R.consola.join(' | ') : '0 errores'}`);
