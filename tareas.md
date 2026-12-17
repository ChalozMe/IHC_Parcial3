# Tareas del proyecto (definición que la interfaz sí cumple)

Las 5 tareas se renombraron y se redefinieron para que **coincidan con lo que la interfaz permite hacer**, y se comprobó cada sub-tarea recorriéndola en Chrome automatizado (28 comprobaciones, 28 correctas, sin errores de consola). El detalle de lo que no se cumplía antes está en `revision-tareas.md`.

> **Nota de alcance:** esta definición es válida si el curso permite concretar las tareas. Las tareas originales "Reseña de película o serie" y "Exposición oral o guion" **no se construyeron**; ver "Lo que queda fuera".

---

## Tabla de tareas

| # | Tarea | Objetivo | Sub-tareas clave | Dónde está en la interfaz |
|---|---|---|---|---|
| 1 | **Revisión de un correo formal** | Revisar un correo de solicitud ya escrito para que sea claro y cortés, y dejarlo listo para copiar y enviar. | Consultar y ajustar el contexto (destinataria, nivel, tono, objetivo); revisar gramática, vocabulario, tono y claridad; decidir cada cambio (usar, mantener, deshacer); cerrar copiando el correo final. | Inicio → *Revisión de un correo formal* |
| 2 | **Práctica de conversación escrita** | Practicar respuestas en inglés a las preguntas de un escenario (entrevista, café), con pistas y palabras clave. | Elegir escenario; revisar las palabras clave con su traducción; responder por escrito y recibir una pista; pasar a la siguiente pregunta (4 por escenario). | Inicio → *Práctica de conversación escrita* |
| 3 | **Vocabulario en contexto** | Aprender palabras nuevas viendo su significado dentro de un artículo y guardarlas para repasar. | Leer el artículo con 5 palabras marcadas; ver el significado en contexto, la frase del texto y otro ejemplo; guardar palabras; preguntar al tutor. | Inicio → *Vocabulario en contexto* |
| 4 | **Dudas rápidas** | Resolver una duda puntual de gramática o vocabulario con una explicación corta y un ejemplo, y volver a la práctica. | Escribir una duda o usar una pregunta rápida; leer la explicación con ejemplo; ver las dudas ya resueltas; volver a otra actividad. | Inicio → *Dudas rápidas* |
| 5 | **Ensayo de una presentación formal** | Practicar las preguntas de una presentación de 3 minutos con sus palabras clave. | Entrar al escenario *Presentación formal*; revisar palabras clave (introduce, objective, summary, results, team, impact); responder las 3 preguntas; pasar a la siguiente. | Inicio → *Ensayo de una presentación formal* |

### Correspondencia con las tareas originales

| Tarea original | Ahora | Qué cambió |
|---|---|---|
| 1. Correo de solicitud | 1. Revisión de un correo formal | Se pasa de *escribir y enviar* a *revisar y dejar listo para enviar*. El borrador no se escribe en la interfaz |
| 2. Simulación de conversación | 2. Práctica de conversación escrita | Se retira "fluidez y pronunciación" y "grabar y evaluar": no hay evaluación de voz |
| 3. Vocabulario desde artículo | 3. Vocabulario en contexto | Se retira "crear nueva oración" |
| 4. Reseña de película o serie | 4. Dudas rápidas | La reseña no existe; Dudas rápidas es la cuarta actividad real de la interfaz |
| 5. Exposición oral o guion | 5. Ensayo de una presentación formal | El guion no existe; sí existe el escenario de presentación formal de 3 minutos |

---

## Excepciones comunes y cómo responde la interfaz

