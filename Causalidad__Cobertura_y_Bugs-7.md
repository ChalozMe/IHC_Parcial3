# Guía general: qué hacer y qué no hacer

Carpio Paiva, Cesar Gonzalo Meza Pareja Arthur Patrick

## Resumen

Este documento es una sintesis que resume los 8 primeros capitulos del libro en una guia de que cosas hacer y que no hacer en nuestra interfaz.

## Capítulo 1: Nuestra percepción está sesgada

## Qué hacer

- Evitar la ambigüedad en la interfaz y probar que todos los usuarios interpretan igual los elementos visuales.

- Si la ambigüedad es inevitable, resolverla con estándares o convenciones claras, o mediante priming explícito.

- Mantener consistencia: mismos controles, datos y funciones en la misma ubicación, color, tipografía y estilo en todas las pantallas.

- Entender las metas del usuario y asegurar que, en cada punto de interacción, la información necesaria esté disponible, sea prominente y mapee claramente a una meta posible.

- Hacer que la interfaz coincida con los marcos mentales y expectativas del usuario; por ejemplo, respetar la ubicación estándar de botones como “Siguiente” y “Atrás”.

## Qué no hacer

- No usar displays ambiguos ni depender de convenciones no universales sin explicarlas o sin priming.

- No cambiar de lugar, forma o color controles equivalentes entre pantallas.

- No asumir que el usuario verá todo lo que está en pantalla; sus metas filtran fuertemente lo que percibe.

- No repetir en exceso mensajes de error o confirmación: la habituación hace que el usuario deje de leerlos.

- No presentar información crítica en sucesión rápida si puede perderse por parpadeo atencional.


## Capítulo 2: Nuestra visión está optimizada para ver estructura

## Qué hacer

- Usar la proximidad para agrupar controles y datos relacionados, y separar los no relacionados; el espaciado suele bastar sin cajas de grupo ni bordes.

- Usar la similitud para distinguir grupos funcionales (p. ej., no leído vs. leído, disponible vs. no disponible).

- Usar la continuidad para representar rangos u objetos continuos (p. ej., sliders) y alinear elementos para que se perciban como una sola forma.

- Usar el cierre para sugerir objetos completos a partir de vistas parciales (p. ej., pilas de documen- tos).

- Usar la simetría y la simplicidad para organizar datos complejos y facilitar su escaneo (p. ej., tablas).

- Usar figura/fondo para separar el contenido principal del decorativo o de fondo; mostrar informa- ción temporal como una capa sobre el contenido en lugar de reemplazarlo.

- Usar el destino común (movimiento conjunto) para indicar relaciones entre elementos animados.

- Revisar el diseño aplicando los siete principios Gestalt para detectar relaciones visuales no inten- cionadas.

## Qué no hacer

- No usar cajas de grupo o bordes innecesarios cuando el espaciado por proximidad ya comunica la agrupación.

- No colocar etiquetas demasiado lejos del control que describen ni demasiado cerca de otro control, para evitar asociaciones erróneas.

- No crear agrupaciones visuales accidentales por similitud, continuidad o alineación que no corres- pondan a la relación funcional real.

- No romper la continuidad percibida de sliders, líneas o formas alineadas sin una razón clara.

- No sobrecargar la interfaz con elementos visuales que compitan entre sí; usar los principios Gestalt para reducir el desorden visual.

- No sustituir temporalmente el contenido principal por información emergente si se puede mostrar como una capa figura/fondo que mantenga el contexto.

## Capítulo 3: Buscamos y usamos estructura visual

## Qué hacer

- Presentar la información de forma breve, estructurada y sin repetición innecesaria.

- Usar listas con viñetas o numeradas en lugar de párrafos largos cuando la información deba escanearse.


- Crear una jerarquía visual clara: dividir en secciones y subsecciones, con títulos y etiquetas pro- minentes.

- Aplicar esa jerarquía también como jerarquía informativa, usando encabezados reconocibles para lectores de pantalla.

- Agrupar y etiquetar los datos según las reglas de diseño gráfico: etiquetas cerca de sus valores y en el orden de lectura esperado.

- Fragmentar datos largos en bloques: teléfonos, tarjetas, fechas, números de serie, etc.

