# Richi’s Trainer 1.0

Publicar todos los archivos de esta carpeta en la raíz de un repositorio GitHub Pages. Settings > Pages > Deploy from a branch > main / root. Abrir la URL HTTPS en Safari, compartir > Añadir a pantalla de inicio. Abrir una vez con conexión para instalar la caché offline. No subir copias JSON ni claves API al repositorio.

Datos: IndexedDB richis-trainer, copia localStorage richis-trainer-data, esquema 1. Mantener mismo origen y ruta de instalación. Exportar JSON antes de actualizaciones. El historial conserva identificadores de ejercicios y variantes. Para nuevas versiones, incrementar CACHE en sw.js; no borrar IndexedDB ni localStorage. El service worker nuevo espera a que se cierren las ventanas antiguas. Las futuras migraciones deben validar y conservar los datos existentes. No hay sincronización Supabase ni API activa; informe manual disponible en Ajustes. No es un dispositivo médico. Las variantes sin material son aproximaciones; la rodilla requiere supervisión del fisioterapeuta.

Prueba local: python -m http.server 8000, abrir http://localhost:8000. El archivo preview HTML autónomo se entrega por separado; no comparte almacenamiento con la PWA publicada.


## v1.1
Biblioteca ampliada, filtros, favoritos, bloqueos, variedad y etiquetas deportivas. Mantener misma URL y exportar JSON antes de actualizar. Conserva schema 1 y IDs originales. Cerrar todas las ventanas de la PWA para activar el nuevo service worker. Sin nube ni API todavía.

## v1.2
Miniaturas SVG locales por patrón de movimiento, ampliables; variantes similares comparten esquemas. Sin cambios en IDs ni almacenamiento. Exportar JSON antes de actualizar.
