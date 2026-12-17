# Revisión exigente de "Tutor IA · Lingua IA"

**Meta del usuario:** una estudiante hispanohablante de nivel A2–B1 quiere practicar inglés en sesiones cortas (5 a 15 min). En Redacción, la meta es **enviar un correo claro y cortés a su profesora**; en Conversación, **responder con seguridad en un escenario**; en Lecciones, **entender y guardar palabras de una lectura**; en Dudas, **resolver una duda y volver a su práctica**.

**Qué se revisó:** la rama `mejoras-ihc` tal como está hoy (commit `7ff4f4c` más el botón "Nuevo chat", aún sin commit), en **los cuatro modos**, el panel "Más apoyo", los modales ("Ver proceso", "Buscar sinónimos", "Exportar resumen", reglas, configuración), la ayuda contextual, el micrófono, el teclado y seis tamaños de pantalla (1440×900, 1366×768, 1280×720, 1024×768, 720×450 y 390×844). Las revisiones anteriores se concentraron en Redacción; esta es la primera que audita los otros tres modos y los modales.

**Marcos aplicados (todos los de la skill):** Gestalt, las 10 heurísticas de Nielsen, Johnson (los 12 temas y el checklist de los capítulos 1 a 8), leyes cognitivas (Fitts, Hick, Miller, Jakob, Doherty, carga cognitiva, Tesler), accesibilidad WCAG 2.2 AA, confianza y control en IA, la investigación de `investigacion-ia-idiomas.md` y los métodos KLM y Fitts.

**Método:** ejecución en Chrome automatizado (Playwright) con mediciones del DOM: tamaños de fuente, contraste de cada texto visible contra su fondo real, tamaño de cada control, nombres accesibles, encabezados, orden de tabulación, foco en modales, altura útil del chat y errores de consola. Lo marcado como **medido** sale de esa ejecución; lo marcado como **inferido** es juicio experto y debe validarse con usuarios. Capturas y datos crudos en `evidencia-simulacion/exigente/` (`full.json`).

---

## Resumen

La interfaz mejoró mucho respecto de la versión original: en los cuatro modos hay **0 textos menores a 12 px, 0 textos bajo 4,5:1 de contraste, 0 controles sin nombre accesible, 0 elementos clicables que no sean botones, 0 IDs duplicados y 0 errores de consola** (medido). Redacción asistida, que fue el foco de las rondas anteriores, está sólida: tiene meta visible, siguiente paso y un cierre claro.

La revisión exigente encuentra que **el resto de la interfaz no está al mismo nivel**. Los cuatro problemas más importantes son:
1. **Con zoom al 200 % (o en pantallas bajas) el chat queda en 95 px de alto**: la cabecera, las etapas, la meta y el compositor ocupan 347 de 450 px.
2. **El micrófono de Conversación no produce nada**: graba 4,2 s y dice "Grabación guardada (mock)", pero no aparece lo que dijiste ni retroalimentación. El modo de hablar no se puede usar hablando.
3. **La barra de etapas parece navegación, pero no navega**: al pulsar "Planificar" cambia el número activo y el contenido sigue idéntico.
4. **Los modales no retienen el foco ni lo devuelven** al botón que los abrió.

Además hay contenido duplicado en Lecciones, Conversación y Dudas, cifras que se contradicen en Conversación (10 preguntas o 4), un "Exportar resumen" que entrega JSON en crudo con jerga de investigación, y una lista de sinónimos con errores de registro.

---

## Tabla de cumplimiento

### Heurísticas de Nielsen

| Heurística | Estado | Evidencia |
|---|---|---|
| 1. Visibilidad del estado | Parcial | Redacción: meta, progreso, "escribiendo", Detener ✓. Conversación: el micrófono no muestra resultado ni tiempo; la etapa activa puede no coincidir con el contenido (H4) |
| 2. Correspondencia con el mundo real | Parcial | Vista inicial sin jerga ✓. Modales con "WAITGPT", "GU ET AL. · SIDE QUERY", "riesgos WoZ", "Resumen mock"; avisos con "(mock)"; etiquetas "INTERVIEWER IA · SPEAKING" |
| 3. Control y libertad | Parcial | Detener, Regenerar, Deshacer, Nuevo chat ✓. No se puede editar un mensaje enviado ni borrar un chat |
| 4. Consistencia y estándares | Parcial | Posición de controles idéntica en los 4 modos ✓ (medido). "Versiones" frente a "Ver ramas"; "10 preguntas" frente a "4 preguntas"; "Reescritura completa" en modos donde no hay nada que reescribir |
| 5. Prevención de errores | Parcial | Nada destructivo en la vista principal ✓. "Nuevo chat" reinicia sin confirmar; en el demo no se pierde nada, en un producto sí |
| 6. Reconocer en vez de recordar | Cumple | Chats visibles, niveles de ayuda, preguntas rápidas, etapas |
| 7. Flexibilidad y eficiencia | Parcial | Enter envía ✓; sin atajos para aceptar o rechazar; con zoom 200 % la interfaz no se adapta (H1) |
| 8. Diseño estético y minimalista | Parcial | Redacción limpia; Lecciones, Conversación y Dudas repiten contenido entre el chat y el panel (M1); 3 botones primarios en Redacción |
| 9. Recuperarse de errores | Cumple | "Detenido" y "Sin conexión" con Reintentar, conservando el texto |
| 10. Ayuda y documentación | Cumple | "Ayuda para este paso" con contenido por etapa; reglas con ejemplo correcto e incorrecto |

