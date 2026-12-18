# Richi’s Trainer 4.1 · Candidata para pruebas

## Cómo probarla
La demo HTML usa otra base de datos. Descárgala y ábrela en un navegador que permita ejecutar JavaScript local. Puedes probarla con datos ficticios. El historial de la demo no se transfiere automáticamente a la app. La demo no registra un servicio de caché.

En Ajustes, el icono superior derecho, se elige entre Lima, Océano y Compacto. En Inicio elige la rotación, la sesión y el tiempo. En una serie, A identifica una aproximación. Abre Detalles para registrar molestias, lado y zona. Pulsa el reloj de descanso para pararlo. Al marcar una serie se bloquean sus cifras. Desmárcala para corregirlas. El RIR vacío significa que se desconoce. En remo, usa minutos, metros y esfuerzo opcional. En la sesión E, registra el bloque de cardio una sola vez.

## Actualización conservando los datos
1. Para la prueba inicial utiliza la demo. Conserva el ZIP anterior. Una exportación JSON separada es una protección adicional. Nunca publiques una copia de tu historial en GitHub.
2. Para actualizar la PWA, publica los archivos de este ZIP juntos en la misma rama y carpeta que sirven tu página actual. La raíz de publicación debe contener index.html, sw.js, los scripts, los iconos, trainer.css y manifest.json. Los archivos .md, .csv y .cjs son opcionales. No publiques copias de seguridad personales. El antiguo app.js queda sin uso.
3. Mantén la URL, el navegador y la instalación del iPhone. No elimines la app ni borres los datos locales. Con conexión, abre la app, cierra las ventanas de la versión anterior y vuelve a entrar. Comprueba en Ajustes la versión 4.1 y en Progreso la última sesión. Si el historial parece vacío, evita registrar o importar datos hasta comprobar la URL y la versión.
4. Si el almacenamiento lo permite se guarda una copia local del estado anterior al primer cambio en v4.1. Puede descargarse desde Ajustes. Se mantienen la base richis-trainer, el almacén state, la clave richis-trainer-data y el esquema 2. Copias locales y app comparten dispositivo y pueden perderse juntas.
5. Con el historial comprobado, inicia una prueba, ciérrala y vuelve a abrirla en modo avión. Comprueba que se recupera el borrador y que se muestran las ilustraciones. Descarta la prueba. Para volver a la versión anterior, publica el paquete anterior en la misma ubicación y vuelve a abrir con conexión. La v3 no muestra todos los nuevos campos.

## Planificación

Selecciona 2, 3 o 4 sesiones y el tiempo del que dispones. En Ver plan puedes consultar el motivo de la selección. Los ejercicios de referencia se mantienen en gimnasio y los complementos rotan entre sesiones completadas. En Ajustes puedes desactivar los lanzamientos. En Progreso verás la distribución muscular y los patrones. Consulta el informe adjunto para ver el alcance y las pruebas.

La demo tiene su propio almacenamiento, separado del instalado. El proyecto de GitHub conserva las claves de la versión anterior. Si tienes un borrador, se respeta su contenido original y la programación nueva empieza en la siguiente sesión. La copia local previa a la actualización depende del espacio disponible.
