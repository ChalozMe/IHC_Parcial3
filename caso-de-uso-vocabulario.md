> **Reemplazado (2026-11-26).** Con las tareas nuevas, el vocabulario es parte de **0.1 Comprender** (pasos 0.1.4 y 0.1.5). El caso de uso vigente es **CU-1** en [casos-de-uso.md](casos-de-uso.md). Este archivo se conserva como referencia de la versión anterior.

# Caso de uso: Vocabulario en contexto

| Campo | Descripción |
|---|---|
| **Nombre** | Aprender vocabulario de un texto propio |
| **Tarea de la guía** | 3. Adquisición de vocabulario contextualizado (subtareas 3.1 a 3.4) |
| **Actor principal** | Estudiante universitario de 18 a 30 años, inglés B1–B2 |
| **Actor de apoyo** | Tutor de Lingua IA (en el chat). Revisa con un glosario de 205 palabras y 24 reglas de gramática; no usa IA generativa |
| **Objetivo** | Entender las palabras nuevas de un texto en su contexto, registrarlas y usarlas en oraciones propias |
| **Precondición** | La persona tiene un texto en inglés que necesita leer (artículo, consigna o correo) |
| **Disparador** | Pega su texto o pregunta por una palabra en el chat inicial, y la interfaz se adapta a Vocabulario ([CU-0](casos-de-uso.md)); o pulsa “Vocabulario en contexto” en la barra superior |
| **Postcondición** | Las palabras quedan guardadas con su significado, la oración original y una oración propia. Los errores corregidos pasan a “Errores frecuentes” |

## Datos de prueba

**Texto (37 palabras):**
> The committee will assess every proposal before the deadline. Stakeholders raised several issues about the budget, and the board decided to postpone the final decision until next term. Students must submit a brief summary of their research.

**Palabras desconocidas:** assess, Stakeholders, issues, postpone.

## Flujo principal

| Paso | Subtarea | La persona hace o escribe | El tutor responde (salida esperada) |
|---|---|---|---|
| 1 | — | En el chat inicial escribe “No entiendo unas palabras de este artículo” (o abre “Vocabulario en contexto”) | La vista se adapta a Vocabulario: “Pega aquí el texto en inglés que necesitas leer…”, con el botón **Usar un artículo de ejemplo**. Paso actual: **Leer y detectar** |
| 2 | 3.1.1 Escanear el texto | Pega el texto de prueba y lo envía (también puede pegarlo directamente en el chat inicial: H-04) | “Son 37 palabras, unos 1 min de lectura. Léelo completo y toca las palabras que no conozcas…”. Muestra el texto con cada palabra tocable |
| 3 | 3.1.2 Subrayar desconocidas | Toca **assess** e **issues** en el texto | Las dos quedan resaltadas en azul. El chat no se mueve y el foco sigue en la palabra |
| 4 | 3.1.2 | Escribe `postpone, banana` | “Marqué: postpone. No encuentro en el texto: banana. Llevas 3 palabras…” |
| 5 | 3.1.2 | Con el teclado, va a **Stakeholders** con las flechas y pulsa Enter | Queda marcada. “Marcadas: assess, Stakeholders, issues, postpone.” |
| 6 | — | Escribe `listo` | Paso actual: **Traducir en contexto** |
| 7 | 3.2.1 Copiar la palabra · 3.2.3 Elegir el significado | — | “Palabra 1 de 4: “assess”. Así aparece en tu texto:”, con la oración *The committee will **assess** every proposal before the deadline.* y botones con los sentidos del glosario |
| 8 | 3.2.3 | Escribe `evaluar` | Lo reconoce del glosario y pasa a la palabra 2 de 4: *Stakeholders* |
| 9 | 3.2.3 | Toca **parte interesada** | Pasa a *issues*, con 3 sentidos y “Ninguno: lo escribo yo”: **problema, asunto**; **número, edición** (de una revista); **emitir, entregar** (un documento) |
| 10 | 3.2.3 | Toca **problema, asunto** (encaja con *raised several issues about the budget*) | Pasa a *postpone* |
| 11 | 3.2.2 Buscar en un traductor | — | “No está en mi glosario de 205 palabras. Búscala y escríbeme el significado que encaja”, con enlaces a **Cambridge** y **WordReference** |
| 12 | 3.2.3 | Escribe `posponer` | Paso actual: **Registrar** |
| 13 | 3.3.1–3.3.3 Registrar | — | “Registré 4 palabras con su significado y la oración original. Están en “Tus palabras””. Muestra 4 fichas (palabra · significado · oración original). El panel “Tus palabras” las lista como **Nueva** |
| 14 | — | Toca **Practicar con ellas** | Paso actual: **Practicar**. “Escribe una oración tuya en inglés con “assess” (evaluar)…” |
| 15 | 3.4.1 Redactar una oración | Escribe `She has to assess the project.` | Comprobaciones en verde: usa “assess”, tiene al menos 5 palabras, es tuya, mayúscula y punto, tiene verbo y no tiene errores de gramática. Luego: “No puedo comprobar el sentido: ¿en tu oración “assess” significa «evaluar»?” |
| 16 | 3.4.2 Verificar | Toca **Sí** | “Guardé tu oración.” En el panel, *assess* pasa a **Usada** y muestra su oración. Sigue con la próxima palabra |
| 17 | 3.4 | Repite los pasos 15 y 16 con las demás palabras | “Practicaste todas tus palabras…”, con **Descargar mis palabras** y **Leer otro texto** |
| 18 | Pérdida de notas | Toca **Descargar mis palabras** | Descarga `mis-palabras.csv` con: palabra, significado, oración original, su oración y la fuente |