### Gestalt

| Principio | Estado | Evidencia |
|---|---|---|
| Proximidad | Cumple | Acciones de respuesta a 8 px de su mensaje y 24 px del siguiente |
| Similitud | Parcial | Estilo único de acciones ✓. Las 3 cajas de "Escenario" del panel lucen igual que los chips del chat y hacen lo mismo (duplicado) |
| Región común | Cumple | Barra izquierda, chat y panel derecho separados por borde y fondo |
| Continuidad | Cumple | Etapas conectadas; columnas alineadas |
| Figura-fondo | Cumple | Modales y hoja inferior como capa con fondo oscurecido |
| Cierre | Cumple | El degradado de los niveles de ayuda sugiere que hay más |
| Foco / punto focal | Parcial | Redacción: la tarjeta de corrección domina ✓. Dudas: el chat está casi vacío y el foco visual se va al panel derecho, que ya contiene las respuestas |
| Simetría y orden | Cumple | Tres columnas estables en todos los modos |
| Destino común | No aplica | Sin animaciones relacionadas |

### Johnson (*Designing with the Mind in Mind*): los 12 temas

Los capítulos 1 a 8 se evaluaron punto por punto en `revision-interfaz.md`. Aquí se resume el estado actual de todos los temas, incluidos los 9 a 12, que no tenían checklist.

| Tema | Estado | Evidencia |
|---|---|---|
| 1. Percibimos lo que esperamos | Parcial | La barra de etapas parece pestañas navegables y no lo es (H4); cifras distintas para la misma sesión (M2) |
| 2. Visión optimizada para estructura | Cumple | Ver tabla de Gestalt |
| 3. Buscamos estructura visual | Parcial | 0 `h1` y 0 `h2` en todos los modos (medido); contenido repetido (M1) |
| 4. Visión del color limitada | Cumple | Marcas con forma además de color; verificado en escala de grises y daltonismo |
| 5. Visión periférica pobre | Parcial | Avisos sobre el compositor ✓; con zoom 200 % el aviso tapa la mitad del chat visible (H1) |
| 6. Leer no es natural | Parcial | Tamaño y contraste ✓ (medido). Jerga en modales y JSON en "Exportar"; cuerpo de 14,5 px frente a los 16 px que pide la skill |
| 7. Atención limitada, memoria imperfecta | Parcial | Redacción muestra lo hecho y lo que falta ✓; los otros modos solo dicen "Etapa N de 4" (M3) |
| 8. La atención moldea la acción | Parcial | Redacción completa el ciclo meta, ejecutar, evaluar ✓; Conversación no cierra el ciclo porque hablar no produce evaluación (H3) |
| 9. Reconocer es fácil, recordar es difícil | Cumple | Opciones visibles, ejemplos de preguntas, historial |
| 10. Lo aprendido es fácil; calcular es difícil | Cumple | Convenciones de chat conocidas; "Copiar correo final" evita ensamblar el texto a mano |
| 11. Factores del aprendizaje | Parcial | Retroalimentación inmediata ✓; no hay introducción la primera vez: se entra a mitad de una revisión, en la etapa 3 |
| 12. Requisitos de tiempo | Parcial | Respuesta en 850 ms con indicador y Detener ✓ (umbral de Doherty); la grabación no muestra tiempo transcurrido |

### Leyes cognitivas

| Ley | Estado | Evidencia |
|---|---|---|
| Fitts | Parcial | Niveles de ayuda: ID de 3,42 a 3,09 bits al pasar de 28 a 36 px (medido). "Buscar sinónimos", el botón primario más lejano, tiene el ID más alto: 4,59 bits desde la tarjeta |
| Hick | Parcial | 3 acciones por tarjeta ✓; 4 niveles de ayuda en modos donde 1 o 2 no aplican (M4) |
| Miller | Parcial | El mismo progreso en 4 lugares en Redacción (M8) |
| Jakob | Cumple | Historial a la izquierda con "Nuevo chat" arriba; entrada abajo; Enter envía |
| Doherty | Cumple | Indicador inmediato; respuesta en 850 ms |
| Carga cognitiva | Parcial | Una corrección a la vez ✓; 3 botones primarios a la vez en Redacción (M7) |
| Tesler | Cumple | El sistema arma el correo final |

### Accesibilidad (WCAG 2.2 AA)

