/* ============================================================
   Resumen de grupo del seguimiento ocular de Lingua IA
   Lee los JSON que descarga el estudio (uno por persona y tarea),
   vuelve a calcular cada sesión con analisis.js y junta los
   resultados por tarea. Cada persona pesa lo mismo.

   Uso:
     node pruebas/eyetracking/analizar.mjs <carpeta o archivos .json> [opciones]
   Opciones:
     --salida <carpeta>       dónde escribir resumen-eyetracking.{json,md} (por defecto, la carpeta de los datos)
     --dispersion <px>        umbral I-DT (por defecto 120)
     --duracion <ms>          duración mínima de una fijación (por defecto 150)
     --margen <px|auto>       margen de respuestas y marcas (por defecto auto = error medido)
     --exactitud-max <px>     excluye sesiones con más error (por defecto 200)
     --incluir-raton          incluye sesiones grabadas con el ratón (solo para probar)
   ============================================================ */
import { createRequire } from 'module';
import fs from 'fs';
import path from 'path';

const require = createRequire(import.meta.url);
const A = require('./analisis.js');

const args = process.argv.slice(2);
const opt = { salida: null, dispersion: A.DEF.dispersion, duracion: A.DEF.duracionMin, margen: 'auto', exactitudMax: 200, incluirRaton: false };
const entradas = [];
for (let i = 0; i < args.length; i += 1) {
    const a = args[i];
    if (a === '--salida') opt.salida = args[++i];
    else if (a === '--dispersion') opt.dispersion = Number(args[++i]);
    else if (a === '--duracion') opt.duracion = Number(args[++i]);
    else if (a === '--margen') { const v = args[++i]; opt.margen = v === 'auto' ? 'auto' : Number(v); }
    else if (a === '--exactitud-max') opt.exactitudMax = Number(args[++i]);
    else if (a === '--incluir-raton') opt.incluirRaton = true;
    else entradas.push(a);
}
if (!entradas.length) {
    console.error('Uso: node pruebas/eyetracking/analizar.mjs <carpeta o archivos .json> [--salida carpeta] [--incluir-raton]');
    process.exit(1);
}

const archivos = [];
entradas.forEach((e) => {
    const p = path.resolve(e);
    if (fs.statSync(p).isDirectory()) fs.readdirSync(p).filter((f) => f.endsWith('.json') && !f.startsWith('resumen-')).forEach((f) => archivos.push(path.join(p, f)));
    else archivos.push(p);
});

const analisis = [];
const errores = [];
archivos.sort().forEach((f) => {
    try {
        const s = JSON.parse(fs.readFileSync(f, 'utf8'));
        if (s.formato !== A.FORMATO) return;
        const an = A.analizar(s, { dispersion: opt.dispersion, duracionMin: opt.duracion, margen: opt.margen });
        an.archivo = path.basename(f);
        analisis.push(an);
    } catch (e) { errores.push(`${path.basename(f)}: ${e.message}`); }
});
if (!analisis.length) { console.error('No encontré sesiones válidas.', errores.join('\n')); process.exit(1); }

const grupos = A.resumir(analisis, { exactitudMax: opt.exactitudMax, incluirRaton: opt.incluirRaton });
const salida = path.resolve(opt.salida || (fs.statSync(path.resolve(entradas[0])).isDirectory() ? entradas[0] : path.dirname(entradas[0])));
fs.mkdirSync(salida, { recursive: true });

const resumen = {
    fecha: new Date().toISOString(),
    parametros: { dispersion: opt.dispersion, duracionMin: opt.duracion, margen: opt.margen, exactitudMax: opt.exactitudMax, incluirRaton: opt.incluirRaton },
    sesiones: analisis.map((a) => ({ archivo: a.archivo, participante: a.participante, tarea: a.tarea && a.tarea.id, calidad: a.calidad, capitulo5: a.capitulo5 })),
    grupos,
    errores
};
fs.writeFileSync(path.join(salida, 'resumen-eyetracking.json'), JSON.stringify(resumen, null, 2));