| Excepción | Estado | Qué hace la interfaz |
|---|---|---|
| Errores de concordancia | **Cumple** | Corrección "Concordancia verbal" con pista, explicación, regla y ejemplo correcto e incorrecto |
| Pérdida de notas | **Cumple** | Palabras guardadas, chats y correcciones se guardan en el navegador y sobreviven a recargar (comprobado); "Borrar mis datos" en Configuración |
| La plataforma falla | Parcial | Si se corta la conexión o se detiene la respuesta, aparece "Detenido" o "Sin conexión" con Reintentar sin perder lo escrito; el progreso se conserva al recargar. No hay modo sin conexión |
| Bloqueo mental | Parcial | Al escribir "no sé qué decir" responde con frases para ganar tiempo ("Let me think for a second"); no hay botón dedicado |
| Saludo formal difícil | Parcial | La regla de tono ("Could you please…?") ayuda con la petición; no hay plantillas de saludo y despedida |
| El traductor cambia el sentido | Parcial | Muestra el significado **en el artículo** y otro ejemplo; no advierte falsos amigos |
| Definiciones ambiguas | Parcial | Significado en contexto y más ejemplos; no muestra otros sentidos de la palabra |
| Texto incoherente | Parcial | Corrige oraciones largas; no evalúa la coherencia del texto completo |
| Olvido de vocabulario técnico | Parcial | Palabras clave por escenario y "Tus palabras"; sin glosario por tema |

**Quedan fuera por no existir la función:** ruido en la grabación (no hay grabación) y guion que excede el tiempo (no hay guion ni cronómetro).

---

## Resultado de la comprobación

| Tarea | Sub-tareas comprobadas | Resultado |
|---|---|---|
| 1. Revisión de un correo formal | 4 | **4 de 4** (el contexto está a 3 clics: Más apoyo → Herramientas avanzadas → Criterios, con 5 campos editables) |
| 2. Práctica de conversación escrita | 4 + sin voz | **5 de 5** |
| 3. Vocabulario en contexto | 4 | **4 de 4** |
| 4. Dudas rápidas | 3 | **3 de 3** |
| 5. Ensayo de una presentación formal | 4 | **4 de 4** |
| Inicio y historial | 3 | **3 de 3** (5 tareas visibles; sin chats de "Reseña" ni "Guion"; el chat "Presentación formal" abre su escenario) |
| Excepciones comprobadas | 5 | **5 de 5** (concordancia, bloqueo mental, y 3 de guardado: sobrevive a recargar, correcciones persisten y borrar datos deja todo en cero) |

Registro completo en `evidencia-simulacion/tareas2/resultados.json`; capturas en `evidencia-simulacion/tareas2/`.

---

## Qué se cambió en la interfaz para que esto sea cierto

1. **Nombres:** las 4 pastillas de la cabecera, el inicio y el historial usan los nombres nuevos (*Revisión de correo*, *Práctica de conversación*, *Vocabulario en contexto*, *Dudas rápidas*). El inicio muestra las 5 tareas con su objetivo y duración.
2. **Quinta tarea:** la tarjeta *Ensayo de una presentación formal* abre la práctica de conversación con el escenario de presentación ya elegido, y "Tu meta" pasa a decir "Ensayar tu presentación formal de 3 minutos".
3. **Historial sin engaños:** se quitaron "Reseña de una serie" y "Guion de exposición", que abrían el correo. Se agregó "Presentación formal", que abre su escenario.
4. **Sin micrófono:** se retiró el botón de voz, que grababa 4 segundos y no producía nada, y los textos que lo prometían. Las tareas ya no incluyen voz.
5. **Guardado automático** en el navegador de palabras, chats, correcciones, escenario y preferencias, con "Borrar mis datos" en Configuración.

## Lo que queda fuera (para decidir con tu docente)

- **Reseña de película o serie** y **exposición oral con guion:** no se construyeron. Para cumplirlas con sus nombres originales haría falta una plantilla por tipo de texto, un formulario de planificación, un borrador editable con secciones y, para la exposición, un cronómetro.
- **Evaluación de la voz** (pausas, errores, pronunciación): haría falta una grabación real con transcripción o una simulación completa con resultado.
- **Escribir el correo desde cero:** el borrador es un ejemplo fijo; no se puede editar.
- **Crear una oración propia** en Vocabulario, y **pegar un artículo propio.**

## Límites
- Todo es una demo con datos fijos: varias respuestas del tutor son enlatadas y los chats de una misma actividad comparten estado.
- Las comprobaciones son automatizadas y verifican que la función existe y responde; no miden si la estudiante la entiende. Falta validar con 3 a 5 estudiantes.
