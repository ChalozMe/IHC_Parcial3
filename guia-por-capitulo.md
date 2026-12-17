# Guía de los capítulos 1 a 8, regla por regla, en Lingua IA

Este documento recorre **cada regla** de la "Guía general: qué hacer y qué no hacer" (Johnson, *Designing with the Mind in Mind*, capítulos 1 a 8, en `Causalidad__Cobertura_y_Bugs-7.md`). Es la referencia principal de la skill `revision-interfaz-ihc` (`references/johnson-checklist.md`). Para cada regla dice qué se hizo en la interfaz y con qué se comprobó.

**Cómo leerlo:**
- Las reglas **"Qué hacer"** se evalúan como pregunta: ¿se cumple?
- Las reglas **"Qué no hacer"** se evalúan como señal de alerta: ¿aparece?
- **Estado:**
  - **Cumple**;
  - **Parcial**: se cumple en parte;
  - **No cumple**;
  - **No aplica**: la interfaz no tiene ese elemento; se dice por qué.
- **Evidencia:**
  - *Medido*: sale de `pruebas/pruebas-interfaz.mjs`, ejecutado el 2026-11-26, con los resultados en `evidencia-pruebas/resultados.json`. Los códigos G-, H-, C-, P- y V- son los casos de [casos-de-prueba.md](casos-de-prueba.md).
  - *Código*: se ve en el archivo indicado.
  - *Inferido*: juicio experto, sin medición.

**Corregido durante esta revisión:** al recorrer las reglas una por una aparecieron dos fallas, que ya están corregidas:
- Las vistas de trabajo no tenían un título `h1` (cap. 3).
- Configuración mostraba "Main.dc.html", un nombre de archivo sin sentido para el usuario (cap. 6).

**Resumen:**

| Capítulo | Reglas | Cumple | Parcial | No cumple | No aplica |
|---|---|---|---|---|---|
| 1 Percepción sesgada | 10 | 8 | 2 | 0 | 0 |
| 2 Estructura (Gestalt) | 14 | 11 | 1 | 0 | 2 |
| 3 Estructura visual | 14 | 11 | 0 | 0 | 3 |
| 4 Color | 12 | 10 | 2 | 0 | 0 |
| 5 Visión periférica | 12 | 11 | 0 | 0 | 1 |
| 6 Lectura | 14 | 12 | 0 | 0 | 2 |
| 7 Atención y memoria | 14 | 12 | 0 | 0 | 2 |
| 8 Atención y acción | 12 | 12 | 0 | 0 | 0 |
| **Total** | **102** | **87** | **5** | **0** | **10** |

---

## Capítulo 1. Nuestra percepción está sesgada

**Idea del capítulo:** lo que la persona percibe depende de lo que espera y de su meta. La interfaz debe ser consistente y mostrar lo que sirve para la meta en cada momento.

### Qué hacer

| Regla | Qué se hizo en Lingua IA | Evidencia | Estado |
|---|---|---|---|
| Evitar la ambigüedad y probar que todos interpretan igual los elementos | Cada sugerencia tiene etiqueta escrita (Gramática, Vocabulario, Tono, Claridad y coherencia), además de su color. Cada mensaje del tutor dice de qué tarea es ("TUTOR IA · REVISAR"). **No se probó con usuarios** que todos lo interpreten igual | *Código* `js/review.js`; sin prueba con usuarios | **Parcial** |
| Si la ambigüedad es inevitable, resolverla con convenciones o priming | Ante un pedido ambiguo ("quiero mejorar mi inglés"), el tutor no adivina: pregunta qué hacer primero y explica cada tarea. Cuando supone el tipo de texto, lo dice ("Lo leo como cuento o relato") | *Medido* H-10, V-02 | Cumple |
| Consistencia: mismos controles en el mismo lugar, color y estilo | El campo de mensaje, el chat y la franja izquierda no cambian de sitio. Producir y Revisar usan la **misma** tarjeta de revisión (`js/review.js`): mismos botones Aplicar, Mantener y Deshacer, y mismo panel con Original, Con marcas y Con tus cambios | *Medido* H-01 (mismo campo y foco); *código* | Cumple |
| Entender las metas y que la información necesaria sea prominente en cada punto | Cada tarea muestra "Tu meta", su progreso y el siguiente paso. La meta cambia con el tipo de texto ("Producir un cuento en inglés, narrado en pasado…") | *Medido* H-02 | Cumple |
| Coincidir con los marcos mentales del usuario (ubicación estándar de botones) | Los modos se llaman como las tareas que el usuario tiene en mente: **Comprender, Producir y Revisar**. El chat funciona como los que ya usa: campo abajo, Enviar a la derecha, Enter para enviar | *Medido* G-02 | Cumple |

