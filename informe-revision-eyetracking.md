# Informe de revisión IHC: prueba de eye tracking

**Proyecto:** Lingua IA · prueba de seguimiento ocular (`pruebas/eyetracking/`)

**Fecha de revisión:** 10 de diciembre de 2026

**Método:** inspección del HTML, CSS y JavaScript de la prueba; revisión de `probar.mjs`, del analizador y de las evidencias automatizadas disponibles en `evidencia-pruebas/resultados.json`. Se aplican la skill `revision-interfaz-ihc`, la guía de Johnson capítulos 1–8, Nielsen, leyes cognitivas, Gestalt, accesibilidad y métodos de evaluación.

## Resumen ejecutivo

La herramienta tiene una secuencia de estudio coherente: prepara a la persona, centra la cara, calibra, comprueba la exactitud, presenta una tarea, registra la sesión y muestra resultados. La interfaz incorpora medidas útiles para la validez del estudio, como fuente de datos diferenciada (cámara o ratón), registro de pérdida de muestras, comprobación de calibración, geometría de las áreas de interés y exclusión de sesiones que no cumplen criterios de calidad.

La evidencia disponible permite evaluar el diseño y parte de la implementación, pero **no demuestra resultados de participantes**. No hay sesiones JSON reales de `pruebas/eyetracking/` en el proyecto. `evidencia-pruebas/resultados.json` corresponde a pruebas automáticas de la interfaz principal, no a una muestra de eye tracking. Por ello, este informe no presenta porcentajes de éxito, tiempos de tarea ni patrones de mirada como hallazgos observados en personas.

**Conclusión:** base funcional bien pensada para un estudio formativo; antes de usarla para afirmar resultados sobre usabilidad, conviene mejorar la claridad del protocolo y los estados de calidad, validar el recorrido con usuarios y reunir sesiones reales con calibración aceptable.

## Meta de la persona usuaria

Completar una tarea de aprendizaje de inglés con Lingua IA mientras la herramienta registra de manera comprensible y suficientemente fiable la mirada, para analizar qué zonas y respuestas reciben atención.

## Alcance y evidencia

| Evidencia | Qué permite concluir | Qué no permite concluir |
|---|---|---|
| `pruebas/eyetracking/index.html` | Contenido, instrucciones, controles, etapas y mensajes previstos | Comprensión real o éxito de usuarios |
| `pruebas/eyetracking/estudio.js` | Flujo implementado, registro, control de cámara, grabación y resultados | Precisión del seguimiento sin una sesión real de cámara y calibración |
| `pruebas/eyetracking/estudio.css` | Estilos y capas visuales | Legibilidad efectiva en los dispositivos de participantes |
| `pruebas/eyetracking/analisis.js` | Métricas calculadas, reglas de calidad y segmentación | Validez empírica de umbrales para esta población |
| `pruebas/eyetracking/probar.mjs` | Casos sintéticos y recorrido automatizado previsto | Rendimiento del modelo ocular con personas reales |
| `evidencia-pruebas/resultados.json` | Comprobaciones automáticas de la interfaz principal, incluyendo contraste, KLM y Fitts calculados para esa interfaz | Resultados de la prueba ocular, cantidad de participantes o comportamiento de mirada |

La ejecución de `probar.mjs` en este entorno alcanzó los casos sintéticos del analizador, que pasaron, pero no pudo abrir el servidor local por la restricción de red (`listen EPERM`). No se obtuvo una captura automatizada del flujo completo en navegador ni se simuló una sesión ocular real.

## Hallazgos por severidad

### Alto — No hay datos de participantes para sustentar conclusiones de eye tracking

