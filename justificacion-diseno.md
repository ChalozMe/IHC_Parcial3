# Justificación del diseño de Lingua IA

**Referencias:**
- **Tareas:** `Causalidad__Cobertura_y_Bugs__Copy_.md`, el informe de análisis de tareas. Define al usuario, la Tarea 0 (con 0.1 Comprender, 0.2 Producir y 0.3 Revisar) y sus planes.
- **Guías:** la "Guía general: qué hacer y qué no hacer" de los capítulos 1 a 8 de Johnson, *Designing with the Mind in Mind*, que está en `Causalidad__Cobertura_y_Bugs-7.md`. El informe nuevo no trae guías de diseño, así que se mantiene esa.

**Detalle regla por regla:** las 102 reglas de los capítulos 1 a 8, con lo que hizo la interfaz y su evidencia, están en [guia-por-capitulo.md](guia-por-capitulo.md).

**Revisión hecha con:** la skill `revision-interfaz-ihc`, con todas sus referencias:
- la guía de Johnson;
- Gestalt y las heurísticas de Nielsen;
- leyes cognitivas y accesibilidad WCAG;
- confianza en IA e investigación sobre IA e idiomas;
- métodos de evaluación.

**Meta del usuario:** un estudiante de educación superior de 18 a 30 años, con inglés B1–B2, quiere:
- comprender textos en inglés;
- producir los suyos;
- revisarlos hasta dejarlos correctos, aprendiendo de sus propios errores.

**Cómo leer este documento:**
- *Medido*: sale de las pruebas automáticas (`pruebas/pruebas-interfaz.mjs`, ejecutadas el 2026-11-26 en Chromium, resultados en `evidencia-pruebas/resultados.json`).
- *Inferido*: juicio experto.

**Versión revisada:** la interfaz adaptada a las tareas nuevas. La versión anterior (Redacción asistida, Errores frecuentes y Vocabulario en contexto) cubría 11 de las 23 subtareas; la sección 7 resume qué se cambió.

---

## 1. Análisis del usuario y qué exige a la interfaz

| Característica (informe, §1.2) | Qué exige a la interfaz | Cómo responde Lingua IA | Guía |
|---|---|---|---|
| Nivel B1–B2; gramática básica e intermedia | Explicaciones claras, con ejemplo, en español | Cada marca trae una pista con la regla; el análisis de una oración da el tiempo verbal con su equivalente en español | Cap. 6 (vocabulario familiar) |
| Dificultades con vocabulario, conectores, tiempos verbales y oraciones complejas | Ayuda en esos cuatro puntos, dentro de su propio texto | **Vocabulario:** glosario en contexto. **Conectores:** con su función en el análisis y como recursos al producir. **Tiempos verbales:** pasado de la narración en el cuento. **Oraciones complejas:** análisis de una oración | — |
| Inseguridad al redactar | No reescribir el texto por él; acompañarlo antes de escribir | Plan, lluvia de ideas y esquema antes del borrador; Aplicar, Mantener o Deshacer en cada sugerencia | Cap. 8; Amershi G17 |
| Dificultad para identificar sus errores | Señalar el error en su propio texto y registrarlo | Marcas numeradas y registro de errores con oración original y corregida | Cap. 5 (cerca del foco); cap. 7 |
| Depende del traductor | Significado según la oración, no la palabra suelta | Elige el sentido que encaja en la oración original | — |
| Usa herramientas de IA | Interacción familiar | Chat con el campo abajo y Enter para enviar | Ley de Jakob |
| Sesiones individuales | Retomar sin recordar dónde quedó | Guardado automático y "Continuar …" en el inicio | Cap. 7 |
| Necesita retroalimentación progresiva | Ver el avance y el siguiente paso | Etapas de cada tarea y franja "Tu meta" con progreso y siguiente acción | Cap. 7 y 8 |

---

## 2. Análisis jerárquico de tareas (resumen)

**Tarea 0: Mejorar la producción de textos en inglés.** Plan general: 0.1 → 0.2 → 0.3.