| Criterio | Estado | Medido |
|---|---|---|
| 1.3.1 Información y relaciones | Parcial | 0 `h1`, 0 `h2`; pestañas sin `tabpanel` |
| 1.4.3 Contraste mínimo | Cumple | 0 textos bajo 4,5:1 en los 4 modos y en "Más apoyo" |
| 1.4.4 / 1.4.10 Cambio de tamaño y reflujo | **No cumple** | A 720×450 (1440×900 con zoom 200 %) el chat mide 95 px |
| 2.1.1 Teclado | Cumple | Todo lo clicable es `button`; sin `div` con acción |
| 2.4.1 Evitar bloques | No cumple | Sin enlace "Saltar al contenido"; 19 Tabs hasta "Usar esta sugerencia" |
| 2.4.3 Orden del foco | **No cumple** | Modal: 3 de 12 Tabs quedan dentro; al cerrar, el foco va a un chat de la barra |
| 2.4.7 Foco visible | Cumple | Anillo de 2 px |
| 2.5.3 Etiqueta en el nombre | No cumple | Botón visible "Ayuda para este paso", nombre accesible "Sugerencias para este paso" |
| 2.5.8 Tamaño del objetivo (mínimo 24 px) | No cumple | Interruptor "Resaltar lo revisado" de 36×20 px |
| 4.1.2 Nombre, función, valor | Parcial | Todo tiene nombre ✓; `role="tab"` sin `aria-controls`, y "Más apoyo" dentro del `tablist` sin ser pestaña |
| 4.1.3 Mensajes de estado | Cumple | Región `aria-live` única |

### Confianza y control en IA

| Eje | Estado | Evidencia |
|---|---|---|
| Identificación y expectativas | Parcial | "La IA puede equivocarse" ✓; no hay una explicación inicial de qué puede y qué no puede hacer el tutor |
| Transparencia y verificabilidad | Parcial | "Por qué" y "También válido" ✓; sinónimos sin registro ni recomendación, con un error (M6) |
| Control del usuario | Parcial | Detener, Regenerar, aceptar y rechazar ✓; sin editar mensaje enviado |
| Retroalimentación y estado | Parcial | Texto ✓; voz sin resultado (H3) |
| Presentación de la respuesta | Cumple | Respuestas cortas, etiquetadas y con acciones a mano |
| Privacidad y datos | No cumple | Historial con dispositivo de cada sesión y sin opción para borrar un chat |
| Adecuación a la tarea | Parcial | Redacción ✓; Exportar entrega JSON técnico en vez del resumen que la estudiante usaría (M5) |

---

## Hallazgos (por severidad)

### [Alto] H1. Con zoom al 200 % o en pantallas bajas el chat queda inutilizable
- **Dónde:** layout general. Medido a 720×450 (equivale a 1440×900 con zoom 200 %): cabecera 64 px + etapas 84 + "Tu meta" 60 + compositor 139 = **347 de 450 px**; el chat queda en **95 px**, menos que una tarjeta de corrección. A 1280×720 el chat mide 393 px y a 1366×768, 441 px.
- **Principio:** WCAG 1.4.4 y 1.4.10 (reflujo): ampliar al 200 % no debe impedir leer el contenido. Johnson cap. 6: tamaño adecuado para el lector previsto, y quien amplía es justamente quien más lo necesita.
- **Efecto:** una persona con baja visión, o en un portátil de poca altura con la ventana partida, ve la cabecera y el compositor, pero casi nada del chat. Tiene que desplazar 95 px cada vez.
- **Corrección:** con `@media (max-height: 600px)`: dejar que toda la columna se desplace como una página (cabecera, etapas y meta salen de la vista al bajar) y fijar solo el compositor; reducir "Tu meta" a una línea; ocultar la línea de atajos bajo el compositor; mostrar los niveles de ayuda como un botón "Ayuda: Pista ▾".
- **Respaldo:** Norma + Medido.

### [Alto] H2. Los modales no retienen el foco ni lo devuelven al cerrar
- **Dónde:** todos los modales (`openModal` / `closeModal` en `js/app.js`). Medido: de 12 pulsaciones de Tab, solo 3 quedan dentro del modal; al cerrar con Escape, el foco va a un chat de la barra izquierda, no al botón "Ver proceso" que lo abrió.
- **Principio:** WCAG 2.4.3 (orden del foco). El modal declara `aria-modal="true"`, pero el teclado recorre lo que hay detrás. Nielsen 3: la salida debe dejar a la persona donde estaba.
- **Efecto:** con teclado o lector de pantalla se termina interactuando con la interfaz oscurecida; al cerrar se pierde el lugar y hay que volver a buscarlo.
- **Corrección:** guardar `document.activeElement` al abrir y devolverle el foco al cerrar; marcar `.app` con `inert` mientras el modal está abierto (o atrapar Tab y Shift+Tab dentro de `.modal`).
- **Respaldo:** Norma + Medido.