### Qué no hacer

| Señal de alerta | Qué hay en Lingua IA | Evidencia | Estado |
|---|---|---|---|
| Displays ambiguos o convenciones no universales sin explicar | Las marcas de subrayado se explican en una leyenda junto al texto. Las que son sugerencias, no errores, lo dicen ("sugerencia, no error") | *Código* `js/panels.js` (leyenda), `js/review.js` | Cumple |
| Cambiar de lugar, forma o color controles equivalentes | No ocurre: las tres tareas comparten la barra de etapas, la franja "Tu meta", el campo y el panel a la derecha | *Medido* G-02 | Cumple |
| Asumir que el usuario verá todo lo que está en pantalla | Lo importante va en el flujo del chat, justo debajo de lo que la persona acaba de escribir. El panel es apoyo, no el único lugar donde está la información | *Inferido* | Cumple |
| Repetir en exceso mensajes de error o confirmación (habituación) | El aviso "Estoy en modo …" aparece una vez por adaptación. No hay confirmaciones al aplicar o deshacer. "La IA puede equivocarse" es una línea fija, no un aviso que salta | *Código* `js/app.js` | Cumple |
| Información crítica en sucesión rápida (parpadeo atencional) | En **Comprender**, al terminar las ideas principales, aparecen seguidos 3 mensajes: la lista de ideas, el aviso de vocabulario y la primera palabra. No se pierde nada, porque quedan en el chat y en "Tu lectura", pero llegan juntos | *Código* `js/vocab.js` (`nextIdea`, `toVocab`) | **Parcial** |

**Mejora posible:** unir esos 3 mensajes en uno solo ("Tus ideas… Ahora el vocabulario: palabra 1 de 4…").

---

## Capítulo 2. Nuestra visión está optimizada para ver estructura (Gestalt)

**Idea del capítulo:** la vista agrupa sola por proximidad, similitud, continuidad, cierre, simetría, figura/fondo y destino común. Hay que usar esos principios a favor y evitar agrupaciones que no existen en la tarea.

### Qué hacer

| Regla | Qué se hizo en Lingua IA | Evidencia | Estado |
|---|---|---|---|
| Proximidad: agrupar lo relacionado y separar lo que no | Cada sugerencia es una tarjeta con su número, categoría, fragmento → sugerencia, pista y botones. Las tarjetas están separadas entre sí | *Código* `.wr-item` en `css/style.css` | Cumple |
| Similitud para distinguir grupos funcionales | Los mensajes del tutor (tarjeta clara, a la izquierda) se distinguen de los de la persona (fondo oscuro, a la derecha). Las palabras marcadas se ven distintas de las no marcadas. Las sugerencias aplicadas pasan a "✓ Aplicada" | *Código*; capturas `evidencia-pruebas/30-comprender-leer.png` | Cumple |
| Continuidad: rangos y formas alineadas | Las etapas están unidas por una línea continua: las hechas con ✓, la actual con un círculo y las pendientes en gris | *Código* `renderStagebar` en `js/app.js` | Cumple |
| Cierre: objetos completos a partir de vistas parciales | No hay pilas ni objetos parciales en la interfaz | — | No aplica |
| Simetría y simplicidad para datos complejos (tablas) | El análisis de una oración se muestra como una tabla de dos columnas, término y valor (Sujeto, Verbo principal, Tiempo verbal…) | *Medido* C-07; captura `33-comprender-gramatica.png` | Cumple |
| Figura/fondo; lo temporal como capa sobre el contenido | El párrafo que se trabaja y la oración analizada van en una tarjeta sobre el fondo del chat. En el celular, el panel de apoyo se abre como capa sobre el chat, sin reemplazarlo | *Código* `.voc-para`, `.sheet-overlay`; captura `40-comprender-390x844.png` | Cumple |
| Destino común en elementos animados | Al adaptarse a una tarea, las etapas, la meta, el panel y las pastillas aparecen juntos con la misma animación breve: se perciben como un solo grupo, el de la tarea | *Código* `.just-adapted` en `css/style.css` | Cumple |
| Revisar el diseño con los 7 principios para detectar agrupaciones no intencionadas | Se revisó con este documento y con las capturas a 4 tamaños | *Medido* (capturas `40-*`) | Cumple |

