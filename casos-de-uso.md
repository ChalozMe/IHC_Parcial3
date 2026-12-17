# Casos de uso de Lingua IA

**Tareas:** las del informe `Causalidad__Cobertura_y_Bugs__Copy_.md`. La Tarea 0, *mejorar la producción de textos en inglés*, tiene tres subtareas:
- **0.1 Comprender** un texto;
- **0.2 Producir** un texto;
- **0.3 Revisar** un texto.

**Cómo funciona la interfaz:** acompaña a la persona en su búsqueda.
- **Un solo chat y un solo campo de mensaje.** La persona escribe lo que necesita y la IA responde.
- **La interfaz se adapta en el mismo lugar.** Cuando la IA entiende qué tarea es, aparecen las etapas, la meta y el panel de esa tarea, sin cambiar de pantalla ni pedir que elija.
- **La conversación sigue hasta cubrir la necesidad.**

**La "IA" es una simulación con reglas**, sin modelo real:
- detecta la tarea por palabras clave (`js/intent.js`, `js/tasks.js`);
- revisa con 30 reglas que dependen del tipo de texto (`js/checker.js`, `js/review.js`);
- apoya la lectura con reglas (`js/reading.js`);
- usa un glosario de 205 palabras y 176 oraciones de práctica.

| Caso de uso | Tarea del informe | Modo en la interfaz |
|---|---|---|
| CU-0 Decir lo que necesito y que la interfaz se adapte | Entrada a la Tarea 0 | Inicio |
| CU-1 Comprender un texto en inglés | 0.1 (0.1.1 a 0.1.7) | Comprender |
| CU-2 Producir un cuento (y un correo formal) | 0.2 (0.2.1 a 0.2.8) | Producir |
| CU-3 Revisar mi texto y no repetir mis errores | 0.3 (0.3.1 a 0.3.8) | Revisar |

**Actor principal en todos los casos:** estudiante de educación superior de 18 a 30 años, con inglés B1–B2, que estudia de forma autónoma.
**Actor de apoyo:** el tutor de Lingua IA, en el chat.

Cada paso tiene un caso de prueba en [casos-de-prueba.md](casos-de-prueba.md) (columna "Prueba").

---

## CU-0 Decir lo que necesito y que la interfaz se adapte

| Campo | Descripción |
|---|---|
| **Objetivo** | Llegar a la ayuda que necesita sin conocer de antemano cómo está organizada la aplicación |
| **Precondición** | Abre Lingua IA, o pulsa "Inicio" o "Nuevo" |
| **Disparador** | Escribe en el campo de mensaje lo que tiene que hacer en inglés, o pega su texto |
| **Postcondición** | La vista está en la tarea correcta, con su prompt como primer mensaje y la primera respuesta útil debajo |

### Flujo principal

| Paso | La persona hace o escribe | La interfaz responde | Prueba |
|---|---|---|---|
| 1 | Abre la página | "¿Qué necesitas hacer en inglés?", con la explicación "comprender un texto, producir el tuyo (un correo, un cuento u otro) o revisarlo", tres ejemplos y "Continuar …". El cursor ya está en el campo. Todavía no hay etapas, meta ni panel | G-01 |
| 2 | Escribe "Quiero escribir un cuento corto en inglés para mi clase" y pulsa Enter | Sin pedir confirmación, **la misma vista se adapta** a **Producir**: etapas Definir → Preparar → Organizar → Redactar → Versión final, "Tu meta: Producir un cuento en inglés, narrado en pasado…" y el panel "Tu plan". El campo es el mismo y conserva el foco | H-02 |
| 3 | — | Debajo de su prompt: las características de un cuento y el aviso "Estoy en modo Producir. ¿Buscabas otra cosa?", con "Cambiar a Revisar" y "Cambiar a Comprender" | H-01 |
| 4 | Sigue conversando en esa tarea (ver CU-1, CU-2 o CU-3) | — | — |

**Otros prompts que se adaptan solos:**