- Permitir espacios, guiones u otro formato al introducir números largos, o usar campos segmentados.

- Usar controles específicos para el tipo de dato (calendario, menús, campos segmentados) para evitar entradas inválidas.

## Qué no hacer

- No presentar información escaneable como prosa larga y densa.

- No enterrar información importante en párrafos verborreicos, enlaces repetitivos o ruido visual.

- No usar una jerarquía visual pobre en formularios, paneles o cuadros de diálogo.

- No colocar etiquetas debajo de sus valores ni tan cerca de otro valor que se confunda la asociación.

- No mostrar números largos sin separación ni impedir que el usuario los fragmente al escribirlos.

- No obligar al usuario a introducir datos en formatos que el sistema podría estructurar o validar automáticamente.

## Capítulo 4: Nuestra visión del color es limitada

## Qué hacer

- Usar colores muy distintivos: rojo, verde, amarillo, azul, negro y blanco.

- Diferenciar colores no solo por tono, sino también por saturación y brillo.

- Asegurar que las diferencias de color sean evidentes: evitar colores pálidos, parches pequeños o muy separados.

- Usar el color de forma redundante con otras señales: forma, texto, iconos, negrita, posición o etiquetas.

- Verificar el diseño en escala de grises y con simuladores de daltonismo.

- Tener en cuenta las condiciones externas: pantallas variables, modo oscuro, luz ambiental, ángulo de visión y pantallas en blanco y negro.


## Qué no hacer

- No usar el color como único medio para transmitir información o significado.

- No colocar colores opuestos fuertes directamente juntos o superpuestos (p. ej., rojo sobre verde, azul sobre amarillo).

- No confiar en diferencias sutiles de color ni en colores poco saturados para distinguir estados o categorías.

- No usar pares que personas con daltonismo no distinguen: rojo oscuro vs. negro, rojo oscuro vs. verde oscuro, azul vs. violeta, verde claro vs. blanco.

- No usar rojos, azules o violetas oscuros sobre fondos oscuros; si se usan, hacerlo sobre amarillos o verdes claros.

- No asumir que todos los usuarios verán los colores igual que en el equipo de desarrollo.

## Capítulo 5: Nuestra visión periférica es pobre

## Qué hacer

- Colocar mensajes importantes —especialmente errores— cerca del lugar donde el usuario está mirando (la fóvea), no en la periferia.

- Marcar los errores de forma prominente: símbolo de error, color, texto claro y cerca del campo o acción que los provocó.

- Reservar el rojo para errores o alertas, salvo que la convención cultural o de marca lo impida; en ese caso, usar símbolos y otros marcadores fuertes.

- Usar métodos convencionales para hacer visibles los mensajes: ubicación predecible, marca de error y símbolo.

- Si se necesita “artillería pesada”, usar pop-ups, sonido o movimiento (wiggle/blink) solo para condiciones críticas y de forma muy esporádica.

- Usar movimiento breve (sacudir, parpadear) para atraer la mirada cuando sea imprescindible que el usuario note algo.

## Qué no hacer

- No colocar información crítica solo en la periferia del campo visual del usuario.

- No usar rojo para información que no sea error o alerta, ni mezclarlo con otros elementos rojos que puedan enmascarar el error.

- No usar pop-ups modales para errores menores o para confirmar acciones solicitadas por el usuario.

- No usar sonido para señalar errores en entornos compartidos, ruidosos o donde el usuario silencia el equipo.

- No abusar de parpadeos o movimientos: la mayoría de los usuarios los considera molestos y aprende a ignorarlos.


- No asumir que el usuario verá un mensaje solo porque está en pantalla; si está lejos de su foco de atención, probablemente no lo note.

## Capítulo 6: Leer no es natural

## Qué hacer

- Usar vocabulario familiar y común; evitar jerga técnica o términos poco frecuentes en mensajes y etiquetas.

- Usar tipografías legibles y bien diseñadas; evitar mayúsculas sostenidas y fuentes decorativas o con contornos.

- Usar tamaños de fuente suficientemente grandes para el lector previsto.

- Asegurar un alto contraste entre texto y fondo (al menos 4.5:1).