- **Dónde:** carpeta `pruebas/eyetracking/`; no contiene sesiones JSON de participantes.
- **Principios:** validez del método y separación entre observación e inferencia; métodos de evaluación de la skill.
- **Evidencia:** los JSON producidos por el estudio se descargan o guardan como última sesión en almacenamiento local. La carpeta de la prueba contiene código y pruebas, pero no sesiones reales.
- **Efecto:** no se puede afirmar dónde miraron las personas, cuánto tardaron, qué zonas ignoraron ni si la respuesta del tutor apareció cerca de su mirada.
- **Recomendación:** ejecutar un piloto con 5 participantes del perfil objetivo y tareas realistas. Reportar tasa de éxito, tiempo, errores y problemas observados; presentar fijaciones y áreas de interés solo para sesiones con calibración aceptable. Para comparar grupos o generalizar resultados, planificar una muestra mayor y un análisis apropiado.

### Alto — El círculo de mirada puede distraer o cambiar la conducta de observación

- **Dónde:** indicador circular superpuesto durante la tarea en `estudio.css` y `estudio.js`.
- **Principios:** Nielsen 8 (diseño estético y minimalista), Johnson cap. 1 (la atención es selectiva) y validez ecológica del método.
- **Evidencia:** el cursor circular muestra en tiempo real la estimación de la mirada durante la tarea. Es una visualización útil para depurar, pero también puede atraer la atención de la persona y alterar el recorrido que se intenta medir.
- **Efecto:** la persona podría seguir el círculo o fijarse en él, de modo que el registro deje de representar el uso espontáneo.
- **Recomendación:** mantenerlo apagado por defecto en sesiones de investigación. Ofrecer un modo de demostración/depuración separado y activar el indicador solo cuando el objetivo sea verificar visualmente el seguimiento. Explicar en el consentimiento qué se registra y evitar mostrar la estimación al participante durante la medición.

### Medio — La instrucción de calibración exige una acción repetitiva y puede confundirse

- **Dónde:** paso “Calibración”.
- **Principios:** Nielsen 2 (correspondencia con el mundo real), Nielsen 6 (reconocer en lugar de recordar), carga cognitiva extrínseca y Johnson cap. 3 (estructura escaneable).
- **Evidencia:** se solicita mirar cada punto y hacer clic cinco veces, con el centro al final. Son nueve puntos y cuarenta y cinco clics; el contador aparece como relleno visual.
- **Efecto:** puede resultar tedioso, especialmente si el usuario no entiende por qué debe repetir o no sabe cuántos clics lleva cada punto.
- **Recomendación:** indicar explícitamente “9 puntos · 5 clics por punto · 45 clics en total”, mostrar progreso numérico y confirmar cada punto con texto además del cambio de color. Añadir una frase breve explicando que esos clics ajustan la estimación y que debe mantener la mirada sobre el punto.

### Medio — La exactitud se presenta con un umbral, pero falta contextualizar la incertidumbre

- **Dónde:** comprobación de exactitud y resultados de calidad.
- **Principios:** Nielsen 1 (visibilidad del estado), Nielsen 9 (reconocer y recuperarse de errores) y diseño de confianza en sistemas de IA/estimación.
- **Evidencia:** la herramienta muestra error medio, precisión y número de puntos con datos; contempla repetir la calibración y excluir sesiones sin validación o con error superior a 200 px.
- **Efecto:** un promedio puede ocultar puntos malos o zonas de pantalla con precisión desigual. Una persona podría interpretar el punto estimado como exacto aunque sea una aproximación de webcam.
- **Recomendación:** mostrar el error en píxeles junto con una explicación llana (“estimación aproximada”), dispersión por punto y un estado accionable: “apta”, “repite calibración” o “no usar para análisis por zonas pequeñas”. Mantener el botón de recalibrar visible.

### Medio — La elección de cámara o ratón requiere proteger la interpretación de resultados

- **Dónde:** preparación del estudio y panel de resultados.
- **Principios:** Nielsen 2, Nielsen 5 (prevención de errores) y confianza en la medición.
- **Evidencia:** la opción de ratón indica que no mide la mirada y el análisis la separa de WebGazer; el resumen de grupo excluye ratón por defecto.
- **Efecto:** si se mezclan fuentes al exportar o interpretar una sesión, el movimiento del cursor puede confundirse con atención visual.
- **Recomendación:** conservar la etiqueta de fuente en nombre de archivo, encabezado de resultados y exportaciones; mostrar una advertencia persistente en los resultados de ratón y excluir esas sesiones de cualquier estadística ocular salvo que se solicite explícitamente.