| Subtarea | Segundo nivel | Aprendizaje |
|---|---|---|
| 0.1 Comprender | 0.1.1 Seleccionar · 0.1.2 Primera lectura · 0.1.3 Ideas principales · 0.1.4 Vocabulario desconocido · 0.1.5 Consultar significado · 0.1.6 Estructuras gramaticales · 0.1.7 Comprobar la comprensión | Significado en contexto, conectores, tiempos verbales |
| 0.2 Producir | 0.2.1 Definir (correo, cuento u otro) · 0.2.2 Preparar contenido · 0.2.3 Recursos lingüísticos · 0.2.4 Organizar · 0.2.5 Borrador · 0.2.6 Revisar contenido · 0.2.7 Retroalimentación · 0.2.8 Versión final | Vocabulario temático, fórmulas según el tipo, conectores |
| 0.3 Revisar | 0.3.1 Preparar · 0.3.2 Vocabulario · 0.3.3 Gramática · 0.3.4 Coherencia · 0.3.5 Explicaciones · 0.3.6 Aplicar · 0.3.7 Registrar errores · 0.3.8 Comprobar | Errores propios, reglas, registro, conectores |

**La interfaz sigue el análisis al pie de la letra:**
- Las tres pastillas superiores son las tres subtareas, en el orden del plan: **Comprender · Producir · Revisar**.
- Las etapas de cada modo son su segundo nivel.

| Modo | Etapas visibles | Subtareas que agrupa |
|---|---|---|
| Comprender | Leer · Ideas principales · Vocabulario · Gramática · Comprobar | 0.1.1–0.1.2 · 0.1.3 · 0.1.4–0.1.5 · 0.1.6 · 0.1.7 |
| Producir | Definir · Preparar · Organizar · Redactar · Versión final | 0.2.1 · 0.2.2–0.2.3 · 0.2.4 · 0.2.5–0.2.7 · 0.2.8 |
| Revisar | Preparar · Identificar · Explicar y aplicar · Registrar · Comprobar | 0.3.1 · 0.3.2–0.3.4 · 0.3.5–0.3.6 · 0.3.7 · 0.3.8 |

---

## 3. Principio de diseño: un solo chat que se adapta

**Cómo funciona:**
1. La persona escribe lo que necesita con sus palabras, o pega su texto.
2. El tutor detecta la tarea con reglas (`js/intent.js` y el registro `js/tasks.js`).
3. Sin cambiar de pantalla ni pedir confirmación, aparecen las etapas, la meta y el panel de esa tarea.
4. El campo de mensaje es el mismo y conserva el foco (*medido*, H-01).

**Cómo decide entre tareas cuando la persona pega un texto:**
- Si el texto tiene errores, lo trata como suyo: **Revisar**.
- Si no tiene errores, lo trata como lectura: **Comprender**.
- Si se equivoca, el aviso "Estoy en modo … ¿Buscabas otra cosa?" permite cambiar con un toque.

| Decisión | Guía | Por qué |
|---|---|---|
| Campo de mensaje y chat siempre en el mismo lugar | Cap. 1: consistencia | Los controles equivalentes no cambian de sitio |
| Al empezar, una sola acción: escribir | Cap. 7: no competir por la atención | Sin tarjetas que compitan; Hick: solo 3 ejemplos |
| Nombres de modo = nombres de las tareas del informe | Cap. 1: marcos mentales; cap. 6: vocabulario del usuario | La persona piensa en "comprender, escribir, revisar", no en las funciones de la aplicación |
| "Estoy en modo X" y "Cambiar a …" | Cap. 7: modo visible; cap. 8: poder retroceder | Si la IA se equivoca, la persona no queda atrapada |
| Ante la duda, preguntar | Cap. 1: evitar la ambigüedad; Nielsen 5 | Ante "asdf" o un pedido muy general, no inventa |
| "Lo leo como cuento" y "Revisarlo como…" | Amershi G1, G2 y G17 (Confirmada) | La IA dice qué supuso y deja corregirlo |
| "La IA puede equivocarse" bajo el campo | Amershi G2 | Expectativa realista: el usuario tolera poco las respuestas inventadas |

---

## 4. Cómo se realiza cada tarea en la interfaz

### 4.1 Tarea 0.1: Comprender un texto