### [Alto] H3. En Conversación, hablar no produce nada
- **Dónde:** botón de micrófono en el modo Conversación (`toggleMic`). Medido: al grabar aparece "Grabando… habla con naturalidad (mock).", a los 4,2 s "Grabación guardada (mock).", y el chat sigue con **1 mensaje antes y después**. No hay transcripción, retroalimentación ni minutos hablados.
- **Principio:** Johnson cap. 8: el ciclo meta, ejecutar, evaluar se corta si la acción no produce evaluación. Nielsen 1: estado del sistema. `ia-confianza.md`, retroalimentación. La guía del proyecto pide "botón de micrófono grande" e "indicador de progreso de minutos hablados".
- **Efecto:** el modo cuya meta es "responder con seguridad" no permite practicar hablando, que es lo que promete. La estudiante solo puede escribir, igual que en Dudas.
- **Corrección (sigue siendo un demo):** al detener la grabación, insertar su mensaje con una transcripción simulada y una tarjeta breve: "Se entendió bien · 1 palabra para practicar: *experience* /ɪkˈspɪəriəns/ · 0:42 min hablados". Durante la grabación, mostrar el tiempo (0:03) y la etiqueta "Detener grabación" junto al botón. Quitar "(mock)" de los avisos.
- **Respaldo:** Libro + Guía + Medido.

### [Alto] H4. La barra de etapas parece navegación, pero no cambia el contenido
- **Dónde:** botones de etapa (`set-stage`). Medido: al pulsar "Planificar", la etapa 1 queda marcada como activa, pero el chat y el panel no cambian (452 y 505 caracteres antes y después) y "Tu meta" sigue diciendo "0 de 4 correcciones revisadas · Siguiente: Concordancia verbal". La captura `etapa-planificar.png` muestra "Planificar" activa con la tarjeta de revisión debajo.
- **Principio:** Johnson cap. 1: los elementos ambiguos llevan a interpretar mal; cap. 8: el estado debe ser fiel para que el rastro hacia la meta sea creíble. Nielsen 1 y 4. La guía del proyecto dice que la IA no pasa de etapa sin que la persona confirme; aquí se puede "saltar" a cualquier etapa sin efecto.
- **Efecto:** la interfaz informa una etapa que no es la real. Si la estudiante pulsa "Cerrar" esperando terminar, no pasa nada; si pulsa "Planificar", cree que volvió a planificar.
- **Corrección:** dos opciones. (a) Que las etapas sean un **indicador**, no botones (`aria-current="step"`), y se avance solo con acciones de la tarea ("Ir a Cerrar"). (b) Que cada etapa muestre su vista: Planificar (destinatario, objetivo, tono), Borrador, Revisar, Cerrar (tarjeta final). La (a) es la más barata y elimina el engaño.
- **Respaldo:** Libro + Guía + Medido.

### [Medio] M1. Contenido duplicado entre el chat y el panel en Lecciones, Conversación y Dudas
- **Dónde:** **Lecciones**: el artículo completo y las 5 palabras aparecen en el chat y otra vez en el panel. **Conversación**: los 3 escenarios aparecen como chips en el chat y como tarjetas en el panel. **Dudas**: las 3 preguntas rápidas son chips en el chat y sus respuestas ya están escritas en el panel.
- **Principio:** Johnson cap. 3 y 6 (sin repetición), cap. 7 (rutas competidoras), Nielsen 8. Gestalt, foco: en Dudas el punto focal pasa al panel.
- **Efecto:** doble lectura y duda sobre dónde actuar. En Dudas, la respuesta se ve antes de preguntar, así que el chat pierde sentido.
- **Corrección:** el panel muestra lo complementario: en Lecciones, las palabras **guardadas** y su repaso; en Conversación, la rúbrica y las palabras clave del escenario (lo que pide la guía); en Dudas, el historial de dudas resueltas.
- **Respaldo:** Libro + Guía + Medido.

### [Medio] M2. Conversación se contradice: "10 preguntas" o "4 preguntas"
- **Dónde:** el objetivo del chat y la tarjeta "Entrevista de trabajo" dicen "Responder 10 preguntas"; "Plan de la sesión" dice "4 preguntas · 5–10 minutos".
- **Principio:** Johnson cap. 1 (consistencia), Nielsen 4.
- **Efecto:** no sabe cuánto le falta ni cuánto tiempo reservar, y baja la confianza en lo demás que dice el tutor.
- **Corrección:** un solo número (la guía dice 10) y mostrarlo como progreso en "Tu meta": "Pregunta 2 de 10".
- **Respaldo:** Libro + Guía.

### [Medio] M3. Fuera de Redacción, "Tu meta" no muestra progreso real
- **Dónde:** franja "Tu meta" en Conversación, Lecciones y Dudas: solo "Etapa N de 4 · Ahora: <etapa>". Como las etapas no cambian el contenido (H4), el dato no informa nada.
- **Principio:** Johnson cap. 7 y 8: mostrar lo hecho y lo que falta. Teoría de metas: progreso concreto (respaldo de segunda mano, ver `investigacion-ia-idiomas.md`).
- **Corrección:** progreso propio de cada modo: Conversación "Pregunta 2 de 10 · 1:20 min hablados"; Lecciones "2 de 5 palabras guardadas"; Dudas "1 duda resuelta · Volver a Redacción".
- **Respaldo:** Libro + Inferencia.

