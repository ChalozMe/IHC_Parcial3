# Revisión de Lingua IA con la skill revision-interfaz-ihc

**Meta del usuario:** un estudiante universitario de 18 a 30 años, con inglés B1–B2 y sin compañero de práctica, quiere resolver una necesidad concreta de inglés con su propio material:
- escribir un correo formal y dejarlo listo para enviar;
- dejar de repetir sus errores;
- entender las palabras de un texto que necesita leer.

**Principio de la interfaz:** acompañar a la persona en su búsqueda. Ella escribe su prompt, la IA genera una respuesta, y así sigue la conversación hasta cubrir la necesidad. En el inicio, la IA le dice a cuál de las 3 tareas ir.

**Qué se revisó:** la versión de **un solo chat que se adapta**, con la skill `revision-interfaz-ihc.skill`. La referencia principal es la guía de los capítulos 1 a 8 de `Causalidad__Cobertura_y_Bugs-7.md`. La "IA" es una simulación con reglas, sin modelo real:
- el enrutamiento por palabras clave de `js/intent.js` y `js/tasks.js`;
- las 24 reglas de `checker.js`;
- las 205 palabras del glosario;
- las 168 oraciones de práctica.

**Método:**
- **Simulación en navegador:** Chromium con Playwright y 48 casos de prueba, detallados en `casos-de-prueba.md`. Los casos de uso están en `casos-de-uso.md` (CU-0 a CU-2) y en `caso-de-uso-vocabulario.md` (CU-3).
- **Mediciones del DOM:** 5 vistas (inicio, inicio con pregunta de aclaración y las 3 tareas) a 4 tamaños: 1440×900, 1024×768, 720×450 (equivale a un zoom del 200 %) y 390×844.
- **Teclado:** recorrido con Tab y prueba del modal.
- **Paleta:** validada con simulación de protanopía, deuteranopía y tritanopía (Machado 2009) y la distancia ΔE en CIELAB.
- **Estimaciones:** KLM y Fitts.

Lo marcado *medido* sale de `evidencia-pruebas/resultados.json`; lo marcado *inferido* es juicio experto.

## Resumen

**La persona no elige ni cambia de pantalla: escribe lo que necesita y la interfaz se adapta en el mismo lugar.**
- La IA detecta la tarea y, sin pedir confirmación, el mismo chat hace aparecer:
  - las etapas;
  - la meta;
  - el panel de esa tarea.
- El campo de mensaje es el mismo y conserva el foco. El chat sigue con su prompt y la primera respuesta útil (H-01 a H-05, *medido*).
- Un aviso dice "Estoy en modo X" y ofrece "Cambiar a…" con el mismo prompt (H-07).
- Si el prompt no tiene sentido, lo dice sin cambiar la vista. Si es demasiado general, pregunta qué quiere hacer primero (H-06).
- Dentro de una tarea, una pregunta de otra adapta la vista sola. Solo si hay un ejercicio a medias, ofrece el cambio para no perderlo (H-08).

**Resultado:** 48 casos · **47 pasan** · **1 parcial** · **0 fallan** · 0 errores de consola (*medido*).

**Lo que cambió respecto de la revisión anterior** (28 pasan, 6 parciales, 3 fallan):
- **Redacción asistida trabaja con el correo de la persona.**
  - Planificar: destinatario, petición y datos.
  - Plantilla editable.
  - Revisión con 24 reglas y decisión en cada sugerencia: aplicar, mantener o deshacer.
  - Versión final para copiar.
  - "asdf" ya no recibe un consejo inventado.
- **"Progreso" muestra datos reales.**
- **La ayuda depende de la tarea.**
- **Se quitaron las herramientas simuladas de los papers y "Modo evaluación".**
- **El modal retiene y devuelve el foco.**
- **"Otra ronda" respeta las 5 oraciones.**

La accesibilidad básica sigue limpia en las 20 combinaciones de vista y tamaño (*medido*):
- 0 textos menores a 12 px y 0 con contraste por debajo de 4,5:1;
- 0 controles menores a 32 px y 0 sin nombre;
- un `h1` por pantalla y sin desplazamiento horizontal.

## Tabla de cumplimiento (guía, capítulos 1 a 8)