## Flujos alternativos

| Código | En el paso | Situación | La persona hace o escribe | El tutor responde |
|---|---|---|---|---|
| A1 | 2 | No tiene un texto a mano | Toca **Usar un artículo de ejemplo** | Muestra el artículo “The future of remote work” marcado como **Texto de ejemplo** |
| A2 | 3 | Marcó una palabra por error | Vuelve a tocarla | Se desmarca |
| A3 | 9 | Ningún sentido encaja | Toca **Ninguno: lo escribo yo** y escribe su significado | “Escríbeme el significado en español que encaja en esa oración.” Lo acepta y sigue |
| A4 | 15 | Su oración tiene un error de gramática | Escribe `She have to assess the project.` | “Revisé tu oración. Corrige lo marcado…”: *Encuentro 1 error: “have” → has*, con una pista. Al corregirla y guardarla, el error pasa a **Errores frecuentes** |
| A5 | 16 | En su oración la palabra significa otra cosa | Toca **No, significa otra cosa** | “Entonces reescribe tu oración para usar la palabra con ese significado.” |
| A6 | 15 | No sabe qué escribir con una palabra | Toca **Saltar esta palabra** | Pasa a la siguiente; la saltada queda como **Nueva** |
| A7 | Cualquiera | Tiene una duda puntual | Escribe `¿qué significa deadline?` | “deadline”: fecha límite, plazo… y sigue donde estaba |

## Excepciones

| Código | Situación | La persona hace o escribe | El tutor responde |
|---|---|---|---|
| E1 | Texto muy corto | Pega `Too short text.` | “Necesito un texto en inglés de al menos 20 palabras (este tiene 3).” |
| E2 | Texto muy largo | Pega más de 1500 palabras | “Es muy largo. Pega una parte de hasta 1500 palabras.” |
| E3 | Texto en español | Pega un texto en español | “No parece estar en inglés. Pega un texto en inglés.” |
| E4 | Palabra que no está en el texto | Escribe `banana` | “No encuentro en el texto: banana.” |
| E5 | Termina sin marcar nada | Escribe `listo` sin haber marcado | “Marca al menos una palabra que no conozcas: tócala en el texto o escríbela.” |
| E6 | Escribe el significado en inglés | Escribe `the meeting is later` | “Escríbeme el significado en español.” |
| E7 | Copia la oración del texto | Envía la oración original | Falla “Es tuya, no una copia del texto”: “Corrige lo marcado…” |
| E8 | No usa la palabra | Escribe `I like the weather today.` | Falla “Usas “assess”” |
| E9 | Cierra o recarga la página | Recarga | Conserva el chat, las palabras y el paso en que estaba |

## Relación con las excepciones de la guía

| Excepción de la guía | Cómo la cubre la interfaz |
|---|---|
| El traductor cambia el sentido de la oración | El significado se elige mirando la oración original, no la palabra sola |
| Definiciones ambiguas | Muestra los distintos sentidos (*issues*: problema, edición, emitir) para elegir el que encaja |
| Olvido de vocabulario técnico | Si la palabra no está en el glosario, ofrece Cambridge y WordReference y acepta el significado propio |
| Pérdida de notas | Guarda todo en el navegador y permite descargar el CSV |

## Límites conocidos

- **El glosario tiene 205 palabras.** Las demás las escribe la persona después de consultar un diccionario.
- **No comprueba el sentido de la oración.** Lo confirma la persona con la pregunta “¿significa…?”.
- **La revisión de gramática usa 24 reglas de errores frecuentes.** No detecta todos los errores.

## Verificación

Todos los flujos de este caso de uso se ejecutaron en Chromium con `pruebas/pruebas-interfaz.mjs` (casos V-01 a V-08 de `casos-de-prueba.md`):

| Parte del caso de uso | Caso de prueba | Estado |
|---|---|---|
| Flujo principal, pasos 1 a 18 | V-01 a V-07 | Pasa |
| Empezar desde el chat inicial con el texto o con “¿qué significa…?” | H-04, H-05 | Pasa |
| A1 artículo de ejemplo · A7 pregunta libre | V-08 | Pasa |
| A2 desmarcar | V-02 | Pasa |
| A3 “Ninguno: lo escribo yo” | V-03 | Pasa |
| A4 error de gramática en mi oración | V-05 | Pasa |
| A5 “No, significa otra cosa” | V-05 | Pasa |
| A6 saltar una palabra | V-06 | Pasa |
| E1 texto corto · E4 palabra que no está · E6 significado en inglés | V-01, V-02, V-03 | Pasa |
| E2 texto muy largo · E3 texto en español · E5 “listo” sin marcar | V-08 | Pasa |
| E7 copia · E8 sin la palabra · E9 recargar | V-05, V-07 | Pasa |

Resultado: 8 de 8 casos de vocabulario y los 2 de entrada desde el chat inicial pasan, con 0 errores de consola. A 390 px no hay desplazamiento horizontal.