| Paso | Subtarea | La persona hace | La interfaz responde | Guía aplicada |
|---|---|---|---|---|
| 1 | 0.1.1 Seleccionar · 0.1.2 Primera lectura | Pega su texto (o usa uno de ejemplo) | "Lo leo como texto expositivo: 2 párrafos, 70 palabras, unos 1 min. Intención probable del autor: informar…", con una dificultad estimada que se presenta como estimación | Cap. 7 (estado del sistema); Amershi G2 (decir qué tan bien lo hace) |
| 2 | 0.1.4 Vocabulario desconocido | Toca las palabras que no conoce mientras lee | Subrayado y fondo, contador en "Tu meta"; avisa si una palabra no está en el texto | Cap. 4 (no solo color); cap. 7 (no exigir memoria) |
| 3 | 0.1.3 Ideas principales | Escribe la idea central de cada párrafo, en español o en inglés | Muestra el párrafo y, con "Pista", marca la oración principal. Compara la idea con las palabras clave y la oración principal, y guarda la lista ordenada | Cap. 2 (figura/fondo: el párrafo en su tarjeta); cap. 3 (lista ordenada) |
| 4 | 0.1.5 Consultar el significado | Elige o escribe el significado de cada palabra | Cita la oración original y da los sentidos del glosario o enlaces a diccionarios; registra palabra, significado y oración | Cap. 5 (la ayuda junto a la palabra); cap. 7 |
| 5 | 0.1.6 Estructuras gramaticales | Toca una oración que le cueste o pide "Explícame esta oración: …" | Muestra sujeto, verbo principal, tiempo verbal (con su equivalente en español), objeto, conectores (con su función), preposiciones, subordinadas y una comparación con el español. Advierte que es un análisis por reglas | Cap. 3 (lista de términos y valores); cap. 6 (lenguaje del usuario); Amershi G2 |
| 6 | 0.1.7 Comprobar la comprensión | Explica el tema, completa 2 datos del texto y escribe un resumen | Compara con las palabras clave. Si un dato está mal, muestra la respuesta y el fragmento que debe releer. Revisa el resumen con criterios visibles y aclara que no juzga si es fiel al texto | Cap. 8 (ciclo meta–ejecutar–evaluar); Liu y Yu (2022): no presentar todo con la misma certeza |

**Panel "Tu lectura":** reúne el tipo de texto, las ideas principales, las oraciones analizadas, la explicación del tema, los datos y el resumen. Se justifica con el cap. 7: mostrar lo hecho y lo que falta.

### 4.2 Tarea 0.2: Producir un texto

| Paso | Subtarea | La persona hace | La interfaz responde | Guía aplicada |
|---|---|---|---|---|
| 1 | 0.2.1 Definir | Elige o escribe el tipo: correo formal, cuento u otro | Lista las características de ese tipo. **Cuento:** propósito, personajes, escenario, conflicto, pasado y extensión. **Correo:** destinatario, propósito, datos y formalidad | Cap. 3 (lista numerada); cap. 1 (información para la meta) |
| 2 | 0.2.1.8 Modelos | "Ver un modelo" | Un texto modelo y en qué fijarse | Cap. 1 (convenciones conocidas) |
| 3 | 0.2.2 Preparar · 0.2.3 Recursos | Escribe sus ideas, una por línea, en español o en inglés | Muestra las expresiones de ese tipo de texto (Once upon a time, Suddenly; pasados irregulares). Anota las ideas y avisa qué le falta: "Para un cuento te falta pensar en: el problema" | Cap. 7 (registro del avance); Writor, preprint (apoyar el pensamiento antes que el texto) |
| 4 | 0.2.4 Organizar | "Organizar mis ideas" y, si quiere, "Cambiar el orden" | Esquema con sus ideas: Inicio / Nudo / Desenlace, o Saludo / Motivo / Petición / Despedida, o Introducción / Desarrollo / Conclusión | Cap. 2 (agrupación); cap. 3 (jerarquía) |
| 5 | 0.2.5 Borrador | "Usar este esquema" | Deja el esquema en el campo, con sus ideas entre corchetes para reemplazarlas. Si quedan corchetes, lo avisa | Cap. 7 (no exigir memoria); Nielsen 5 (prevención) |
| 6 | 0.2.6–0.2.7 Retroalimentación | Envía el borrador | Revisión según el tipo de texto. **Cuento:** pasado de la narración, partes, conectores. **Correo:** saludo, despedida y tono. **Otro texto:** conclusión | Ver 4.3 |
| 7 | 0.2.8 Versión final | Decide cada sugerencia y copia | Versión final y "Copiar mi cuento/correo/texto"; los errores aplicados pasan al registro | Cap. 8 (anunciar el logro y dar la acción final) |