| Prompt | Tarea | Primera respuesta | Prueba |
|---|---|---|---|
| "Tengo que escribirle un correo a mi profesor para pedir una prórroga" | Producir (correo) | Destinatario, propósito, datos y formalidad | H-01 |
| "Tengo que entender las ideas principales de un artículo en inglés" | Comprender | Pide el texto y anuncia los pasos: ideas, vocabulario, gramática y preguntas | H-03 |
| "No entiendo la estructura de esta oración: Had I known, I would have come" | Comprender | Analiza la oración: sujeto, verbo, condicional perfecto y la inversión | H-04 |
| Un cuento con errores ("…a girl who live… she find…") | Revisar | "Lo leo como cuento o relato" y marca *lived*, *found*… | H-05 |
| "Siempre me equivoco con have y has" | Revisar | La regla, con ejemplo y "Ponme a prueba" | H-06 |
| "I am agree with you" | Revisar | Encuentra el error y lo guarda en el registro | H-07 |
| Un texto en inglés de 20 palabras o más, sin errores | Comprender | El texto con cada palabra tocable | H-08 |
| "¿Qué significa deadline?" | Comprender | "deadline: fecha límite, plazo…" | H-09 |

**Cómo decide entre Comprender y Revisar:** si la persona pega un texto en inglés con errores, lo trata como suyo (Revisar). Si no tiene errores, lo trata como lectura (Comprender). Si se equivoca, el aviso permite cambiar con un toque.

### Flujos alternativos

| Código | En el paso | Situación | La interfaz responde | Prueba |
|---|---|---|---|---|
| A1 | 3 | La IA eligió mal | "Cambiar a Comprender" adapta la vista a esa tarea con el mismo prompt | H-11 |
| A2 | 2 | El prompt es demasiado general ("quiero mejorar mi inglés") | No cambia la vista. Pregunta "¿Qué quieres hacer primero?" con las 3 tareas | H-10 |
| A3 | 4 | Ya en una tarea, pregunta algo de otra sin un ejercicio a medias | "Eso es de Comprender: me cambio a ese modo con tu pregunta" | H-12 |
| A4 | 4 | Pregunta algo de otra tarea a mitad de un ejercicio | Para no perder lo hecho, primero no cambia; ofrece "Ir a Revisar" | H-12 |
| A5 | Cualquiera | Prefiere ir directo a una tarea | Las pastillas Comprender, Producir y Revisar cambian de tarea | G-02 |

### Excepciones

| Código | Situación | La interfaz responde | Prueba |
|---|---|---|---|
| E1 | Texto sin sentido ("asdf") | "No entendí qué necesitas…", con 3 ejemplos, y no cambia la vista | H-10 |
| E2 | Recarga la página después de adaptarse | Sigue en la misma tarea, con la conversación | H-14 |

---

## CU-1 Comprender un texto en inglés (0.1)

| Campo | Descripción |
|---|---|
| **Objetivo** | Comprender un texto: su tema, sus ideas principales, su vocabulario y sus estructuras, y comprobar que lo entendió |
| **Precondición** | Llegó por CU-0 o pulsó "Comprender" |
| **Postcondición** | En "Tu lectura" quedan sus ideas principales, las oraciones que analizó, su explicación del tema, sus respuestas y su resumen. En "Tus palabras" quedan las palabras con su significado y su oración original |

**Datos de prueba:** *The committee will assess every proposal before the deadline. Stakeholders raised several issues about the budget, and the board decided to postpone the final decision until next term. Students must submit a brief summary of their research.*

### Flujo principal