### [Medio] M4. "Nivel de ayuda" con "Reescritura completa" en modos donde no hay nada que reescribir
- **Dónde:** compositor de Conversación, Lecciones y Dudas.
- **Principio:** Johnson cap. 1: cada control debe mapear a una meta posible. Ley de Hick: opciones que no aplican alargan la decisión. Nielsen 2.
- **Corrección:** niveles por modo. Conversación: "Pista · Frase de ejemplo · Respuesta modelo"; Lecciones: "Pista · Definición · Ejemplo"; Dudas: ocultarlos.
- **Respaldo:** Libro + Guía.

### [Medio] M5. "Exportar resumen" entrega JSON técnico con jerga, aunque el Modo evaluación esté apagado
- **Dónde:** modal de exportar: encabezado "WAITGPT · EXPORTAR RESUMEN", texto "Resumen mock … riesgos WoZ" y un bloque JSON con `workflow`, `rama`, `supuestos`. El modal de sinónimos muestra "GU ET AL. · SIDE QUERY DE VOCABULARIO". Los encabezados de los modales no pasan por el Modo evaluación, que solo oculta las etiquetas `.paper-tag`.
- **Principio:** Johnson cap. 6 (sin jerga), Nielsen 2 y 8. Adecuación a la tarea (`ia-confianza.md` §7).
- **Efecto:** la estudiante recibe un archivo que no puede leer ni entregar.
- **Corrección:** el resumen visible es legible (correo final, correcciones aceptadas con su regla, palabras nuevas) con "Copiar" y "Descargar .txt". El JSON y los nombres de papers solo con Modo evaluación activado.
- **Respaldo:** Libro + Guía.

### [Medio] M6. La lista de sinónimos tiene un error de significado y otro de registro, y no se puede usar
- **Dónde:** modal "Buscar sinónimos": propone "demanding" como sinónimo de "important" (significa "exigente") y "be okay with" para "agree" (informal en un correo a una profesora). Elegir uno muestra "añadido a criterios (mock)" y no cambia el texto.
- **Principio:** `ia-confianza.md`, transparencia y calidad: una respuesta incorrecta con aspecto seguro induce errores. Liu y Yu (2022): ayudar a verificar la exactitud de la retroalimentación automática (respaldo Parcial). Nielsen 2 ("criterios" es jerga) y 3.
- **Corrección:** quitar "demanding"; agrupar por registro ("Formal: relevant, significant · Informal: big"); marcar el recomendado para este correo; acción "Usar en mi texto" que reemplace la palabra y se pueda deshacer.
- **Respaldo:** Guía + Parcial.

### [Medio] M7. Tres botones primarios compiten en Redacción
- **Dónde:** "Usar esta sugerencia", Enviar y "Buscar sinónimos" (medido).
- **Principio:** Johnson cap. 7 (una llamada principal) y carga cognitiva. Fitts: "Buscar sinónimos" es el primario más difícil de alcanzar desde la tarjeta (ID 4,59 bits).
- **Corrección:** "Buscar sinónimos" en estilo secundario. Enviar puede seguir relleno porque vive en otra zona (el compositor).
- **Respaldo:** Libro + Medido.

### [Medio] M8. El mismo progreso aparece 4 veces en Redacción
- **Dónde:** "0 de 4 correcciones revisadas" (Tu meta), "Paso 1 de 4" (tarjeta), "0 de 4" y "0 de 4 pasos revisados" (Tu avance). Medido.
- **Principio:** Johnson cap. 3 y 6 (repetición), ley de Miller y carga extrínseca.
- **Corrección:** quitar la tarjeta "Tu avance": "Tu meta" ya da el número y el siguiente paso, y "Paso 1 de 4" da la posición dentro de la tarjeta.
- **Respaldo:** Libro + Medido.

### [Medio] M9. Sin encabezados `h1` ni `h2` en ningún modo
- **Dónde:** medido: 0 `h1`, 0 `h2` y 4 `h3` en cada modo, más algún `h4`.
- **Principio:** WCAG 1.3.1; `accesibilidad.md` (encabezados jerárquicos); Johnson cap. 3 (jerarquía informativa para lectores de pantalla).
- **Efecto:** quien usa lector de pantalla no puede saltar por secciones ("Chats recientes", "Tu meta", "Tu texto").
- **Corrección:** `h1` oculto visualmente con "Lingua IA · Tutor de inglés"; `h2` en "Chats recientes", la tarjeta activa y el título del panel; `h3` dentro.
- **Respaldo:** Norma + Medido.