### 4.3 Tarea 0.3: Revisar un texto

| Paso | Subtarea | La persona hace | La interfaz responde | Guía aplicada |
|---|---|---|---|---|
| 1 | 0.3.1 Preparar | Pega su texto | Dice cómo lo lee ("Lo leo como cuento o relato") y ofrece "Revisarlo como…". El original queda guardado: el panel tiene las vistas Original, Con marcas y Con tus cambios | Amershi G2 y G17; cap. 7 |
| 2 | 0.3.2–0.3.4 Identificar | — | Marcas numeradas por categoría: Gramática, Vocabulario, Tono y Claridad y coherencia | Cap. 4: estilo de subrayado distinto y etiqueta escrita por categoría; paleta validada con simulación de daltonismo |
| 3 | 0.3.5 Explicaciones | Lee cada tarjeta | Fragmento → sugerencia, con una pista que explica la regla. Las marcas que son sugerencias (no errores) lo dicen | Cap. 5 (explicación junto a la marca); metaanálisis de retroalimentación correctiva (Parcial) |
| 4 | 0.3.6 Aplicar | "Aplicar", "Mantener" o "Deshacer" | El cambio se ve en su sitio; "Tu meta" cuenta "N de M revisadas" | Cap. 8 (cambios visibles y reversibles) |
| 5 | 0.3.7 Registrar | Decide la última | "Registré N errores en tu registro (…), con tu oración original y la corregida". El registro también aparece en el panel | Cap. 7 y 8 (registro del avance) |
| 6 | 0.3.8 Comprobar | "Revisar de nuevo la versión final" | Vuelve a revisar la versión corregida; el panel permite comparar con el original | Cap. 8 |
| 7 | 0.3.7.6 Errores recurrentes | "Practicar" un error del registro | Su oración y la regla, y 5 oraciones nuevas: tocar el error, escribir la corrección y pedir una pista si se bloquea. Logro: 4 de 5 sin pista. Si un error superado se repite, vuelve a pendiente | Cap. 8 |

---

## 5. Cobertura (23 subtareas de segundo nivel)

| Subtarea | Estado | Qué hace la interfaz |
|---|---|---|
| 0.1.1 Seleccionar | Parcial | Pega su texto o usa uno de ejemplo, con la dificultad estimada; la búsqueda de textos ocurre fuera |
| 0.1.2 Primera lectura | Cumple | Tipo de texto, extensión e intención probable del autor |
| 0.1.3 Ideas principales | Cumple | Idea por párrafo, pista con la oración principal, lista ordenada |
| 0.1.4 Vocabulario desconocido | Cumple | Marcar al leer, de 3 formas |
| 0.1.5 Consultar significado | Cumple | Sentido según la oración y registro; no muestra la categoría gramatical (0.1.5.4) |
| 0.1.6 Estructuras gramaticales | Cumple | Análisis por reglas de una oración |
| 0.1.7 Comprobar la comprensión | Cumple | Tema, 2 datos específicos, releer y resumen final |
| 0.2.1 Definir | Cumple | Correo, cuento u otro, con sus características |
| 0.2.2 Preparar contenido | Cumple | Lluvia de ideas con aviso de lo que falta; la información complementaria se busca fuera |
| 0.2.3 Recursos lingüísticos | Cumple | Expresiones y conectores por tipo de texto |
| 0.2.4 Organizar | Cumple | Esquema por partes y cambio de orden |
| 0.2.5 Borrador | Cumple | Esquema o plantilla en el campo; guardado automático |
| 0.2.6 Revisar contenido | Parcial | Reglas de partes, conectores, conclusión, saludo y despedida; no comprueba si responde a la consigna |
| 0.2.7 Retroalimentación | Cumple | Revisión según el tipo de texto, con pista y regla |
| 0.2.8 Versión final | Cumple | Decisión por sugerencia y copia; el envío ocurre fuera |
| 0.3.1 Preparar | Cumple | Original guardado; tipo de texto dicho y corregible |
| 0.3.2 Vocabulario | Cumple | Falsos amigos, colocaciones, palabras poco precisas y repetidas |
| 0.3.3 Gramática | Cumple | 16 reglas, incluido el pasado de la narración |
| 0.3.4 Coherencia | Parcial | Conectores entre párrafos, partes y conclusión; no detecta ideas contradictorias |
| 0.3.5 Explicaciones | Cumple | Pista y regla en cada marca |
| 0.3.6 Aplicar | Cumple | Aplicar, Mantener y Deshacer |
| 0.3.7 Registrar | Cumple | Registro automático con estado y práctica |
| 0.3.8 Comprobar | Cumple | Revisar de nuevo y comparar con el original |