### Qué no hacer

| Señal de alerta | Qué hay en Lingua IA | Evidencia | Estado |
|---|---|---|---|
| Cajas o bordes innecesarios cuando basta el espacio | Las tarjetas de sugerencia tienen borde porque cada una es una decisión independiente, con sus botones. Pero también llevan borde las burbujas del chat, las tarjetas internas y el panel, y en una revisión con 6 sugerencias hay cajas dentro de cajas | *Captura* `21-revisar-marcas.png` | **Parcial** |
| Etiquetas lejos de su control o cerca de otro | Cada botón dice lo que hace ("Aplicar “went”") dentro de su tarjeta, junto al fragmento al que afecta | *Código* `js/review.js` | Cumple |
| Agrupaciones accidentales por similitud o alineación | Los chips de categoría ("Gramática: 4") tienen un estilo distinto del de los chips de acción. *Inferido* desde las capturas | *Inferido* | Cumple |
| Romper la continuidad de sliders o líneas sin razón | No hay sliders. La línea de etapas no se corta: en el celular solo se ocultan las etiquetas | — | No aplica |
| Elementos visuales que compiten entre sí | Al empezar solo hay un título, 3 ejemplos y el campo. Las herramientas avanzadas están ocultas tras "Más apoyo" | *Medido* G-01, G-07 | Cumple |
| Reemplazar el contenido principal por información emergente | Las respuestas se agregan al chat; no reemplazan lo anterior. La revisión anterior queda fija en el historial al revisar de nuevo | *Código* `review()` en `js/review.js` | Cumple |

**Mejora posible:** quitar el borde exterior de la burbuja que contiene las tarjetas de revisión y dejar solo el de cada tarjeta.

---

## Capítulo 3. Buscamos y usamos estructura visual

**Idea del capítulo:** la gente escanea en vez de leer. La información debe ser breve, estructurada y con jerarquía visible y semántica.

### Qué hacer

| Regla | Qué se hizo en Lingua IA | Evidencia | Estado |
|---|---|---|---|
| Información breve, estructurada y sin repetición | Cada tarjeta tiene el mismo orden: qué, cómo corregirlo, por qué y qué decides | *Código* `js/review.js` | Cumple |
| Listas en lugar de párrafos para lo que se escanea | Las características de cada tipo de texto, las expresiones, las ideas, el esquema y los criterios del resumen van en listas | *Medido* P-01, P-03, C-08 | Cumple |
| Jerarquía visual clara con secciones y títulos | El esquema se divide en Inicio, Nudo y Desenlace en negrita con sus ideas debajo. El panel tiene títulos por sección ("Ideas principales", "Tu resumen") | *Captura* `11-producir-esquema.png` | Cumple |
| Jerarquía informativa: encabezados reconocibles para lectores de pantalla | Hay un `h1` por vista: en el inicio "¿Qué necesitas hacer en inglés?" y, en cada tarea, un título oculto a la vista pero leído por lectores de pantalla ("0.1 Comprender un texto en inglés"). Los paneles usan `h3`. **Corregido en esta revisión:** antes las tareas no tenían `h1` | *Medido*: `h1` = 1 en las 20 combinaciones de vista y tamaño | Cumple |
| Etiquetas cerca de sus valores y en orden de lectura | En el análisis gramatical, cada término está a la izquierda de su valor. En "Tu meta": etiqueta, meta, progreso y siguiente paso, en ese orden | *Captura* `33-comprender-gramatica.png` | Cumple |
| Fragmentar datos largos (teléfonos, fechas) | La interfaz no muestra números largos. Los textos largos se dividen en párrafos, y uno de un solo bloque se parte en grupos de 3 oraciones para trabajar sus ideas | *Código* `paragraphsOf` en `js/reading.js` | No aplica (no hay números largos) |
| Permitir espacios o guiones al escribir números | "Cambiar el orden" acepta "1, 3, 2, 4", "1 3 2 4" u otras formas | *Medido* P-04 | Cumple |
| Controles específicos para el tipo de dato | Las palabras se marcan tocándolas, no escribiéndolas. El significado se elige con un chip. El tipo de texto se elige con 3 botones. Escribir sigue siendo posible | *Medido* C-02, P-01 | Cumple |