### Bajo — El aviso de cámara puede explicar mejor cómo recuperarse

- **Dónde:** mensaje “No veo tu cara”.
- **Principios:** Nielsen 1 y 9; Nielsen 10 (ayuda centrada en tarea).
- **Evidencia:** avisa que no detecta la cara y recomienda volver frente a la cámara, mientras la función de vigilancia puede pausar la indicación si no hay cara.
- **Efecto:** la persona conoce el problema general, pero no siempre qué condición corregir (luz, encuadre o posición) ni si el registro continúa siendo utilizable.
- **Recomendación:** añadir una acción breve y concreta (“centra el rostro, mejora la luz frontal y espera a que el estado vuelva a verde”) y mostrar si la muestra está temporalmente interrumpida.

## Revisión de Nielsen

| Heurística | Estado | Evidencia y evaluación |
|---|---|---|
| 1. Visibilidad del estado del sistema | Parcial | Hay etapas, estado de cara, botón deshabilitado hasta detectar rostro, validación y panel de calidad. La interrupción del registro por pérdida de cara podría comunicarse con mayor claridad. |
| 2. Correspondencia con el mundo real | Parcial | Lenguaje mayormente directo (“Centra tu cara”, “Terminé”). “Exactitud”, “precisión”, “fijación” y “regresión ridge” requieren explicación para participantes no técnicos. |
| 3. Control y libertad | Cumple / parcial | Hay volver, recalibrar, terminar y comenzar otra tarea/persona. No se aprecia una salida o pausa clara durante la grabación aparte de terminar. |
| 4. Consistencia y estándares | Parcial | La secuencia por pasos y controles tipo botón son consistentes; revisar consistencia del mismo lenguaje entre calibración, comprobación y resultados. |
| 5. Prevención de errores | Cumple | Código de participante, selección explícita de fuente, botón de calibrar bloqueado sin rostro y controles de configuración reducen errores. |
| 6. Reconocimiento en lugar de recuerdo | Cumple / parcial | La consigna y las opciones permanecen visibles; las etapas explican qué hacer. El progreso de 45 clics debería ser explícito y numérico. |
| 7. Flexibilidad y eficiencia | Parcial | Permite calibrar de nuevo, escoger tareas y usar ratón para pruebas de herramienta. No se midió eficiencia con participantes. |
| 8. Diseño estético y minimalista | Parcial | Preparación contiene parámetros avanzados plegables, lo cual reduce carga inicial. El indicador de mirada puede competir por atención y sesgar el estudio. |
| 9. Recuperación de errores | Parcial | Se ofrecen avisos, repetición de calibración y exclusión de sesiones de baja calidad; mejorar instrucciones de recuperación y significado de la calidad. |
| 10. Ayuda y documentación | Parcial | Hay instrucciones contextuales y notas de privacidad. No hay una ayuda resumida o solución de problemas para permisos, luz, posición y calidad insuficiente. |

## Cognición, leyes y Gestalt