| Paso | Subtarea | La persona hace o escribe | El tutor responde | Prueba |
|---|---|---|---|---|
| 1 | 0.1.1 Seleccionar · 0.1.2 Primera lectura | Pega su texto | Etapa **Leer**. Lo describe: "Lo leo como texto expositivo: 1 párrafo, 37 palabras, unos 1 min. Intención probable del autor: informar o explicar un tema", con la dificultad estimada (B1–B2). Muestra el texto con cada palabra tocable | C-01 |
| 2 | 0.1.4 Vocabulario desconocido | Mientras lee, toca las palabras que no conoce, o las escribe separadas por comas | Las marca con subrayado y fondo, y cuenta cuántas lleva. Si una palabra no está en el texto, lo dice | C-02 |
| 3 | 0.1.3 Ideas principales | Escribe "listo" | Etapa **Ideas principales**. Muestra cada párrafo y pregunta "¿Cuál es su idea central?". "Pista" marca la oración principal | C-03 |
| 4 | 0.1.3 | Escribe la idea con sus palabras, en español o en inglés | Dice cuántas palabras clave del párrafo menciona y cuáles faltan, y la compara con la oración principal. Al terminar, muestra la lista ordenada de sus ideas | C-03 |
| 5 | 0.1.5 Consultar el significado | Elige o escribe el significado de cada palabra marcada | Etapa **Vocabulario**. Cita la oración donde aparece cada palabra y ofrece los sentidos del glosario. Si la palabra no está en el glosario, da enlaces a Cambridge y WordReference. Si el significado está en inglés, pide escribirlo en español | C-04 |
| 6 | 0.1.5.8 Registrar | — | "Registré 4 palabras con su significado y la oración original", con las fichas. Quedan en "Tus palabras" | C-05 |
| 7 | 0.1.6 Estructuras gramaticales | "Seguir: gramática" → toca una oración | Etapa **Gramática**. Muestra el sujeto, el verbo principal, el tiempo verbal (con su equivalente en español), el objeto, los conectores (con su función), las preposiciones, las subordinadas y una comparación con el español | C-07 |
| 8 | 0.1.7.2 Explicar el tema | "Seguir: comprobar" → explica de qué trata el texto | Etapa **Comprobar**. Dice cuántas palabras clave del texto menciona | C-08 |
| 9 | 0.1.7.4 Información específica | Completa 2 oraciones del texto con la palabra que falta | "Correcto" (no importan las mayúsculas). Si falla o pulsa "No la recuerdo", muestra la palabra y el fragmento que debe releer (0.1.7.5) | C-08 |
| 10 | 0.1.7.6 Resumen final | Escribe un resumen de 2 a 4 oraciones en inglés | Lo revisa con criterios visibles: idioma, extensión, palabras clave, que no sea una copia y la gramática. Aclara que no puede juzgar si el resumen es fiel al texto. Cierra con "Terminaste la lectura" y el balance | C-08 |

### Flujos alternativos

| Código | Situación | El tutor responde | Prueba |
|---|---|---|---|
| A1 | No tiene texto a mano | "Usar un artículo de ejemplo" (marcado como "Texto de ejemplo") | C-10 |
| A2 | Quiere practicar sus palabras | "Practicar con ellas ahora": escribe una oración propia con cada palabra. El tutor rechaza copias, revisa la gramática y pregunta el sentido. Los errores pasan al registro de Revisar | C-06 |
| A3 | Quiere saltar un paso | "Saltar este paso" en ideas, gramática o preguntas | C-10 |
| A4 | Pregunta "¿Qué significa…?" o "Explícame esta oración: …" en cualquier momento | Responde sin perder el paso en que está | C-10, H-04 |
| A5 | No marcó palabras al leer | "¿Hay alguna que no conozcas?", con "Sí, marcar palabras" o "No, seguir con la gramática" | C-10 |

### Excepciones

| Código | Situación | El tutor responde | Prueba |
|---|---|---|---|
| E1 | El texto tiene menos de 20 palabras | Pide al menos 20 palabras | C-01 |
| E2 | El texto no está en inglés | "No parece estar en inglés" | C-10 |
| E3 | El texto tiene más de 1500 palabras | Pide una parte más corta | C-10 |
| E4 | Recarga la página | Conserva sus palabras y la conversación; puede descargar sus palabras en CSV | C-09 |

---

## CU-2 Producir un cuento (0.2)

| Campo | Descripción |
|---|---|
| **Objetivo** | Escribir un texto en inglés con la estructura, el vocabulario y el registro de su tipo: correo formal, cuento u otro |
| **Precondición** | Llegó por CU-0 o pulsó "Producir" |
| **Postcondición** | Su texto final está copiado con los cambios que decidió. Los errores que aplicó pasan al registro de Revisar |