| Criterio | Estado | Evidencia |
|---|---|---|
| Cap. 1 · Consistencia de controles | Cumple | El campo de prompt y las respuestas con chips funcionan igual en el inicio y en las 3 tareas (*medido*, G-02, H-01) |
| Cap. 1 · Información que lleva a la meta | Cumple | Lo que la persona escribe es lo que se revisa o explica, también en Redacción (R-02, H-01 a H-05) |
| Cap. 1 · No repetir confirmaciones | Cumple | Ninguna confirmación para entrar a la tarea: la vista se adapta y avisa (H-01) |
| Cap. 2 · Proximidad y figura/fondo | Cumple | Cada sugerencia de tu correo va con su fragmento, su pista y sus botones (*inferido*, `12-redaccion-mi-correo.png`) |
| Cap. 3 · Jerarquía y encabezados | Cumple | Un `h1` en cada vista (*medido*). En el inicio, la pregunta y el campo de mensaje dominan; la estructura de la tarea aparece solo cuando se sabe cuál es |
| Cap. 4 · Color redundante con forma y texto | Cumple | Subrayado ondulado, punteado, doble y discontinuo, número de sugerencia y nombre de la categoría (`50-redaccion-grises.png`) |
| Cap. 4 · Colores muy distintivos | Parcial | Gramática es naranja y Tono es magenta, fuera de la lista de la guía. Los fondos pálidos quedan en ΔE 2,8 con deuteranopía (*medido*) |
| Cap. 5 · Errores junto al lugar donde se mira | Cumple | Las respuestas aparecen en el chat, debajo del prompt (*medido*) |
| Cap. 5 · Rojo solo para errores | Cumple | Las correcciones no usan rojo (*medido* en tokens) |
| Cap. 6 · Contraste y tamaño | Cumple | 0 textos por debajo de 4,5:1 y 0 menores a 12 px (*medido*) |
| Cap. 6 · Sin mayúsculas sostenidas | Parcial | "TUTOR IA" y "PRUEBA CON" en mayúsculas; son cortas (*medido*) |
| Cap. 6 · Sin jerga | Cumple | Sin "WoZ", "Modo evaluación" ni etiquetas de papers en la vista normal (G-04, G-06, G-07) |
| Cap. 7 · Estado, lo hecho y lo que falta | Cumple | "Tu meta" con progreso real en las 3 tareas; Progreso con datos reales (G-06) |
| Cap. 7 · Una llamada principal | Cumple | En el inicio, solo el campo de mensaje y 3 ejemplos (*medido*) |
| Cap. 7 · Sin llamadas que compitan | Cumple | La barra de etapas ya no tiene herramientas de los papers (G-07) |
| Cap. 8 · Ciclo meta–ejecutar–evaluar | Cumple | Prompt → respuesta → siguiente paso sugerido, hasta copiar el correo, superar el error o usar las palabras |
| Cap. 8 · Rótulos literales | Cumple | "Estoy en modo Redacción asistida", "Cambiar a Vocabulario en contexto", "Aplicar 'want you to give'", "Mantener" y "Ponme a prueba" |
| Cap. 8 · Retroceder y control | Cumple | "Cambiar a…" (H-07), Deshacer en cada sugerencia (R-09), "Inicio" y "Nuevo" |

### Prueba rápida de meta (cap. 8)

| Pantalla | ¿Lo que destaca lleva a la meta? | ¿Se ve cuánto falta? | ¿Al terminar dice que se logró y ofrece el paso final? |
|---|---|---|---|
| Inicio | Sí: escribir lo que necesitas | — | Sí: la vista se adapta y dice a qué modo pasó |
| Redacción | Sí, sobre tu correo | Sí: "N de M sugerencias revisadas" | Sí: versión final y "Copiar mi correo". No abre el programa de correo |
| Errores | Sí | Sí: "Oración N de 5 · N sin pista" | Sí: logro y "Marcar como superado" |
| Vocabulario | Sí | Sí: "Significado N de M" y "Oración N de M" | Sí: "Practicaste todas" y descargar el CSV |

## Cumplimiento de las tareas