| Marco | Aplicación al estudio | Resultado de la revisión |
|---|---|---|
| Johnson, cap. 1: percepción selectiva y expectativas | La persona debe distinguir objetivo de calibración, estimación de mirada y controles. | Evitar que el indicador de mirada durante la tarea se convierta en un nuevo foco de atención. Etiquetar con claridad la diferencia entre exactitud del objetivo y coordenada estimada. |
| Johnson, cap. 2 y Gestalt | El flujo segmenta preparación, calibración, comprobación y tarea. El círculo y los puntos usan forma para comunicar posición. | Mantener señales redundantes: el color del punto no debe ser el único indicador de avance; sumar contador y texto. |
| Johnson, cap. 3: estructura visual | Títulos, tarjetas, instrucciones y panel de resultados jerarquizan el recorrido. | Las instrucciones de muchos pasos deben ser escaneables y mostrar progreso. |
| Johnson, cap. 4: percepción del color | Estado de cara y calidad emplean colores de estado. | Acompañar verde/rojo con palabras o iconos y mantener contraste; no depender solo del color. |
| Johnson, cap. 5: lectura | Las explicaciones y consignas deben poder leerse rápidamente antes de iniciar. | Definir términos técnicos cuando aparecen por primera vez. |
| Johnson, cap. 6: atención | Cámara, cara, puntos, círculo de mirada y tarea pueden competir. | Ocultar el indicador durante medición normal y minimizar mensajes persistentes; reservar la vista de cámara para posicionamiento. |
| Johnson, cap. 7–8: metas y retroalimentación | La tarea tiene una meta seleccionada y un cierre explícito con “Terminé”. | Mostrar qué tarea se grabará antes de iniciar, permitir finalizar con claridad e indicar el estado de guardado/exportación. |
| Hick-Hyman | La preparación ofrece dos fuentes y parámetros avanzados plegados. | La decisión principal es pequeña; el revelado progresivo del panel avanzado es adecuado. |
| Miller / memoria de trabajo | El flujo requiere recordar pasos y una serie repetida de clics. | Mostrar el progreso de calibración y la tarea activa; no exigir recordar instrucciones entre pantallas. No usar “7±2” como límite rígido de opciones. |
| Fitts | La ley relaciona tamaño y distancia de objetivos interactivos. | La evidencia Fitts del archivo general no mide esta prueba ocular. Sin medidas del cursor/dedo en esta interfaz no se asigna un ID ni tiempo. Medir dimensiones y distancias de controles clave antes de reportar. |
| Jakob | Los botones, formularios, radios y etapas siguen convenciones web conocidas. | Favorece la orientación; “Terminé” fijo en esquina inferior izquierda debe mantenerse claramente identificado y accesible. |
| Proximidad de Doherty | La app depende de WebGazer y de estimaciones frecuentes. | Mostrar retroalimentación inmediata cuando carga o se pierde la cara. No se midió latencia real de cámara/modelo. |
| Carga cognitiva | Preparación técnica y tarea lingüística son demandas simultáneas. | Mantener instrucciones breves, explicar privacidad antes de activar la cámara y dejar opciones técnicas en “avanzado”. |

## Accesibilidad

- **Aspectos positivos observables:** etiquetas asociadas a campos; secciones con encabezados; mensajes con `role="status"`/`role="alert"`; controles con nombres accesibles; botones de calibración con `aria-label`; ocultamiento con atributo `hidden`.
- **Aspectos por comprobar en navegador:** navegación completa por teclado, orden del foco al cambiar de etapa, foco visible en cada control, zoom/reflow, lector de pantalla durante validación y paneles, contraste de estados y funcionamiento con movimiento reducido.
- **Riesgo de color:** indicar estado de cámara y avance también mediante texto, forma o contador.
- **Tamaño de objetivos:** no se midieron dimensiones efectivas de todos los controles en una sesión de navegador. No afirmar conformidad WCAG 2.2 AA por inspección de código solamente.

## Lectura correcta de las métricas del estudio

El analizador implementa detección de fijaciones por dispersión temporal/espacial, asignación a zonas, tiempo hasta primera mirada a una respuesta, relación con marcas, frecuencia, pérdida de muestras y calidad de calibración. Estos valores describen **la señal estimada por WebGazer y el protocolo configurado**, no una lectura directa de intención o comprensión.