### Qué no hacer

| Señal de alerta | Qué hay en Lingua IA | Evidencia | Estado |
|---|---|---|---|
| Información escaneable como prosa densa | Las pistas son de 1 a 2 oraciones; lo demás va en listas o tablas | *Inferido* | Cumple |
| Información importante enterrada | La sugerencia ("“find” → found") va antes de la explicación, en su propia línea | *Código* `js/review.js` | Cumple |
| Jerarquía pobre en formularios, paneles o diálogos | El panel tiene título, subtítulo de progreso, vistas y contenido. El modal de Configuración tiene título y filas con nombre y descripción | *Captura* `22-revisar-registro.png` | Cumple |
| Etiquetas debajo de sus valores o pegadas a otro | No ocurre | *Inferido* | Cumple |
| Números largos sin separar | No hay | — | No aplica |
| Obligar a escribir en formatos que el sistema podría validar | El sistema valida lo que puede: avisa si un texto tiene menos de 20 palabras, si no está en inglés o si quedan corchetes sin reemplazar | *Medido* C-01, C-10, P-04 | No aplica (no hay formatos; sí hay validación) |

---

## Capítulo 4. Nuestra visión del color es limitada

**Idea del capítulo:** el color se ve distinto según la persona y la pantalla. Nunca debe ser la única señal.

### Qué hacer

| Regla | Qué se hizo en Lingua IA | Evidencia | Estado |
|---|---|---|---|
| Colores muy distintivos | Las 4 categorías usan colores separados en tono y luminosidad (ámbar, azul, magenta y verde azulado), derivados de la paleta Okabe-Ito | *Medido*: ΔE mínimo entre marcas, 40,8 con visión típica | Cumple |
| Diferenciar por saturación y brillo, no solo por tono | Las marcas siguen distinguiéndose con protanopia (ΔE ≥ 19,5), deuteranopia (≥ 20,1) y tritanopia (≥ 16,9) | *Medido* (simulación de Machado 2009, ΔE CIELAB) | Cumple |
| Diferencias evidentes: sin colores pálidos ni parches pequeños | Las **marcas** se distinguen bien. Los **fondos** de las categorías (rosado del tono, celeste del vocabulario…) se parecen mucho entre sí con daltonismo (ΔE de 2,8 a 3,2). No importa porque cada marca tiene además su forma de subrayado y su etiqueta, pero los fondos solos no bastarían | *Medido* `paleta.parMasCercano.fondos` | **Parcial** |
| Color redundante con forma, texto o iconos | Cada categoría tiene un estilo de subrayado distinto (ondulado, punteado, discontinuo, doble), una etiqueta escrita y un número. "Aplicada" va con ✓ y texto; los aciertos y errores de la práctica, con ✓ o ✗ y texto oculto para lectores de pantalla ("Correcto:", "Incorrecto:") | *Código* `legend()` en `js/panels.js`, `exHtml` en `js/errors.js` | Cumple |
| Verificar en escala de grises y con simuladores de daltonismo | Se tomaron capturas de Producir, Revisar y Comprender con 4 filtros: protanopia, deuteranopia, tritanopia y grises | *Medido* `evidencia-pruebas/50-*`, `51-*` y `52-*` | Cumple |
| Considerar condiciones externas: modo oscuro, luz, pantallas | Hay alto contraste (texto 15,6:1) y se probó a 4 tamaños. **No hay modo oscuro**, y Configuración ahora lo dice | *Medido*; *código* `js/app.js` | **Parcial** |

