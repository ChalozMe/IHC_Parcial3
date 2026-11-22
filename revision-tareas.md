# ¿La interfaz cumple los objetivos de las 5 tareas?

> **Actualización:** este informe describe la interfaz **antes** de redefinir las tareas (veredicto: 3 de 20 sub-tareas cumplían). Las tareas se renombraron y se ajustó la interfaz; el resultado actual está en `tareas.md` (28 comprobaciones, todas correctas). **Corrección a este informe:** la planificación del correo no es fija: "Criterios" tiene 5 campos editables (destinataria, nivel, tono, objetivo, evitar), pero está a 3 clics y con jerga ("supuesto", "rama").

**Qué se hizo:** se contrastó la rama `mejoras-ihc` (con la cuarta ronda sin commit) contra la tabla de tareas: 5 objetivos, 20 sub-tareas y 11 excepciones comunes. Cada punto se comprobó **recorriéndolo en Chrome automatizado como la estudiante** y revisando el código. Lo marcado como *medido* sale de esa ejecución. Capturas en `evidencia-simulacion/tareas/`.

**Criterios:** *Cumple* (se puede hacer de punta a punta), *Parcial* (existe pero incompleto, simulado o frágil) y *No cumple* (no existe o no se puede usar para ese fin).

---

## Veredicto

**La interfaz cumple bien una sola tarea de las cinco, y solo en parte.** Está construida alrededor de *revisar un correo ya escrito*. La tarea 3 (vocabulario) funciona con un artículo fijo. La tarea 2 existe, pero hablar no produce evaluación, que es su objetivo. Las tareas 4 (reseña) y 5 (guion) **no existen**, aunque aparecen en la lista de chats.

| Tarea | Objetivo | ¿Se cumple el objetivo? | Sub-tareas (cumple / parcial / no) |
|---|---|---|---|
| 1. Correo de solicitud | Enviar un correo formal (beca, permiso, información) | **Parcial** | 1 / 2 / 1 |
| 2. Simulación de conversación | Mejorar fluidez y pronunciación | **No** | 1 / 1 / 2 |
| 3. Vocabulario desde artículo | Aprender palabras nuevas en contexto | **Parcial (casi sí)** | 1 / 2 / 1 |
| 4. Reseña de película o serie | Opinión escrita estructurada | **No** | 0 / 1 / 3 |
| 5. Exposición oral o guion | Estructurar el discurso y memorizar | **No** | 0 / 1 / 3 |
| **Total** | | | **3 / 7 / 10 de 20** (15 % cumple) |

**Hallazgo más grave:** en el panel de chats aparecen "Reseña de una serie" y "Guion de exposición". Al abrirlos, la interfaz muestra **el correo a la profesora**, con la meta "Enviar un correo claro y cortés a tu profesora" (medido). Promete tareas que no existen y muestra otra cosa (Nielsen 4; Johnson cap. 1: un rótulo que anuncia una cosa y lleva a otra).

---

## Tarea 1 · Correo de solicitud
**Objetivo:** enviar un correo formal para solicitar algo (beca, permiso, información).

| Sub-tarea | Estado | Qué se midió |
|---|---|---|
| Planificar (receptor, contenido, formalidad) | **Parcial** | Los datos existen (Destinataria, Nivel, Tono, Objetivo, Evitar) pero son fijos y viven en "Más apoyo → Herramientas avanzadas → Criterios". No hay formulario. La etapa "Planificar" aparece como **ya hecha** al entrar y no tiene vista |
| Escribir borrador (asunto, saludo, cuerpo, despedida) | **No cumple** | El borrador no se puede escribir ni editar (se intentó escribir en él y no cambia). No hay campo **Asunto** (0). Solo hay 1 campo de texto en toda la pantalla: el compositor del chat |
| Revisar (vocabulario, gramática) | **Cumple** | 4 correcciones con pista, explicación, ejemplo y regla (gramática, vocabulario, tono, claridad) |
| Enviar | **Parcial** | Al terminar ofrece "Copiar correo final" e "Ir a Cerrar". No hay botón de enviar (0) y la etapa "Cerrar" no tiene vista |

**Además:** no hay selector del tipo de correo (beca, permiso, información: 0 coincidencias). Solo existe el caso fijo "prórroga". El objetivo dice "para solicitar algo"; la interfaz solo deja *revisar* un correo de ejemplo.

## Tarea 2 · Simulación de conversación
**Objetivo:** mejorar fluidez y pronunciación mediante práctica autónoma.