- Una fijación puede reflejar lectura, búsqueda, dificultad o simplemente permanencia; no prueba por sí sola comprensión ni interés.
- El tiempo en una zona no equivale a éxito de tarea. Debe cruzarse con observación, errores y criterio de éxito.
- Los límites del analizador (por ejemplo, 200 ms para hueco entre muestras y 200 px para exactitud máxima de inclusión por defecto) son parámetros operativos del código; el piloto debe evaluar si son adecuados.
- Un mapa de calor depende de umbral de fijación, calibración, tamaño de ventana y zonas registradas; no debe compararse entre sesiones con distinta calidad sin filtrado.
- La fuente “ratón” sirve para probar la interfaz de análisis, pero no mide la mirada y debe permanecer excluida de conclusiones oculares.

## Protocolo recomendado para obtener resultados sólidos

1. Definir 3 tareas representativas (Comprender, Producir, Revisar) y criterios observables de éxito antes de reclutar.
2. Pilotear con 1–2 personas para comprobar instrucciones, cámara, calibración, privacidad y exportación; ajustar solo tras registrar qué falló.
3. Hacer una ronda formativa con unas 5 personas del perfil objetivo. No tratar esa cantidad como suficiente para inferencia estadística.
4. Registrar por sesión: código anónimo, tarea, navegador/tamaño, fuente, calibración y error por punto, muestras perdidas, duración, éxito, errores observados y notas de moderación.
5. Definir por adelantado criterios de inclusión y exclusión; guardar la razón de cualquier exclusión. No modificar umbrales después de ver el patrón deseado.
6. Separar resultados: desempeño de tarea (éxito/tiempo/errores), calidad del seguimiento y métricas visuales (fijaciones/AOI/recorrido).
7. Reportar número reclutado, número válido, exclusiones, mediana y dispersión por tarea; mostrar límites de la webcam. No inferir causalidad a partir del mapa de calor.
8. Recoger consentimiento informado y explicar cámara, uso local del video, coordenadas guardadas, retención, acceso y borrado. Revisar esta descripción con el protocolo institucional correspondiente.

## Resultados disponibles actualmente

| Tipo de resultado | Estado | Interpretación |
|---|---|---|
| Pruebas sintéticas del analizador de eye tracking | Pasaron los casos ejecutados antes del inicio del servidor: detección de fijaciones, zonas, pérdida, respuesta posterior al envío, precisión angular y CSV | Verifican lógica con coordenadas fabricadas; no verifican la calidad de WebGazer con usuarios. |
| Recorrido de navegador de `probar.mjs` | No completado en este entorno: `listen EPERM` al iniciar servidor local | No se debe reportar como recorrido aprobado. |
| Sesiones de participantes | No disponibles en el proyecto | Aún no hay resultados empíricos oculares que analizar. |
| Evidencia automatizada general (`evidencia-pruebas/resultados.json`) | Disponible para la interfaz principal, fecha registrada 26-11-2026 | Incluye contrastes, cálculos KLM/Fitts y casos de interfaz; no es evidencia de eye tracking. |

## Prioridades de mejora

1. Desactivar el círculo de mirada en el protocolo de participantes o separar claramente modo investigador y modo estudio.
2. Hacer explícito el progreso y la finalidad de la calibración.
3. Convertir fallos de cara/calidad en instrucciones concretas y estados recuperables.
4. Ejecutar un piloto real y revisar calidad punto por punto antes de establecer umbrales definitivos.
5. Añadir al informe de resultados un resumen de sesiones válidas/excluidas y criterios aplicados.

## Fuentes internas

- Skill `revision-interfaz-ihc`: `SKILL.md` y referencias `johnson-checklist.md`, `heuristicas-nielsen.md`, `leyes-cognitivas.md`, `gestalt.md`, `accesibilidad.md`, `ia-confianza.md` y `metodos-evaluacion.md`.
- Código del estudio: `pruebas/eyetracking/index.html`, `estudio.js`, `estudio.css`, `analisis.js` y `probar.mjs`.
- Evidencia automatizada general: `evidencia-pruebas/resultados.json`.

Las referencias de Johnson se citan por capítulo siguiendo la skill. Para una entrega académica que requiera citas literales o páginas, completar edición y número de página del libro utilizado; no se inventaron páginas en este informe.