| Tarea | Cumple | Parcial | No cumple |
|---|---|---|---|
| 0.1 Comprender (7) | 6 | 1 | 0 |
| 0.2 Producir (8) | 7 | 1 | 0 |
| 0.3 Revisar (8) | 7 | 1 | 0 |
| **Total (23)** | **20** | **3** | **0** |

---

## 6. Guías de diseño aplicadas (Johnson, cap. 1 a 8)

| Cap. | Regla de la guía | Decisión en Lingua IA | Estado |
|---|---|---|---|
| 1 Percepción sesgada | Consistencia; información para la meta; marcos mentales del usuario | Campo y chat fijos; modos con los nombres de las tareas; "Tu meta" según el tipo de texto | Cumple |
| 2 Estructura | Proximidad; figura/fondo; no reemplazar el contexto | Marca, pista y botones en una tarjeta; el párrafo y la oración analizada en su tarjeta; panel como capa en el celular | Cumple |
| 3 Estructura visual | Listas, jerarquía, etiquetas cerca de sus valores | Plan y esquema en listas; análisis gramatical como términos y valores; un `h1` por vista, incluido un título para lectores de pantalla en cada tarea (*medido*) | Cumple |
| 4 Color limitado | Color redundante; probar con daltonismo | Subrayado distinto y etiqueta escrita por categoría; ΔE de las marcas ≥ 16,9 en las 3 simulaciones (*medido*) | Cumple |
| 5 Visión periférica | Mensajes cerca del foco; sin modales para lo menor | La respuesta aparece bajo el mensaje; la pista va junto a la marca; un solo modal (Configuración) | Cumple |
| 6 Leer no es natural | Contraste ≥ 4,5:1; vocabulario común | 0 textos bajo 4,5:1 y 0 menores a 12 px (*medido*); sin "WoZ" ni "mock" en pantalla (G-07) | Cumple |
| 7 Atención y memoria | Mostrar estado, modo y lo que falta | Etapas, "Tu meta", "Estoy en modo …", panel "Tu lectura", registro de errores, guardado automático | Cumple |
| 8 Atención y acción | Rastro claro; ciclo meta–ejecutar–evaluar; poder retroceder | Cada pedido lleva a su tarea (ideas principales → Comprender); siguiente paso visible; Deshacer; "Revisar de nuevo" | Cumple |

### Guías complementarias de la skill (para medir, no para decidir)

| Marco | Qué se aplicó | Evidencia |
|---|---|---|
| Gestalt | Proximidad y similitud en las tarjetas de marca y en los chips de categoría | Inferido |
| Nielsen | **1 Estado visible:** etapas y "Tu meta". **3 Control y libertad:** Deshacer, "Cambiar a", "Revisarlo como". **5 Prevención:** pregunta si duda y avisa de los corchetes. **9 Recuperarse de errores:** "No entendí…" con ejemplos | H-10, P-04, V-03 |
| Leyes cognitivas | **Jakob:** chat conocido. **Hick:** 3 ejemplos y 3 tipos de texto. **Fitts:** Enviar junto al campo (ID 3,4). **Miller:** listas de 3 a 6 elementos | *Medido* (Fitts) |
| Accesibilidad WCAG | 38 paradas de teclado con foco visible; el modal retiene y devuelve el foco; 0 controles menores a 32 px o sin nombre; sin desplazamiento horizontal a 390 px | *Medido* |
| Confianza en IA | **Amershi G1:** qué pedir. **G2:** "La IA puede equivocarse", "Lo leo como…" y "Análisis por reglas…". **G15:** decisión por sugerencia. **G16:** lo aplicado va al registro. **G17:** "Revisarlo como…", "Cambiar a…" y Deshacer | Amershi et al. 2019 (Confirmada) |
| Investigación IA e idiomas | Retroalimentación con pista y regla, y la persona decide (metaanálisis, Parcial). Ideas y esquema antes del texto, sin escribir por ella (Writor, Preprint). Prudencia con lo que no se puede comprobar (Liu y Yu, 2022, Parcial) | Ver estados en la skill |
| Métodos (KLM) | Llegar a la tarea: 12,8 s. Aplicar una sugerencia: 2,7 s. Analizar una oración: 2,7 s. Escribir una idea central: 14,2 s. Resolver una oración del registro: 6,4 s. Marcar una palabra y elegir su significado: 7,8 s | Estimación, no prueba con usuarios |