| Sub-tarea | Estado | Qué se midió |
|---|---|---|
| Preparar escenario y frases clave | **Cumple** | 3 escenarios (entrevista, café, presentación) y el panel "Palabras clave" con 6 palabras y su traducción, que se pueden guardar |
| Buscar pronunciación | **No cumple** | En Conversación hay 0 menciones de pronunciación. Solo existe como respuesta enlatada en "Dudas" ("comfortable") |
| Grabar práctica | **Parcial** | El botón cambia a "Detener grabación" y se detiene solo a los 4,2 s. No muestra el tiempo grabado, no guarda ni reproduce el audio |
| Evaluar la grabación (pausas, errores) | **No cumple** | Tras grabar, los mensajes del chat pasan de **1 a 1**: no aparece transcripción, pausas ni errores |

**Consecuencia:** el objetivo "mejorar fluidez y pronunciación" no se puede lograr, porque hablar no devuelve nada que permita mejorar (Johnson cap. 8: el ciclo meta, ejecutar, evaluar se corta en "evaluar").

## Tarea 3 · Vocabulario desde artículo
**Objetivo:** aprender palabras nuevas en contexto.

| Sub-tarea | Estado | Qué se midió |
|---|---|---|
| Leer y detectar palabras desconocidas | **Parcial** | Hay un artículo con 5 palabras marcadas (productive, flexibility, isolation, dedicated, routine). Es fijo: "¿Tienes otra lectura?" solo propone un texto de ejemplo para escribir en el chat, y la respuesta es enlatada |
| Traducir en contexto | **Cumple** | "Significado en este artículo", la frase del texto, otro ejemplo y cómo se usa |
| Registrar en notas | **Parcial** | "Guardar palabra" funciona y aparece en "Tus palabras", pero **se pierde al recargar** (0 de 5 guardadas tras recargar; el código no usa ningún almacenamiento) |
| Crear una nueva oración | **No cumple** | 0 botones para crear la oración propia. La etapa "Practicar" no tiene vista |

## Tarea 4 · Reseña de película o serie
**Objetivo:** expresar una opinión por escrito de forma estructurada.

| Sub-tarea | Estado | Qué se midió |
|---|---|---|
| Planificar (título, trama, opinión) | **No cumple** | No existe la actividad |
| Redactar borrador (intro, cuerpo, conclusión) | **No cumple** | Sin plantilla ni secciones |
| Revisar coherencia y sinónimos | **Parcial** | Existe "Buscar sinónimos" y la corrección de claridad, pero solo sobre el correo de ejemplo |
| Publicar | **No cumple** | No hay acción de publicar |

La única huella es el chat "Reseña de una serie" en el historial, que abre el correo (ver arriba).

## Tarea 5 · Exposición oral o guion
**Objetivo:** estructurar un discurso hablado y memorizar los puntos clave.

| Sub-tarea | Estado | Qué se midió |
|---|---|---|
| Investigar el tema | **No cumple** | No existe |
| Estructurar el esquema (intro, puntos, conclusión) | **No cumple** | No existe |
| Redactar el guion | **No cumple** | El chat "Guion de exposición" abre el correo |
| Ensayar y cronometrar | **Parcial** | El escenario "Presentación formal" de Conversación permite ensayar con preguntas y dice "3 minutos", pero **no hay cronómetro** (0 coincidencias) |

---

## Excepciones comunes

| Excepción | Estado | Qué hace la interfaz hoy |
|---|---|---|
| Saludo formal difícil | Parcial | La regla de tono ("Could you please…?") ayuda con la petición, pero no hay plantillas de saludo y despedida |
| El traductor cambia el sentido | Parcial | "Significado en este artículo" da el sentido en contexto; no advierte de falsos amigos ni compara con la traducción literal |
| Errores de concordancia | **Cumple** | Corrección "Concordancia verbal" con regla, ejemplo correcto e incorrecto |
| Ruido en la grabación | **No cumple** | No hay aviso de mala calidad de audio ni forma de repetir la toma |
| Bloqueo mental | Parcial | Hay pistas y una respuesta enlatada para "no sé / nervios", pero solo si la persona lo escribe; no hay un botón "No sé qué decir" |
| Definiciones ambiguas | Parcial | Da el significado del artículo y más ejemplos; no muestra otros sentidos de la palabra |
| Pérdida de notas | **No cumple** | Medido: las palabras guardadas, los chats y las correcciones se pierden al recargar |
| Texto incoherente | Parcial | Corrige oraciones largas; no evalúa la coherencia del texto completo |
| La plataforma falla | Parcial | Hay estados "Detenido" y "Sin conexión" con Reintentar y sin perder lo escrito (revisado en código, no simulado); pero recargar borra todo |
| El guion excede el tiempo | **No cumple** | No hay cronómetro ni cuenta de palabras |
| Olvido de vocabulario técnico | Parcial | "Palabras clave" por escenario y "Tus palabras"; sin glosario del tema |

