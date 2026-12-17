/* ============================================================
   Análisis de seguimiento ocular de Lingua IA
   Funciones puras: las usa el estudio en el navegador
   (window.ETAnalisis) y analizar.mjs en Node (require).

   Entrada: la sesión que exporta el estudio (formato
   "lingua-ia-eyetracking/1"): muestras de la mirada, eventos y
   la geometría de la pantalla en cada momento.

   - Fijaciones: algoritmo I-DT por dispersión
     (Salvucci y Goldberg, 2000).
   - Zonas: cada fijación va a una sola zona de la interfaz
     (chat, campo, panel…), con la geometría de ese momento.
   - Capítulo 5 de Johnson (visión periférica): ¿la respuesta
     aparece cerca de donde mira la persona? ¿Cuánto tarda en
     verla? ¿Mira las marcas de error y la franja "Tu meta"?
   ============================================================ */
(function (root, factory) {
    const api = factory();
    if (typeof module === 'object' && module.exports) module.exports = api;
    else root.ETAnalisis = api;
})(typeof self !== 'undefined' ? self : this, function () {
    'use strict';

    const FORMATO = 'lingua-ia-eyetracking/1';

    /* Parámetros por defecto. La cámara web tiene más ruido que un
       equipo de laboratorio: dispersión de 120 px y 150 ms mínimos. */
    const DEF = {
        dispersion: 150,     // px: (máx x − mín x) + (máx y − mín y)
        duracionMin: 200,    // ms
        huecoMax: 300,       // ms sin datos que cortan una fijación
        margen: 'auto',      // px alrededor de respuestas y marcas; auto = exactitud medida (40–150)
        ventanaAccion: 6000, // ms: una respuesta "responde" a la última acción si aparece dentro de este tiempo
        antesDeAparecer: 300 // ms de mirada que se promedian justo antes de que aparezca una respuesta
    };

    /* Zonas de la interfaz, en orden de prioridad: si se superponen,
       gana la primera (las ventanas y cajones van encima). */
    const ZONAS = [
        { id: 'ventana', nombre: 'Ventana (configuración o resumen)', sel: '#modal' },
        { id: 'cajon', nombre: 'Cajón de chats recientes', sel: '#history-drawer' },
        { id: 'aviso', nombre: 'Aviso flotante', sel: '#toast' },
        { id: 'ayuda', nombre: 'Ayuda para este paso', sel: '#suggestions-popover' },
        { id: 'encabezado', nombre: 'Encabezado y tareas', sel: '.app-header' },
        { id: 'barra', nombre: 'Barra de chats', sel: '#chat-rail' },
        { id: 'etapas', nombre: 'Etapas', sel: '#stagebar' },
        { id: 'meta', nombre: 'Tu meta', sel: '#goal-strip' },
        { id: 'campo', nombre: 'Campo de mensaje', sel: '.composer' },
        { id: 'chat', nombre: 'Chat (mensajes)', sel: '#chat-scroll' },
        { id: 'panel', nombre: 'Panel de apoyo', sel: '#side-panel' }
    ];
    const NOMBRE_ZONA = ZONAS.reduce((o, z) => { o[z.id] = z.nombre; return o; }, { fuera: 'Fuera de la interfaz' });

    /* Respuestas del tutor y marcas de error dentro de la app */
    const SEL_RESPUESTA = '#chat-messages .bubble.ai:not(.typing-bubble):not(.typing)';
    const SEL_MARCAS = '.hl, mark, [class*="hl-"]:not(.legend-sample)';

    // ---------- utilidades ----------
    const num = (v, d) => (typeof v === 'number' && isFinite(v) ? v : d);
    const r1 = (v) => (v === null || v === undefined || !isFinite(v) ? null : Math.round(v * 10) / 10);
    const r0 = (v) => (v === null || v === undefined || !isFinite(v) ? null : Math.round(v));
    function mediana(a) {
        const v = a.filter((x) => x !== null && isFinite(x)).sort((x, y) => x - y);
        if (!v.length) return null;
        const m = v.length >> 1;
        return v.length % 2 ? v[m] : (v[m - 1] + v[m]) / 2;
    }
    function media(a) {
        const v = a.filter((x) => x !== null && isFinite(x));
        return v.length ? v.reduce((s, x) => s + x, 0) / v.length : null;
    }
    function desv(a) {
        const v = a.filter((x) => x !== null && isFinite(x));
        if (v.length < 2) return null;
        const m = media(v);
        return Math.sqrt(v.reduce((s, x) => s + (x - m) * (x - m), 0) / (v.length - 1));
    }
    /* Distancia de un punto a un rectángulo [x, y, ancho, alto]; 0 si está dentro */
    function distRect(px, py, r) {
        const dx = Math.max(r[0] - px, 0, px - (r[0] + r[2]));
        const dy = Math.max(r[1] - py, 0, py - (r[1] + r[3]));
        return Math.hypot(dx, dy);
    }
    const dentro = (px, py, r) => px >= r[0] && px <= r[0] + r[2] && py >= r[1] && py <= r[1] + r[3];

    /* Hash corto y estable (FNV-1a) para identificar una respuesta por su texto */
    function hash(s) {
        let h = 0x811c9dc5;
        for (let i = 0; i < s.length; i += 1) { h ^= s.charCodeAt(i); h = Math.imul(h, 0x01000193) >>> 0; }
        return h.toString(36);
    }

    /* Grados de ángulo visual de una distancia en px de CSS.
       Necesita el ancho físico de la pantalla y la distancia a ella. */
    function grados(px, pantalla) {
        if (px === null || !pantalla) return null;
        const anchoCm = num(pantalla.anchoCm, 0); const distCm = num(pantalla.distanciaCm, 0); const anchoPx = num(pantalla.screenW, 0);
        if (!anchoCm || !distCm || !anchoPx) return null;
        const cm = px * (anchoCm / anchoPx);
        return 2 * Math.atan(cm / (2 * distCm)) * 180 / Math.PI;
    }

    // ---------- fijaciones (I-DT) ----------
    /* muestras: [[t, x, y], …] ordenadas por t (ms), solo las válidas.
       Devuelve [{ inicio, fin, dur, x, y, n }]. */
    function detectarFijaciones(muestras, opciones) {
        const p = Object.assign({}, DEF, opciones || {});
        const m = muestras; const n = m.length; const out = [];
        let i = 0;
        while (i < n) {
            // ventana inicial que cubre la duración mínima, sin huecos largos
            let j = i; let corte = false;
            while (j + 1 < n && m[j][0] - m[i][0] < p.duracionMin) {
                if (m[j + 1][0] - m[j][0] > p.huecoMax) { corte = true; break; }
                j += 1;
            }
            if (corte) { i = j + 1; continue; }
            if (m[j][0] - m[i][0] < p.duracionMin) break; // no queda tiempo suficiente
            let minX = Infinity; let maxX = -Infinity; let minY = Infinity; let maxY = -Infinity;
            for (let k = i; k <= j; k += 1) {
                if (m[k][1] < minX) minX = m[k][1]; if (m[k][1] > maxX) maxX = m[k][1];
                if (m[k][2] < minY) minY = m[k][2]; if (m[k][2] > maxY) maxY = m[k][2];
            }
            if ((maxX - minX) + (maxY - minY) > p.dispersion) { i += 1; continue; }
            // crecer la ventana mientras la dispersión siga bajo el umbral
            while (j + 1 < n && m[j + 1][0] - m[j][0] <= p.huecoMax) {
                const nx = m[j + 1][1]; const ny = m[j + 1][2];
                const d = (Math.max(maxX, nx) - Math.min(minX, nx)) + (Math.max(maxY, ny) - Math.min(minY, ny));
                if (d > p.dispersion) break;
                minX = Math.min(minX, nx); maxX = Math.max(maxX, nx); minY = Math.min(minY, ny); maxY = Math.max(maxY, ny);
                j += 1;
            }
            let sx = 0; let sy = 0;
            for (let k = i; k <= j; k += 1) { sx += m[k][1]; sy += m[k][2]; }
            const cnt = j - i + 1;
            out.push({ inicio: m[i][0], fin: m[j][0], dur: m[j][0] - m[i][0], x: sx / cnt, y: sy / cnt, n: cnt });
            i = j + 1;
        }
        return out;
    }

    // ---------- geometría ----------
    /* La geometría vigente en el instante t (la última registrada antes) */
    function geometriaEn(geo, t) {
        if (!geo || !geo.length) return null;
        let lo = 0; let hi = geo.length - 1;
        if (t < geo[0].t) return geo[0];
        while (lo < hi) { const mid = (lo + hi + 1) >> 1; if (geo[mid].t <= t) lo = mid; else hi = mid - 1; }
        return geo[lo];
    }

    /* Zona exclusiva de un punto: la primera que lo contiene; si ninguna,
       la más cercana dentro del margen; si no, "fuera". */
    function zonaDe(x, y, g, margen) {
        if (!g) return 'fuera';
        for (const z of ZONAS) { const r = g.zonas && g.zonas[z.id]; if (r && dentro(x, y, r)) return z.id; }
        let best = 'fuera'; let bd = Infinity;
        for (const z of ZONAS) {
            const r = g.zonas && g.zonas[z.id]; if (!r) continue;
            const d = distRect(x, y, r); if (d <= margen && d < bd) { bd = d; best = z.id; }
        }
        return best;
    }

    /* Respuesta más cercana al punto dentro del margen (o null) */
    function respuestaDe(x, y, g, margen) {
        if (!g || !g.respuestas) return null;
        let best = null; let bd = Infinity;
        Object.keys(g.respuestas).forEach((k) => { const d = distRect(x, y, g.respuestas[k]); if (d <= margen && d < bd) { bd = d; best = k; } });
        return best;
    }
    function distMarcas(x, y, g) {
        if (!g || !g.marcas || !g.marcas.length) return null;
        let bd = Infinity; g.marcas.forEach((r) => { bd = Math.min(bd, distRect(x, y, r)); });
        return bd;
    }

    /* Primera vez que cada respuesta se vuelve visible */
    function apariciones(geo) {
        const vistas = {}; const lista = [];
        (geo || []).forEach((g) => {
            Object.keys(g.respuestas || {}).forEach((k) => {
                if (vistas[k]) return;
                vistas[k] = true;
                lista.push({ clave: k, t: g.t, rect: g.respuestas[k], vista: g.vista, modo: g.modo });
            });
        });
        return lista;
    }

    function margenDe(p, sesion) {
        if (typeof p.margen === 'number') return p.margen;
        const ex = sesion.validacion && sesion.validacion.exactitud;
        return Math.round(Math.max(60, Math.min(150, num(ex, 60))));
    }

    // ---------- análisis de una sesión ----------
    function analizar(sesion, opciones) {
        if (!sesion || !Array.isArray(sesion.muestras)) throw new Error('Sesión sin muestras');
        const p = Object.assign({}, DEF, (sesion.parametros && sesion.parametros.analisis) || {}, opciones || {});
        const margen = margenDe(p, sesion);
        const pant = sesion.pantalla || {};
        const geo = sesion.geometria || [];
        const eventos = sesion.eventos || [];
        const dur = num(sesion.duracion, sesion.muestras.length ? sesion.muestras[sesion.muestras.length - 1][0] : 0);

        // 1. fijaciones con su zona, respuesta y marcas
        const fij = detectarFijaciones(sesion.muestras, p).map((f, idx) => {
            const g = geometriaEn(geo, f.inicio + f.dur / 2);
            const dm = distMarcas(f.x, f.y, g);
            return Object.assign(f, {
                i: idx + 1,
                vista: g ? g.vista : null,
                modo: g ? g.modo : null,
                zona: zonaDe(f.x, f.y, g, margen),
                respuesta: respuestaDe(f.x, f.y, g, margen),
                enMarca: dm !== null && dm <= margen
            });
        });
        const tiempoFij = fij.reduce((s, f) => s + f.dur, 0);

        // 2. calidad de los datos
        const nM = sesion.muestras.length; const perd = num(sesion.perdidas, 0);
        const val = sesion.validacion || null;
        const calidad = {
            fuente: sesion.fuente || 'webgazer',
            duracionS: r1(dur / 1000),
            muestras: nM,
            frecuenciaHz: dur > 0 ? r1(nM / (dur / 1000)) : null,
            perdidaPct: nM + perd > 0 ? r1(100 * perd / (nM + perd)) : null,
            exactitudPx: val ? r0(val.exactitud) : null,
            precisionPx: val ? r0(val.precision) : null,
            exactitudGrados: val ? r1(grados(val.exactitud, pant)) : null,
            fijaciones: fij.length,
            tiempoEnFijacionesPct: dur > 0 ? r1(100 * tiempoFij / dur) : null,
            margenPx: margen,
            cambiosDeTamano: eventos.filter((e) => e.tipo === 'tamano').length
        };

        // 3. zonas: tiempo, % y primera fijación
        const primeraVez = {}; const ladoMin = {};
        geo.forEach((g) => Object.keys(g.zonas || {}).forEach((id) => {
            if (primeraVez[id] === undefined) primeraVez[id] = g.t;
            const r = g.zonas[id]; (ladoMin[id] = ladoMin[id] || []).push(Math.min(r[2], r[3]));
        }));
        const zonas = {};
        fij.forEach((f) => {
            const z = zonas[f.zona] || (zonas[f.zona] = { id: f.zona, nombre: NOMBRE_ZONA[f.zona] || f.zona, tiempoMs: 0, fijaciones: 0, visitas: 0, primeraFijacionMs: null });
            z.tiempoMs += f.dur; z.fijaciones += 1;
            if (z.primeraFijacionMs === null) z.primeraFijacionMs = Math.max(0, f.inicio - num(primeraVez[f.zona], 0));
        });
        let prev = null;
        fij.forEach((f) => { if (f.zona !== prev) { zonas[f.zona].visitas += 1; prev = f.zona; } });
        const listaZonas = ZONAS.map((z) => z.id).concat('fuera').filter((id) => zonas[id] || primeraVez[id] !== undefined).map((id) => {
            const z = zonas[id] || { id, nombre: NOMBRE_ZONA[id], tiempoMs: 0, fijaciones: 0, visitas: 0, primeraFijacionMs: null };
            const lado = mediana(ladoMin[id] || []);
            return Object.assign(z, {
                pct: tiempoFij ? r1(100 * z.tiempoMs / tiempoFij) : 0,
                durMediaMs: z.fijaciones ? r0(z.tiempoMs / z.fijaciones) : null,
                ladoMinPx: r0(lado),
                /* una zona más angosta que el error medido no se distingue bien de sus vecinas */
                fiable: lado === null || calidad.exactitudPx === null ? null : lado >= calidad.exactitudPx
            });
        });

        // 4. respuestas del tutor (cap. 5: mensajes donde mira la persona)
        const acciones = eventos.filter((e) => e.tipo === 'enviar' || e.tipo === 'clic');
        const muestrasAntes = (t0) => sesion.muestras.filter((s) => s[0] >= t0 - p.antesDeAparecer && s[0] <= t0);
        const respuestas = apariciones(geo).map((a) => {
            let acc = null;
            for (let k = acciones.length - 1; k >= 0; k -= 1) { if (acciones[k].t <= a.t) { acc = acciones[k]; break; } }
            const tras = !!acc && a.t - acc.t <= p.ventanaAccion;
            // dónde miraba justo antes de que apareciera
            let mx = null; let my = null;
            const antes = muestrasAntes(a.t);
            if (antes.length) { mx = media(antes.map((s) => s[1])); my = media(antes.map((s) => s[2])); }
            else {
                const fp = fij.filter((f) => f.fin <= a.t && a.t - f.fin <= 1000).pop();
                if (fp) { mx = fp.x; my = fp.y; }
            }
            const dist = mx === null ? null : distRect(mx, my, a.rect);
            const primera = fij.find((f) => f.fin >= a.t && f.respuesta === a.clave);
            const lat = primera ? Math.max(0, primera.inicio - a.t) : null;
            return {
                clave: a.clave, modo: a.modo, vista: a.vista, apareceMs: r0(a.t),
                trasAccion: tras, accion: acc ? (acc.tipo === 'enviar' ? 'envió un mensaje' : `clic en “${acc.etiqueta || acc.objetivo || ''}”`) : null,
                esperaMs: acc ? r0(a.t - acc.t) : null,
                distanciaPx: r0(dist), distanciaGrados: r1(grados(dist, pant)),
                latenciaMs: r0(lat),
                tiempoMiradaMs: r0(fij.filter((f) => f.respuesta === a.clave).reduce((s, f) => s + f.dur, 0))
            };
        });
        const trasAcc = respuestas.filter((r) => r.trasAccion);
        const pctVistas = (lim) => (trasAcc.length ? r1(100 * trasAcc.filter((r) => r.latenciaMs !== null && r.latenciaMs <= lim).length / trasAcc.length) : null);
        const resumenRespuestas = {
            total: respuestas.length,
            trasAccion: trasAcc.length,
            latenciaMedianaMs: r0(mediana(trasAcc.map((r) => r.latenciaMs))),
            vistasEn1sPct: pctVistas(1000),
            vistasEn2sPct: pctVistas(2000),
            nuncaVistasPct: trasAcc.length ? r1(100 * trasAcc.filter((r) => r.latenciaMs === null).length / trasAcc.length) : null,
            distanciaMedianaPx: r0(mediana(trasAcc.map((r) => r.distanciaPx))),
            distanciaMedianaGrados: r1(mediana(trasAcc.map((r) => r.distanciaGrados)))
        };

        // 5. marcas de error (cap. 5: errores prominentes)
        const gMarca = geo.find((g) => g.marcas && g.marcas.length);
        let marcas = null;
        if (gMarca) {
            const t0 = gMarca.t;
            const conMarcas = geo.filter((g) => g.marcas && g.marcas.length);
            const enVista = fij.filter((f) => { const g = geometriaEn(geo, f.inicio + f.dur / 2); return g && g.marcas && g.marcas.length; });
            const sobre = enVista.filter((f) => f.enMarca);
            const primera = fij.find((f) => f.fin >= t0 && f.enMarca);
            marcas = {
                apareceMs: r0(t0),
                maxVisibles: Math.max.apply(null, conMarcas.map((g) => g.marcas.length)),
                latenciaMs: primera ? r0(Math.max(0, primera.inicio - t0)) : null,
                fijaciones: sobre.length,
                tiempoMs: r0(sobre.reduce((s, f) => s + f.dur, 0)),
                pctMientrasVisibles: enVista.length ? r1(100 * sobre.reduce((s, f) => s + f.dur, 0) / enVista.reduce((s, f) => s + f.dur, 0)) : null
            };
        }

        // 6. recorrido entre zonas
        const recorrido = [];
        fij.forEach((f) => {
            const u = recorrido[recorrido.length - 1];
            if (u && u.zona === f.zona) { u.ms += f.dur; u.fijaciones += 1; } else recorrido.push({ zona: f.zona, ms: f.dur, fijaciones: 1 });
        });
        const trans = {};
        for (let k = 1; k < recorrido.length; k += 1) { const key = `${recorrido[k - 1].zona}→${recorrido[k].zona}`; trans[key] = (trans[key] || 0) + 1; }
        const transiciones = Object.keys(trans).map((k) => ({ de: k.split('→')[0], a: k.split('→')[1], veces: trans[k] })).sort((a, b) => b.veces - a.veces);

        const zMeta = listaZonas.find((z) => z.id === 'meta');
        const zPanel = listaZonas.find((z) => z.id === 'panel');
        const zChat = listaZonas.find((z) => z.id === 'chat');

        return {
            formato: FORMATO,
            participante: sesion.participante || '',
            tarea: sesion.tarea || null,
            fecha: sesion.fecha || null,
            parametros: { dispersion: p.dispersion, duracionMin: p.duracionMin, huecoMax: p.huecoMax, margen, ventanaAccion: p.ventanaAccion },
            calidad,
            capitulo5: {
                respuestas: resumenRespuestas,
                marcas,
                meta: zMeta ? { vista: zMeta.fijaciones > 0, primeraFijacionMs: zMeta.primeraFijacionMs, pct: zMeta.pct, fiable: zMeta.fiable } : null,
                panelPct: zPanel ? zPanel.pct : null,
                chatPct: zChat ? zChat.pct : null
            },
            zonas: listaZonas,
            respuestas,
            recorrido: recorrido.map((s) => ({ zona: s.zona, ms: r0(s.ms), fijaciones: s.fijaciones })),
            transiciones: transiciones.slice(0, 12),
            fijaciones: fij.map((f) => ({ i: f.i, inicio: r0(f.inicio), dur: r0(f.dur), x: r0(f.x), y: r0(f.y), n: f.n, vista: f.vista, modo: f.modo, zona: f.zona, respuesta: f.respuesta, enMarca: f.enMarca }))
        };
    }

    // ---------- varias personas ----------
    /* Junta los análisis por tarea. Cada persona pesa lo mismo:
       se promedian sus valores, no las fijaciones sueltas. */
    function resumir(analisis, opciones) {
        const o = Object.assign({ exactitudMax: 200, incluirRaton: false }, opciones || {});
        const grupos = {};
        analisis.forEach((a) => {
            const id = (a.tarea && a.tarea.id) || 'libre';
            (grupos[id] = grupos[id] || { tarea: (a.tarea && a.tarea.nombre) || id, incluidas: [], excluidas: [] });
            const ex = a.calidad.exactitudPx;
            const camara = a.calidad.fuente === 'webgazer';
            const mala = camara ? ex === null || ex > o.exactitudMax : !o.incluirRaton;
            (mala ? grupos[id].excluidas : grupos[id].incluidas).push(a);
        });
        return Object.keys(grupos).map((id) => {
            const g = grupos[id]; const A = g.incluidas;
            const col = (f) => A.map(f);
            const zonaIds = ZONAS.map((z) => z.id).concat('fuera');
            const zonas = zonaIds.map((zid) => {
                const pcts = col((a) => { const z = a.zonas.find((x) => x.id === zid); return z ? z.pct : 0; });
                const vistas = col((a) => { const z = a.zonas.find((x) => x.id === zid); return z && z.fijaciones > 0 ? 1 : 0; });
                return { id: zid, nombre: NOMBRE_ZONA[zid], pctMedio: r1(media(pcts)), pctDesv: r1(desv(pcts)), personasQueLaMiraron: vistas.reduce((s, v) => s + v, 0) };
            }).filter((z) => z.pctMedio > 0 || z.personasQueLaMiraron > 0);
            const R = (k) => col((a) => a.capitulo5.respuestas[k]);
            return {
                tarea: g.tarea, id,
                personas: A.length,
                excluidas: g.excluidas.map((a) => ({ participante: a.participante, motivo: a.calidad.fuente !== 'webgazer' ? `fuente: ${a.calidad.fuente} (no es la mirada)` : a.calidad.exactitudPx === null ? 'sin validación' : `error medio ${a.calidad.exactitudPx} px > ${o.exactitudMax} px` })),
                calidad: {
                    exactitudMediaPx: r0(media(col((a) => a.calidad.exactitudPx))),
                    exactitudMediaGrados: r1(media(col((a) => a.calidad.exactitudGrados))),
                    frecuenciaMediaHz: r1(media(col((a) => a.calidad.frecuenciaHz))),
                    perdidaMediaPct: r1(media(col((a) => a.calidad.perdidaPct)))
                },
                respuestas: {
                    analizadas: R('trasAccion').reduce((s, v) => s + (v || 0), 0),
                    latenciaMedianaMs: r0(mediana(R('latenciaMedianaMs'))),
                    vistasEn2sPctMedio: r1(media(R('vistasEn2sPct'))),
                    nuncaVistasPctMedio: r1(media(R('nuncaVistasPct'))),
                    distanciaMedianaPx: r0(mediana(R('distanciaMedianaPx'))),
                    distanciaMedianaGrados: r1(mediana(R('distanciaMedianaGrados')))
                },
                marcas: {
                    personasConMarcas: A.filter((a) => a.capitulo5.marcas).length,
                    latenciaMedianaMs: r0(mediana(A.filter((a) => a.capitulo5.marcas).map((a) => a.capitulo5.marcas.latenciaMs))),
                    pctMientrasVisiblesMedio: r1(media(A.filter((a) => a.capitulo5.marcas).map((a) => a.capitulo5.marcas.pctMientrasVisibles)))
                },
                meta: { personasQueLaMiraron: A.filter((a) => a.capitulo5.meta && a.capitulo5.meta.vista).length },
                zonas
            };
        });
    }

    /* CSV de fijaciones para abrir en Excel u hojas de cálculo */
    function fijacionesCSV(an) {
        const cab = ['participante', 'tarea', 'n', 'inicio_ms', 'duracion_ms', 'x', 'y', 'muestras', 'vista', 'modo', 'zona', 'respuesta', 'en_marca'];
        const q = (v) => { const s = v === null || v === undefined ? '' : String(v); return /[",;\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s; };
        const filas = an.fijaciones.map((f) => [an.participante, an.tarea ? an.tarea.id : '', f.i, f.inicio, f.dur, f.x, f.y, f.n, f.vista, f.modo, f.zona, f.respuesta, f.enMarca ? 1 : 0].map(q).join(','));
        return [cab.join(',')].concat(filas).join('\n');
    }

    return { FORMATO, DEF, ZONAS, NOMBRE_ZONA, SEL_RESPUESTA, SEL_MARCAS, hash, grados, distRect, mediana, media, detectarFijaciones, geometriaEn, zonaDe, analizar, resumir, fijacionesCSV };
});
