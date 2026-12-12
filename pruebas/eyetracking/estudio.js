/* ============================================================
   Estudio de seguimiento ocular de Lingua IA
   1. Preparar  2. Posición de la cara  3. Calibración (9 puntos × 5 clics)
   4. Validación (9 puntos: exactitud y precisión)  5. Consigna
   6. Tarea: la app en un iframe del mismo origen; se graban la
      mirada (WebGazer), los clics y la geometría de las zonas.
   7. Resultados: análisis con ETAnalisis (analisis.js), mapa de
      calor, recorrido y descargas (JSON, CSV, PNG).
   ============================================================ */
(function () {
    'use strict';
    const A = window.ETAnalisis;
    const WG_VERSION = '3.5.3';
    const WG_BASE = `https://cdn.jsdelivr.net/npm/webgazer@${WG_VERSION}/dist`;
    const APP_URL = '../../index.html';
    const APP_KEY = 'lingua-ia:v6';
    const ULTIMA_KEY = 'lingua-ia-et:ultima';

    const TAREAS = [
        { id: 'producir', nombre: 'Producir un correo (0.2)', consigna: 'Pide ayuda al tutor para escribirle un correo a tu profesor pidiendo una prórroga. Sigue sus pasos hasta tener una primera versión.' },
        { id: 'revisar', nombre: 'Revisar un cuento (0.3)', consigna: 'Pídele al tutor que revise tu cuento (puedes usar el ejemplo “Revisa mi cuento: Once upon a time…”). Mira lo que marca y decide qué corregir.' },
        { id: 'comprender', nombre: 'Comprender un texto (0.1)', consigna: 'Pídele al tutor ayuda para entender las ideas principales de un artículo en inglés. Usa el artículo de ejemplo y marca las palabras que no conozcas.' },
        { id: 'libre', nombre: 'Uso libre', consigna: 'Usa Lingua IA como lo harías normalmente durante unos minutos.' }
    ];
    const NOMBRE_MODO = { inicio: 'Inicio', lessons: 'Comprender', writing: 'Producir', errors: 'Revisar' };

    const $ = (s) => document.querySelector(s);
    const esc = (s) => String(s === null || s === undefined ? '' : s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
    const fmt = (v, dec) => (v === null || v === undefined || !isFinite(v) ? '—' : Number(v).toLocaleString('es', { maximumFractionDigits: dec || 0, minimumFractionDigits: dec || 0 }));
    const seg = (ms) => (ms === null || ms === undefined ? '—' : `${fmt(ms / 1000, 1)} s`);
    const ahora = () => performance.now();
    const espera = (ms) => new Promise((r) => setTimeout(r, ms));

    /* ---------- estado ---------- */
    const E = {
        paso: 'inicio',
        fuente: 'webgazer',
        participante: 'P01',
        opc: {},
        wgListo: false,
        cara: 'cargando',
        ultimaCara: 0,
        validando: null,
        validacion: null,
        grabando: false,
        t0: 0, fecha: null,
        muestras: [], perdidas: 0, eventos: [], geometria: [], geoStr: '',
        ultimoEnvio: -1e9,
        raton: null,
        marco: null,
        tarea: TAREAS[0],
        sesion: null, analisis: null,
        filtro: 'todo', capa: 'calor',
        timers: []
    };

    /* ---------- pasos ---------- */
    const PASOS = ['inicio', 'posicion', 'calibracion', 'validacion', 'exactitud', 'consigna', 'grabando', 'resultados'];
    const TITULO = { inicio: 'Preparar', posicion: 'Posición de la cara', calibracion: 'Calibración', validacion: 'Comprobación', exactitud: 'Exactitud', consigna: 'Consigna', grabando: 'Tarea en curso', resultados: 'Resultados' };
    function ir(paso) {
        E.paso = paso;
        document.body.dataset.paso = paso;
        PASOS.forEach((p) => { const el = document.getElementById(`paso-${p}`); if (el) el.hidden = p !== paso; });
        $('#btn-termine').hidden = paso !== 'grabando';
        if (paso !== 'grabando' && paso !== 'calibracion' && paso !== 'validacion') $('#aviso-cara').hidden = true;
        document.body.classList.toggle('con-mapa', paso === 'resultados' && E.capa !== 'nada');
        $('#vivo').textContent = TITULO[paso] || '';
        if (paso === 'posicion') colocarVideo();
        const foco = { inicio: '#participante', consigna: '#tarea', exactitud: '[data-accion="ir-consigna"]' }[paso];
        if (foco) setTimeout(() => { const el = $(foco); if (el) el.focus(); }, 30);
    }

    /* ---------- utilidades ---------- */
    function cargarScript(src) {
        return new Promise((res, rej) => {
            const s = document.createElement('script');
            s.src = src; s.async = true; s.crossOrigin = 'anonymous';
            s.onload = res; s.onerror = () => rej(new Error(`No pude descargar ${src}`));
            document.head.appendChild(s);
        });
    }
    function descargar(nombre, contenido, tipo) {
        const blob = contenido instanceof Blob ? contenido : new Blob([contenido], { type: tipo });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a'); a.href = url; a.download = nombre;
        document.body.appendChild(a); a.click(); a.remove();
        setTimeout(() => URL.revokeObjectURL(url), 2000);
    }
    function nombreArchivo(ext) {
        const s = E.sesion || {};
        const part = String(s.participante || 'P').replace(/[^A-Za-z0-9_-]+/g, '-');
        const f = (s.fecha || new Date().toISOString()).slice(0, 16).replace(/[:T]/g, '-');
        return `et-${part}-${(s.tarea && s.tarea.id) || 'tarea'}-${f}.${ext}`;
    }
    function alerta(txt) { const el = $('#alerta-inicio'); el.textContent = txt; el.hidden = !txt; }
    const numero = (sel, def) => { const v = parseFloat(String($(sel).value).replace(',', '.')); return isFinite(v) ? v : def; };

    /* ============================================================
       1. PREPARAR
       ============================================================ */
    function leerOpciones() {
        E.participante = ($('#participante').value || '').trim() || 'P01';
        E.fuente = document.querySelector('input[name="fuente"]:checked').value;
        E.opc = {
            anchoCm: numero('#ancho-cm', null),
            distanciaCm: numero('#dist-cm', 60),
            dispersion: numero('#dispersion', A.DEF.dispersion),
            duracionMin: numero('#duracion', A.DEF.duracionMin),
            aprenderClics: $('#aprender-clics').checked,
            desdeCero: $('#desde-cero').checked,
            pantallaCompleta: $('#pantalla-completa').checked
        };
    }

    async function empezar(ev) {
        ev.preventDefault();
        alerta('');
        if (location.protocol === 'file:') {
            alerta('Abre esta página desde un servidor local: en la carpeta del proyecto ejecuta “python3 -m http.server 8000” y entra a http://localhost:8000/pruebas/eyetracking/');
            return;
        }
        leerOpciones();
        if (E.opc.pantallaCompleta && document.documentElement.requestFullscreen && !document.fullscreenElement) {
            try { await document.documentElement.requestFullscreen(); } catch (e) { /* el navegador puede negarlo */ }
        }
        if (E.fuente === 'raton') { E.validacion = null; prepararConsigna(); ir('consigna'); return; }

        const btn = $('#btn-empezar');
        btn.disabled = true; btn.textContent = 'Encendiendo…';
        try {
            await encenderCamara();
            ir('posicion');
            vigilarCara();
        } catch (e) {
            alerta(`No pude usar la cámara: ${e.message || e}. Revisa que el navegador tenga permiso y que ninguna otra app la esté usando.`);
        } finally {
            btn.disabled = false; btn.textContent = E.fuente === 'raton' ? 'Seguir' : 'Encender la cámara';
        }
    }

    /* ============================================================
       2. CÁMARA Y POSICIÓN
       ============================================================ */
    async function encenderCamara() {
        if (E.wgListo) { await window.webgazer.resume(); return; }
        if (!window.webgazer) await cargarScript(`${WG_BASE}/webgazer.js`);
        const wg = window.webgazer;
        wg.params.faceMeshSolutionPath = `${WG_BASE}/mediapipe/face_mesh`;
        wg.saveDataAcrossSessions(false);   // cada sesión se calibra de nuevo
        wg.applyKalmanFilter(true);
        wg.setRegression('ridge');
        wg.setGazeListener(alMirar);
        let fallo = null;
        await wg.begin(() => { fallo = new Error('el navegador no entregó el video'); });
        if (fallo) throw fallo;
        wg.showVideoPreview(true).showPredictionPoints(false);
        E.wgListo = true;
    }

    function colocarVideo() {
        const h = $('#hueco-video');
        if (h) document.body.style.setProperty('--video-top', `${Math.round(h.getBoundingClientRect().top)}px`);
    }

    /* El recuadro de WebGazer se pinta verde (ojos dentro), rojo (cara
       fuera del centro) o negro (no hay cara) en cada cuadro. */
    function leerCara() {
        const box = document.getElementById('webgazerFaceFeedbackBox');
        const b = box ? box.style.border || '' : '';
        if (b.indexOf('green') >= 0) return 'bien';
        if (b.indexOf('red') >= 0) return 'descentrada';
        if (b.indexOf('black') >= 0) return 'sin-cara';
        return 'cargando';
    }

    function vigilarCara() {
        clearInterval(E.timerCara);
        E.timerCara = setInterval(() => {
            if (E.fuente !== 'webgazer') return;
            E.cara = leerCara();
            if (E.cara === 'bien' || E.cara === 'descentrada') E.ultimaCara = ahora();
            if (E.paso === 'posicion') {
                const el = $('#estado-cara');
                const t = { bien: 'Te veo bien. Puedes calibrar.', descentrada: 'Te veo, pero acércate al centro del recuadro.', 'sin-cara': 'No veo tu cara. Ponte frente a la cámara, con luz de frente.', cargando: 'Cargando el modelo de la cara…' }[E.cara];
                el.textContent = t;
                el.className = `estado ${E.cara === 'bien' ? 'ok' : E.cara === 'cargando' ? '' : 'mal'}`;
                $('#btn-calibrar').disabled = E.cara !== 'bien' && E.cara !== 'descentrada';
            }
            if (E.paso === 'calibracion' || E.paso === 'validacion' || E.paso === 'grabando') {
                $('#aviso-cara').hidden = ahora() - E.ultimaCara < 1500;
            }
        }, 250);
    }

    /* ---------- cada estimación de la mirada ---------- */
    function alMirar(d) {
        if (E.validando) { if (d) E.validando.muestras.push([d.x, d.y]); return; }
        if (!E.grabando || E.fuente !== 'webgazer') return;
        if (!d || !isFinite(d.x) || !isFinite(d.y)) { E.perdidas += 1; return; }
        E.muestras.push([Math.round(ahora() - E.t0), Math.round(d.x), Math.round(d.y)]);
    }

    /* ============================================================
       3. CALIBRACIÓN: 9 puntos, 5 clics cada uno
       ============================================================ */
    const REJILLA_CAL = [[0.1, 0.1], [0.5, 0.1], [0.9, 0.1], [0.1, 0.5], [0.9, 0.5], [0.1, 0.9], [0.5, 0.9], [0.9, 0.9], [0.5, 0.5]];
    function calibrar() {
        if (E.fuente !== 'webgazer') return;
        if (E.validacion) { window.webgazer.clearData(); E.validacion = null; }
        window.webgazer.addMouseEventListeners();
        $('#instr-calibracion').hidden = false;
        $('#puntos').innerHTML = '';
        ir('calibracion');
        setTimeout(() => $('#instr-calibracion button').focus(), 30);
    }
    function empezarCalibracion() {
        $('#instr-calibracion').hidden = true;
        const cont = $('#puntos');
        cont.innerHTML = REJILLA_CAL.map((p, i) => `<button type="button" class="punto" data-punto="${i}" data-clics="0" style="left:${p[0] * 100}%;top:${p[1] * 100}%" ${i === 8 ? 'hidden' : ''} aria-label="Punto ${i + 1} de 9: míralo y haz clic 5 veces"></button>`).join('');
    }
    function clicPunto(btn, ev) {
        const n = Number(btn.dataset.clics) + 1;
        btn.dataset.clics = String(n);
        // con teclado el clic no trae posición: se entrena con el centro del punto
        if (ev.detail === 0) { const r = btn.getBoundingClientRect(); window.webgazer.recordScreenPosition(r.left + r.width / 2, r.top + r.height / 2, 'click'); }
        btn.style.setProperty('--lleno', String(0.12 + 0.17 * n));
        if (n >= 5) { btn.classList.add('listo'); btn.disabled = true; }
        const listos = document.querySelectorAll('.punto.listo').length;
        if (listos === 8) { const c = document.querySelector('[data-punto="8"]'); c.hidden = false; c.focus(); }
        if (listos === 9) setTimeout(validar, 400);
    }
    /* Los clics con teclado (detail 0) llegarían a WebGazer con posición 0,0: se frenan antes */
    window.addEventListener('click', (ev) => {
        const p = ev.target.closest && ev.target.closest('.punto');
        if (p && ev.detail === 0) { ev.stopPropagation(); clicPunto(p, ev); }
    }, true);

    /* ============================================================
       4. VALIDACIÓN: exactitud y precisión en 9 puntos
       ============================================================ */
    const REJILLA_VAL = [[0.15, 0.15], [0.5, 0.15], [0.85, 0.15], [0.85, 0.5], [0.5, 0.5], [0.15, 0.5], [0.15, 0.85], [0.5, 0.85], [0.85, 0.85]];
    function validar() {
        window.webgazer.removeMouseEventListeners();  // durante la comprobación el ratón no entrena
        $('#instr-validacion').hidden = false;
        $('#objetivo').hidden = true;
        ir('validacion');
        setTimeout(() => $('#instr-validacion button').focus(), 30);
    }
    async function empezarValidacion() {
        $('#instr-validacion').hidden = true;
        const obj = $('#objetivo'); obj.hidden = false;
        const vw = innerWidth; const vh = innerHeight;
        const puntos = [];
        for (const p of REJILLA_VAL) {
            const tx = Math.round(p[0] * vw); const ty = Math.round(p[1] * vh);
            obj.style.left = `${tx}px`; obj.style.top = `${ty}px`;
            await espera(800);                      // llegar con la mirada y asentarse
            E.validando = { muestras: [] };
            await espera(1000);                     // 1 s de datos
            const m = E.validando.muestras; E.validando = null;
            if (m.length < 3) { puntos.push({ x: tx, y: ty, n: m.length, mx: null, my: null, error: null, precision: null }); continue; }
            const mx = A.media(m.map((s) => s[0])); const my = A.media(m.map((s) => s[1]));
            const prec = Math.sqrt(A.media(m.map((s) => (s[0] - mx) ** 2 + (s[1] - my) ** 2)));
            puntos.push({ x: tx, y: ty, n: m.length, mx: Math.round(mx), my: Math.round(my), error: Math.round(Math.hypot(mx - tx, my - ty)), precision: Math.round(prec) });
        }
        obj.hidden = true;
        const ok = puntos.filter((p) => p.error !== null);
        E.validacion = {
            vw, vh, puntos,
            puntosConDatos: ok.length,
            exactitud: ok.length ? Math.round(A.media(ok.map((p) => p.error))) : null,
            exactitudMediana: ok.length ? Math.round(A.mediana(ok.map((p) => p.error))) : null,
            precision: ok.length ? Math.round(A.media(ok.map((p) => p.precision))) : null
        };
        mostrarExactitud();
    }

    function calificar(v) {
        if (!v || v.exactitud === null || v.puntosConDatos < 6) return { clase: 'malo', titulo: 'Sin datos suficientes', texto: 'No llegaron estimaciones en varios puntos. Revisa la luz y la posición y repite la calibración.' };
        if (v.exactitud <= 100) return { clase: 'bueno', titulo: 'Buena', texto: 'Sirve también para zonas medianas, como una respuesta del chat.' };
        if (v.exactitud <= 200) return { clase: 'aceptable', titulo: 'Aceptable', texto: 'Sirve para zonas grandes: chat, campo de mensaje y panel. Las zonas angostas saldrán como orientativas.' };
        return { clase: 'malo', titulo: 'Imprecisa', texto: 'El error es mayor que muchas zonas de la interfaz. Conviene repetir la calibración.' };
    }

    function mostrarExactitud() {
        const v = E.validacion; const c = calificar(v);
        const deg = A.grados(v.exactitud, pantalla());
        $('#veredicto').className = `veredicto ${c.clase}`;
        $('#veredicto').innerHTML = v.exactitud === null
            ? `<strong>${esc(c.titulo)}</strong><span>${esc(c.texto)}</span>`
            : `<strong>${esc(c.titulo)}: error medio ${fmt(v.exactitud)} px${deg !== null ? ` (${fmt(deg, 1)}°)` : ''}</strong>
            <span>Precisión ${fmt(v.precision)} px · ${v.puntosConDatos} de 9 puntos con datos. ${esc(c.texto)}</span>`;
        const svg = [`<svg viewBox="0 0 ${v.vw} ${v.vh}" role="img" aria-label="Puntos mostrados y mirada estimada">`];
        v.puntos.forEach((p) => {
            svg.push(`<circle cx="${p.x}" cy="${p.y}" r="${Math.max(10, v.vw / 90)}" fill="none" stroke="#1F2A3D" stroke-width="${v.vw / 400}"/>`);
            if (p.mx !== null) {
                const k = Math.max(8, v.vw / 120);
                svg.push(`<line x1="${p.x}" y1="${p.y}" x2="${p.mx}" y2="${p.my}" stroke="#A32B2B" stroke-width="${v.vw / 600}" stroke-dasharray="${v.vw / 200}"/>`);
                svg.push(`<path d="M${p.mx - k} ${p.my - k}L${p.mx + k} ${p.my + k}M${p.mx + k} ${p.my - k}L${p.mx - k} ${p.my + k}" stroke="#A32B2B" stroke-width="${v.vw / 300}"/>`);
            }
        });
        svg.push('</svg>');
        $('#mapa-val').innerHTML = svg.join('');
        ir('exactitud');
    }

    function pantalla() {
        return {
            vw: innerWidth, vh: innerHeight, screenW: screen.width, screenH: screen.height, dpr: devicePixelRatio || 1,
            anchoCm: E.opc.anchoCm || null, distanciaCm: E.opc.distanciaCm || null, pantallaCompleta: !!document.fullscreenElement
        };
    }

    /* ============================================================
       5. CONSIGNA
       ============================================================ */
    function prepararConsigna() {
        const sel = $('#tarea');
        if (!sel.options.length) sel.innerHTML = TAREAS.map((t) => `<option value="${t.id}">${esc(t.nombre)}</option>`).join('');
        sel.value = E.tarea.id;
        $('#texto-consigna').textContent = E.tarea.consigna;
        $('#rotulo-consigna').textContent = `${E.participante} · ${E.fuente === 'raton' ? 'ratón (sin cámara)' : 'cámara web'}`;
    }

    /* ============================================================
       6. GRABACIÓN
       ============================================================ */
    function crearMarco() {
        const cont = $('#marco'); cont.innerHTML = '';
        if (E.opc.desdeCero) { try { localStorage.removeItem(APP_KEY); } catch (e) { /* sin almacenamiento */ } }
        const f = document.createElement('iframe');
        f.title = 'Lingua IA'; f.src = APP_URL;
        cont.appendChild(f);
        return new Promise((res, rej) => {
            const t = setTimeout(() => rej(new Error('La app no terminó de cargar.')), 15000);
            f.addEventListener('load', () => { clearTimeout(t); res(f); }, { once: true });
        });
    }

    function evento(tipo, datos) {
        if (!E.grabando) return;
        E.eventos.push(Object.assign({ t: Math.round(ahora() - E.t0), tipo }, datos || {}));
    }

    function etiquetaDe(el) {
        if (!el) return null;
        if (el.matches('textarea, input')) return 'campo de mensaje';   // nunca lo que escribe
        return (el.getAttribute('aria-label') || el.textContent || '').replace(/\s+/g, ' ').trim().slice(0, 60) || el.tagName.toLowerCase();
    }

    /* Rectángulo visible de un elemento: recortado por la ventana y por
       los contenedores con desplazamiento (el chat). [x, y, ancho, alto] */
    function rectVisible(el, win, cache) {
        if (!el || el.hidden) return null;
        if (el.checkVisibility && !el.checkVisibility({ visibilityProperty: true, opacityProperty: true })) return null;
        const r = el.getBoundingClientRect();
        let x1 = r.left; let y1 = r.top; let x2 = r.right; let y2 = r.bottom;
        for (let a = el.parentElement; a && a.tagName !== 'BODY'; a = a.parentElement) {
            let clip = cache.get(a);
            if (clip === undefined) { const cs = win.getComputedStyle(a); clip = cs.overflowX !== 'visible' || cs.overflowY !== 'visible'; cache.set(a, clip); }
            if (clip) { const ar = a.getBoundingClientRect(); x1 = Math.max(x1, ar.left); y1 = Math.max(y1, ar.top); x2 = Math.min(x2, ar.right); y2 = Math.min(y2, ar.bottom); }
        }
        x1 = Math.max(0, x1); y1 = Math.max(0, y1); x2 = Math.min(win.innerWidth, x2); y2 = Math.min(win.innerHeight, y2);
        if (x2 - x1 < 2 || y2 - y1 < 2) return null;
        return [Math.round(x1), Math.round(y1), Math.round(x2 - x1), Math.round(y2 - y1)];
    }

    function capturarGeometria() {
        if (!E.grabando || !E.marco) return;
        const win = E.marco.contentWindow; const doc = E.marco.contentDocument;
        if (!win || !doc || !win.DemoState) return;
        const st = win.DemoState.get();
        const cache = new Map();
        const g = { vista: st.view, modo: st.mode, zonas: {}, respuestas: {}, marcas: [] };
        A.ZONAS.forEach((z) => { const r = rectVisible(doc.querySelector(z.sel), win, cache); if (r) g.zonas[z.id] = r; });
        const base = st.view === 'home' ? 'inicio' : st.mode; const vistas = {};
        doc.querySelectorAll(A.SEL_RESPUESTA).forEach((el) => {
            const lab = el.querySelector('.bubble-label'); const p = el.querySelector(':scope > p');
            const h = A.hash(`${lab ? lab.textContent : ''}|${p ? p.textContent.slice(0, 120) : ''}`);
            let k = `${base}:${h}`; vistas[k] = (vistas[k] || 0) + 1; if (vistas[k] > 1) k += `:${vistas[k]}`;
            const r = rectVisible(el, win, cache); if (r) g.respuestas[k] = r;
        });
        doc.querySelectorAll(A.SEL_MARCAS).forEach((el) => { const r = rectVisible(el, win, cache); if (r) g.marcas.push(r); });
        const s = JSON.stringify(g);
        if (s === E.geoStr) return;
        const ult = E.geometria[E.geometria.length - 1];
        if (!ult || ult.vista !== g.vista || ult.modo !== g.modo) evento('vista', { vista: g.vista, modo: g.modo });
        E.geoStr = s;
        E.geometria.push(Object.assign({ t: Math.round(ahora() - E.t0) }, g));
    }

    async function grabar() {
        E.tarea = TAREAS.find((t) => t.id === $('#tarea').value) || TAREAS[0];
        let f;
        try { f = await crearMarco(); } catch (e) { $('#texto-consigna').textContent = e.message; return; }
        const doc = f.contentDocument;
        if (!doc || !f.contentWindow.DemoState) { $('#texto-consigna').textContent = 'No puedo leer la app: abre esta página desde el servidor local (mismo origen).'; return; }
        E.marco = f;
        Object.assign(E, { muestras: [], perdidas: 0, eventos: [], geometria: [], geoStr: '', raton: null, ultimoEnvio: -1e9, sesion: null, analisis: null, filtro: 'todo' });
        E.fecha = new Date().toISOString();
        E.t0 = ahora();
        E.grabando = true;
        E.ultimaCara = ahora();
        evento('inicio', { vw: innerWidth, vh: innerHeight });

        doc.addEventListener('click', (ev) => {
            const t = ev.target.closest && ev.target.closest('button, a, [data-action], [role="button"], input, select, textarea, label');
            evento('clic', { x: Math.round(ev.clientX), y: Math.round(ev.clientY), etiqueta: etiquetaDe(t), accion: t && t.dataset ? t.dataset.action || null : null });
            if (E.fuente === 'webgazer' && E.opc.aprenderClics && ev.detail > 0) window.webgazer.recordScreenPosition(ev.clientX, ev.clientY, 'click');
        }, true);
        doc.addEventListener('keydown', (ev) => {
            if (ev.key === 'Enter' && !ev.shiftKey && ev.target && ev.target.id === 'chat-input' && ev.target.value.trim()) {
                evento('enviar', { largo: ev.target.value.length }); E.ultimoEnvio = ahora();
            }
        }, true);
        doc.addEventListener('submit', () => {
            if (ahora() - E.ultimoEnvio > 150) { const i = doc.getElementById('chat-input'); evento('enviar', { largo: i ? i.value.length : null }); E.ultimoEnvio = ahora(); }
        }, true);
        doc.addEventListener('scroll', () => requestAnimationFrame(capturarGeometria), true);
        if (E.fuente === 'raton') {
            doc.addEventListener('mousemove', (ev) => { E.raton = [ev.clientX, ev.clientY]; }, true);
            E.timers.push(setInterval(() => { if (E.grabando && E.raton) E.muestras.push([Math.round(ahora() - E.t0), Math.round(E.raton[0]), Math.round(E.raton[1])]); }, 33));
        } else {
            window.webgazer.showFaceOverlay(false);   // ahorra trabajo; el recuadro sigue avisando si se pierde la cara
            await window.webgazer.resume();
        }
        E.timers.push(setInterval(capturarGeometria, 100));
        capturarGeometria();
        ir('grabando');
        try { f.contentWindow.focus(); const i = doc.getElementById('chat-input'); if (i) i.focus(); } catch (e) { /* sin foco */ }
    }

    function terminar() {
        if (!E.grabando) return;
        capturarGeometria();
        evento('fin');
        E.grabando = false;
        E.timers.forEach(clearInterval); E.timers = [];
        const dur = Math.round(ahora() - E.t0);
        E.sesion = {
            formato: A.FORMATO,
            herramienta: 'Lingua IA · estudio de seguimiento ocular',
            participante: E.participante,
            tarea: { id: E.tarea.id, nombre: E.tarea.nombre, consigna: E.tarea.consigna },
            fecha: E.fecha,
            fuente: E.fuente,
            webgazer: E.fuente === 'webgazer' ? { version: WG_VERSION, regresion: 'ridge', kalman: true, aprenderClics: !!E.opc.aprenderClics } : null,
            navegador: navigator.userAgent,
            pantalla: pantalla(),
            parametros: { analisis: { dispersion: E.opc.dispersion, duracionMin: E.opc.duracionMin } },
            validacion: E.validacion,
            duracion: dur,
            perdidas: E.perdidas,
            muestras: E.muestras,
            eventos: E.eventos,
            geometria: E.geometria
        };
        try { localStorage.setItem(ULTIMA_KEY, JSON.stringify(E.sesion)); } catch (e) { /* muy grande o sin almacenamiento: queda la descarga */ }
        if (E.fuente === 'webgazer') window.webgazer.pause();
        E.capa = 'calor';
        analizarYMostrar();
    }

    /* ============================================================
       7. RESULTADOS
       ============================================================ */
    function analizarYMostrar(opciones) {
        try { E.analisis = A.analizar(E.sesion, opciones); } catch (e) { $('#res-cuerpo').innerHTML = `<p class="alerta">${esc(e.message)}</p>`; ir('resultados'); return; }
        pintarResultados();
        ir('resultados');
        setTimeout(dibujar, 50);
    }

    const claveVista = (f) => (f.vista === 'home' ? 'inicio' : f.modo);
    function fijacionesFiltradas() {
        const fx = E.analisis ? E.analisis.fijaciones : [];
        return E.filtro === 'todo' ? fx : fx.filter((f) => claveVista(f) === E.filtro);
    }

    function etiquetaEstado(clase, texto) { return `<span class="etiqueta ${clase}">${esc(texto)}</span>`; }

    function pintarResultados() {
        const an = E.analisis; const c = an.calidad; const c5 = an.capitulo5; const s = E.sesion;
        $('#res-rotulo').textContent = `${s.participante} · ${s.tarea.nombre}`;
        const vistasUsadas = Array.from(new Set(an.fijaciones.map(claveVista))).filter(Boolean);
        const R = c5.respuestas;
        const deg = (g) => (g === null || g === undefined ? '' : ` (${fmt(g, 1)}°)`);

        // indicadores del capítulo 5
        let iResp;
        if (!R.trasAccion) iResp = { e: etiquetaEstado('sin', 'Sin datos'), t: 'No apareció ninguna respuesta después de una acción de la persona.' };
        else {
            const vistas2 = Math.round(R.trasAccion * (R.vistasEn2sPct || 0) / 100);
            iResp = {
                e: (R.vistasEn2sPct || 0) >= 80 ? etiquetaEstado('bien', 'Cumple') : etiquetaEstado('revisar', 'Revisar'),
                t: `Vio ${vistas2} de ${R.trasAccion} respuestas en menos de 2 s (mediana ${seg(R.latenciaMedianaMs)}). Al aparecer, estaban a una mediana de ${fmt(R.distanciaMedianaPx)} px${deg(R.distanciaMedianaGrados)} de su mirada. ${R.nuncaVistasPct ? `${fmt(R.nuncaVistasPct)} % nunca las miró.` : ''}`
            };
        }
        const M = c5.marcas;
        const iMarcas = !M ? { e: etiquetaEstado('sin', 'Sin marcas'), t: 'En esta tarea no aparecieron marcas de error.' } : {
            e: M.latenciaMs !== null && M.latenciaMs <= 2000 ? etiquetaEstado('bien', 'Cumple') : etiquetaEstado('revisar', 'Revisar'),
            t: M.latenciaMs === null ? `Aparecieron hasta ${M.maxVisibles} marcas y no las miró.` : `Miró una marca ${seg(M.latenciaMs)} después de que aparecieran. Mientras estaban en pantalla, ${fmt(M.pctMientrasVisibles)} % de su tiempo fue sobre ellas.`
        };
        const Me = c5.meta;
        const iMeta = !Me ? { e: etiquetaEstado('sin', 'No visible'), t: 'La franja “Tu meta” no estuvo en pantalla.' } : {
            e: Me.vista ? etiquetaEstado('bien', 'La miró') : etiquetaEstado('revisar', 'No la miró'),
            t: `${Me.vista ? `Primera mirada a los ${seg(Me.primeraFijacionMs)}; ${fmt(Me.pct, 1)} % del tiempo.` : 'Ninguna fijación en la franja.'}${Me.fiable === false ? ' La franja es más angosta que el error de la calibración: tómalo como orientativo.' : ''}`
        };
        const iPanel = { e: etiquetaEstado('sin', 'Descriptivo'), t: `${fmt(c5.chatPct, 1)} % del tiempo en el chat y ${fmt(c5.panelPct, 1)} % en el panel de apoyo. Lo crítico debe estar en el chat, no solo en el panel.` };

        const zonas = an.zonas.slice().sort((a, b) => b.tiempoMs - a.tiempoMs);
        const maxPct = Math.max(1, ...zonas.map((z) => z.pct || 0));
        const resp = an.respuestas.filter((r) => r.trasAccion);

        $('#res-cuerpo').innerHTML = `
            ${c.fuente === 'raton' ? '<p class="aviso-fuente">Datos del ratón: sirven para probar la herramienta, no miden la mirada.</p>' : ''}
            <section aria-labelledby="h-vista">
                <h3 id="h-vista">Qué mostrar sobre la pantalla</h3>
                <div class="controles">
                    <div class="campo"><label for="filtro">Parte de la tarea</label>
                        <select id="filtro"><option value="todo">Toda la tarea</option>${vistasUsadas.map((v) => `<option value="${v}" ${E.filtro === v ? 'selected' : ''}>${esc(NOMBRE_MODO[v] || v)}</option>`).join('')}</select></div>
                    <div class="campo"><label for="capa">Capa</label>
                        <select id="capa"><option value="calor" ${E.capa === 'calor' ? 'selected' : ''}>Mapa de calor</option><option value="recorrido" ${E.capa === 'recorrido' ? 'selected' : ''}>Recorrido (fijaciones numeradas)</option><option value="nada" ${E.capa === 'nada' ? 'selected' : ''}>Nada</option></select></div>
                </div>
                <p class="nota">Se dibuja sobre la pantalla actual de la app. Al elegir una parte, la app vuelve a esa tarea, pero el chat pudo estar desplazado durante la grabación.</p>
            </section>

            <section aria-labelledby="h-calidad">
                <h3 id="h-calidad">Calidad de los datos</h3>
                <div class="cifras">
                    <div class="cifra"><b>${c.exactitudPx === null ? '—' : `${fmt(c.exactitudPx)} px`}</b><span>error medio${c.exactitudGrados !== null ? ` · ${fmt(c.exactitudGrados, 1)}°` : ''}</span></div>
                    <div class="cifra"><b>${c.precisionPx === null ? '—' : `${fmt(c.precisionPx)} px`}</b><span>precisión</span></div>
                    <div class="cifra"><b>${fmt(c.frecuenciaHz, 0)} Hz</b><span>muestras por segundo</span></div>
                    <div class="cifra"><b>${fmt(c.perdidaPct, 1)} %</b><span>sin cara detectada</span></div>
                    <div class="cifra"><b>${fmt(c.duracionS, 0)} s</b><span>duración</span></div>
                    <div class="cifra"><b>${fmt(c.fijaciones)}</b><span>fijaciones</span></div>
                </div>
                ${c.cambiosDeTamano ? `<p class="aviso-fuente">La ventana cambió de tamaño ${c.cambiosDeTamano} ${c.cambiosDeTamano === 1 ? 'vez' : 'veces'} después de calibrar: los datos posteriores son menos fiables.</p>` : ''}
                <p class="nota">Fijaciones: algoritmo I-DT, dispersión ≤ ${fmt(an.parametros.dispersion)} px y ≥ ${fmt(an.parametros.duracionMin)} ms. Respuestas y marcas cuentan como vistas si la fijación cae a ${fmt(an.parametros.margen)} px o menos.</p>
            </section>

            <section aria-labelledby="h-c5">
                <h3 id="h-c5">Capítulo 5: ¿lo importante aparece donde mira?</h3>
                <div class="indicador"><h4>Respuestas del tutor ${iResp.e}</h4><p>${esc(iResp.t)}</p><p class="nota">Criterio: 80 % o más vistas en 2 s.</p></div>
                <div class="indicador"><h4>Marcas de error ${iMarcas.e}</h4><p>${esc(iMarcas.t)}</p><p class="nota">Criterio: primera mirada en 2 s o menos.</p></div>
                <div class="indicador"><h4>Franja “Tu meta” ${iMeta.e}</h4><p>${esc(iMeta.t)}</p></div>
                <div class="indicador"><h4>Chat y panel ${iPanel.e}</h4><p>${esc(iPanel.t)}</p></div>
            </section>

            <section aria-labelledby="h-zonas">
                <h3 id="h-zonas">Tiempo por zona</h3>
                <table>
                    <thead><tr><th>Zona</th><th class="n">% tiempo</th><th class="n">Tiempo</th><th class="n">Fijac.</th><th class="n">1.ª vez</th></tr></thead>
                    <tbody>${zonas.map((z) => `<tr><td>${esc(z.nombre)}${z.fiable === false ? ' ≈' : ''}<div class="barra" style="width:${(100 * (z.pct || 0) / maxPct).toFixed(1)}%"></div></td><td class="n">${fmt(z.pct, 1)}</td><td class="n">${seg(z.tiempoMs)}</td><td class="n">${fmt(z.fijaciones)}</td><td class="n">${seg(z.primeraFijacionMs)}</td></tr>`).join('')}</tbody>
                </table>
                ${zonas.some((z) => z.fiable === false) ? '<p class="nota">≈ zona más angosta que el error medio: el dato es orientativo.</p>' : ''}
            </section>

            <section aria-labelledby="h-resp">
                <h3 id="h-resp">Respuestas una por una</h3>
                ${resp.length ? `<table>
                    <thead><tr><th>Aparece</th><th>Después de</th><th class="n">Distancia</th><th class="n">La miró a</th></tr></thead>
                    <tbody>${resp.slice(0, 40).map((r) => `<tr><td class="n">${seg(r.apareceMs)}</td><td>${esc(r.accion || '—')}</td><td class="n">${fmt(r.distanciaPx)} px</td><td class="n">${r.latenciaMs === null ? 'no la miró' : seg(r.latenciaMs)}</td></tr>`).join('')}</tbody>
                </table>` : '<p class="nota">Ninguna.</p>'}
                <p class="nota">Distancia: de donde miraba justo antes (300 ms) al borde de la respuesta; 0 = ya miraba ahí. ${an.respuestas.length - resp.length} respuestas aparecieron sin una acción previa (al cargar) y no se cuentan.</p>
            </section>

            <section aria-labelledby="h-rec">
                <h3 id="h-rec">Recorrido de la mirada</h3>
                <div class="recorrido">${an.recorrido.slice(0, 30).map((r, i) => `${i ? '<span aria-hidden="true">→</span>' : ''}<span class="z">${esc((A.NOMBRE_ZONA[r.zona] || r.zona).split(' (')[0])} ${fmt(r.ms / 1000, 1)} s</span>`).join('')}${an.recorrido.length > 30 ? ' …' : ''}</div>
                ${an.transiciones.length ? `<p class="nota">Saltos más frecuentes: ${an.transiciones.slice(0, 4).map((t) => `${esc(A.NOMBRE_ZONA[t.de] || t.de)} → ${esc(A.NOMBRE_ZONA[t.a] || t.a)} (${t.veces})`).join('; ')}.</p>` : ''}
            </section>

            <section aria-labelledby="h-par">
                <h3 id="h-par">Parámetros del análisis</h3>
                <div class="parametros">
                    <div class="campo"><label for="p-disp">Dispersión (px)</label><input id="p-disp" type="number" value="${an.parametros.dispersion}" min="30" max="400" step="5"></div>
                    <div class="campo"><label for="p-dur">Duración mín. (ms)</label><input id="p-dur" type="number" value="${an.parametros.duracionMin}" min="60" max="600" step="10"></div>
                    <div class="campo"><label for="p-mar">Margen (px)</label><input id="p-mar" type="number" value="${an.parametros.margen}" min="0" max="300" step="5"></div>
                </div>
                <div class="botones"><button type="button" class="btn chico" data-accion="recalcular">Recalcular</button></div>
            </section>

            <section aria-labelledby="h-desc">
                <h3 id="h-desc">Guardar</h3>
                <div class="botones">
                    <button type="button" class="btn chico primario" data-accion="bajar-json">Datos completos (JSON)</button>
                    <button type="button" class="btn chico" data-accion="bajar-csv">Fijaciones (CSV)</button>
                    <button type="button" class="btn chico" data-accion="bajar-png">Mapa de calor (PNG)</button>
                </div>
                <p class="nota">Junta los JSON de todas las personas en una carpeta y ejecuta <code>node pruebas/eyetracking/analizar.mjs carpeta</code> para el resumen del grupo.</p>
            </section>

            <section aria-labelledby="h-sig">
                <h3 id="h-sig">Siguiente</h3>
                <div class="botones">
                    <button type="button" class="btn chico" data-accion="otra-tarea">Grabar otra tarea</button>
                    ${s.fuente === 'webgazer' ? '<button type="button" class="btn chico" data-accion="recalibrar">Repetir la calibración</button>' : ''}
                    <button type="button" class="btn chico" data-accion="nueva-persona">Otra persona</button>
                </div>
            </section>`;
    }

    /* ---------- capas sobre la pantalla ---------- */
    let PALETA = null;
    function paleta() {
        if (PALETA) return PALETA;
        const c = document.createElement('canvas'); c.width = 256; c.height = 1;
        const x = c.getContext('2d'); const g = x.createLinearGradient(0, 0, 256, 0);
        g.addColorStop(0, '#1F5FBF'); g.addColorStop(0.4, '#00A36C'); g.addColorStop(0.7, '#F2C200'); g.addColorStop(1, '#D7301F');
        x.fillStyle = g; x.fillRect(0, 0, 256, 1);
        PALETA = x.getImageData(0, 0, 256, 1).data;
        return PALETA;
    }
    function pintarCalor(ctx, fx, w, h, radio) {
        if (!fx.length) return;
        const off = document.createElement('canvas'); off.width = w; off.height = h;
        const o = off.getContext('2d');
        const maxDur = Math.max(...fx.map((f) => f.dur));
        fx.forEach((f) => {
            const a = 0.08 + 0.32 * (f.dur / maxDur);
            const g = o.createRadialGradient(f.x, f.y, 0, f.x, f.y, radio);
            g.addColorStop(0, `rgba(0,0,0,${a})`); g.addColorStop(1, 'rgba(0,0,0,0)');
            o.fillStyle = g; o.fillRect(f.x - radio, f.y - radio, radio * 2, radio * 2);
        });
        const img = o.getImageData(0, 0, w, h); const d = img.data; const pal = paleta();
        let max = 0; for (let i = 3; i < d.length; i += 4) if (d[i] > max) max = d[i];
        if (!max) return;
        for (let i = 0; i < d.length; i += 4) {
            const a = d[i + 3]; if (!a) continue;
            const k = Math.min(255, Math.round(255 * a / max));
            d[i] = pal[k * 4]; d[i + 1] = pal[k * 4 + 1]; d[i + 2] = pal[k * 4 + 2]; d[i + 3] = Math.round(40 + 150 * (k / 255));
        }
        o.putImageData(img, 0, 0);
        ctx.drawImage(off, 0, 0, w, h);
    }
    function pintarRecorrido(ctx, fx) {
        if (!fx.length) return;
        ctx.lineWidth = 1.5; ctx.strokeStyle = 'rgba(31,42,61,0.55)';
        ctx.beginPath(); fx.forEach((f, i) => (i ? ctx.lineTo(f.x, f.y) : ctx.moveTo(f.x, f.y))); ctx.stroke();
        ctx.font = '600 11px Figtree, system-ui, sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
        fx.forEach((f, i) => {
            const r = Math.min(30, 7 + Math.sqrt(f.dur) / 2);
            ctx.beginPath(); ctx.arc(f.x, f.y, r, 0, Math.PI * 2);
            ctx.fillStyle = 'rgba(31,95,191,0.30)'; ctx.fill(); ctx.strokeStyle = '#1F5FBF'; ctx.stroke();
            if (fx.length <= 80) { ctx.fillStyle = '#141B2A'; ctx.fillText(String(i + 1), f.x, f.y); }
        });
    }
    function radioCalor() { return Math.max(35, Math.min(110, (E.analisis && E.analisis.parametros.margen) || 60)); }
    function dibujar() {
        const cv = $('#lienzo'); const dpr = devicePixelRatio || 1; const w = innerWidth; const h = innerHeight;
        cv.width = Math.round(w * dpr); cv.height = Math.round(h * dpr); cv.style.width = `${w}px`; cv.style.height = `${h}px`;
        const ctx = cv.getContext('2d'); ctx.setTransform(dpr, 0, 0, dpr, 0, 0); ctx.clearRect(0, 0, w, h);
        document.body.classList.toggle('con-mapa', E.paso === 'resultados' && E.capa !== 'nada');
        if (!E.analisis || E.capa === 'nada') return;
        const fx = fijacionesFiltradas();
        if (E.capa === 'calor') pintarCalor(ctx, fx, w, h, radioCalor()); else pintarRecorrido(ctx, fx);
    }
    function cambiarFiltro(v) {
        E.filtro = v;
        try {
            const S = E.marco && E.marco.contentWindow.DemoState;
            if (S && v !== 'todo') S.set(v === 'inicio' ? { view: 'home' } : { view: 'work', mode: v });
        } catch (e) { /* la app no responde: solo se redibuja */ }
        setTimeout(dibujar, 250);
    }

    /* PNG: esquema de las zonas (geometría registrada) + mapa de calor */
    function bajarPNG() {
        const an = E.analisis; const s = E.sesion; const fx = fijacionesFiltradas();
        const w = s.pantalla.vw; const h = s.pantalla.vh;
        const cv = document.createElement('canvas'); cv.width = w; cv.height = h + 44;
        const x = cv.getContext('2d');
        x.fillStyle = '#F5F6F8'; x.fillRect(0, 0, w, h + 44);
        const geos = s.geometria.filter((g) => E.filtro === 'todo' || (g.vista === 'home' ? 'inicio' : g.modo) === E.filtro);
        const g = geos[geos.length - 1];
        if (g) {
            x.font = '600 12px Figtree, system-ui, sans-serif'; x.textBaseline = 'top';
            A.ZONAS.slice().reverse().forEach((z) => {
                const r = g.zonas[z.id]; if (!r) return;
                x.fillStyle = '#FFFFFF'; x.fillRect(r[0], r[1], r[2], r[3]);
                x.strokeStyle = '#C5CDDB'; x.lineWidth = 1; x.strokeRect(r[0] + 0.5, r[1] + 0.5, r[2] - 1, r[3] - 1);
                x.fillStyle = '#5B6475'; x.fillText(z.nombre, r[0] + 8, r[1] + 6);
            });
            x.setLineDash([4, 4]); x.strokeStyle = '#8A94A6';
            Object.keys(g.respuestas).forEach((k) => { const r = g.respuestas[k]; x.strokeRect(r[0] + 0.5, r[1] + 0.5, r[2] - 1, r[3] - 1); });
            x.setLineDash([]);
            x.fillStyle = 'rgba(194,106,0,0.35)'; g.marcas.forEach((r) => x.fillRect(r[0], r[1], r[2], r[3]));
        }
        pintarCalor(x, fx, w, h, radioCalor());
        x.fillStyle = '#1B2433'; x.font = '600 14px Figtree, system-ui, sans-serif'; x.textBaseline = 'middle';
        const filtro = E.filtro === 'todo' ? 'toda la tarea' : NOMBRE_MODO[E.filtro];
        x.fillText(`Lingua IA · ${s.participante} · ${s.tarea.nombre} · ${filtro} · ${fx.length} fijaciones · error medio ${an.calidad.exactitudPx === null ? '—' : `${an.calidad.exactitudPx} px`}${s.fuente === 'raton' ? ' · RATÓN, NO MIRADA' : ''}`, 14, h + 22);
        cv.toBlob((b) => descargar(nombreArchivo('png'), b), 'image/png');
    }

    /* ============================================================
       ACCIONES
       ============================================================ */
    document.addEventListener('click', (ev) => {
        const p = ev.target.closest('.punto');
        if (p && !p.disabled && ev.detail > 0) { clicPunto(p, ev); return; }
        const b = ev.target.closest('[data-accion]');
        if (!b) return;
        switch (b.dataset.accion) {
            case 'volver-inicio': ir('inicio'); break;
            case 'calibrar': calibrar(); break;
            case 'empezar-calibracion': empezarCalibracion(); break;
            case 'empezar-validacion': empezarValidacion(); break;
            case 'ir-consigna': prepararConsigna(); ir('consigna'); break;
            case 'grabar': grabar(); break;
            case 'terminar': terminar(); break;
            case 'plegar': {
                const r = $('#paso-resultados'); const pl = r.classList.toggle('plegado');
                b.textContent = pl ? 'Ver' : 'Ocultar'; b.setAttribute('aria-expanded', String(!pl)); break;
            }
            case 'recalcular': analizarYMostrar({ dispersion: numero('#p-disp', A.DEF.dispersion), duracionMin: numero('#p-dur', A.DEF.duracionMin), margen: numero('#p-mar', 60) }); break;
            case 'bajar-json': descargar(nombreArchivo('json'), JSON.stringify(E.sesion), 'application/json'); break;
            case 'bajar-csv': descargar(nombreArchivo('csv'), A.fijacionesCSV(E.analisis), 'text/csv'); break;
            case 'bajar-png': bajarPNG(); break;
            case 'otra-tarea': prepararConsigna(); ir('consigna'); break;
            case 'recalibrar': calibrar(); break;
            case 'nueva-persona': E.validacion = null; if (E.wgListo) window.webgazer.clearData(); ir('inicio'); break;
            default: break;
        }
    });
    document.addEventListener('change', (ev) => {
        if (ev.target.id === 'filtro') cambiarFiltro(ev.target.value);
        if (ev.target.id === 'capa') { E.capa = ev.target.value; dibujar(); }
        if (ev.target.id === 'tarea') { E.tarea = TAREAS.find((t) => t.id === ev.target.value) || TAREAS[0]; $('#texto-consigna').textContent = E.tarea.consigna; }
        if (ev.target.name === 'fuente') $('#btn-empezar').textContent = ev.target.value === 'raton' ? 'Seguir' : 'Encender la cámara';
    });
    $('#form-inicio').addEventListener('submit', empezar);
    window.addEventListener('resize', () => {
        if (E.grabando) evento('tamano', { vw: innerWidth, vh: innerHeight });
        if (E.paso === 'posicion') colocarVideo();
        if (E.paso === 'resultados') dibujar();
    });
    document.addEventListener('visibilitychange', () => evento(document.hidden ? 'pestana-oculta' : 'pestana-visible'));

    // datos de la última grabación, por si se cerró la pestaña antes de descargar
    try {
        const u = localStorage.getItem(ULTIMA_KEY);
        if (u) {
            const p = document.createElement('p'); p.className = 'ayuda';
            p.innerHTML = '¿Se cerró la página antes de descargar? <button type="button" class="btn chico" data-accion="ver-ultima">Ver la última grabación</button>';
            $('#form-inicio .acciones').before(p);
            p.querySelector('button').addEventListener('click', () => { E.sesion = JSON.parse(u); E.capa = 'calor'; analizarYMostrar(); });
        }
    } catch (e) { /* sin almacenamiento */ }

    // para las pruebas automáticas
    window.ETEstudio = { estado: () => E, sesion: () => E.sesion, analisis: () => E.analisis, terminar };
    ir('inicio');
})();