### [Medio] M10. Pestañas del panel mal declaradas
- **Dónde:** `#aside-tabs`: los botones tienen `role="tab"` sin `aria-controls`, no existe ningún `role="tabpanel"` y "Más apoyo" vive dentro del `tablist` aunque no es una pestaña: cambia el conjunto de pestañas ("Tu texto · Reglas · Herramientas avanzadas").
- **Principio:** WCAG 4.1.2 (nombre, función, valor). Johnson cap. 1: un control que cambia de función es ambiguo.
- **Corrección:** `aria-controls` hacia un contenedor `role="tabpanel"`; "Más apoyo" fuera del `tablist`, como botón con `aria-expanded`; navegación con flechas entre pestañas.
- **Respaldo:** Norma + Medido.

### [Medio] M11. Interruptor de 20 px de alto y tamaños por debajo de lo que pide la skill
- **Dónde:** interruptor "Resaltar lo revisado" de 36×20 px (no llega al mínimo AA de 24 px). Además, 28 de 36 controles de Redacción miden menos de 44 px, y el cuerpo de los mensajes usa 14,5 px cuando `accesibilidad.md` recomienda 16 px.
- **Principio:** WCAG 2.5.8; ley de Fitts; Johnson cap. 6.
- **Corrección:** interruptor de 44×24 px con toda la fila como área de clic; cuerpo de mensajes a 16 px; en táctil (`pointer: coarse`), objetivos de 44 px.
- **Respaldo:** Norma + Medido.

### [Bajo] B1. El nombre accesible del botón de ayuda no coincide con su texto
- **Dónde:** texto visible "Ayuda para este paso"; `aria-label` "Sugerencias para este paso" (medido).
- **Principio:** WCAG 2.5.3 (la etiqueta visible debe estar en el nombre).
- **Efecto:** quien usa control por voz dice "Ayuda para este paso" y no se activa.
- **Corrección:** quitar el `aria-label` o igualarlo al texto visible.

### [Bajo] B2. Sin "Saltar al contenido"
- **Dónde:** orden de tabulación medido: configuración, 4 modos, ayuda, "Nuevo chat", 5 chats, 4 etapas, "Ver proceso" y "Mostrar explicación" antes del botón principal de la tarjeta; "Usar esta sugerencia" es el Tab 19.
- **Principio:** WCAG 2.4.1.
- **Corrección:** enlace oculto que aparece con el foco, "Saltar a la corrección", como primer elemento.

### [Bajo] B3. Información solo con el ratón y estados internos en inglés
- **Dónde:** los segmentos de "Tu avance" tienen `title="Gramática: pending"` (estado interno, en inglés); las marcas del texto muestran su tipo solo al pasar el ratón.
- **Principio:** Nielsen 2 y 4; WCAG 2.1.1 (lo que da el `title` no llega por teclado).
- **Corrección:** traducir los estados ("Pendiente", "Aceptada") y exponer el tipo de la marca con texto o `aria-describedby`.

### [Bajo] B4. Etiquetas del sistema en inglés dentro de una interfaz en español
- **Dónde:** "INTERVIEWER IA · SPEAKING", "TUTOR IA · READING".
- **Principio:** Nielsen 4; Johnson cap. 6 (vocabulario familiar para una A2).
- **Corrección:** "Entrevistadora IA · Conversación", "Tutor IA · Lectura". El inglés queda en el contenido que se practica.

### [Bajo] B5. Terminología inconsistente: "Versiones" y "ramas"
- **Dónde:** la cabecera dice "Probar otra versión" y "Versiones"; "Ver proceso" dice "Ver ramas"; Exportar dice "rama".
- **Principio:** Nielsen 4.
- **Corrección:** usar "versiones" en todas partes.

### [Bajo] B6. "Nuevo chat" no avisa que reinicia la actividad
- **Dónde:** "Nuevo chat" reinicia las correcciones de la actividad actual sin confirmar. En este demo los chats de una misma actividad comparten estado.
- **Principio:** Nielsen 5 (prevención de errores) y 3.
- **Corrección:** en un producto real, cada chat guarda su contenido y no hace falta confirmar. En el demo, ofrecer "Deshacer" en el aviso durante unos segundos.

### [Bajo] B7. No se puede borrar un chat y el historial muestra el dispositivo
- **Dónde:** barra de chats recientes ("Laptop", "Celular").
- **Principio:** `ia-confianza.md` §6 (privacidad: poder borrar el historial).
- **Corrección:** menú "…" en cada chat con "Eliminar" y confirmación (Nielsen 5); mostrar el dispositivo solo si aporta.

### [Bajo] B8. Sin presentación inicial del tutor
- **Dónde:** la sesión arranca en la etapa 3 de una revisión ya empezada.
- **Principio:** Amershi G1 (aclarar qué puede hacer el sistema); Johnson tema 11 (factores del aprendizaje).
- **Corrección:** al crear un "Nuevo chat", un mensaje de bienvenida de dos líneas: qué hace el tutor, qué no hace y un ejemplo de pedido.

### [Bajo] B9. Sin modo oscuro
- **Principio:** Johnson cap. 4 (condiciones externas: luz ambiental y modo oscuro).
- **Corrección:** tokens ya definidos en `:root`; añadir sus valores para `prefers-color-scheme: dark` y verificar el contraste otra vez.