- Presentar el texto sobre fondos limpios y sin ruido visual.

- Eliminar repeticiones innecesarias en listas y opciones para que la información importante desta- que.

- En captchas, usar texto legible y ofrecer alternativas (otro captcha u opción no visual).

## Qué no hacer

- No usar jerga técnica ni palabras raras en mensajes importantes.

- No usar TODO EN MAYÚSCULAS para textos largos.

- No usar fuentes diminutas que el usuario no pueda resolver.

- No colocar texto sobre fondos con patrones o ruido visual.

- No usar bajo contraste entre texto y fondo.

- No enterrar información importante en repeticiones o listas monótonas.

- No hacer captchas ilegibles o sin alternativa.

## Capítulo 7: Nuestra atención es limitada; nuestra memoria es imper- fecta

## Qué hacer

- Ayudar al usuario a recordar información esencial de un momento a otro: mostrar el estado del sistema, lo que ya hizo y lo que falta.

- Mostrar los términos de búsqueda junto con los resultados para no exigir memoria de trabajo.

- En interfaces de voz, dar instrucciones breves y dividir la interacción en segmentos cortos.

- En listas verbales de opciones o resultados, limitar a cuatro o cinco elementos.


- Si se usan modos, dar retroalimentación clara y continua sobre el modo actual.

- Usar jerarquías de navegación amplias y poco profundas; en jerarquías de más de dos niveles, mostrar rutas de navegación (“breadcrumbs”).

- Evitar múltiples llamadas a la acción competidoras en una misma página; guiar hacia una meta principal mediante un embudo de proceso.

## Qué no hacer

- No exigir al usuario que recuerde el estado del sistema, sus acciones previas o los datos que introdujo.

- No presentar instrucciones largas en una sola locución o bloque de voz.

- No usar modos sin retroalimentación clara; no asumir que el usuario recordará en qué modo está.

- No ocultar los términos de búsqueda en la página de resultados.

- No poner varias llamadas a la acción importantes en la misma página ni distraer al usuario después de que especificó su meta.

- No diseñar jerarquías de navegación profundas y estrechas que obliguen a recordar dónde se está.

- No sobrecargar la memoria de trabajo con listas largas de opciones o resultados.

## Capítulo 8: Los límites de la atención moldean nuestro pensamiento y acción

## Qué hacer

- Diseñar para que la interfaz pase a segundo plano y el usuario se concentre en su meta, no en la herramienta.

- Hacer que los cambios importantes sean muy visibles y llamar explícitamente la atención sobre ellos.

- Indicar qué ha hecho el usuario y qué le falta por hacer; permitir marcar, mover o clasificar elementos para llevar registro del avance.

- Proporcionar un rastro de información claro y literal que conduzca a la meta en cada punto de decisión.

- Guiar al usuario hacia rutas familiares y facilitar que los expertos cambien a rutas más rápidas.

- Apoyar el ciclo meta–ejecutar–evaluar: rutas claras, acciones basadas en la tarea y retroalimenta- ción de progreso.


## Qué no hacer

- No hacer que el software o el sitio llamen la atención sobre sí mismos ni obligar al usuario a pensar en la interfaz.

- No confiar en que el usuario notará cambios importantes sin destacarlos.

- No obligar al usuario a recordar con su memoria de corto plazo qué hizo o dónde quedó.

- No usar etiquetas ambiguas o literales que conduzcan a la acción equivocada (p. ej., “OK”/“Cancelar” en confirmaciones).

- No forzar rutas nuevas o exploratorias cuando el usuario tiene prisa o necesita eficiencia.

- No dejar al usuario sin retroalimentación ni posibilidad de retroceder de tareas que no lo acercan a su meta.

## Usuario objetivo

Estudiante de grado superior de 18 a 30 años, nativo digital, con español como lengua materna e inglés como idioma meta (nivel B1–B2). Busca mejorar su nivel de ingles, ampliar su vocabulario y redactar con mayor seguridad. No cuenta con hablantes nativos ni compañeros constantes para practicar, por lo que depende de herramientas digitales e IA para una práctica autónoma. Los estudiantes con mayor dominio, docentes y hablantes nativos se consideran usuarios secundarios.

## Características

- Edad: 18–30 años; nativos digitales.