### Qué no hacer

| Señal de alerta | Qué hay en Lingua IA | Evidencia | Estado |
|---|---|---|---|
| Color como único medio para transmitir información | No ocurre; ver la redundancia de arriba | *Código* | Cumple |
| Colores opuestos fuertes juntos (rojo sobre verde, azul sobre amarillo) | No hay combinaciones así; los fondos son suaves y el texto, oscuro | *Inferido* desde las capturas | Cumple |
| Confiar en diferencias sutiles para distinguir estados | Los estados (pendiente, aplicada, mantienes tu versión) se dicen con texto, no solo con color | *Código* `js/review.js` | Cumple |
| Pares que el daltonismo confunde (azul/violeta, rojo oscuro/verde oscuro) | El par más cercano bajo tritanopia es Vocabulario–Claridad, con ΔE 16,9, que sigue siendo distinguible | *Medido* | Cumple |
| Rojos, azules o violetas oscuros sobre fondos oscuros | La interfaz es clara; no hay fondos oscuros con texto de color | *Código* | Cumple |
| Asumir que todos ven los colores igual | Por eso se simuló el daltonismo y se usó redundancia | *Medido* | Cumple |

---

## Capítulo 5. Nuestra visión periférica es pobre

**Idea del capítulo:** solo vemos con detalle donde miramos. Los mensajes importantes, sobre todo los errores, deben aparecer donde está la mirada.

### Qué hacer

| Regla | Qué se hizo en Lingua IA | Evidencia | Estado |
|---|---|---|---|
| Mensajes importantes cerca de donde mira el usuario | Cada respuesta aparece justo debajo del mensaje de la persona, y el chat se desplaza solo hasta ella. Al aplicar una sugerencia, el cambio se ve en la misma tarjeta | *Código* `Chat.scrollToBottom`; acción `-accept` en `js/app.js` | Cumple |
| Errores prominentes: símbolo, color, texto y cerca de lo que los provocó | La marca está sobre la palabra del texto, con número, subrayado y color. La tarjeta trae la etiqueta de la categoría. En la práctica, "Ahí no está el error" aparece bajo la palabra tocada | *Medido* V-02, V-10 | Cumple |
| Reservar el rojo para errores | El rojo solo se usa en mensajes de error del sistema y en los criterios no cumplidos (icono de alerta). Las marcas de gramática son ámbar, no rojas, para no castigar al aprendiz | *Código*: usos de `--red` en `css/style.css` | Cumple |
| Métodos convencionales: ubicación predecible, marca y símbolo | Las respuestas siempre en el mismo lugar (el chat); el estado de la tarea siempre en la franja "Tu meta" | *Inferido* | Cumple |
| "Artillería pesada" solo para lo crítico y esporádico | No se usa: no hay pop-ups, sonidos ni parpadeos para avisos | *Código* | Cumple |
| Movimiento breve para atraer la mirada si es imprescindible | Solo una animación breve (0,35 s) cuando la vista se adapta a una tarea, para que se note el cambio. Se puede desactivar con "Reducir movimiento" y respeta la preferencia del sistema | *Medido* G-04; *código* `.just-adapted` | Cumple |

### Qué no hacer

| Señal de alerta | Qué hay en Lingua IA | Evidencia | Estado |
|---|---|---|---|
| Información crítica solo en la periferia | El panel derecho repite lo importante (tu texto, tu registro), pero lo crítico siempre está también en el chat | *Inferido* | Cumple |
| Rojo para lo que no es error, o mezclado con otros rojos | No ocurre | *Código* | Cumple |
| Modales para errores menores o para confirmar acciones pedidas | No hay confirmaciones. Los únicos modales son Configuración y "Resumen de tus cambios", y los dos los abre la persona | *Código* `js/app.js` | Cumple |
| Sonido para señalar errores | No hay sonido | *Código* | Cumple |
| Abusar de parpadeos o movimientos | Una sola animación, al adaptarse | *Código* | Cumple |
| Asumir que se verá un mensaje lejos del foco | Ningún mensaje importante aparece solo en el panel o en un aviso flotante. La revisión "Copié tu cuento" aparece en el chat | *Código* `js/review.js` | No aplica (no hay mensajes fuera del foco) |