## Actualización: estado tras la cuarta ronda

Después de esta revisión se aplicó la cuarta ronda (inicio, pantalla enfocada y paleta Tinta), detallada con su justificación en `revision-interfaz.md`. Estado de cada hallazgo, verificado en el navegador:

| Hallazgo | Estado | Qué cambió |
|---|---|---|
| H1 Zoom 200 % | **Mejorado, sigue abierto** | El chat pasó de 95 a 148 px a 720×450 (y de 441 a 517 px a 1366×768) al quitar la fila de ayuda, la tarjeta de avance y la caja de la meta. Falta el diseño para pantallas bajas |
| H2 Foco en modales | Abierto | Sin cambios |
| H3 Micrófono sin resultado | **Parcial** | Los avisos ya no dicen "(mock)"; sigue sin transcripción ni retroalimentación |
| H4 Etapas que no navegan | **Resuelto** | Son un indicador con `aria-current="step"`; 0 etapas pulsables |
| M1 Contenido duplicado | **Resuelto** | El panel complementa: Palabras clave, Tus palabras, Tus dudas |
| M2 10 frente a 4 preguntas | **Resuelto** | 4 en todos los lugares; la última pregunta avisa |
| M3 Meta sin progreso real | **Resuelto** | Progreso propio en cada modo |
| M4 Niveles de ayuda sin sentido | **Resuelto** | Solo en Redacción, dentro de la tarjeta |
| M5 Exportar con JSON y jerga | Abierto | Sin cambios |
| M6 Sinónimos con errores | Abierto | Sin cambios |
| M7 Tres botones primarios | **Resuelto** | 2 (la acción de la tarjeta y Enviar) |
| M8 Progreso repetido | **Resuelto** | De 4 a 2 indicadores |
| M9 Sin `h1` ni `h2` | **Parcial** | El inicio tiene `h1` y `h2`; la pantalla de trabajo aún no |
| M10 Pestañas mal declaradas | Abierto | Sin cambios |
| M11 Interruptor de 20 px | **Parcial** | Ya no está en la vista normal (pasó a "Más apoyo"); los "Guardar" nuevos miden 32 px |
| B1 Nombre accesible del botón de ayuda | **Resuelto** | Igual al texto visible |
| B2 Sin "Saltar al contenido" | **Mejorado** | Sin la lista de chats ni las etapas pulsables, "Usar esta sugerencia" pasó del Tab 19 al 16 desde el principio de la página; falta el enlace |
| B3 `title` solo con ratón | **Parcial** | Se quitó la tarjeta con estados en inglés; las marcas del texto siguen con `title` |
| B4 Etiquetas en inglés | **Resuelto** | "Entrevistadora IA · Conversación", "Tutor IA · Lectura" |
| B5 "Versiones" y "ramas" | **Parcial** | "Ver versiones" en el menú; el JSON de Exportar aún dice "rama" |
| B6 Nuevo chat sin aviso | Abierto | Sin cambios |
| B7 Borrar chats | Abierto | Sin cambios |
| B8 Sin presentación inicial | **Resuelto** | Pantalla de inicio con "Cómo te ayuda el tutor" |
| B9 Sin modo oscuro | Abierto | La paleta ya está en tokens, lo que facilita añadirlo |

**Recuento:** 10 resueltos, 7 mejorados o parciales y 7 abiertos. Lo abierto de mayor impacto sigue siendo H2 (foco en modales), H3 (voz) y H1 (zoom).

---

## Medición de eficiencia

### KLM (usuario experto, sin errores; operadores de `metodos-evaluacion.md`)

| Tarea | Antes (versión original) | Ahora | Cambio |
|---|---|---|---|
| Revisar 4 correcciones y obtener el correo final | 4 × (M P BB) = 10,60 s, más ir a "Versión final", seleccionar el texto y copiarlo: M P BB P B P B H K K = 6,01 s. **Total 16,61 s** | 4 × (M P BB) = 10,60 s, más "Copiar correo final": M P BB = 2,65 s. **Total 13,25 s** | **−20 %** en total y −56 % en el cierre |
| Hacer una pregunta de 30 caracteres y copiar la respuesta | M H K×30 K R(0,85) H, más seleccionar y copiar: P B P B H K K. **Total 15,04 s** | Igual hasta R, más "Copiar": P BB. **Total 12,98 s** | **−14 %** |
| Empezar un correo nuevo | No existía | M P BB = 2,65 s | Nueva capacidad |

M = 1,35 s, P = 1,1 s, B = 0,1 s, H = 0,4 s, K = 0,28 s. KLM no incluye el tiempo de lectura, que en esta interfaz es el mayor, así que un novato tardará más. Son predicciones, no mediciones con personas.

### Ley de Fitts (posiciones medidas a 1440×900; W = lado menor del objetivo)