| Subtarea | Estado | Qué hace la interfaz (caso) |
|---|---|---|
| Llegar a la tarea correcta | Cumple | La vista se adapta sola a la tarea del prompt, con aviso y "Cambiar a…"; ante la duda, pregunta (H-01 a H-10) |
| 1.1 Planificar | Cumple | Destinatario, petición y datos; plantilla editable en el campo de mensaje (R-01, H-01) |
| 1.2 Escribir el borrador | Cumple | Escribe o pega su correo en el chat (R-02) |
| 1.3.1 Leer el borrador completo | Cumple | Su correo con marcas numeradas, en el chat y en el panel "Tu correo" |
| 1.3.2 Dudas de vocabulario | Cumple | "¿Qué significa…?" adapta la vista a Vocabulario y responde con el glosario (H-05, H-08) |
| 1.3.3 Gramática y concordancia | Cumple | Pista y regla en cada sugerencia; aplicar, mantener o deshacer; lo aplicado pasa a Errores (R-09) |
| 1.4.1 Pegar el texto final | Cumple | "Copiar mi correo" con sus decisiones (R-09) |
| 1.4.2 Presionar envío | Fuera de la interfaz | Ocurre en el correo de la persona; falta "Abrir en mi correo" (R-08, parcial) |
| 2.1 a 2.4 Errores frecuentes | Cumple | Igual que antes, más preguntas libres ("¿cuándo uso since y for?") y oraciones propias que entran al banco (H-02, H-03, E-01 a E-14) |
| 3.1 a 3.4 Vocabulario | Cumple, salvo 3.4.2 | 3.4.2 queda parcial: el sentido lo confirma la persona. Se puede llegar desde el inicio con el texto ya pegado (H-04, V-01 a V-08) |

### Excepciones de la guía

| Excepción | Estado | Cómo la cubre |
|---|---|---|
| Errores de concordancia | Cumple | Revisión del correo propio y práctica (R-02, H-02) |
| Saludo formal difícil | Cumple | Plantilla con "Dear Professor…" y "¿Cómo empiezo un correo formal?" en la ayuda (R-01) |
| El traductor cambia el sentido | Cumple | El significado se elige mirando la oración original (V-03) |
| Definiciones ambiguas | Cumple | Varios sentidos para elegir (V-03) |
| Bloqueo mental | Cumple | Ejemplos de prompt en el inicio y en la ayuda; plantilla; pistas; "Saltar esta palabra" |
| Pérdida de notas | Cumple | Se conserva al recargar y se descarga en CSV (V-07) |
| Texto incoherente | Parcial | Solo la regla de oración larga y la palabra repetida |
| La plataforma falla | No evaluable | No se simuló un fallo de guardado (*inferido*) |
| Olvido de vocabulario técnico | Cumple | Cambridge, WordReference y significado propio (V-03) |

## Hallazgos (por severidad)

Los 3 hallazgos Alto y los 4 Medio de interacción de la revisión anterior quedaron resueltos. Los casos G-04 a G-07, R-01 a R-03, R-09 y E-13 pasan, y el teclado muestra `focoVuelveAlBoton: true` (*medido*).

### [Medio] El enrutamiento por reglas se equivoca con prompts que mezclan tareas
- **Dónde:** el inicio (`js/intent.js`).
- **Principio:** skill (distinguir lo real de lo simulado) y guía, cap. 8 (la persona controla).
- **Efecto en el usuario:** un prompt como "quiero escribir un correo usando palabras nuevas" puede llevar a una sola tarea. Está mitigado:
  - la IA dice qué entendió;
  - ofrece "Cambiar a…" con el mismo prompt;
  - si los puntajes empatan, pregunta.
- **Corrección:** ampliar las palabras clave con prompts reales de estudiantes, o cambiar el interior de `Intent.route()` por un modelo real que devuelva la misma forma.
- **Respaldo:** H-06 y H-07, *medido*; el caso mixto es *inferido*.

### [Medio] Fondos de categoría poco distinguibles con daltonismo
- **Dónde:** fondos suaves de Gramática, Vocabulario, Tono y Claridad.
- **Principio:** guía, cap. 4.
- **Efecto en el usuario:** con deuteranopía, Tono y Claridad quedan en ΔE 2,8. Se distinguen por el subrayado, el número y el nombre.
- **Corrección:** fondos más saturados, o la paleta que nombra la guía.
- **Respaldo:** cálculo de paleta, *medido*.