---

## Capítulo 6. Leer no es natural

**Idea del capítulo:** leer cuesta esfuerzo. El texto debe tener vocabulario común, letra legible, tamaño suficiente y buen contraste.

### Qué hacer

| Regla | Qué se hizo en Lingua IA | Evidencia | Estado |
|---|---|---|---|
| Vocabulario familiar; sin jerga en mensajes y etiquetas | Los mensajes están en español sencillo ("Tu historia ya pasó. ¿En qué tiempo va este verbo?"). Los términos gramaticales llevan su explicación ("Presente perfecto: he/ha + participio"). **Corregido en esta revisión:** "Main.dc.html" en Configuración y "riesgos WoZ" en el resumen | *Medido* G-07 (sin "WoZ" ni "mock" en pantalla) | Cumple |
| Tipografías legibles; sin mayúsculas sostenidas ni fuentes decorativas | Figtree, una sans serif legible. Las únicas mayúsculas son rótulos cortos ("TUTOR IA · COMPRENDER", "PRUEBA CON") | *Medido*: rótulos en mayúsculas de 2 a 4 palabras | Cumple |
| Tamaños de fuente suficientes | 0 textos menores a 12 px en las 20 combinaciones. El texto del chat tiene 14,5 px; los textos secundarios, 12 a 13 px (hasta 100 en una pantalla de revisión, en leyendas y notas) | *Medido* `menores12` = 0 | Cumple |
| Contraste alto (4,5:1 o más) | 0 textos bajo 4,5:1. Texto principal 15,6:1; texto gris 5,4:1; texto de las categorías sobre su fondo, de 5,3:1 a 7,1:1 | *Medido* | Cumple |
| Texto sobre fondos limpios | Fondos lisos claros, sin imágenes ni patrones | *Código* | Cumple |
| Eliminar repeticiones en listas y opciones | Los chips de "Cambiar a …" muestran solo las otras dos tareas. Las ideas repetidas se pueden quitar ("Quitar la última") | *Código* | Cumple |
| Captchas legibles con alternativa | No hay captchas | — | No aplica |

### Qué no hacer

| Señal de alerta | Qué hay en Lingua IA | Evidencia | Estado |
|---|---|---|---|
| Jerga o palabras raras en mensajes importantes | Ya no aparece (G-07). Los términos "subordinada" o "participio" se usan con su explicación porque son parte de lo que se aprende | *Medido* G-07 | Cumple |
| TODO EN MAYÚSCULAS en textos largos | Solo en rótulos cortos | *Medido* | Cumple |
| Fuentes diminutas | 0 textos menores a 12 px | *Medido* | Cumple |
| Texto sobre patrones o ruido | No hay | *Código* | Cumple |
| Bajo contraste | 0 casos | *Medido* | Cumple |
| Información importante enterrada en repeticiones | Cada pista de "Pasado en la narración" repite la misma regla en cada tarjeta. Es útil si la persona lee solo una, pero 6 iguales seguidas son monótonas. Igual se cumple porque lo importante (la sugerencia) va primero | *Captura* `22-revisar-registro.png` | Cumple |
| Captchas ilegibles | No hay | — | No aplica |

**Mejora posible:** cuando hay varias marcas de la misma regla, mostrar la explicación completa solo en la primera.

---

## Capítulo 7. Nuestra atención es limitada; nuestra memoria es imperfecta

**Idea del capítulo:** no hay que obligar a recordar. La interfaz debe mostrar el estado, lo hecho, lo que falta y el modo actual.

### Qué hacer