| Movimiento | D | W | ID (bits) |
|---|---|---|---|
| "Usar esta sugerencia" → "Mantener mi frase" | 142 | 36 | 2,31 |
| "Usar esta sugerencia" → "Copiar correo final" | 253 | 36 | 3,00 |
| "Usar esta sugerencia" → nivel "Explicación" | 271 | 36 | **3,09** (antes, con 28 px: 3,42) |
| Campo de texto → Enviar | 419 | 44 | 3,40 (con Enter no hay movimiento) |
| "Usar esta sugerencia" → "Nuevo chat" | 488 | 40 | 3,72 |
| "Usar esta sugerencia" → "Buscar sinónimos" | 832 | 36 | **4,59**, el más difícil de los botones primarios |

Sin coeficientes a y b propios no se pueden dar segundos; la comparación entre ID sí es válida.

---

## Lo que ya funciona bien (no deshacer al corregir)

- **Base visual sana en todos los modos:** 0 textos menores a 12 px, 0 con contraste bajo, foco visible, todo operable con botones reales, sin errores de consola (medido).
- **Consistencia espacial:** los controles comunes están exactamente en el mismo lugar en los cuatro modos (medido).
- **Redacción asistida:** meta en una frase, siguiente paso, una corrección a la vez, niveles de ayuda graduales, "Por qué" y "También válido", Deshacer, y un cierre con "Copiar correo final".
- **Control sobre la IA:** Detener, Regenerar, Copiar, valorar y estados de error con Reintentar que conservan lo escrito.
- **Color accesible:** cada categoría se distingue por forma además de color, comprobado en escala de grises y con daltonismo simulado.
- **Navegación sin duplicados:** modos solo arriba; historial a la izquierda con "Nuevo chat"; en celular, panel de apoyo como hoja inferior y chats con el botón "Chats".
- **Lecciones:** el detalle de una palabra (significado en contexto, ejemplo del artículo, otro ejemplo y uso) está bien estructurado.

---

## Plan de mejoras

Ordenado por cuánto acerca a la estudiante a su meta y por esfuerzo. Los cambios rápidos tocan pocas líneas.

### Rápidas (minutos cada una)
1. **B1:** igualar el nombre accesible del botón de ayuda.
2. **M7:** "Buscar sinónimos" en estilo secundario.
3. **M8:** quitar la tarjeta "Tu avance".
4. **M2:** unificar a 10 preguntas en Conversación.
5. **B4 y B5:** traducir "INTERVIEWER IA · SPEAKING" y "READING" y unificar "versiones".
6. **B3:** traducir los estados internos de los `title`.
7. **M6 (parte):** quitar "demanding" y "be okay with" de los sinónimos.
8. **H3 (parte):** quitar "(mock)" de los avisos del micrófono.

### Medianas (menos de una hora cada una)
9. **H2:** foco atrapado en modales y devuelto al cerrar.
10. **H4:** convertir la barra de etapas en indicador no interactivo.
11. **M9 y B2:** encabezados `h1` y `h2` y enlace "Saltar a la corrección".
12. **M10:** pestañas con `tabpanel` y "Más apoyo" fuera del `tablist`.
13. **M11:** interruptor de 44×24 px y cuerpo de mensajes a 16 px.
14. **M4:** niveles de ayuda adaptados a cada modo.
15. **M5:** resumen exportable legible y JSON solo en Modo evaluación (incluidos los encabezados de los modales).

### Mayores (requieren diseño)
16. **H1:** diseño para pantallas bajas y zoom al 200 %.
17. **H3:** ciclo completo de voz en Conversación: transcripción, retroalimentación y minutos hablados.
18. **M1 y M3:** que el panel derecho complemente en lugar de repetir, y progreso real en cada modo.
19. **M6:** sinónimos por registro con "Usar en mi texto".
20. **B7 y B8:** borrar chats y presentación inicial del tutor.
21. **B9:** modo oscuro.

---

## Siguientes pasos para validar

1. **Prueba con 3 a 5 estudiantes** (ver `metodos-evaluacion.md`): tareas "Revisa tu correo y cópialo", "Practica la entrevista hablando" y "Resuelve una duda y vuelve a tu correo". Medir éxito, tiempo y dónde dudan. H3 y H4 son las predicciones más fuertes de esta revisión.
2. **Evaluación heurística independiente:** que dos integrantes del equipo revisen por separado con esta misma skill y luego consoliden; una sola persona detecta alrededor de un tercio de los problemas.
3. **Lector de pantalla:** recorrer los modales y la hoja inferior con VoiceOver después de corregir H2 y M10.

## Límites

- Es una evaluación experta con mediciones automatizadas, no una prueba con usuarios ni seguimiento ocular. Lo inferido debe comprobarse con personas.
- El contraste se calculó sobre el fondo real de cada texto; no se midió el contraste de bordes y controles no textuales (WCAG 1.4.11).
- Los datos son de demostración: varias respuestas son fijas y los chats de una misma actividad comparten estado. Los hallazgos describen lo que una persona vería al usarla.
- Las citas a Johnson provienen del resumen aportado por la persona usuaria; falta la página de su edición. Las fuentes de investigación tienen su estado de verificación en `investigacion-ia-idiomas.md`.