**Resumen:** 1 cumple, 7 parciales, 3 no cumplen.

---

## Por qué importa (principios de la skill)

- **Johnson cap. 1 y 8 (la interfaz debe mapear a la meta del usuario):** la franja "Tu meta" muestra una meta distinta de la que la persona eligió en tareas 4 y 5. La meta visible no coincide con la meta real.
- **Nielsen 4 y 1:** el historial promete actividades que abren otra cosa.
- **Nielsen 9 y Johnson tema 7 (memoria imperfecta, guardar el progreso):** perder las notas y los borradores al recargar contradice "pérdida de notas" y "la plataforma falla".
- **Nielsen 3 (control del usuario):** no poder escribir ni editar el borrador deja a la persona como espectadora de un correo ajeno.
- **Johnson cap. 8 (ciclo meta, ejecutar, evaluar):** en Conversación se ejecuta (hablar) pero no se evalúa.

---

## Qué cambiar para cumplir las tareas (por impacto en los objetivos)

| # | Cambio | Tareas y excepciones que resuelve | Esfuerzo |
|---|---|---|---|
| 1 | **Guardar el progreso en el navegador** (notas, chats, correcciones aceptadas, borrador) | T3 "registrar en notas"; excepciones "pérdida de notas" y "plataforma falla" | Bajo |
| 2 | **Quitar o arreglar los chats falsos**: que "Reseña" y "Guion" abran su propia actividad o no aparezcan | Elimina el engaño actual en T4 y T5 | Bajo |
| 3 | **Planificar y borrador reales en Redacción**: tipo de texto (correo, reseña, guion), formulario de planificación (receptor, contenido, formalidad / título, trama, opinión / tema, puntos), borrador editable con secciones (asunto, saludo, cuerpo, despedida / intro, cuerpo, conclusión) y vista de "Cerrar" con "Enviar" o "Publicar" simulados | T1 completa; T4 completa; base de T5 | Alto |
| 4 | **Voz con evaluación**: tiempo de grabación, transcripción simulada y tarjeta "pausas, errores y 1 palabra para practicar", aviso "no se escuchó bien, repite" y buscador de pronunciación | T2 completa; excepción "ruido en la grabación" | Medio |
| 5 | **Cronómetro y cuenta de palabras** para ensayar y para el guion | T5 "ensayar y cronometrar"; excepción "guion excede tiempo" | Bajo |
| 6 | **Vocabulario con tu propio artículo y tu propia oración**: pegar un texto, marcar palabras desconocidas, "Crear mi oración" con corrección | T3 completa; excepciones de definiciones ambiguas y traductor | Medio |
| 7 | Botón **"No sé qué decir"** con frases para salir del bloqueo | Excepción "bloqueo mental" | Bajo |
| 8 | Plantillas de **saludo y despedida formales** | Excepción "saludo formal difícil" | Bajo |
| 9 | Revisión de **coherencia del texto completo** (orden de ideas, conectores) | Excepción "texto incoherente"; T4 "revisar coherencia" | Medio |

Con 1, 2, 5, 7 y 8 se resuelven 4 excepciones y se elimina el engaño actual, con poco esfuerzo. El cambio 3 es el que más acerca a cumplir los objetivos de las tareas 1, 4 y 5, y los cambios 4 y 6 son los que cumplen las tareas 2 y 3.

---

## Límites
- Evaluación experta con recorridos automatizados; no sustituye pruebas con estudiantes.
- La detección de "evaluación de la grabación" comparó el número de mensajes antes y después (1 y 1); una búsqueda de texto dio falsos positivos (la palabra "trabajo" de "trabajo en equipo") y se descartó como evidencia.
- El tramo final del recorrido (volver al inicio desde el historial) falló por un error del script de prueba, no de la interfaz; las conclusiones sobre las tareas 4 y 5 se tomaron del paso anterior, ya completado.
- Todo es una demo con datos fijos: parte de lo que falta es una decisión de alcance, no un error. Este informe dice qué falta para cumplir *tus* objetivos, no si falta para un demo.