| Regla | Qué se hizo en Lingua IA | Evidencia | Estado |
|---|---|---|---|
| Ayudar a recordar: estado, lo hecho y lo que falta | Las etapas marcan lo hecho (✓), lo actual y lo que falta. "Tu meta" muestra el progreso ("Idea principal 1 de 2", "4 de 6 sugerencias revisadas") y el siguiente paso. Los paneles "Tu lectura", "Tu plan" y "Tu registro" guardan lo que la persona hizo | *Medido* C-03, P-03, V-05 | Cumple |
| Mostrar los términos de búsqueda junto a los resultados | Lo equivalente en esta interfaz: el prompt de la persona queda como primer mensaje, y cada significado se muestra junto a la oración donde aparece la palabra | *Medido* H-01, C-04 | Cumple |
| Interfaces de voz: instrucciones breves | No hay voz: la práctica oral está fuera del alcance | — | No aplica |
| Listas verbales de 4 o 5 elementos como máximo | Las opciones ofrecidas son pocas: 3 tipos de texto, 3 ejemplos, 3 tareas, 2 o 3 chips por respuesta | *Medido* G-01, H-10, P-01 | Cumple |
| Si hay modos, retroalimentación clara y continua del modo | El modo se ve en la pastilla activa (con `aria-current`), en el aviso "Estoy en modo …", en el rótulo de cada mensaje ("TUTOR IA · PRODUCIR") y en el título oculto para lectores de pantalla | *Medido* G-02 | Cumple |
| Navegación amplia y poco profunda; rutas si hay más de 2 niveles | Solo hay 2 niveles: tarea y etapa. La barra de etapas funciona como ruta | *Código* | Cumple |
| Evitar llamadas a la acción que compitan | El único botón principal aparece al final ("Copiar mi cuento"). Antes de eso, cada tarjeta tiene sus dos opciones y nada compite con la tarea | *Medido*: 0 botones principales visibles durante la revisión | Cumple |

### Qué no hacer

| Señal de alerta | Qué hay en Lingua IA | Evidencia | Estado |
|---|---|---|---|
| Exigir que recuerde el estado, sus acciones o sus datos | Todo queda guardado y visible, también al recargar | *Medido* H-14, C-09 | Cumple |
| Instrucciones largas en un solo bloque de voz | No hay voz | — | No aplica |
| Modos sin retroalimentación clara | No ocurre; ver arriba | *Medido* G-02 | Cumple |
| Ocultar los términos de búsqueda en los resultados | El prompt queda visible en el chat | *Medido* H-01 | Cumple |
| Varias llamadas a la acción importantes, o distraer tras fijar la meta | Una vez en la tarea, no se ofrecen otras salvo el aviso de cambio, que es discreto y aparece una sola vez | *Código* | Cumple |
| Jerarquías profundas y estrechas | No hay | *Código* | Cumple |
| Sobrecargar la memoria con listas largas | Una revisión puede tener 6 o más sugerencias, pero se deciden una por una en su tarjeta y "Te quedan N por decidir" lleva la cuenta | *Código* `js/review.js` | Cumple |

---

## Capítulo 8. Los límites de la atención moldean nuestro pensamiento y acción

**Idea del capítulo:** la persona piensa en su meta, no en la herramienta. Hay que apoyar el ciclo meta → ejecutar → evaluar con rutas claras y retroalimentación de progreso.

### Qué hacer