### Flujo principal (cuento, plan 3.3.2)

| Paso | Subtarea | La persona hace o escribe | El tutor responde | Prueba |
|---|---|---|---|---|
| 1 | 0.2.1 Definir | Elige "Un cuento" o lo dice con sus palabras | Etapa **Definir**. Lista propósito, personajes, escenario, conflicto, tiempo verbal (pasado) y extensión | P-01 |
| 2 | 0.2.1.8 Revisar modelos | "Ver un modelo" | Un cuento modelo, con lo que debe observar: verbos en pasado, conectores de tiempo y un párrafo por parte | P-02 |
| 3 | 0.2.2 Preparar · 0.2.3 Recursos | "Siguiente: mis ideas" → escribe sus ideas | Etapa **Preparar**. Muestra expresiones (Once upon a time, Suddenly, In the end) y pasados irregulares (went, found, saw). Anota sus ideas y avisa qué le falta a un cuento (personaje, lugar, problema, final) | P-03 |
| 4 | 0.2.4 Organizar | "Organizar mis ideas" | Etapa **Organizar**. Reparte sus ideas en un esquema de Inicio, Nudo y Desenlace. "Cambiar el orden" acepta números ("1, 3, 2, 4") | P-04 |
| 5 | 0.2.5 Primer borrador | "Usar este esquema" | Deja el esquema en el campo, con sus ideas entre corchetes para reemplazarlas. Etapa **Redactar** | P-04 |
| 6 | 0.2.6 Revisar contenido · 0.2.7 Retroalimentación | Envía su cuento | "Lo leo como cuento o relato, narrado en pasado". Marca el pasado de la narración (*find → found*, no *finds*), los artículos y la estructura en partes. Cada marca trae una pista y la regla | P-05 |
| 7 | 0.2.8 Versión final | Aplica o mantiene cada sugerencia y pulsa "Copiar mi cuento" | Etapa **Versión final**. Muestra su versión final y la copia. Los errores aplicados pasan al registro | P-06 |

### Flujos alternativos

| Código | Situación | El tutor responde | Prueba |
|---|---|---|---|
| A1 | Es un **correo formal** (plan 3.3.1) | Define destinatario, propósito, datos y formalidad; ofrece plantilla, modelo y un correo de ejemplo. La revisión marca want + to, "I am agree", el tono, el saludo y la despedida | P-07, P-08 |
| A2 | Es **otro texto** (ensayo, resumen…) | Define tipo, propósito, lector, extensión y formalidad. Organiza en Introducción, Desarrollo y Conclusión, y revisa que haya conclusión | — |
| A3 | El tutor supuso mal el tipo de texto | "Revisarlo como correo formal / como otro tipo de texto" vuelve a revisar con esas reglas | V-03 |
| A4 | Quiere un tono más formal | "Hazlo más formal" cambia las expresiones informales y ofrece "Revisar esta versión" | P-09 |
| A5 | Quiere ver cómo funciona la ayuda gradual | "Ver un correo de ejemplo": Pista → Explicación → Ejemplo → Reescritura completa, con Usar, Mantener y Deshacer | P-10, P-11, P-12 |

### Excepciones

| Código | Situación | El tutor responde | Prueba |
|---|---|---|---|
| E1 | Envía el esquema sin reemplazar los corchetes | "Todavía hay partes entre corchetes" | P-04 |
| E2 | Texto sin sentido | "No entendí qué necesitas…", con ejemplos | P-09 |
| E3 | Quiere enviarlo por correo desde la interfaz | Límite conocido: lo copia, pero no abre el programa de correo | P-12 (parcial) |

---

## CU-3 Revisar mi texto y no repetir mis errores (0.3)

| Campo | Descripción |
|---|---|
| **Objetivo** | Encontrar y entender los errores de un texto propio, corregirlos, registrarlos y dejar de repetirlos |
| **Precondición** | Llegó por CU-0 o pulsó "Revisar" |
| **Postcondición** | Su versión final está corregida, el original se conserva y sus errores quedan en el registro con su estado (pendiente o superado) |

