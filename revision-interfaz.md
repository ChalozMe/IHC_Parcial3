# Revisión de "Tutor IA · Lingua IA" (versión actualizada)

**Interfaz:** asistente de IA para aprender inglés, con 4 modos (Conversación, Lecciones y repaso, Redacción asistida, Dudas rápidas). Cabecera, barra de etapas, chat central, panel lateral de apoyo y chats recientes.
**Usuaria y tarea:** estudiante hispanohablante de nivel A2 que redacta un correo de solicitud de prórroga y revisa las correcciones de la IA (aceptar, rechazar, pedir otra explicación).
**Marcos aplicados:** Gestalt, heurísticas de Nielsen, Johnson (*Designing with the Mind in Mind*), confianza y control en IA, y accesibilidad (contraste, teclado, objetivos táctiles).
**Método:** (1) lectura completa de HTML, CSS y JS con medición de contrastes y tamaños; (2) simulación de la usuaria en Chrome automatizado (Playwright) a 1440, 1024 y 390 px; (3) aplicación de las correcciones en la rama `mejoras-ihc` y repetición de la simulación para verificarlas.
**Estado:** los cambios están en la rama `mejoras-ihc`. El commit `2a35902` incluye las rondas 1 y 2; la auditoría de Johnson, la barra lateral de chats y esta documentación están sin commit. `main` no se modificó.

**Cuarta ronda (sin commit):** pantalla de inicio, pantalla de trabajo enfocada y paleta Tinta; ver "Cuarta ronda" más abajo.

**Cómo leer este informe:** cada cambio tiene su justificación en **"Por qué se hizo cada cambio"** (57 cambios, con el principio de la skill y la solidez del respaldo). "Hallazgos y qué se hizo" cuenta el problema y la verificación de la primera ronda; "Segunda ronda" y "Tercera ronda" cuentan lo que se agregó después; "Evaluación con el checklist de Johnson" mide el estado final punto por punto.

## Resumen

La base era sólida: paleta con significado estable, etapas visibles, corrección graduada (Pista → Explicación → Ejemplo → Reescritura), control sobre cada sugerencia con deshacer. Los problemas reales estaban en la **legibilidad** (38 textos de 9 a 11,5 px y un gris de 3,06:1), el **control sobre la IA** (sin detener, regenerar ni estado de error) y el **diseño en pantallas angostas** (el panel de apoyo desaparecía). Los tres se corrigieron y se verificaron en el navegador. Después se centró la interfaz en la **meta de la estudiante** (enviar un correo claro y cortés): franja "Tu meta" con siguiente paso, tarjeta final con "Copiar correo final", marcas distintas por forma además de color, menos avisos repetidos y una navegación sin duplicados (modos solo arriba, chats recientes en una barra lateral izquierda). Quedan pendientes menores y la validación con usuarios reales.

## Resultados medidos (antes → después)

| Medida | Antes | Después |
|---|---|---|
| Textos visibles menores a 12 px | 38 | **0** |
| Botones visibles menores a 32 px de alto | 16 | **1** (el interruptor "Resaltar lo revisado", 20 px) |
| Contraste de `--muted` sobre blanco | 3,06:1 | **5,4:1** (≥ 4,5:1 también sobre los fondos de la app) |
| Contraste del texto amarillo sobre su fondo | 3,26:1 | **5,3:1** |
| Indicador de foco | Anillo por defecto del navegador | Anillo propio de 2 px en el color de acento (teal; tinta desde la cuarta ronda) |
| Detener una respuesta en curso | No existe | Sí (el botón de enviar cambia a "Detener respuesta") |
| Acciones bajo cada respuesta de la IA | 0 | Copiar, Regenerar, 👍 y 👎 |
| Panel de apoyo a 1024 px y 390 px | Oculto, sin acceso | Hoja inferior con botón "Apoyo" |
| Interruptores de Configuración | 2 sin efecto | 2 funcionales |
| Errores en la consola / scroll horizontal | Ninguno / ninguno | Ninguno / ninguno |

## Tabla de cumplimiento (estado actual)

| Criterio | Antes | Ahora | Evidencia |
|---|---|---|---|
| Proximidad (Gestalt) | Parcial | Parcial | Tarjetas bien agrupadas. Acciones de respuesta a 8 px de su mensaje y 24 px del siguiente (nuevo). La barra de etapas aún reúne varias acciones |
| Similitud | Parcial | **Cumple** | Las cinco acciones de la etapa comparten un solo estilo secundario de 34 px |
| Región común | Cumple | Cumple | Tarjetas, burbujas y panel con fondo y borde propios |
| Continuidad / alineación | Cumple | Cumple | Columna central y etapas conectadas por línea |
| Figura-fondo | Cumple | Cumple | Burbuja del usuario oscura frente a la de la IA blanca |
| Foco / jerarquía | Parcial | Parcial | Una sola corrección a la vez (acierto). Siguen conviviendo cabecera, etapas, tarjeta y panel |
| Color no como único indicador | Parcial | Parcial | Las categorías llevan texto. El estado de etapa depende en parte del tono |
| Nielsen 1 · Visibilidad del estado | Parcial | **Cumple** | "Escribiendo…", etapas y botón de detener |
| Nielsen 3 · Control del usuario | Parcial | **Cumple** (parcial en edición) | Detener, reintentar, regenerar, deshacer. Falta editar un mensaje ya enviado |
| Nielsen 4 · Consistencia | Parcial | **Cumple** | Estilos de acción unificados |
| Nielsen 5 · Prevención de errores | No evaluable | No evaluable | No hay acciones destructivas en el demo |
| Nielsen 6 · Reconocer vs recordar | Cumple | Cumple | Niveles de ayuda, sugerencias e historial visibles |
| Nielsen 8 · Minimalismo | Parcial | **Cumple** | La vista inicial oculta las etiquetas de papers; "Modo evaluación" las muestra a pedido |
| Nielsen 9 · Recuperación de errores | No evaluable | **Cumple** | Estado "Detenido" y error sin conexión, ambos con Reintentar |
| Nielsen 10 · Ayuda | Cumple | Cumple | "Ayuda para este paso" y explicación por corrección |
| Johnson · lectura | No cumple | **Cumple** | Mínimo de 12 px |
| Johnson · visión periférica | Parcial | Parcial | Los avisos siguen siendo toast; la respuesta nueva se anuncia una vez |
| IA · transparencia | Parcial | **Cumple** (parcial) | "También válido:" en vocabulario y tono, aviso "La IA puede equivocarse". Aún no hay fuentes ni nivel de confianza |
| IA · control | Parcial | **Cumple** | Detener, regenerar, copiar y valorar |
| Accesibilidad · contraste | Parcial | **Cumple** | Medido sobre blanco y fondos de la app |
| Accesibilidad · teclado | Parcial | **Cumple** | Foco visible propio. Sin probar con lector de pantalla |
| Responsive | Parcial | **Cumple** | Hoja inferior, pie compacto, modo activo visible a 390 px |

## Hallazgos y qué se hizo

Cada hallazgo indica el problema encontrado, el principio, y el cambio aplicado con su verificación.