// ---------- Markdown ----------
const f = (v, d = 0) => (v === null || v === undefined || !isFinite(v) ? '—' : Number(v).toLocaleString('es', { maximumFractionDigits: d, minimumFractionDigits: d }));
const s = (ms) => (ms === null || ms === undefined ? '—' : `${f(ms / 1000, 1)} s`);
const L = [];
L.push('# Seguimiento ocular de Lingua IA: resumen del grupo', '');
L.push(`Generado el ${resumen.fecha.slice(0, 10)} con WebGazer.js (cámara web) y el algoritmo I-DT: dispersión ≤ ${opt.dispersion} px, duración ≥ ${opt.duracion} ms; margen de respuestas y marcas: ${opt.margen === 'auto' ? 'el error medido de cada persona' : `${opt.margen} px`}. Se excluyen las sesiones con error medio mayor a ${opt.exactitudMax} px.`, '');
L.push('## Sesiones', '');
L.push('| Archivo | Persona | Tarea | Fuente | Error medio | Precisión | Hz | Sin cara | Fijaciones |');
L.push('|---|---|---|---|---|---|---|---|---|');
analisis.forEach((a) => {
    const c = a.calidad;
    L.push(`| ${a.archivo} | ${a.participante} | ${a.tarea ? a.tarea.nombre : '—'} | ${c.fuente === 'raton' ? 'ratón (no mide la mirada)' : 'cámara'} | ${c.exactitudPx === null ? '—' : `${f(c.exactitudPx)} px${c.exactitudGrados !== null ? ` (${f(c.exactitudGrados, 1)}°)` : ''}`} | ${c.precisionPx === null ? '—' : `${f(c.precisionPx)} px`} | ${f(c.frecuenciaHz)} | ${f(c.perdidaPct, 1)} % | ${c.fijaciones} |`);
});
L.push('');
grupos.forEach((g) => {
    L.push(`## ${g.tarea}`, '');
    L.push(`Personas incluidas: **${g.personas}**${g.excluidas.length ? `; excluidas: ${g.excluidas.map((e) => `${e.participante} (${e.motivo})`).join(', ')}` : ''}.`, '');
    if (!g.personas) return;
    const R = g.respuestas;
    L.push('### Capítulo 5: ¿lo importante aparece donde mira la persona?', '');
    L.push('| Indicador | Resultado | Criterio |');
    L.push('|---|---|---|');
    L.push(`| Respuestas vistas en 2 s o menos (media por persona) | ${f(R.vistasEn2sPctMedio, 1)} % de ${R.analizadas} respuestas | ≥ 80 % |`);
    L.push(`| Tiempo hasta mirar la respuesta (mediana) | ${s(R.latenciaMedianaMs)} | — |`);
    L.push(`| Respuestas que nunca miró (media por persona) | ${f(R.nuncaVistasPctMedio, 1)} % | — |`);
    L.push(`| Distancia de la mirada a la respuesta al aparecer (mediana) | ${f(R.distanciaMedianaPx)} px${R.distanciaMedianaGrados !== null ? ` (${f(R.distanciaMedianaGrados, 1)}°)` : ''} | cerca del foco |`);
    L.push(`| Tiempo hasta mirar una marca de error (mediana) | ${g.marcas.personasConMarcas ? s(g.marcas.latenciaMedianaMs) : 'sin marcas'} | ≤ 2 s |`);
    L.push(`| Tiempo sobre las marcas mientras estaban visibles (media) | ${g.marcas.personasConMarcas ? `${f(g.marcas.pctMientrasVisiblesMedio, 1)} %` : '—'} | — |`);
    L.push(`| Personas que miraron “Tu meta” | ${g.meta.personasQueLaMiraron} de ${g.personas} | — |`);
    L.push('');
    L.push('### Tiempo por zona (media por persona)', '');
    L.push('| Zona | % del tiempo | Desv. | Personas que la miraron |');
    L.push('|---|---|---|---|');
    g.zonas.slice().sort((a, b) => (b.pctMedio || 0) - (a.pctMedio || 0)).forEach((z) => L.push(`| ${z.nombre} | ${f(z.pctMedio, 1)} | ${f(z.pctDesv, 1)} | ${z.personasQueLaMiraron} de ${g.personas} |`));
    L.push('', `Calidad media: error ${f(g.calidad.exactitudMediaPx)} px${g.calidad.exactitudMediaGrados !== null ? ` (${f(g.calidad.exactitudMediaGrados, 1)}°)` : ''}, ${f(g.calidad.frecuenciaMediaHz)} Hz, ${f(g.calidad.perdidaMediaPct, 1)} % sin cara.`, '');
});
L.push('## Limitaciones', '');
L.push('- WebGazer estima la mirada con la cámara web: en los estudios publicados su error ronda los 4° (del orden de 100 a 250 px), mucho mayor que el de un equipo de laboratorio (≈ 0,5°). Cada sesión trae su propio error medido en la comprobación. Solo distingue zonas grandes; las angostas (“Tu meta”, una palabra marcada) son orientativas.');
L.push('- La geometría de las zonas se registra durante la tarea cada 100 ms y en cada desplazamiento; las fijaciones se asignan con la pantalla de ese momento.');
L.push('- Con pocas personas los datos son exploratorios: indican problemas, no prueban diferencias.');
if (errores.length) L.push('', '## Archivos con error', '', ...errores.map((e) => `- ${e}`));
fs.writeFileSync(path.join(salida, 'resumen-eyetracking.md'), `${L.join('\n')}\n`);

console.log(`${analisis.length} sesiones · ${grupos.length} tareas → ${path.join(salida, 'resumen-eyetracking.md')}`);
grupos.forEach((g) => console.log(`  ${g.tarea}: ${g.personas} incluidas, ${g.excluidas.length} excluidas · respuestas vistas en 2 s: ${f(g.respuestas.vistasEn2sPctMedio, 1)} %`));