- Idioma: español nativo; inglés como idioma objetivo (B1–B2).

- Educación: educación superior en curso; alfabetización completa en español.

- Conocimientos: bases gramaticales sólidas, pero vacíos en vocabulario avanzado, fluidez oral y redacción formal.

- Limitaciones: sin limitaciones físicas; inseguridad al hablar o redactar, dificultad para evaluar su propia producción y mantener práctica constante.

- Experiencia tecnológica: alta; usa laptop y celular, procesadores de texto, apps de notas, traductores, diccionarios y grabadoras.

- Motivación: aprobar cursos universitarios y mejorar su perfil profesional; actitud proactiva, pero tolerancia media al error y frustración ante respuestas confusas o inventadas por la IA.

- Contexto de estudio: sesiones cortas entre clases, en biblioteca o casa; alterna dispositivos y depende de internet.

- Comunicación: asíncrona con tutores; sin compañero fijo de conversación, por lo que la IA cubre ese rol.

- Alcance: la práctica oral (fluidez y pronunciación) queda fuera de las tareas de esta interfaz, aunque sea un vacío del usuario.


## Tareas

## 1. Redacción de texto asistida

Objetivo: Producir textos formales en inglés con estructura clara, vocabulario adecuado y gramá- tica correcta.

- 1.1. Planificar el texto

- 1.1.1. Identificar receptor y su cargo

- 1.1.2. Definir contenido y petición concreta

- 1.1.3. Definir datos indispensables a adjuntar

- 1.1.4. Definir nivel de formalidad

- 1.2. Escribir borrador

- 1.2.1. Redactar el asunto

- 1.2.2. Escribir saludo formal

- 1.2.3. Redactar cuerpo (presentación, motivo, detalles)

- 1.2.4. Escribir despedida y firma

- 1.3. Revisar

- 1.3.1. Leer el borrador completo

- 1.3.2. Corregir dudas de vocabulario

- 1.3.3. Corregir errores gramaticales y de concordancia

- 1.4. Enviar

- 1.4.1. Pegar texto final en el correo

- 1.4.2. Presionar botón de envío

## 2. Práctica de errores frecuentes

Objetivo: Reconocer y corregir los errores propios para no repetirlos en textos nuevos.

- 2.1. Elegir qué practicar

- 2.1.1. Ver los errores propios agrupados por tipo

- 2.1.2. Elegir un tipo de error y la cantidad de ejercicios

- 2.2. Entender el error

- 2.2.1. Leer la oración original

- 2.2.2. Leer la regla y compararla con un ejemplo correcto

- 2.3. Practicar

- 2.3.1. Encontrar el error en una oración nueva

- 2.3.2. Escribir la corrección

- 2.3.3. Pedir una pista en caso de bloqueo

- 2.4. Evaluar

- 2.4.1. Ver el resultado y su explicación

- 2.4.2. Repetir los ejercicios fallados

- 2.4.3. Marcar el error como superado o pendiente

Logro: resolver 4 de 5 ejercicios correctamente y sin pista. Si no se alcanza, volver a 2.2.


- 3. Adquisición de vocabulario contextualizado

Objetivo: Aprender palabras nuevas en contexto y usarlas en producciones propias.

- 3.1. Leer y detectar

- 3.1.1. Escanear el texto

- 3.1.2. Subrayar palabras desconocidas

- 3.2. Traducir en contexto

- 3.2.1. Copiar la palabra desconocida

- 3.2.2. Pegarla en traductor web

- 3.2.3. Elegir el significado que encaje con la oración original

- 3.3. Registrar vocabulario

- 3.3.1. Abrir app de notas

- 3.3.2. Escribir palabra en inglés y significado en español

- 3.3.3. Copiar la oración original como ejemplo

- 3.4. Practicar la palabra

- 3.4.1. Redactar una nueva oración original

- 3.4.2. Verificar coherencia gramatical

Excepciones comunes: saludo formal difícil, traductor cambia el sentido de la oración, errores de concordancia (tarea 2), bloqueo mental (tarea 2), definiciones ambiguas, pérdida de notas, texto incoherente, plataforma que falla al publicar o enviar, olvido de vocabulario técnico.
