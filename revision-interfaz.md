# Revisión de "Tutor IA · Lingua IA" (versión actualizada)

**Interfaz:** asistente de IA para aprender inglés, con 4 modos (Conversación, Lecciones y repaso, Redacción asistida, Dudas rápidas). Cabecera, barra de etapas, chat central, panel lateral de apoyo y chats recientes.
**Usuaria y tarea:** estudiante hispanohablante de nivel A2 que redacta un correo de solicitud de prórroga y revisa las correcciones de la IA (aceptar, rechazar, pedir otra explicación).
**Marcos aplicados:** Gestalt, heurísticas de Nielsen, Johnson (*Designing with the Mind in Mind*), confianza y control en IA, y accesibilidad (contraste, teclado, objetivos táctiles).
**Método:** (1) lectura completa de HTML, CSS y JS con medición de contrastes y tamaños; (2) simulación de la usuaria en Chrome automatizado (Playwright) a 1440, 1024 y 390 px; (3) aplicación de las correcciones en la rama `mejoras-ihc` y repetición de la simulación para verificarlas.
**Estado:** los cambios están en la rama `mejoras-ihc`, sin commit. `main` no se modificó.

## Resumen

La base era sólida: paleta con significado estable, etapas visibles, corrección graduada (Pista → Explicación → Ejemplo → Reescritura), control sobre cada sugerencia con deshacer. Los problemas reales estaban en la **legibilidad** (38 textos de 9 a 11,5 px y un gris de 3,06:1), el **control sobre la IA** (sin detener, regenerar ni estado de error) y el **diseño en pantallas angostas** (el panel de apoyo desaparecía). Los tres se corrigieron y se verificaron en el navegador. Quedan dos pendientes menores y la validación con usuarios reales.

## Resultados medidos (antes → después)

| Medida | Antes | Después |
|---|---|---|
| Textos visibles menores a 12 px | 38 | **0** |
| Botones visibles menores a 32 px de alto | 16 | **1** (el interruptor "Resaltar lo revisado", 20 px) |
| Contraste de `--muted` sobre blanco | 3,06:1 | **5,4:1** (≥ 4,5:1 también sobre los fondos de la app) |
| Contraste del texto amarillo sobre su fondo | 3,26:1 | **5,3:1** |
| Indicador de foco | Anillo por defecto del navegador | Anillo propio de 2 px en teal |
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

## Lo que ya funcionaba bien (y se conservó)

- **Paleta con significado estable** (rojo = gramática, azul = vocabulario, verde = progreso) siempre acompañada de texto.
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

## Pendiente

1. El interruptor "Resaltar lo revisado" mide 20 px de alto (el resto de controles cumple 32 px).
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