### Flujo principal (revisión de cuento, plan 3.4.2)

| Paso | Subtarea | La persona hace o escribe | El tutor responde | Prueba |
|---|---|---|---|---|
| 1 | 0.3.1 Preparar | Abre Revisar | Etapa **Preparar**. "Pega el texto que quieres revisar… Tu original se guarda sin tocar" | V-01 |
| 2 | 0.3.1.3 Tipo de texto · 0.3.2 a 0.3.4 Identificar | Pega su cuento | Etapa **Identificar**. "Lo leo como cuento o relato". Marca los errores por categoría (Gramática, Vocabulario, Tono, Claridad y coherencia). El panel tiene tres vistas: Original, Con marcas y Con tus cambios | V-02 |
| 3 | 0.3.1.3 | Si el tipo no es el correcto, pulsa "Revisarlo como…" | Vuelve a revisar con las reglas de ese tipo | V-03 |
| 4 | 0.3.5 Explicaciones · 0.3.6 Aplicar | Aplica, mantiene o deshace cada marca | Etapa **Explicar y aplicar**. Cada marca trae una pista y la regla; la decisión cambia en su sitio | V-04 |
| 5 | 0.3.7 Registrar | Decide la última | Etapa **Registrar**. "Registré N errores en tu registro (Pasado en la narración…), con tu oración original y la corregida", con "Practicar mis errores". El registro aparece en el panel | V-05 |
| 6 | 0.3.8 Comprobar | "Revisar de nuevo la versión final" y "Con tus cambios" en el panel | Etapa **Comprobar**. Vuelve a revisar la versión corregida; el panel compara el original con la versión final | V-06 |
| 7 | 0.3.7.6 Errores recurrentes | "Ver mi registro" → "Practicar" | Muestra su oración y la regla, y propone 5 oraciones nuevas: toca el error, escribe la corrección, y si se bloquea pide una pista. Logro: 4 de 5 sin pista; con el logro puede marcar el error como superado | V-08 a V-13 |

### Flujos alternativos

| Código | Situación | El tutor responde | Prueba |
|---|---|---|---|
| A1 | Revisa una oración suelta ("I am agree with you") | Encuentra el error, explica la regla y lo registra | H-07 |
| A2 | Pregunta por una regla ("¿Cuándo uso since y for?") | Explica la regla con un ejemplo y ofrece "Ponme a prueba" | H-06, H-12 |
| A3 | No tiene un texto a mano | "Diagnóstico de 5 oraciones": lo que falla queda registrado | V-07 |
| A4 | Un error superado vuelve a aparecer | Pasa a "Volvió a aparecer" (pendiente) | V-14 |
| A5 | Su respuesta es distinta de la prevista | "No coincide con las respuestas previstas", con la esperada, sin afirmar que la suya está mal | V-12 |

### Excepciones

| Código | Situación | El tutor responde | Prueba |
|---|---|---|---|
| E1 | El texto no tiene nada que corregir | "No encontré nada que cambiar. Eso no garantiza que esté perfecto: léelo una vez en voz alta" | — |
| E2 | Quiere contar el cuento en presente a propósito | La pista lo dice: "Si quieres contarlo en presente a propósito, mantén tu versión" | P-05 |

---

## Límites conocidos
- **El revisor es por reglas.** Con 30 reglas no detecta todos los errores. Por eso, cuando no encuentra nada, dice que eso no garantiza que el texto esté perfecto.
- **Comprender también funciona por reglas.**
  - Las palabras clave, la oración principal y el análisis gramatical son aproximaciones, y el análisis puede equivocarse en oraciones complejas: el tutor lo advierte.
  - El tutor no puede juzgar si una idea o un resumen son fieles al texto; solo compara palabras clave.
- **Faltan dos pasos que ocurren fuera de la interfaz:** buscar textos (0.1.1.2) y enviar el correo (Producir copia el texto; no abre el programa de correo).
