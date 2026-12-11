# Richi’s Trainer v2.3

## Cambios de esta versión

- Inicio permite alternar A–D y A1/B1, con turnos independientes. B propone sentadilla dividida con apoyo y E queda disponible en ambos modos.
- Cada variante recupera sus últimas cargas por serie. La sugerencia de progresión usa las series de trabajo previstas y se muestra aparte, para que decidas si cambias la carga o las repeticiones.
- La duración real se puede corregir antes de guardar. Si queda vacía, se calcula por el tiempo transcurrido. Las series de aproximación quedan identificadas.
- Progreso muestra constancia, fuerza, cobertura, deporte y tolerancia. Los entrenamientos antiguos conservan sus minutos previstos si falta la duración real. Las series históricas sin tipo se consideran de trabajo.
- Deportes admite próximas actividades, intensidad opcional y medidas de golf y surf. Se pueden añadir bloques opcionales para golf, tenis y surf desde Entrenar.

La rotación de fuerza es A → B → C → D. Cardio y movilidad (E) es opcional. Las sesiones de 20 y 30 minutos tienen selecciones específicas, y cada rutina propone una base estable con alternativas elegibles durante el entrenamiento. La sesión D de 45 o 60 minutos añade curl femoral tumbado cuando hay máquina. Las molestias se registran por serie. Puedes ajustar la carga y las repeticiones, cambiar el ejercicio u omitirlo conservando el registro previo.

Cada rutina A–E propone una activación y dos movimientos de movilidad con acceso a sus fichas. Para entrenamiento de fuerza se añade una aproximación al primer ejercicio real del borrador. El bloque general dura unos 3 minutos en sesiones de 20 minutos y unos 5 en las demás.

## Novedades de la v1.7

- Inicio permite continuar, finalizar y guardar, o descartar la sesión activa. Descartar requiere confirmación.
- Tu semana muestra los últimos siete días, incluido hoy. Tu mes muestra el mes natural. Ambos calendarios indican la rutina A, B, C, D o E y distinguen los deportes registrados. Toca una fecha para consultar su actividad.
- Los mapas de Inicio muestran los músculos principales trabajados en los siete días del calendario. Los tonos indican uno, dos o tres o más días con series registradas. Al tocar una zona aparecen el número de días, las series y el último registro.

- 119 fichas reciben su cómic detallado. Las 203 fichas de la biblioteca muestran ilustraciones de la mascota.

## Novedades de la v1.6

- Inicio abre con la sesión prevista o en curso, ajustes rápidos y una serie de la última sesión comparable. El calendario de la semana distingue el plan y los deportes registrados. La vista de 14 días está en Progreso.
- Los mapas anterior y posterior destacan las zonas al tocarlas. El mapa semanal refleja músculos principales de series completadas y muestra la fecha más reciente registrada por zona.
- El selector «Cambiar este ejercicio» muestra alternativas por equipamiento y su última serie registrada. El cambio se limita al ejercicio seleccionado antes de registrar series en él.
- 52 fichas incorporan cómics detallados nuevos. El peso muerto rumano y el press Pallof tienen dos viñetas adicionales que muestran las posiciones de referencia. El resto de la biblioteca conserva sus cómics y dibujos vectoriales.

## Prueba autónoma

Abre el HTML autónomo directamente en un navegador de escritorio. Incluye la aplicación, los estilos y todas las imágenes. El historial de esta prueba pertenece al origen con el que se abre el archivo. Para trasladar datos entre la prueba y la versión publicada, usa Exportar JSON y Restaurar copia JSON en Ajustes.

## GitHub Pages e iPhone

1. Descomprime el ZIP en la raíz de la rama desde la que publicas GitHub Pages. Conserva los archivos index.html, app.js, sw.js, manifest.json y los tres iconos.
2. En GitHub, abre **Settings → Pages → Deploy from a branch** y selecciona la rama y carpeta correspondientes. Para actualizar una instalación previa, conserva su URL HTTPS y su ruta.
3. En Safari para iPhone, abre la URL publicada, pulsa **Compartir → Añadir a pantalla de inicio** y abre la aplicación instalada una vez con conexión. Después de que el service worker complete la caché, la biblioteca y el registro funcionan con los recursos locales.
4. Si actualizas desde la v1.4, la v1.5 o la v1.6, exporta una copia JSON antes de sustituir los archivos. Cierra las ventanas de la versión antigua para permitir la activación del nuevo service worker. Prueba abrir la app y consultar una ficha tras activar modo avión.

## Datos conservados

Se conservan los 203 identificadores de la v1.4, con un ejercicio nuevo en la v2.0. Se conserva IndexedDB richis-trainer, el respaldo richis-trainer-data y el esquema 1. Se admiten también los identificadores de sesión con punto generados por el mecanismo anterior en ciertos navegadores. Las sesiones, variantes históricas, borradores, notas, favoritos y bloqueos siguen usando sus claves originales. El informe del entrenador se genera en local y puede copiarse manualmente.

## Biblioteca y alcance de las ilustraciones

Cada ficha tiene preparación y ejecución escritas para su variante, una lámina asociada y un mapa anterior y posterior. Los músculos principales y secundarios tienen colores diferentes. Los mapas son didácticos y representan regiones aproximadas, especialmente en tejidos profundos. En movilidad, el mapa indica regiones implicadas durante el movimiento o el estiramiento.

La biblioteca contiene 203 cómics rasterizados distintos. Cada lámina representa una posición característica y se apoya en la guía escrita para explicar el ciclo completo, el agarre y las secuencias de movimiento. El peso muerto rumano y el press Pallof incluyen dos posiciones de referencia adicionales.

Las alternativas dependen del entorno, del tipo de movimiento y de los bloqueos activos. Las opciones de peso corporal pueden tener un estímulo distinto y se indica cuando no hay un sustituto directo. «Sin equipamiento» puede requerir una superficie estable, pared, silla o banco doméstico.

## Validación y comprobación pendiente

- Comparación individual de los 203 IDs y nombres con la v1.4 y comprobación de las 203 asociaciones entre guía, postura, equipo y regiones anatómicas.
- Revisión visual de las nuevas láminas y verificación de que las 203 fichas muestran archivos de imagen distintos.
- Pruebas JavaScript de arranque, navegación, Inicio, mapas, alternativas por equipamiento, filtros, favoritos, bloqueo, registro de sesión, histórico, borrador heredado, exportaciones e informe del entrenador.
- Prueba en WebKit de escritorio del ZIP con sesión guardada, apagado del servidor y reapertura de la biblioteca con 204 fichas y la sesión persistida. Simulación adicional de instalación bajo subruta y actualización de cachés de versiones anteriores.
- Prueba y revisión visual en WebKit a 1536 × 1024 y 390 × 844. El HTML autónomo se probó abierto como archivo local.
- Pendiente de prueba en iPhone físico de Añadir a pantalla de inicio y reapertura en modo avión desde Safari. El ZIP está preparado para publicación.

Referencia anatómica general para patrones de ejercicio. [ACE Exercise Library](https://www.acefitness.org/resources/everyone/exercise-library/).