### [Bajo] Falta el último paso de enviar
- **Dónde:** final de Redacción.
- **Efecto en el usuario:** copia el correo, pero tiene que abrir su programa de correo por su cuenta.
- **Corrección:** un enlace `mailto:` con el cuerpo, y "Ya lo envié".
- **Respaldo:** R-08, *medido*.

### [Bajo] Etiquetas en mayúsculas sostenidas
- **Dónde:** "TUTOR IA" y "PRUEBA CON".
- **Corrección:** escribirlas con inicial mayúscula.
- **Respaldo:** *medido*.

### [Bajo] Tamaño de los objetivos frente a la ley de Fitts
- **Dónde:** chips de respuesta (32 px de alto).
- **Efecto en el usuario:** el ID del chip es 4,29, frente a 3,4 de Enviar (44 px). Cumple el mínimo, pero cuesta más en el celular.
- **Corrección:** chips de 40 a 44 px en pantallas táctiles.
- **Respaldo:** *medido*.

## Escalabilidad (*inferido*, con H-09 *medido*)
- **Cada tarea se registra a sí misma** con `window.Tasks.register({ id, name, pitch, understood, examples, keywords, detect, module })`.
- **Se generan desde ese registro:**
  - el enrutamiento;
  - los ejemplos del inicio;
  - la prueba H-09, que comprueba que cada ejemplo llega a su tarea.
- **Una tarea nueva** es un archivo con su `register(...)` y su `seed(texto)`, más un `<script>` y su modo en `data.js`. No se tocan `app.js`, `chat.js` ni `intent.js`.
- **Para pasar a IA real** solo se cambia el interior de `Intent.route()` y de los generadores de cada tarea; la interfaz y las pruebas siguen igual.
- **Límite:** con reglas, la precisión baja cuando las tareas se parecen. Con más de 6 a 8 tareas conviene agruparlas o usar un modelo.

## Accesibilidad y daltonismo (detalle)

### Mediciones del DOM (*medido*, 5 vistas × 4 tamaños)

| Medida | Resultado |
|---|---|
| Textos menores a 12 px | 0 en las 20 combinaciones |
| Textos de 12–13 px | Entre 12 y 70 por vista; legibles, pero conviene subir las notas pequeñas |
| Texto con contraste menor a 4,5:1 | 0 |
| Controles menores a 24 px (WCAG 2.5.8) y menores a 32 px (skill) | 0 y 0; las palabras tocables del texto se excluyen, porque van en línea con el texto |
| Controles sin nombre accesible | 0 |
| `h1` por pantalla | 1 |
| Desplazamiento horizontal, también a 720×450 (zoom 200 %) y 390 | No |
| Enlaces sin subrayar | 0 |
| Errores de consola en toda la ejecución | 0 |

### Teclado (*medido*)
- **Recorrido:** 38 paradas con Tab, todas con foco visible.
- **Orden en Redacción:** pastillas → Ayuda → Inicio, Nuevo, Chats → chips de la respuesta → campo de mensaje → Enviar → panel.
- **Inicio:** el foco empieza en el campo de mensaje. Enter envía y, al adaptarse la vista, el foco sigue en el mismo campo.
- **Modal:** Tab no sale de la ventana, Escape la cierra y el foco vuelve al botón que la abrió.
- **Vocabulario:** flechas y Enter para marcar palabras (V-02).

### Paleta (tokens de `css/style.css`, *medido*)

