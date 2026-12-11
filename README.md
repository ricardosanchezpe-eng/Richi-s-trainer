# Richi’s Trainer v1.5 — Complete Edition

## Prueba autónoma

Abre el HTML autónomo directamente en un navegador de escritorio. Incluye la aplicación, los estilos y todas las imágenes. El historial de esta prueba pertenece al origen con el que se abre el archivo. Para trasladar datos entre la prueba y la versión publicada, usa Exportar JSON y Restaurar copia JSON en Ajustes.

## GitHub Pages e iPhone

1. Descomprime el ZIP en la raíz de la rama desde la que publicas GitHub Pages. Conserva los archivos index.html, app.js, sw.js, manifest.json y los tres iconos.
2. En GitHub, abre **Settings → Pages → Deploy from a branch** y selecciona la rama y carpeta correspondientes. Para actualizar una instalación previa, conserva su URL HTTPS y su ruta.
3. En Safari para iPhone, abre la URL publicada, pulsa **Compartir → Añadir a pantalla de inicio** y abre la aplicación instalada una vez con conexión. Después de que el service worker complete la caché, la biblioteca y el registro funcionan con los recursos locales.
4. Si actualizas desde la v1.4, exporta una copia JSON antes de sustituir los archivos. Cierra las ventanas de la versión antigua para permitir la activación del nuevo service worker. Prueba abrir la app y consultar una ficha tras activar modo avión.

## Datos conservados

Los 203 identificadores y sus nombres coinciden con la v1.4. Se conserva IndexedDB richis-trainer, el respaldo richis-trainer-data y el esquema 1. Se admiten también los identificadores de sesión con punto generados por el mecanismo anterior en ciertos navegadores. Las sesiones, variantes históricas, borradores, notas, favoritos y bloqueos siguen usando sus claves originales. El informe del entrenador se genera en local y puede copiarse manualmente.

## Biblioteca y alcance de las ilustraciones

Cada ficha tiene preparación y ejecución escritas para su variante, una lámina asociada y un mapa anterior y posterior. Los músculos principales y secundarios tienen colores diferentes. Los mapas son didácticos y representan regiones aproximadas, especialmente en tejidos profundos. En movilidad, el mapa indica regiones implicadas durante el movimiento o el estiramiento.

La biblioteca combina cómics rasterizados de la mascota y dibujos vectoriales con pose y equipo configurados para cada ficha. Se representa una posición característica. Una pose estática no comunica por sí sola el ciclo completo, el agarre fino o la secuencia de un gesto como Y-T-W, la marcha o la movilidad de dedos. Algunos ejercicios equivalentes comparten geometría. El acabado de los vectores es más sencillo que el de los cómics rasterizados.

Las alternativas dependen del entorno, del tipo de movimiento y de los bloqueos activos. Las opciones de peso corporal pueden tener un estímulo distinto y se indica cuando no hay un sustituto directo. «Sin equipamiento» puede requerir una superficie estable, pared, silla o banco doméstico.

## Validación y comprobación pendiente

- Comparación individual de los 203 IDs y nombres con la v1.4 y comprobación de las 203 asociaciones entre guía, postura, equipo y regiones anatómicas.
- Generación y revisión visual de seis láminas de control con las 203 ilustraciones.
- Pruebas JavaScript de arranque, navegación generada, filtros, favoritos, bloqueo, registro de sesión, histórico, borrador heredado, exportaciones e informe del entrenador.
- Prueba en WebKit de escritorio del ZIP con sesión guardada, apagado del servidor y reapertura de la biblioteca con 203 fichas y la sesión persistida. Simulación adicional de instalación bajo subruta y actualización de la caché v1.4.
- Prueba y revisión visual en WebKit a 1536 × 1024 y 390 × 844. El HTML autónomo se probó abierto como archivo local.
- Pendiente de prueba en iPhone físico de Añadir a pantalla de inicio y reapertura en modo avión desde Safari. El ZIP está preparado para publicación.

Referencia anatómica general para patrones de ejercicio. [ACE Exercise Library](https://www.acefitness.org/resources/everyone/exercise-library/).
