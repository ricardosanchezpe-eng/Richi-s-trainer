# Richi’s Trainer v3.0

## Actualizar la aplicación de tu iPhone

1. Descomprime `Richis-Trainer-v3.0.zip`. En el repositorio y la rama que ya sirven tu GitHub Pages, sube estos archivos a la **misma carpeta de publicación**. `index.html`, `app.js`, `sw.js`, `manifest.json` y los tres iconos deben quedar juntos. Conserva cualquier otro archivo propio del repositorio.
2. Espera a que termine el despliegue. Conserva exactamente la URL HTTPS habitual, incluido el subdirectorio. Conserva también la app instalada y sus datos de Safari.
3. En el iPhone, abre la app instalada con conexión. Si sigue apareciendo la versión anterior, ciérrala, cierra las pestañas abiertas de esa misma app y vuelve a abrirla. El actualizador instala todos los recursos nuevos antes de sustituir la caché anterior.
4. Abre Ajustes y comprueba que aparece **v3.0**. En Progreso comprueba el historial y los ajustes que utilizabas. Una exportación JSON previa es opcional. Al conservar el mismo origen, la migración ocurre durante el arranque.
5. Para una instalación nueva, abre la URL publicada en Safari y usa **Compartir → Añadir a pantalla de inicio**. Abre la app una vez con conexión para descargar los recursos offline.

El HTML de previsualización es un archivo autocontenido para probar el diseño y los flujos. Su almacenamiento es independiente del de la app publicada. Para probar con datos en el HTML, importa una copia JSON desde Ajustes.

## Datos y funcionamiento local

La v3.0 utiliza la misma base de datos `richis-trainer`, el almacén `state` y la clave `richis-trainer-data` tanto en IndexedDB como en localStorage. La migración del esquema 1 al 2 conserva los identificadores, las variantes, el histórico, el borrador y los campos desconocidos. Si encuentra dos copias válidas, prioriza la más reciente. Una copia vacía queda por detrás de otra con historial o borrador. El CSV mantiene las columnas anteriores y añade campos de carga y seguimiento. El JSON previo se puede recuperar desde Ajustes.

El ZIP contiene únicamente recursos de la app. Cada instalación guarda el entrenamiento en el almacenamiento de su navegador. La app funciona en local y los informes se calculan en el dispositivo.

## Novedades

- Rotaciones A–D, T1–T3 y A1/B1, con turnos independientes y elección libre. E sigue disponible. Z usa la actividad de los últimos 7 días y R añade un complemento de rodilla fuera de la rotación.
- Duración real, últimas cargas y series de aproximación editables. Quitar un ejercicio mantiene sus registros si ya se había empezado. La carga efectiva estimada se muestra cuando existe una referencia de peso corporal.
- Sesiones de 20, 30, 45 y 60 min. Solo las de 20 y 30 min ofrecen superseries compatibles y activadas por el usuario.
- Progreso reúne constancia, fuerza, cobertura, deporte, tolerancia, calendario, informe y fatiga. El mapa existente admite ventanas de 7, 14 y 28 días.
- La biblioteca cuenta con 210 fichas, seis de ellas nuevas en esta versión.