| Color | Contraste de la marca sobre blanco (≥ 3:1) | Contraste del texto sobre su fondo (≥ 4,5:1) |
|---|---|---|
| Gramática (#C26A00) | 3,92 | 7,10 |
| Vocabulario (#1F5FBF) | 6,09 | 5,27 |
| Tono (#A8508A) | 5,02 | 5,98 |
| Claridad (#00805C) | 4,95 | 6,74 |
| Error, rojo (#A32B2B) | 7,15 | — |
| Acción principal (#1F2A3D) | 14,41 (blanco sobre el botón) | — |

Texto principal sobre blanco: 15,59. Gris secundario (`--muted`) sobre blanco: 5,40.

**Simulación de daltonismo** (Machado 2009, severidad 1; ΔE CIELAB del par más cercano):

| Visión | Marcas (incluye rojo de error y acción) | Fondos de categoría |
|---|---|---|
| Normal | 40,8 (Gramática – Error) | 8,5 (Vocabulario – Tono) |
| Protanopía | 19,5 (Claridad – Error) | **3,0** (Vocabulario – Tono) |
| Deuteranopía | 20,1 (Tono – Claridad) | **2,8** (Tono – Claridad) |
| Tritanopía | 16,9 (Vocabulario – Claridad) | **3,2** (Gramática – Tono) |

**Lectura:** las marcas se separan bien en las tres simulaciones (ΔE de 15 o más). Los fondos pálidos no. Aun así, las categorías se distinguen por la forma del subrayado y por su nombre, como se ve en las capturas `50-redaccion-grises.png` y `50-redaccion-deuteranopia.png` (con tu propio correo). En Errores, ✓ y ✕ acompañan al color (`51-errores-*`), y en Vocabulario las palabras marcadas llevan subrayado grueso (`52-vocabulario-*`).


## KLM y Fitts (*medido* con los tiempos estándar de la skill)

| Tarea (usuario experto, sin errores) | Operadores | Tiempo |
|---|---|---|
| Llegar a la tarea desde el inicio con un prompt (unas 40 teclas) | M K×40 K | 12,8 s |
| Aplicar una sugerencia en mi correo | M P B | 2,7 s |
| Resolver una oración en Errores (tocar la palabra y corregir unas 6 teclas) | M P B H M K×6 K | 6,4 s |
| Marcar una palabra y elegir su significado | M P B H K×6 H M P B | 7,8 s |

**Escribir la necesidad es más lento que un clic en una tarjeta** (unos 2,7 s), pero al quitar la confirmación se ahorran 2,7 s respecto de la versión anterior. Además:
- lleva la necesidad ya escrita a la tarea, así que la persona no repite su texto;
- el texto pegado cuesta una sola acción (Ctrl+V);
- los ejemplos lo dejan en 2 clics;
- quien ya sabe a dónde va puede usar las pastillas de tarea o "Cambiar a…".

| Objetivo desde el campo de mensaje | D (px) | W (px) | ID = log₂(D/W + 1) |
|---|---|---|---|
| Enviar | 421 | 44 | 3,40 |
| Chip “Hacer el diagnóstico” | 592 | 32 | 4,29 |
| Pastilla “Vocabulario en contexto” | 807 | 42 | 4,34 |
| Ayuda para este paso | 1103 | 42 | 4,77 |

## Lo que ya funciona bien
- **La conversación la guía la persona.** Escribe su necesidad; la interfaz se adapta a lo que pide, dice en qué modo está y propone el siguiente paso; ella puede cambiarlo con un toque.
- **Las tres tareas trabajan con material propio:**
  - su correo;
  - sus oraciones;
  - su texto.
- **Ninguna respuesta es fija:** si la IA no entiende, lo dice.
- **Las tareas se conectan:**
  - lo aplicado en el correo pasa a Errores;
  - una pregunta de otra tarea se lleva allá con el texto;
  - un error superado vuelve si reaparece.
- **Accesibilidad básica sin fallos** en los 4 tamaños, con el foco del modal resuelto.

## Siguientes pasos sugeridos
1. **Probar el enrutamiento con prompts reales de 5 estudiantes**, anotando a qué modo se adaptó la vista y si usaron "Cambiar a…". Con eso se ajustan las palabras clave de `js/tasks.js`.
2. **Abrir en el programa de correo** (`mailto:`) y "Ya lo envié" al final de Redacción.
3. **Ajustes visuales:**
   - fondos de categoría más distintos;
   - etiquetas sin mayúsculas sostenidas;
   - chips de 40 px en el celular.
4. **Prueba con usuarios** usando `casos-de-prueba.md` y `caso-de-uso-vocabulario.md` como guion. Lo de aquí es evaluación experta.