**Resultado de las pruebas (*medido*):**
- 57 casos: **56 pasan**, 1 parcial y 0 fallan; 0 errores de consola.
- El parcial (P-12): no hay botón para abrir el correo en el programa de correo de la persona.

---

## 7. Qué se cambió para cubrir las tareas nuevas

| Problema de la versión anterior | Severidad | Cambio | Guía |
|---|---|---|---|
| No se podía escribir un cuento: "Quiero escribir un cuento" no se reconocía | Crítico | Producir pregunta el tipo de texto (correo, cuento u otro) y adapta las características, el modelo, los recursos, el esquema y la plantilla (`js/writing.js`) | Cap. 1 y 8 |
| "Comprender" era solo vocabulario: no había ideas principales (0.1.3), gramática (0.1.6) ni comprobación (0.1.7) | Crítico | Comprender agrega datos del texto, ideas por párrafo, análisis de una oración y preguntas con el propio texto (`js/vocab.js`, `js/reading.js`) | Cap. 8 |
| En un cuento, el revisor sugería "She go → goes" en lugar de "went" | Alto | El revisor sabe el tipo de texto. En un cuento aplica la regla "Pasado en la narración" y no la de tercera persona (`js/checker.js`); se agregaron 8 oraciones de práctica de esa regla | Confianza en IA |
| Los modos no se llamaban como las tareas | Alto | Comprender, Producir y Revisar, con las etapas del análisis | Cap. 1 y 6 |
| La coherencia solo tenía 2 reglas | Medio | +5 reglas: conectores entre párrafos, inicio/nudo/desenlace, conclusión, saludo y despedida. Sigue parcial | — |
| Jerga "riesgos WoZ" en "Exportar resumen" y "Main.dc.html" en Configuración | Bajo | Ahora es "Resumen de tus cambios", con las decisiones en lenguaje simple; Configuración dice que no hay modo oscuro | Cap. 6 |
| Las vistas de trabajo no tenían `h1` | Medio | Cada tarea tiene un título para lectores de pantalla ("0.1 Comprender un texto en inglés") | Cap. 3 |

**Revisar es una tarea propia.** Integra la revisión del texto completo (antes estaba dentro de Redacción) y el registro y la práctica de errores (antes, "Errores frecuentes"), como 0.3.1 a 0.3.8 (`js/review.js` y `js/errors.js`).

---

## 8. Lo que ya funciona y debe conservarse
- Un solo chat que se adapta, sin menús ni pasos para elegir la tarea.
- La persona decide cada corrección y puede deshacerla.
- Las correcciones aplicadas se convierten en práctica con logro (4 de 5 sin pista).
- La IA dice qué supuso ("Lo leo como…") y qué no puede comprobar.
- La accesibilidad básica está limpia en 5 vistas y 4 tamaños (*medido*).

## 9. Límites de esta revisión
- Es una evaluación experta con pruebas automáticas, no una prueba con usuarios. Para confirmar los tiempos KLM y si las tareas se completan, conviene hacer una prueba con unos 5 estudiantes del perfil y las tareas del informe (`metodos-evaluacion.md` de la skill).
- La "IA" es una simulación por reglas, y sus límites son los de la demostración:
  - 30 reglas de revisión y 205 palabras de glosario;
  - palabras clave y análisis gramatical aproximados.
- Quedan parciales: 0.1.1 (buscar textos), 0.2.6 (comprobar la consigna) y 0.3.4 (ideas contradictorias), además de abrir el correo en el programa de correo.
- Al citar a Johnson en el informe, agregar el número de página de su edición.