### 1. [Alto] Texto demasiado pequeño y grises con bajo contraste
- **Problema (medido):** 38 textos visibles entre 9 y 11,5 px. `--muted` (#8A94A6) daba 3,06:1 y el amarillo 3,26:1 (mínimo AA: 4,5:1). Se usaba en etiquetas, leyendas, placeholder y notas.
- **Principio:** Johnson, "leer no es natural" y "la visión del color es limitada"; WCAG 1.4.3.
- **Cambio:** piso de 12 px aplicado a 165 declaraciones; `--muted` → #5F6B7E y `--yellow` → #8A5A0B; se ajustaron las alturas fijas de chips, etiquetas y botones para que el texto no quede apretado.
- **Verificado:** 0 textos menores a 12 px; contrastes recalculados.

### 2. [Alto] La IA no se podía detener, regenerar ni reintentar
- **Problema:** `Chat.send` ponía "escribiendo…" y respondía a los 850 ms. El botón de enviar no cambiaba, las respuestas no tenían acciones y no existía estado de error.
- **Principio:** Nielsen 3 y 9; eje de control del usuario en IA; Johnson, "requisitos de tiempo".
- **Cambio:** botón de enviar → "Detener respuesta" mientras se genera; barra Copiar / Regenerar / 👍 / 👎 en cada respuesta (8 px del mensaje, 24 px antes del siguiente); mensaje "Detenido" y error sin conexión con "Reintentar" que conservan lo escrito.
- **Verificado en el navegador:** detener elimina el indicador y deja el mensaje con Reintentar; reintentar y regenerar producen una respuesta nueva; copiar llena el portapapeles; 👍 marca `aria-pressed="true"`.

### 3. [Alto] El panel de apoyo desaparecía en pantallas angostas
- **Problema:** por debajo de 1040 px el CSS ocultaba el panel lateral y el pie de chats recientes. La explicación, las reglas y el progreso quedaban inaccesibles en celular.
- **Principio:** Nielsen 7 y 6 (reconocer en vez de recordar); la guía del proyecto exige laptop y celular.
- **Cambio:** el panel pasa a hoja inferior (botón "Apoyo", cierre con Escape, con la capa oscura o con "Cerrar panel de apoyo"; oculta con `visibility` cuando está cerrada). El pie de chats recientes se conserva compacto. A 390 px el modo activo se desplaza a la vista, se quita el espaciador de la cabecera y la fila de niveles de ayuda lleva un degradado que indica que se desplaza.
- **Verificado:** a 1024 y 390 px el botón "Apoyo" abre la hoja (`visibility: visible`), sin scroll horizontal.

### 4. [Medio] Cinco estilos distintos para acciones del mismo nivel
- **Problema:** `Editar plan` (enlace), `Crear rama` (botón con borde), play (solo ícono) y `Ver proceso` tenían apariencias diferentes.
- **Principio:** similitud (Gestalt), Nielsen 4.
- **Cambio:** un solo estilo secundario de 34 px con texto visible; el play ahora dice "Reproducir"; "Crear rama" → "Probar otra versión" y "Ramas" → "Versiones" en el lenguaje de la usuaria.
- **Verificado:** capturas a 1440 y 390 px.

### 5. [Medio] Controles de Configuración sin efecto
- **Problema:** los dos interruptores estaban fijos en "activado" y no tenían manejador.
- **Principio:** Nielsen 4 y 5.
- **Cambio:** "Reducir movimiento" (arranca según `prefers-reduced-motion`) y "Modo evaluación" (muestra las etiquetas de los papers; apagado por defecto) ahora funcionan. La nota aclara que el tema es fijo.
- **Verificado:** `aria-checked` cambia, el `body` recibe `reduce-motion`, y al activar el modo evaluación aparecen 4 etiquetas de paper.

### 6. [Medio] `aria-live` sobre todo el chat y avisos duplicados
- **Problema:** `aria-live="polite"` en todo `#chat-messages` y toast con `role="status"` además de la región oculta.
- **Principio:** Johnson, "visión periférica pobre"; accesibilidad con lector de pantalla.
- **Cambio:** se quitó el `aria-live` del chat y el `role` del toast; la respuesta nueva se anuncia una sola vez en la región oculta.
- **Pendiente de verificar:** con VoiceOver.

### 7. [Bajo] Objetivos táctiles pequeños
- **Problema:** niveles de ayuda 28 px, enlaces de texto 14 px de alto, pestañas y chips de 22 a 30 px.
- **Principio:** Fitts; WCAG 2.5.8.
- **Cambio:** niveles de ayuda 36 px; enlaces, pestañas, chips y botones pequeños con mínimo de 32 px.
- **Verificado:** de 16 botones pequeños a 1.

### 8. [Bajo] Foco visible dependiente del navegador
- **Problema (corregido tras simular):** mi primera lectura decía que no había foco visible; era falso, Chrome dibujaba su anillo por defecto. El riesgo real era que el estilo variara entre navegadores y que varios inputs usaran `outline: 0` con solo un cambio de borde.
- **Principio:** WCAG 2.4.7.
- **Cambio:** `:focus-visible` global de 2 px en teal, anillo propio en los inputs sueltos y halo más fuerte en el compositor.
- **Verificado:** `outline: solid 2px rgb(15,118,110)` en el elemento enfocado.

### 9. [Bajo] Poca indicación de incertidumbre de la IA
- **Principio:** transparencia y verificabilidad (confianza en IA).
- **Cambio:** línea fija "La IA puede equivocarse: revisa sus sugerencias" en el compositor y "También válido:" en las correcciones de vocabulario y tono, donde hay más de una opción correcta.

### 10. [Bajo] Etiquetas de papers y jerga académica
- **Corrección a mi primer informe:** la vista inicial ya ocultaba las etiquetas de papers; solo aparecían al abrir "Ver proceso". El problema real era que el interruptor de Configuración no funcionaba (hallazgo 5).
- **Cambio:** "Modo evaluación" y renombrado de términos ("Data lens" → "Resaltar lo revisado").

### Retirado tras la simulación
- **"Tu avance" tapada a 390 px:** no era un defecto, era el desplazamiento normal del chat.

## Por qué se hizo cada cambio (según los marcos de la skill)

Esta sección cubre los 51 primeros cambios (los #52 a #57 están en "Quinta ronda") de interfaz más la limpieza de código. Cada cambio responde a un principio concreto de los archivos de referencia de la skill: Gestalt (`gestalt.md`), heurísticas de Nielsen, Johnson (`johnson-mente.md` y `johnson-checklist.md`), leyes cognitivas (Fitts, Hick, Miller, Jakob, Doherty, carga cognitiva, Tesler), accesibilidad WCAG 2.2, confianza en IA y la investigación de `investigacion-ia-idiomas.md`. La columna **Respaldo** dice qué tan firme es la base: *Norma* (WCAG), *Libro* (Johnson, según el resumen aportado), *Guía* (Nielsen, Amershi), *Medido* (verificado en la ejecución), *Inferencia* (deducción de diseño) o *Preprint* (investigación sin revisión por pares).

La meta de la estudiante, que ordena todo lo demás, es **enviar un correo claro y cortés a su profesora**. Cada cambio se justifica por cuánto la ayuda o la estorba a lograrlo.

### A. Que se pueda leer y operar

| # | Cambio | Por qué (principio de la skill) | Qué gana la estudiante | Respaldo |
|---|---|---|---|---|
| 1 | Textos de 9 a 11,5 px → mínimo 12 px (38 → 0) | Johnson cap. 6: leer no es natural y no deben usarse fuentes diminutas. Accesibilidad: legibilidad del texto | Las explicaciones de cada corrección, que son lo que enseña, se leen sin esfuerzo en sesiones cortas | Libro + Medido |
| 2 | Gris `--muted` 3,06:1 → 5,4:1 y amarillo 3,26:1 → 5,3:1 | WCAG 1.4.3: el texto normal necesita 4,5:1. Johnson cap. 6: alto contraste entre texto y fondo | Las etiquetas, notas y el placeholder se distinguen con poca luz o brillo bajo | Norma + Medido |
| 3 | Anillo de foco propio de 2 px en teal | WCAG 2.4.7 (foco visible). La skill pide un borde o anillo con buen contraste, no depender del navegador | Quien navega con teclado sabe en qué botón está, igual en Chrome, Safari y Firefox | Norma + Medido |
| 4 | Botones y niveles de ayuda de 28 a 36 px y mínimo 32 px (16 botones pequeños → 1) | Ley de Fitts: objetivos pequeños tardan más y provocan clics errados. WCAG 2.5.8: mínimo 24 px, recomendado 44 en táctil | Menos errores al pulsar "Pista / Explicación / Ejemplo" y los enlaces de la tarjeta, que son las acciones más usadas | Norma + Medido |
| 5 | Se quitó el `aria-live` de todo el chat y se anuncia solo la respuesta nueva | Accesibilidad: los mensajes nuevos de un chat deben anunciarse con una región `aria-live`. Como la interfaz se redibuja entera, anunciar todo el chat repetiría mensajes viejos | Quien usa lector de pantalla oye cada respuesta una sola vez | Norma + Inferencia |
| 6 | Cada categoría tiene una marca distinta (ondulada, punteada, guionada, doble) además del color | Johnson cap. 4: no usar el color como único medio y evitar pares como azul y violeta. Accesibilidad: no transmitir estado solo con color | Quien no distingue azul de violeta, o usa la pantalla en grises, sigue sabiendo qué tipo de corrección es | Libro + Medido |

### B. Control y confianza frente a la IA

| # | Cambio | Por qué | Qué gana la estudiante | Respaldo |
|---|---|---|---|---|
| 7 | El botón de enviar se vuelve **Detener respuesta** mientras se genera | Nielsen 3 (control y libertad) y 1 (visibilidad del estado). `ia-confianza.md`, control: detener una generación. Johnson cap. 12: en esperas largas hay que poder cancelar | Si la respuesta no es lo que quería, no espera ni pierde tiempo | Guía + Libro |
| 8 | Copiar, Regenerar y 👍/👎 bajo cada respuesta, a 8 px de ella y 24 px antes de la siguiente | `ia-confianza.md`: regenerar, valorar y tener a mano las acciones posteriores. Amershi G15 (retroalimentación granular). Gestalt, proximidad: lo cercano se lee como grupo | Sabe a qué respuesta se aplica cada acción y puede pedir otra sin reescribir | Guía + Confirmada |
| 9 | Mensaje "Detenido" y error "sin conexión" con **Reintentar**, con ícono de alerta | Nielsen 9: el error se explica con lenguaje claro y se ofrece reintento. `ia-confianza.md`, estado: no perder lo que el usuario escribió. Johnson cap. 5: el error lleva símbolo, color y texto cerca de donde se mira | Un fallo no la obliga a empezar de nuevo | Guía + Libro |
| 10 | Aviso fijo "La IA puede equivocarse: revisa sus sugerencias" | `ia-confianza.md`, expectativas: avisar de limitaciones sin repetirse. Amershi G2: aclarar qué tan bien lo hace el sistema | Calibra su confianza: revisa en lugar de aceptar a ciegas | Guía + Confirmada |
| 11 | "También válido:" en vocabulario y tono | `ia-confianza.md`, transparencia: comunicar incertidumbre y permitir verificar. En esos casos hay más de una opción correcta | No aprende que una sola forma es la única válida | Guía + Parcial (Liu y Yu, 2022) |
| 12 | "Antes de aceptar, intenta escribirla tú" en los niveles Ejemplo y Reescritura | Carga cognitiva *pertinente* (leyes cognitivas): el esfuerzo útil es el que enseña. Investigación sobre apoyo no directivo (Writor) y dependencia excesiva | Aprende en vez de solo copiar la reescritura | **Preprint + Inferencia** |

### C. Que la interfaz se centre en la meta

| # | Cambio | Por qué | Qué gana la estudiante | Respaldo |
|---|---|---|---|---|
| 13 | Franja **"Tu meta"** con progreso y siguiente paso | Johnson cap. 7: mostrar estado, lo hecho y lo que falta, para no exigir memoria. Cap. 8: dar un rastro claro hacia la meta. Cap. 1: la información debe mapear a una meta. Ley de Miller: no hacer que recuerde dónde quedó. Nielsen 1 | En cualquier momento ve qué quiere lograr, cuánto falta y qué sigue | Libro + Inferencia |
| 14 | Tarjeta **"Tu correo está listo"** con "Copiar correo final" e "Ir a Cerrar" | Johnson cap. 8: apoyar el ciclo meta, ejecutar, evaluar; al terminar, ofrecer la acción final. Cap. 7: un llamado principal por pantalla. Ley de Tesler: el sistema ensambla el correo corregido en vez de que ella lo componga a mano. "Ir a Cerrar" solo avanza si ella lo confirma (Nielsen 3) | Sale de la sesión con el correo listo para pegar, sin buscar cómo exportarlo | Libro + Guía + Medido |
| 15 | Se reemplazó el cierre "Insight · tu correo está listo para revisión" y el enlace "Exportar" | Johnson cap. 6: vocabulario familiar, sin jerga. Nielsen 2: lenguaje del usuario | Entiende el mensaje sin saber qué es un "insight" | Libro + Guía |

### D. Consistencia y lenguaje

| # | Cambio | Por qué | Qué gana la estudiante | Respaldo |
|---|---|---|---|---|
| 16 | Cinco estilos de acción de la etapa → uno solo secundario con texto visible | Gestalt, similitud: lo que se ve igual se percibe de la misma clase. Nielsen 4: lo igual se ve y se comporta igual. Carga cognitiva extrínseca | Reconoce de un vistazo qué es una acción secundaria y no duda cuál es la principal | Guía + Gestalt |
| 17 | "Crear rama" → "Probar otra versión", "Data lens" → "Resaltar lo revisado" | Nielsen 2: usar el lenguaje del usuario. Johnson cap. 6: evitar jerga técnica | Entiende los botones sin conocer los términos de investigación | Guía + Libro |
| 18 | **Modo evaluación** (apagado) que muestra las etiquetas de los papers | Nielsen 8 (minimalismo): nada compite con lo importante. La docente necesita ver los papers; la estudiante no | La vista normal queda limpia y la docente puede activar las etiquetas | Guía + Inferencia |
| 19 | Interruptores de Configuración funcionales | Nielsen 4: un control debe comportarse como parece. Accesibilidad: respetar `prefers-reduced-motion`. Nielsen 1: el estado del interruptor debe ser real | No toca controles que no hacen nada | Guía + Norma + Medido |
| 20 | Confirmaciones solo para acciones sin cambio visible; el aviso aparece sobre el compositor | Johnson cap. 1: la habituación hace que se dejen de leer los avisos repetidos. Cap. 5: los avisos van cerca de donde se mira y los pop-ups son para lo crítico. Nielsen 1: ya hay retroalimentación en el lugar (la tarjeta cambia) | Los pocos avisos que aparecen se leen | Libro + Medido |

### E. Pantallas pequeñas y navegación

| # | Cambio | Por qué | Qué gana la estudiante | Respaldo |
|---|---|---|---|---|
| 21 | Panel de apoyo como **hoja inferior** en 1024 px o menos (antes desaparecía) | Nielsen 7 (flexibilidad) y 6 (reconocer en lugar de recordar): lo que explica cada corrección no debe quedar inaccesible. Johnson cap. 2 y Gestalt figura-fondo: la información temporal se muestra como capa sobre el contenido, no lo reemplaza | En celular también puede ver la regla, el ejemplo y su texto | Guía + Libro + Medido |
| 22 | A 390 px el modo activo se desplaza a la vista y se muestra el nombre de la etapa | Johnson cap. 7: los modos necesitan retroalimentación clara y continua del modo actual | No pierde de vista en qué actividad está | Libro + Medido |
| 23 | Se quitó el menú ☰, que repetía los 4 modos de la cabecera | Johnson cap. 3 y 6: no repetir información. Cap. 7: no ofrecer rutas competidoras. Nielsen 8. Ley de Hick: dos entradas para lo mismo aumentan la duda sin aportar opciones nuevas | Una sola forma de cambiar de actividad | Libro + Guía + Medido |
| 24 | Se quitó la franja inferior de chats recientes (96 px) y los chats pasaron a una **barra lateral izquierda** (248 px), agrupados por actividad. En pantallas de 1240 px o menos se abre con el botón "Chats" de la cabecera | Ley de Jakob: los chats conocidos ponen el historial a la izquierda, y la franja bajo el campo de texto no es donde se busca. Johnson cap. 1: coincidir con las expectativas. Nielsen 8 y 6: el historial se ve sin abrir nada (reconocer en lugar de recordar). Medido: el chat gana 96 px de alto (740 → 836 px) | Cambia de chat con un clic y ve en cuál está; menos desplazamiento en el chat | Libro + Guía + Medido |
| 25 | Se oculta "Cobertura de revisión" en la vista normal | Johnson cap. 3 y 6: no repetir la información. Ley de Miller y carga extrínseca: cuatro indicadores del mismo avance eran demasiados (de 6 a 4 en la vista normal) | Un solo vistazo da el progreso | Libro + Medido |

### F. Detalles que completan los cambios anteriores

| # | Cambio | Por qué | Qué gana la estudiante | Respaldo |
|---|---|---|---|---|
| 26 | La leyenda de colores muestra la **misma marca** que aparece en el texto (ondulada, punteada, guionada, doble) | Johnson cap. 4: la redundancia solo ayuda si la clave coincide con lo que se ve. Gestalt, similitud: lo que se ve igual se percibe como la misma clase | Reconoce el tipo de corrección comparando la leyenda con el texto, sin depender del color | Libro + Medido |
| 27 | La cinta "Ramas" pasó a "Versiones" y el botón de reproducir dice "Reproducir" en vez de mostrar solo un ícono | Nielsen 2: lenguaje del usuario, no del sistema. Nielsen 6 y Johnson cap. 1: un ícono sin texto es ambiguo | Entiende qué hace cada control sin adivinar | Guía + Libro |
| 28 | La hoja inferior se cierra con Escape, con la capa oscura o con "Cerrar panel de apoyo", y queda oculta con `visibility` cuando está cerrada | Accesibilidad: sin trampas de teclado en modales o menús y orden de tabulación lógico (el panel cerrado no debe ser alcanzable con Tab). Nielsen 3: salida clara | Puede salir de la hoja de varias maneras y el teclado no entra en un panel invisible | Norma + Guía |
| 29 | A 390 px: degradado en la fila de niveles de ayuda, cabecera sin espaciador y nombre de la etapa activa visible | Johnson cap. 5 y 8: lo que se corta sin señal pasa inadvertido; el modo y la etapa actuales deben verse. Gestalt, cierre y continuidad: el degradado sugiere que hay más contenido | Sabe que "Ejemplo" y "Reescritura completa" existen aunque no quepan | Libro + Medido |
| 30 | El texto de cobertura dice "ya revisaste todo" cuando no queda nada; la nota de Configuración dice "El tema es fijo; los demás ajustes sí funcionan" | Nielsen 1: el texto debe coincidir con el estado real. Nielsen 4: no prometer controles que no existen | No lee instrucciones que ya no aplican ni busca un tema que no hay | Guía |
| 31 | Botón **"Nuevo chat"** arriba de la barra lateral (y en el panel de chats en pantallas angostas). Crea la sesión en la actividad actual y parte desde cero | Nielsen 3 (control y libertad): la estudiante podía revisar un correo pero no empezar otro. Johnson cap. 8: la interfaz debe dar una ruta clara hacia la siguiente meta. Ley de Jakob: los chats conocidos ponen "Nuevo chat" sobre el historial. Ley de Fitts: queda en la esquina superior izquierda, ancho y de 40 px de alto. Es un botón secundario para no sumar otra llamada principal (Johnson cap. 7) | Puede escribir un segundo correo o practicar otra conversación sin borrar nada a mano | Guía + Libro + Medido |
| — | Se limpió el CSS sin uso (menú, franja inferior y tarjetas de sesión) y los `case` y estados que lo manejaban | Nielsen 8 en el código: lo que no se usa no debe quedar. Evita que el menú duplicado reaparezca por accidente | Sin efecto visible; el código queda más corto y fácil de mantener | Inferencia |

### G. Cuarta ronda: inicio, pantalla enfocada y paleta

| # | Cambio | Por qué | Qué gana la estudiante | Respaldo |
|---|---|---|---|---|
| 32 | **Pantalla de inicio**: "¿Qué quieres practicar hoy?", tarjeta "Continuar donde lo dejaste", las 4 actividades con su meta y duración, y "Cómo te ayuda el tutor" | Amershi G1 y G2: aclarar qué hace el sistema y qué tan bien. `ia-confianza.md` §1 (expectativas). Johnson cap. 8: empezar con una meta clara. Tema 11 de Johnson: saber qué hace la herramienta acelera el aprendizaje. Ley de Hick: 4 opciones agrupadas con una sola acción principal ("Continuar") | Sabe qué puede hacer antes de empezar y retoma su correo con un clic | Guía + Libro + Medido |
| 33 | "Continuar" abre exactamente el chat que muestra la tarjeta, y empezar una actividad la convierte en el chat actual | Nielsen 1 y 4: lo que se muestra debe coincidir con lo que pasa. Johnson cap. 1: un rótulo que promete una cosa y hace otra induce error. Se detectó en la prueba automatizada | No llega a una actividad distinta de la que eligió | Guía + Libro + Medido |
| 34 | El logo, "Inicio" en la franja y en el panel de chats (celular) llevan al inicio | Ley de Jakob: el logo lleva al inicio en casi todos los sitios. Nielsen 3: salida clara. Johnson cap. 7: ruta de vuelta sin recordar | Siempre puede volver al punto de partida, también en celular | Guía + Libro + Medido |
| 35 | La barra de chats pasó a una **franja de íconos con texto** ("Inicio", "Nuevo", "Chats"); la lista se abre como panel | Nielsen 8 y Gestalt, foco: una sola zona protagonista. Johnson cap. 7: menos elementos compitiendo. Johnson cap. 1: los íconos llevan texto visible para no ser ambiguos | El chat pasa de 852 a 1024 px de ancho y lo importante es lo único que destaca | Guía + Libro + Medido |
| 36 | Las etapas son un **indicador**, no botones (`aria-current="step"`) | Hallazgo H4 de la revisión exigente: pulsar una etapa cambiaba el estado mostrado sin cambiar el contenido. Johnson cap. 1 y 8; Nielsen 1; WCAG 4.1.2 (la función declarada debe ser la real) | La etapa que ve es la real; ya no puede "saltar" a una etapa vacía | Libro + Norma + Medido |
| 37 | "Tu meta" con **progreso real por modo**: "Pregunta 2 de 4", "1 de 5 palabras guardadas", "1 duda resuelta" | Johnson cap. 7 y 8: mostrar lo hecho y lo que falta. Antes, fuera de Redacción solo decía "Etapa N de 4", que no cambiaba | En todos los modos sabe cuánto le falta | Libro + Medido |
| 38 | "Tu meta" como línea de texto, sin caja ni fondo | Johnson cap. 2: no usar cajas cuando el espaciado basta. Nielsen 8 | Un recuadro menos en pantalla | Libro + Guía |
| 39 | El nivel de ayuda pasó **dentro de la tarjeta** y solo aparece en Redacción; se quitó "Mostrar explicación", que repetía el nivel "Explicación" | Gestalt, proximidad: el control queda junto a lo que cambia. Hallazgo M4: en los otros modos el nivel no tenía efecto. Ley de Hick y Nielsen 8 | El compositor queda con una sola fila y la ayuda se elige mirando la corrección | Gestalt + Guía + Medido |
| 40 | Se quitó la tarjeta "Tu avance" | Hallazgo M8. Johnson cap. 3 y 6 (no repetir), ley de Miller | El progreso aparece en 2 lugares en vez de 4 | Libro + Medido |
| 41 | El panel derecho **complementa en vez de repetir**: Conversación muestra "Palabras clave" del escenario, Lecciones "Tus palabras" guardadas y Dudas "Tus dudas" ya resueltas | Hallazgo M1. Johnson cap. 3, 6 y 7. La guía del proyecto pide un panel de vocabulario del escenario | No lee dos veces el mismo artículo ni ve respuestas antes de preguntar | Libro + Guía + Medido |
| 42 | Conversación: el escenario dice "4 preguntas" igual que su contenido, y "Siguiente pregunta" se detiene en la última con un aviso | Hallazgo M2. Johnson cap. 1 (consistencia), Nielsen 1 y 4 | Las cifras coinciden y sabe cuándo terminó | Libro + Guía + Medido |
| 43 | Fuera de la vista principal: la guía de pasos de cada modo, la línea de atajos, el "Modo: …" del pie, la nota del panel y "Resaltar lo revisado" (siguen en "Más apoyo") | Nielsen 8 y Johnson cap. 7: cada elemento compite por la atención. Las guías repetían las etapas y el modo ya se ve en la cabecera | Menos texto que leer para empezar | Guía + Libro |
| 44 | "Buscar sinónimos" en estilo secundario | Hallazgo M7. Johnson cap. 7 (una llamada principal) y carga cognitiva | Queda claro cuál es la acción principal de la pantalla | Libro + Medido |
| 45 | **Paleta Tinta**: la acción principal pasa a azul tinta casi negro (`#1F2A3D`) y el color queda solo para lo que significa algo | Metaanálisis de señalización (Richter et al., 2016): el color ayuda a aprender cuando señala información relevante y estorba cuando decora. Johnson cap. 4. Además, el teal anterior se confundía con el verde de Claridad con tritanopía (ΔE 4,1) | Menos saturación; los colores que ve siempre significan una categoría | Investigación + Libro + Medido |
| 46 | **Categorías nuevas** derivadas de Okabe-Ito: Gramática naranja, Vocabulario azul, Tono magenta y Claridad verde azulado. Siguen con su forma propia | Johnson cap. 4 y WCAG 1.4.11: la marca de Claridad tenía 2,25:1 y ahora 4,95:1. La distinción mínima con daltonismo simulado pasó de ΔE 9,5 a 16,9 | Distingue las cuatro categorías con cualquier visión del color | Norma + Investigación + Medido |
| 47 | **Sin rojo en las correcciones**: Gramática pasa a naranja, el texto original tachado a gris y "Rechazada" a neutro. El rojo queda solo para errores del sistema y ejemplos de "Evitar" | Dukes y Albanesi (2013) y Richards y Fink (2017): las correcciones en rojo se perciben como más duras. Johnson cap. 5: reservar el rojo para errores. "Mantener mi frase" es una decisión válida, no un error | La corrección se siente como ayuda y no como castigo; el rojo vuelve a significar "algo falló" | Investigación + Libro |
| 48 | Los enlaces de texto van subrayados | WCAG 1.4.1: con el acento casi negro, el color ya no distingue un enlace del texto | Reconoce qué es pulsable | Norma |
| 49 | Etiquetas en español ("Entrevistadora IA · Conversación", "Tutor IA · Lectura"), "Ver versiones", nombre accesible del botón de ayuda igual al texto visible y avisos sin "(mock)" | Hallazgos B1, B4 y B5. Nielsen 2 y 4; WCAG 2.5.3 | Lenguaje uniforme; quien usa control por voz puede decir "Ayuda para este paso" | Guía + Norma |
| 50 | Botones "Guardar palabra" de 22 a 32 px | Regresión detectada en la auditoría al darle protagonismo al panel de Palabras clave. WCAG 2.5.8 y ley de Fitts | Guarda palabras sin errar el clic | Norma + Medido |
| 51 | Logo visible en el inicio en celular | En el inicio no hay pastillas de modo, así que hay espacio para la identidad (Johnson cap. 1: coincidir con lo esperado) | Reconoce dónde está | Libro |

### Cambios con respaldo más débil
- **#12 "Intenta escribirla tú":** se apoya en preprints de 2026 y en un prototipo (Writor). Es una hipótesis de diseño; no se midió su efecto sobre el aprendizaje.
- **#13 y #14 (meta y cierre):** el respaldo es Johnson más la teoría de metas, que se citó de segunda mano. Falta comprobar con usuarios que la franja ayuda y no distrae.
- **#18 "Modo evaluación":** es un criterio de diseño para este contexto académico, no una norma.

### Límite del "Nuevo chat" en este demo
Como los datos son de ejemplo, un chat nuevo parte siempre del mismo correo de muestra y reinicia el estado de la actividad actual (correcciones, ayuda, escenario). Además, todos los chats de una misma actividad comparten ese estado: elegir uno antiguo de la lista cambia a la actividad, pero no recupera su contenido. En un producto real cada chat guardaría su propio contenido; aquí se muestra el flujo, no el almacenamiento.

### Lo que se dejó como estaba, y por qué
- **Niveles de ayuda (Pista → Reescritura):** la investigación consultada indica que el nivel del aprendiz modula el efecto de la retroalimentación, así que conviene que ella elija cuánta ayuda recibe.
- **Una corrección a la vez:** reduce la carga cognitiva (Johnson cap. 7) y evita el muro de correcciones.
- **Paleta con significado estable:** consistencia entre pantallas (Johnson cap. 1). En la cuarta ronda se cambiaron los colores, pero se mantuvo que cada categoría tenga siempre el mismo color y forma.
- **Control de cada sugerencia con Deshacer:** Nielsen 3, ya cumplía.

### Dos puntos de la skill que aún no se cumplen del todo
- **Tamaño del cuerpo de texto:** `accesibilidad.md` recomienda 16 px para el cuerpo; los mensajes usan 14,5 px y el mínimo general es 12 px.
- **Áreas táctiles:** se llegó a 32 px, que cumple WCAG 2.5.8 (mínimo 24 px) pero no el objetivo táctil de 44 px.

## Lo que ya funcionaba bien (y se conservó)

- **Paleta con significado estable**, siempre acompañada de texto. *Cuarta ronda:* los colores cambiaron (Gramática pasó de rojo a naranja, ver #45 a #47), y se mantiene que el significado de cada color sea estable.
- **Corrección graduada** (Pista → Explicación → Ejemplo → Reescritura): reduce la carga y deja que la persona decida cuánta ayuda quiere.
- **Una corrección a la vez** ("Paso 1 de 4") en lugar de un muro de correcciones.
- **Control sobre cada sugerencia** ("Usar esta sugerencia", "Mantener mi frase", "Explícamelo de otra forma") con Deshacer y estados visibles.
- **Etapas visibles** con línea conectora (continuidad y cierre).
- **Composición:** columna central, panel lateral y pie separados por región común; burbuja del usuario oscura frente a la de la IA blanca.
- **Base de accesibilidad:** `aria-label` en botones de ícono, `aria-pressed`, `aria-expanded`, `role="tab"`, `lang="es"` y `prefers-reduced-motion` respetado.
- **Sin errores de consola** en todo el recorrido.

## Segunda ronda: capítulos 1 a 8 de Johnson e investigación

Se contrastó la interfaz con el checklist de "qué hacer / qué no hacer" de Johnson (capítulos 1 a 8, material aportado por la persona usuaria; falta citar la página de su edición) y con investigación sobre retroalimentación de IA en escritura y aprendizaje de idiomas (ficha con estado de verificación en `references/investigacion-ia-idiomas.md` de la skill). El criterio fue la **meta de la estudiante**: enviar un correo claro y cortés a su profesora.

| # | Hallazgo (Johnson / investigación) | Cambio aplicado | Verificado |
|---|---|---|---|
| 11 | **Alto · Cap. 7 y 8:** no se veía la meta ni cuánto faltaba; "Tu avance" quedaba al final del chat | Franja fija **"Tu meta"** bajo las etapas: meta en una frase, progreso ("2 de 4 correcciones revisadas") y siguiente paso ("Siguiente: Petición demasiado directa") | El texto se actualiza tras cada corrección aceptada |
| 12 | **Alto · Cap. 8:** al terminar, el cierre era una tarjeta "Insight" con jerga y un enlace pequeño "Exportar"; la acción final no era evidente | Tarjeta **"Tu correo está listo para enviar"** con botón primario "Copiar correo final", "Ir a Cerrar" (la etapa solo avanza si la persona lo confirma) y "Exportar resumen" | El texto copiado contiene "I agree" y no "I am agree"; la etapa pasa a 4 Cerrar |
| 13 | **Medio · Cap. 4:** Vocabulario (azul) y Tono (violeta) se distinguían solo por color, y la leyenda eran barras de color | Cada categoría tiene una marca distinta además del color: gramática ondulada, vocabulario punteada, tono guionada, claridad doble. La leyenda muestra la misma marca que el texto | Capturas `02-leyenda.png` y `01-meta-inicio.png` |
| 14 | **Medio · Cap. 1:** confirmaciones repetidas ("Gracias, tomamos nota", "Etapa: …", "Corrección aceptada") para acciones cuyo efecto ya se ve en el lugar (habituación) | Esos avisos pasaron a anunciarse solo a lectores de pantalla; el aviso visual queda para acciones sin cambio visible (copiar) y para errores | No aparece aviso visible al aceptar, cambiar de etapa ni valorar |
| 15 | **Bajo · Cap. 5:** los avisos aparecían abajo y al centro de la pantalla, lejos de la mirada | El aviso se muestra sobre el compositor y centrado en la columna del chat | Captura `04-copiado.png` |
| 16 | **Bajo · Cap. 5:** el error de conexión era rojo pero sin símbolo | Ícono de alerta junto a la etiqueta del error, además del color y el texto | Código revisado; sin captura del error (no se simuló la desconexión) |
| 17 | **Medio · Investigación (Writor; estudios de dependencia excesiva, preprints):** en los niveles "Ejemplo" y "Reescritura completa" la corrección se acepta con un clic | Línea "Antes de aceptar, intenta escribirla tú con tus palabras" en esos niveles | Aparece en nivel Ejemplo; no se midió su efecto en el aprendizaje |
| 18 | Cobertura "4 de 4 zonas · la IA sugiere revisar las restantes" cuando ya no quedan | Texto ajustado: "ya revisaste todo" | Revisado en captura |

**Lo que ya cumplía:** etiquetas junto a sus valores, vocabulario en lenguaje simple, "Hecho / Aceptada / Pendiente" con texto además de color, rojo reservado a gramática y error, jerarquía de títulos en las tarjetas, un solo llamado principal por corrección, y modo actual siempre visible (cap. 7).

**Lo que la investigación respalda y lo que no:** los metaanálisis consultados indican que la retroalimentación correctiva mejora la precisión y que la diferencia entre formas directa e indirecta es pequeña o no significativa, con el nivel del aprendiz como moderador. Eso respalda ofrecer niveles de ayuda elegibles; no prueba que esta interfaz en particular funcione. Los estudios sobre dependencia excesiva son preprints de 2026 y se tratan como hipótesis.

## Evaluación con el checklist de Johnson (capítulos 1 a 8), estado actual

Se ejecutó la interfaz de `mejoras-ihc` en Chrome automatizado y se evaluó cada punto de "qué hacer" y "qué no hacer". Los datos marcados como *medido* salen de la ejecución; el resto, del código o de las capturas. Capturas en `evidencia-simulacion/johnson/` (incluye escala de grises, deuteranopía y protanopía). El texto de los capítulos es el que aportó la persona usuaria; falta citar la página de su edición.

### Resumen por capítulo

| Capítulo | Cumple | Parcial | No cumple | No aplica | % cumplido (sobre lo aplicable) |
|---|---|---|---|---|---|
| 1. Percepción sesgada | 6 | 3 | 0 | 0 | 67 % |
| 2. Visión optimizada para estructura | 9 | 3 | 0 | 2 | 75 % |
| 3. Estructura visual | 6 | 2 | 1 | 2 | 67 % |
| 4. Visión del color limitada | 6 | 5 | 0 | 0 | 55 % |
| 5. Visión periférica pobre | 9 | 2 | 0 | 1 | 82 % |
| 6. Leer no es natural | 8 | 4 | 0 | 2 | 67 % |
| 7. Atención limitada, memoria imperfecta | 6 | 4 | 0 | 4 | 60 % |
| 8. Límites de la atención moldean la acción | 8 | 4 | 0 | 0 | 67 % |
| **Total** | **58** | **27** | **1** | **11** | **67 %** |

Lo único que **no cumple** del todo: los encabezados semánticos para lectores de pantalla (cap. 3). Lo **parcial** se concentra en cuatro causas: progreso repetido en seis lugares, cambio del texto sin resaltar en el panel lateral, demasiados botones y llamadas a la acción a la vez, y navegación de tres niveles sin migas de pan.

### Cap. 1. Percepción sesgada

| Punto del checklist | Estado | Evidencia |
|---|---|---|
| Evitar ambigüedad; probar que todos interpretan igual | Parcial | 5 botones solo con ícono (menú, configuración, micrófono, enviar, interruptor); tienen etiqueta accesible y `title`, pero no texto visible. No se probó con usuarios |
| Consistencia: mismos controles en la misma ubicación y estilo | Cumple | Medido en los 4 modos: enviar, micrófono, campo, niveles de ayuda, etapas, meta y menú quedan en la misma posición y tamaño |
| Información necesaria disponible y prominente para la meta | Cumple | Franja "Tu meta" con progreso y siguiente paso en todos los modos |
| Coincidir con marcos mentales (convenciones) | Cumple | Enter envía, hamburguesa para el menú, micrófono, flecha para enviar |
| No usar displays ambiguos ni convenciones no universales | Parcial | El ícono de configuración (deslizadores) y "Ver proceso" requieren interpretación |
| No cambiar controles equivalentes entre pantallas | Cumple | Medido: sin cambios de posición entre modos |
| No asumir que el usuario verá todo lo que hay en pantalla | Parcial | Al aceptar una corrección el texto cambia en el panel lateral, sin resaltar el cambio |
| No repetir mensajes de confirmación (habituación) | Cumple | Medido: aceptar, cambiar de etapa y valorar no muestran aviso visual |
| No presentar información crítica en sucesión rápida | Cumple | No hay avisos encadenados |

### Cap. 2. Visión optimizada para estructura

| Punto del checklist | Estado | Evidencia |
|---|---|---|
| Proximidad para agrupar | Cumple | Tarjetas con espaciado propio; acciones de respuesta a 8 px de su mensaje |
| Similitud para distinguir grupos funcionales | Cumple | Estados Pendiente / Aceptada / Rechazada con estilo y texto propios; marcas distintas por categoría |
| Continuidad y alineación | Cumple | Etapas unidas por línea; columna central alineada |
| Cierre | No aplica | No hay objetos sugeridos por vistas parciales |
| Simetría y simplicidad para escanear | Parcial | El mismo progreso se muestra en 6 lugares (ver cap. 3) |
| Figura/fondo; información temporal como capa | Cumple | Modales y hoja inferior se superponen con capa oscura; la burbuja del usuario destaca |
| Destino común (movimiento conjunto) | No aplica | No hay animaciones que relacionen elementos |
| Revisar con los siete principios Gestalt | Cumple | Hecho en la revisión (`gestalt.md`) |
| No usar cajas o bordes innecesarios | Parcial | Meta, corrección, avance, tarjeta final y panel llevan borde; hay tarjetas anidadas |
| Etiquetas ni muy lejos ni muy cerca de otro control | Cumple | Etiquetas junto a sus campos y valores |
| No crear agrupaciones accidentales | Cumple | No se encontraron |
| No romper la continuidad sin razón | Cumple | Sin quiebres |
| No sobrecargar con elementos que compiten | Parcial | 32 botones visibles en la vista inicial |
| No reemplazar el contenido por emergentes | Cumple | Los emergentes son capas; el chat se conserva debajo |

### Cap. 3. Estructura visual

| Punto del checklist | Estado | Evidencia |
|---|---|---|
| Información breve, estructurada y sin repetición | Parcial | 6 indicadores de progreso visibles a la vez: "0 de 4 correcciones revisadas", "Paso 1 de 4", "0 de 4", "0 de 4 pasos revisados", "50%" y "2 de 4 zonas" |
| Listas en lugar de párrafos largos | Cumple | Pistas y explicaciones de una o dos líneas |
| Jerarquía visual clara (secciones, títulos, etiquetas) | Cumple | Títulos de tarjeta, etiquetas y bloques diferenciados |
| Jerarquía informativa con encabezados para lectores de pantalla | No cumple | Medido: 0 `h1`, 0 `h2`, 1 `h3`, 1 `h4`; los títulos de sección no son encabezados semánticos |
| Etiquetas cerca de sus valores y en orden de lectura | Cumple | Etiqueta antes o sobre su valor |
| Fragmentar datos largos / controles por tipo de dato | No aplica | No hay números, fechas ni formularios de datos en la demo |
| No presentar prosa larga y densa | Cumple | No aparece |
| No enterrar lo importante | Cumple | La acción principal de cada tarjeta es el único botón relleno |
| No usar jerarquía pobre en paneles | Parcial | En el panel lateral, el título "Tu texto" repite la pestaña "Tu texto" y cuatro bloques tienen el mismo peso |
| No colocar etiquetas debajo de sus valores | Cumple | No ocurre |
| No mostrar números largos sin separar / obligar formatos | No aplica | No hay entrada de datos con formato |

### Cap. 4. Visión del color limitada

| Punto del checklist | Estado | Evidencia |
|---|---|---|
| Colores muy distintivos | Parcial | Azul (vocabulario) y violeta (tono) son cercanos; en deuteranopía simulada se ven casi iguales |
| Diferenciar por saturación y brillo; evitar pálidos | Parcial | Los resaltados de tono y claridad son muy pálidos (#EFE7FB y #FFF1D6 sobre blanco) |
| Color redundante con forma, texto o iconos | Cumple | Gramática ondulada, vocabulario punteada, tono guionada, claridad doble; además etiqueta de texto |
| Verificar en escala de grises y simuladores | Cumple | Hecho: capturas en grises, deuteranopía y protanopía en `evidencia-simulacion/johnson/`; las categorías se distinguen por forma |
| Considerar condiciones externas (modo oscuro, luz, pantallas) | Parcial | Contraste ≥ 4,5:1 en todo el texto, pero no hay modo oscuro |
| No usar el color como único medio | Cumple | Medido y verificado en grises |
| No colocar opuestos fuertes juntos (rojo sobre verde) | Cumple | No se combinan |
| No confiar en diferencias sutiles de color | Parcial | Los fondos pálidos dependen de la forma para distinguirse |
| No usar pares problemáticos (azul vs. violeta) | Parcial | Siguen siendo azul y violeta, ahora con forma distinta |
| No usar rojos/azules/violetas oscuros sobre fondos oscuros | Cumple | No ocurre |
| No asumir que todos ven los colores igual | Cumple | Se probó con simulación de daltonismo |

### Cap. 5. Visión periférica pobre

| Punto del checklist | Estado | Evidencia |
|---|---|---|
| Mensajes importantes cerca de donde se mira | Cumple | El aviso aparece sobre el compositor; los errores van dentro del chat |
| Errores prominentes: símbolo, color y texto cerca del origen | Cumple | Ícono de alerta, fondo rojo y texto en el chat (revisado en el código; no se simuló la desconexión) |
| Reservar el rojo para errores o alertas | Cumple | Medido: el único rojo visible es la categoría Gramática |
| Ubicación predecible y marca convencional | Cumple | Siempre en el chat o sobre el compositor |
| Pop-ups, sonido o movimiento solo para lo crítico | Cumple | Medido: 0 modales y 0 avisos en acciones menores; no hay sonido |
| Movimiento breve para atraer la mirada | No aplica | No se usa |
| No dejar información crítica solo en la periferia | Parcial | El cambio del texto al aceptar ocurre en el panel derecho, sin resaltado |
| No mezclar el rojo con otros elementos rojos | Cumple | No ocurre |
| No usar modales para errores menores o acciones pedidas | Cumple | Medido en aceptar y cambiar de etapa |
| No usar sonido para errores | Cumple | No hay sonido |
| No abusar de parpadeos o movimiento | Cumple | Solo los puntos de "escribiendo" y el micrófono grabando; hay "Reducir movimiento" |
| No asumir que verá un mensaje por estar en pantalla | Parcial | Mismo caso del panel lateral |

### Cap. 6. Leer no es natural

| Punto del checklist | Estado | Evidencia |
|---|---|---|
| Vocabulario familiar; evitar jerga | Parcial | Vista inicial: solo "Cobertura de revisión". En vistas de apoyo y modales aún aparecen "Ramas", "Criterios", "Protocolo del wizard", "Debriefing" y "Mapa de papers" |
| Tipografías legibles; sin mayúsculas sostenidas | Cumple | Figtree; mayúsculas solo en etiquetas cortas como "TUTOR IA · REDACCIÓN" |
| Tamaños suficientes | Cumple | Medido: 0 textos menores a 12 px |
| Contraste de al menos 4,5:1 | Cumple | Medido: 0 de 76 textos visibles por debajo de 4,5:1 |
| Texto sobre fondos limpios | Cumple | Fondos planos |
| Eliminar repeticiones | Parcial | Progreso repetido (cap. 3) |
| Captchas legibles con alternativa | No aplica | No hay captchas |
| No usar jerga en mensajes importantes | Parcial | Igual que arriba, solo fuera de la vista inicial |
| No usar TODO EN MAYÚSCULAS en textos largos | Cumple | Solo etiquetas de menos de 30 caracteres |
| No usar fuentes diminutas | Cumple | Mínimo 12 px |
| No colocar texto sobre patrones o ruido | Cumple | No ocurre |
| No usar bajo contraste | Cumple | Medido |
| No enterrar lo importante en repeticiones | Parcial | Los seis indicadores de progreso |
| No hacer captchas ilegibles | No aplica | No hay captchas |

### Cap. 7. Atención limitada, memoria imperfecta

| Punto del checklist | Estado | Evidencia |
|---|---|---|
| Mostrar estado, lo hecho y lo que falta | Cumple | Etapas, franja de meta, "Paso 1 de 4" y estados de cada corrección |
| Mostrar términos de búsqueda con los resultados | No aplica | No hay búsqueda con resultados |
| Voz: instrucciones breves y segmentos cortos | No aplica | El micrófono es una simulación |
| Listas de opciones de cuatro o cinco elementos | Cumple | Modos 4, etapas 4, niveles de ayuda 4, pestañas del panel 2 |
| Modos con retroalimentación clara y continua | Cumple | Pastilla activa, "Modo: …" bajo el compositor y meta por modo |
| Jerarquías anchas y poco profundas; migas de pan si hay más de dos niveles | Parcial | Modo → etapa → "Ver proceso" → herramienta (3 niveles) sin migas ni "Volver" visible |
| Evitar llamadas a la acción competidoras | Parcial | 3 botones primarios a la vez: "Usar esta sugerencia", enviar y "Buscar sinónimos" |
| No exigir recordar estado ni acciones previas | Cumple | Todo se muestra en pantalla |
| No dar instrucciones largas en voz | No aplica | No aplica |
| No usar modos sin retroalimentación | Cumple | Ver arriba |
| No ocultar los términos de búsqueda | No aplica | No aplica |
| No poner varias llamadas a la acción importantes | Parcial | Ver arriba |
| No hacer jerarquías profundas y estrechas | Parcial | Ver navegación de 3 niveles |
| No sobrecargar con listas largas | Cumple | Máximo 4 opciones por grupo |

### Cap. 8. Límites de la atención moldean la acción

| Punto del checklist | Estado | Evidencia |
|---|---|---|
| Que la interfaz pase a segundo plano | Cumple | Una corrección a la vez, siguiente paso explícito, sin jerga en la vista inicial |
| Cambios importantes muy visibles | Parcial | La tarjeta lo muestra; el cambio en el texto del panel lateral no se resalta |
| Indicar qué hizo y qué falta; permitir marcar o deshacer | Cumple | Meta, progreso, estado "Aceptada" y "Deshacer" |
| Rastro claro y literal hacia la meta | Cumple | "Siguiente: …" y "Todo revisado: copia tu correo o pasa a Cerrar" |
| Rutas familiares y rápidas para expertos | Parcial | Enter envía y hay niveles de ayuda; no hay atajos para aceptar o rechazar |
| Apoyar el ciclo meta, ejecutar y evaluar | Cumple | Verificado: aceptar 4 → tarjeta final → copiar → ir a Cerrar |
| No llamar la atención sobre la herramienta | Parcial | 32 botones visibles; la vista inicial aún reúne 3 filas de controles |
| No confiar en que notará cambios sin destacarlos | Parcial | Mismo caso del panel lateral |
| No obligar a recordar lo hecho | Cumple | No ocurre |
| No usar etiquetas ambiguas ("OK" / "Cancelar") | Cumple | Vista inicial: "Usar esta sugerencia" y "Mantener mi frase". "Cancelar" solo acompaña a confirmaciones específicas como "Crear rama" |
| No forzar rutas nuevas con prisa | Cumple | Hay atajo de nivel "Reescritura completa" y el flujo es lineal |
| No dejar sin retroalimentación ni retroceso | Cumple | Deshacer, estados visibles y etapas navegables |

### Qué corregir, en orden de impacto en la meta del usuario

1. **Unificar el progreso** (cap. 3, 6, 2): dejar la franja "Tu meta" como único indicador visible. *Avance:* "Cobertura de revisión" ya se oculta en la vista normal (tercera ronda); falta decidir si "Tu avance" y "Paso 1 de 4" se mantienen.
2. **Resaltar el cambio al aceptar** (cap. 1, 5, 8): destacar unos segundos la frase modificada en el texto del panel lateral.
3. **Una sola llamada principal por pantalla** (cap. 7): pasar "Buscar sinónimos" a estilo secundario para que compita menos con "Usar esta sugerencia".
4. **Encabezados semánticos** (cap. 3): un `h1` con el nombre de la app y `h2` en los títulos de sección.
5. **Migas de pan o botón "Volver"** en "Ver proceso" (cap. 7).
6. **Menos botones en la vista inicial** (cap. 2, 8): agrupar acciones secundarias en un menú.
7. **Textos de ícono visibles** o `title` más descriptivos en los botones solo de ícono (cap. 1).
8. **Sustituir la jerga restante** en vistas de apoyo ("Ramas", "Criterios", "Protocolo del wizard"; cap. 6).

## Tercera ronda: modos duplicados y chats recientes

Observación de la persona usuaria: los modos de práctica aparecían dos veces (pastillas de arriba y menú ☰ de la izquierda) y la franja de chats recientes bajo el campo de texto se veía fuera de lugar.

| Problema | Principio | Cambio | Medido |
|---|---|---|---|
| Los 4 modos estaban en la cabecera y otra vez en el menú ☰ (solo sumaba subtítulos) | Johnson cap. 3 y 6 (repetición), cap. 7 (llamadas competidoras); Nielsen 8 | Se quitó el menú ☰ y su panel. Los modos quedan solo en las pastillas | 4 pastillas y 0 tarjetas de modo repetidas |
| La franja inferior de chats recientes ocupaba 96 px y solo tenía un botón; el historial se espera a un costado, no bajo el campo de texto | Ley de Jakob; Johnson cap. 1 | Se quitó la franja. Los chats recientes pasan a una **barra lateral izquierda** de 248 px con todos los chats agrupados por actividad (en un primer intento se probó a la derecha y se descartó por decisión de la persona usuaria) | El espacio de trabajo pasó de 740 a 836 px de alto; el chat queda entre x = 248 y 1100 |
| En pantallas angostas no cabe una barra lateral | Nielsen 7 (flexibilidad) | Hasta 1240 px la barra se oculta y aparece el botón "Chats" en la cabecera, que abre el mismo contenido como panel por la izquierda | A 1280 px se ve la barra; a 1024 y 390 px, el botón y el panel desde x = 0 |
| "Cobertura de revisión" repetía el progreso que ya muestra "Tu meta" (se ocultó al comprobar que el bloque de chats a la derecha empujaba los botones del panel fuera de la vista) | Johnson cap. 3 y 6 (no repetir) | Se mantiene oculta en la vista normal; el panel derecho vuelve a mostrar "Buscar sinónimos" y "Exportar resumen" sin desbordar | El panel no desborda |
| Avisos repetidos al cambiar de chat | Johnson cap. 1 (habituación) | Se anuncia solo a lectores de pantalla | Sin aviso visible |

A 1280 px y más se ve la barra izquierda; en 1024 y 390 px se abre con el botón "Chats". Sin errores de consola ni scroll horizontal. La jerga visible en la vista inicial pasó a cero términos, y el contraste sigue en 0 de 73 textos bajo 4,5:1. Se limpió además el CSS sin uso del menú y de la franja. Capturas en `evidencia-simulacion/layout/`.

## Cuarta ronda: inicio, pantalla enfocada y paleta

Pedido de la persona usuaria: la pantalla estaba saturada, no había pantalla de inicio, y quería otros colores investigados para que no bajara la calidad. Eligió la paleta **A · Tinta** y el despeje **Enfocado** entre opciones con capturas comparativas (`evidencia-simulacion/paletas/`).

### Investigación de color

| Fuente | Qué dice | Cómo se aplicó |
|---|---|---|
| Dukes y Albanesi (2013), 199 estudiantes | Las correcciones en tinta roja generaron una impresión más negativa de quien corrige; recomiendan un color neutro | Gramática deja el rojo; el texto tachado pasa a gris |
| Richards y Fink (2017), *International Journal of Communication* | La retroalimentación en rojo provocó percepciones más negativas que en verde o negro | Igual que la anterior |
| Elliot et al. (2007) y réplicas | El rojo reduciría el rendimiento en contextos de logro, pero hay réplicas fallidas y metaanálisis contradictorios | **No** se usó como argumento: se cita solo para dejar constancia de que la evidencia es discutida |
| Richter, Scheiter y Eitel (2016), metaanálisis de señalización (27 estudios, N = 2.464) | Las señales como el color mejoran el aprendizaje, con más efecto en principiantes; el color que destaca información irrelevante añade carga | El color se reserva para las categorías y el estado; la interfaz pasa a tonos neutros |
| Paleta Okabe-Ito (Okabe e Ito; difundida por Wong, 2011) | Colores categóricos que se distinguen con los daltonismos más comunes | Base de las 4 categorías, oscurecidas para cumplir el contraste |
| WCAG 2.2: 1.4.3, 1.4.11 y 1.4.1 | Texto ≥ 4,5:1; marcas y controles ≥ 3:1; no depender solo del color | Verificado token por token |

Las fuentes de investigación se leyeron en resúmenes; antes de citarlas en una entrega conviene abrir el original.

### Validación numérica (simulación de daltonismo con matrices de Machado y ΔE en CIELAB)

| Medida | Paleta anterior | Paleta Tinta |
|---|---|---|
| Marca de Claridad frente al blanco | 2,25:1 (no cumple 1.4.11) | 4,95:1 |
| Distinción mínima entre categorías y error, con cualquier daltonismo | ΔE 9,5 | ΔE 16,9 |
| Primario frente a la categoría más parecida | ΔE 4,1 (teal frente a Claridad, tritanopía) | ΔE 27,5 |
| Texto de cada categoría sobre su fondo | 4,80 a 7,03:1 | 5,27 a 7,10:1 |
| Botón principal, texto blanco | 5,47:1 | 14,4:1 |

Se descartó el **índigo** porque con deuteranopía se confunde con el azul de Vocabulario (ΔE 8,2).

### Resultados medidos (antes → después de la ronda)

| Medida | Antes | Después |
|---|---|---|
| Controles visibles en Redacción | 36 | 28 |
| Botones primarios a la vez en Redacción | 3 | 2 |
| Indicadores del mismo progreso en Redacción | 4 | 2 |
| Ancho del chat a 1440 px | 852 px | 1024 px |
| Alto del chat a 1366×768 / 1280×720 / 720×450 | 441 / 393 / 95 px | 517 / 469 / 148 px |
| Encabezado `h1` | Ninguno | En el inicio |
| Textos < 12 px, con contraste bajo o controles < 24 px en la vista normal | 0 / 0 / 1 | 0 / 0 / 0 |
| Errores de consola | 0 | 0 |

**Pendiente de esta ronda:** a 720×450 (zoom 200 %) el chat mide 148 px; mejoró, pero el hallazgo H1 sigue abierto. El interruptor "Resaltar lo revisado" (20 px) sigue igual, ahora dentro de "Más apoyo".

## Quinta ronda: tareas renombradas, historial sin engaños y guardado de datos

Pedido: que las tareas "se llamen como la interfaz sí las cumple" y dejarlas en un `.md` (`tareas.md`). Se aplicó en la interfaz y se verificó con 28 comprobaciones automatizadas (28 correctas).

| # | Cambio | Por qué (principio de la skill) | Qué gana la estudiante | Respaldo |
|---|---|---|---|---|
| 52 | Las pastillas, el inicio y el historial usan los **nombres de las tareas** (*Revisión de correo*, *Práctica de conversación*, *Vocabulario en contexto*, *Dudas rápidas*) y el inicio muestra las **5 tareas** con objetivo y duración | Johnson cap. 1: el rótulo debe coincidir con lo que hace; cap. 8: la meta visible es la meta real. Nielsen 2 y 4 (mismo nombre en todas partes). Ley de Hick: 5 opciones agrupadas | Sabe qué tarea va a hacer y la reconoce en todas las pantallas | Libro + Guía + Medido |
| 53 | La tarea 5 (*Ensayo de una presentación formal*) abre la práctica de conversación **con el escenario ya elegido**, y la meta cambia a "Ensayar tu presentación formal de 3 minutos" | Johnson cap. 8: una acción que lleva a su meta sin pasos extra. Nielsen 7 (atajo) | Empieza a ensayar con un clic | Libro + Guía + Medido |
| 54 | Se quitaron del historial **"Reseña de una serie" y "Guion de exposición"**, que abrían el correo; se agregó "Presentación formal", que abre su escenario | Nielsen 4 y Johnson cap. 1: un chat con un título no puede mostrar otra cosa | No abre algo distinto de lo que eligió | Guía + Libro + Medido |
| 55 | Se **quitó el botón de micrófono** y los textos que prometían voz | Nielsen 2 y 4: un control que graba 4 s y no produce nada es una promesa falsa. Johnson cap. 8: ejecutar sin evaluar corta el ciclo | La interfaz solo ofrece lo que hace | Guía + Libro + Medido |
| 56 | **Guardado automático** en el navegador (palabras, chats, correcciones, escenario, preferencias) y "Borrar mis datos" en Configuración | Johnson tema 7: la memoria es imperfecta, el sistema debe guardar el progreso. Nielsen 9. `ia-confianza.md` §6 (privacidad: poder borrar lo guardado). Excepciones "pérdida de notas" y "plataforma falla" de la tabla de tareas | No pierde sus palabras al recargar; puede borrar sus datos | Libro + Guía + Medido |
| 57 | Etiquetas y textos de apoyo ajustados a "práctica **escrita**" (placeholder, guía de pasos, chips) | Nielsen 2: el texto debe describir lo que se puede hacer | No espera una función de voz | Guía |

**Medido:** 5 tareas visibles en el inicio, historial de 4 chats sin tareas inexistentes, la palabra guardada y las 4 correcciones aceptadas sobreviven a recargar, "Borrar mis datos" deja todo en cero y 0 errores de consola.

## Pendiente

1. El interruptor "Resaltar lo revisado" mide 20 px de alto (el resto de controles cumple 32 px).
   - Subir el cuerpo de los mensajes a 16 px y los objetivos táctiles a 44 px, como recomienda la skill.
2. Editar un mensaje ya enviado (parte de Nielsen 3).
   - Probar con 3 a 5 personas si la franja de meta y el "intenta escribirla tú" ayudan o estorban; la investigación consultada es de contextos distintos.
3. Fuentes y nivel de confianza en las respuestas (transparencia completa).
4. Probar con VoiceOver el anuncio de respuestas y la hoja inferior.
5. Validar con 3 a 5 usuarios reales y, para una evaluación heurística formal, con varios evaluadores independientes (cada persona detecta alrededor de un tercio de los problemas).

## Antes → después, para la entrega

| Cambio | Principio que lo justifica |
|---|---|
| Sin meta visible → franja "Tu meta" con progreso y siguiente paso | Johnson cap. 7 y 8 |
| Cierre con enlace "Exportar" → tarjeta "Tu correo está listo" con Copiar e Ir a Cerrar | Johnson cap. 8 (meta, ejecutar, evaluar) |
| Categorías distinguidas solo por color → forma + color | Johnson cap. 4 |
| Avisos repetidos y lejos del foco → solo cuando no hay cambio visible, cerca del compositor | Johnson cap. 1 y 5 |
| "Reescritura" aceptable con un clic → invitación a intentarlo antes | Writor y estudios de dependencia (preprints) |
| Textos de 9 a 11,5 px → mínimo 12 px | Johnson (leer no es natural), WCAG 1.4.4 |
| `--muted` 3,06:1 → 5,4:1 | WCAG 1.4.3, Johnson (visión del color) |
| Foco por defecto del navegador → `:focus-visible` propio de 2 px | WCAG 2.4.7 |
| Sin detener ni regenerar → "Detener respuesta" y barra Copiar / Regenerar / Valorar | Nielsen 3, control del usuario en IA |
| Sin estado de error → "Detenido" y "Sin conexión" con Reintentar | Nielsen 9 |
| Cinco estilos de acción → uno solo | Similitud (Gestalt), Nielsen 4 |
| Panel de apoyo oculto en celular → hoja inferior | Nielsen 7, reconocer en lugar de recordar |
| Interruptores sin efecto → funcionales | Nielsen 4 y 5 |
| Acciones de respuesta a 8 px del mensaje y 24 px del siguiente | Proximidad (Gestalt) |
| Aviso "La IA puede equivocarse" y "También válido:" | Transparencia y verificabilidad en IA |

## Evidencia

- Antes: `evidencia-simulacion/` (capturas a 1440, 1024 y 390 px y `recorrido.log`).
- Después: `evidencia-simulacion/despues/` (capturas y `recorrido-despues.log`).
- Segunda ronda: `evidencia-simulacion/ronda2/` (capturas y `recorrido-ronda2.log`).
- Cambios de código: `git diff main..mejoras-ihc`.

## Límites

Es una evaluación experta (heurística) con una usuaria simulada, no una prueba con usuarios reales ni seguimiento ocular. Los tamaños, contrastes, estados de foco y comportamientos de detener, regenerar, copiar y la hoja inferior son medidos en la ejecución; la comprensión y la comodidad real de una estudiante son predicciones y deben comprobarse con personas. Si citas a Johnson, indica el capítulo y la página de tu edición: no se citaron capítulos de memoria.