| Regla | Qué se hizo en Lingua IA | Evidencia | Estado |
|---|---|---|---|
| Que la interfaz pase a segundo plano | La persona solo escribe lo que necesita; no elige menús ni configura nada para empezar. Las herramientas avanzadas están ocultas | *Medido* H-01 a H-09 | Cumple |
| Cambios importantes muy visibles | La adaptación a una tarea se anima. Las sugerencias aplicadas se resaltan en el texto (`ins` verde). El cambio de etapa se ve en la barra | *Captura* `22-revisar-registro.png` | Cumple |
| Indicar lo hecho y lo que falta; permitir marcar o clasificar | Etapas, contadores y registro de errores con estado (pendiente, superado, "volvió a aparecer"). La persona marca palabras, ordena sus ideas y marca errores como superados | *Medido* V-13, V-14 | Cumple |
| Rastro de información claro y literal hacia la meta | Cada pedido lleva a su tarea: "ideas principales" → Comprender, "cuento" → Producir, un texto con errores → Revisar. La "Ayuda para este paso" da ejemplos de qué pedir | *Medido* H-02 a H-09, G-05 | Cumple |
| Rutas familiares y atajos para expertos | **La ruta guiada:** tipo, ideas, esquema, borrador. **Los atajos:** pegar el borrador directo, usar las pastillas, "Saltar este paso" | *Medido* P-08, C-10 | Cumple |
| Ciclo meta–ejecutar–evaluar | **Meta:** "Tu meta". **Ejecutar:** escribir, tocar o decidir. **Evaluar:** "Correcto", "Revisé tu resumen…", "Registré N errores…" y "Revisar de nuevo la versión final" | *Medido* C-08, V-05, V-06 | Cumple |

### Qué no hacer

| Señal de alerta | Qué hay en Lingua IA | Evidencia | Estado |
|---|---|---|---|
| Que el software llame la atención sobre sí mismo | No hay animaciones decorativas ni pantallas de bienvenida. "Demo mocking" y las referencias a papers no aparecen en la vista normal | *Medido* G-07 | Cumple |
| Confiar en que notará cambios sin destacarlos | Los cambios se destacan; ver arriba | *Código* | Cumple |
| Obligar a recordar qué hizo o dónde quedó | "Continuar …" en el inicio y guardado al recargar | *Medido* H-14 | Cumple |
| Etiquetas ambiguas ("OK" / "Cancelar") | Los botones dicen la acción: "Aplicar “went”", "Mantener", "Usar este esquema", "Revisar de nuevo la versión final" | *Código* | Cumple |
| Forzar rutas nuevas cuando hay prisa | Nada obliga a pasar por el plan: se puede pegar el texto y revisarlo directo | *Medido* P-08 | Cumple |
| Dejar sin retroalimentación o sin poder retroceder | Deshacer en cada sugerencia, "Cambiar a …", "Revisarlo como …" e "Inicio" | *Medido* V-03, V-04, H-11 | Cumple |

---

## Prueba rápida de meta (de la skill), por tarea

| Pregunta | Comprender | Producir | Revisar |
|---|---|---|---|
| 1. Meta en una frase | Entender un texto en inglés | Escribir un cuento (o correo) en inglés | Dejar mi texto correcto y aprender de mis errores |
| 2. Los 3 elementos que más llaman la atención, ¿llevan a la meta? | Texto tocable, "Tu meta", campo de mensaje: sí | Características, chips de siguiente paso, campo: sí | Texto con marcas, tarjetas de sugerencia, panel con el original: sí |
| 3. ¿Se ve cuánto falta y el siguiente paso? | Sí: "Idea principal 1 de 2 → Escribe la idea central" | Sí: "cuento · 4 ideas → Agrega ideas u organízalas" | Sí: "4 de 6 sugerencias revisadas → Decide qué aplicar" |
| 4. Al lograr la meta, ¿lo dice y ofrece la acción final? | Sí: "Terminaste la lectura", con el balance y "Leer otro texto" | Sí: "Decidiste todas. Tu versión final", con "Copiar mi cuento" | Sí: "Registré N errores…", con "Revisar de nuevo" y "Practicar mis errores" |

## Mejoras pendientes que salen de esta revisión
1. **Cap. 1:** unir en un solo mensaje los 3 que aparecen seguidos al pasar de las ideas al vocabulario.
2. **Cap. 1:** probar con 5 estudiantes que todos interpretan igual las marcas y los modos.
3. **Cap. 2:** quitar el borde exterior de la burbuja que contiene las tarjetas de revisión.
4. **Cap. 4:** agregar un modo oscuro y validar su paleta.
5. **Cap. 4:** si se quisiera usar el fondo como señal sola, separar más los fondos de categoría (hoy ΔE de 2,8 a 3,2 con daltonismo).
6. **Cap. 6:** mostrar la explicación completa solo en la primera marca de cada regla.
