# Richi’s Trainer 4.1 · Evaluación del generador

**17 de diciembre de 2026 · Simulación de 52 semanas**

## Valoración

La versión 4.1 conserva las referencias de fuerza y cambia los complementos. En el escenario mixto, pecho, espalda, hombro, cuádriceps, isquios y glúteos tuvieron trabajo directo todas las semanas. El reparto aún favorece el glúteo. El trabajo directo de brazos, pantorrilla y tronco puede quedar fuera de una semana corta. Las series compartidas entre músculos cuentan para cada grupo. Sumar las columnas musculares sobreestimaría el total de series.

Recomiendo probar cuatro sesiones de 45 minutos cuando la agenda lo permita. Para dos o tres días, seleccionar la rotación correspondiente antes de empezar. La aplicación conserva el turno de cada rotación por separado. El quinto día E es opcional. Para valorar el resultado real, revisar el registro de cuatro semanas, el tiempo de las sesiones, los ejercicios que se omiten, el RIR y las molestias. No hay una predicción de mejora física ni una validación clínica.

## Referencias en gimnasio

| Día | Referencias | Apariciones en el año mixto |
|---|---|---|
| A | Press banca y remo con apoyo | 44 y 50 |
| B | Prensa y curl femoral tumbado | 44 y 39 |
| C | Dominada asistida y press de hombro en máquina | 44 y 43 |
| D | Peso muerto rumano e hip thrust | 44 y 40 |

Los totales incluyen las rotaciones de cuerpo completo y descuentan las omisiones. Los dos ejercicios de landmine siguen disponibles en la biblioteca y no aparecieron automáticamente. El press en máquina se puede cambiar si está ocupado. No replica la trayectoria del landmine.

## Resultado semanal

| Grupo | Series directas medias por semana mixta | Semanas con dos o más estímulos directos | Semanas sin trabajo directo | Rango en control de cuatro días |
|---|---:|---:|---:|---:|
| Pecho | 6,17 | 50 | 0 | 8–10 |
| Espalda | 8,19 | 52 | 0 | 10–12 |
| Hombros | 4,25 | 28 | 0 | 5–7 |
| Cuádriceps | 5,37 | 47 | 0 | 7–9 |
| Isquiotibiales | 4,50 | 41 | 0 | 6–8 |
| Glúteos | 11,38 | 52 | 0 | 12–17 |
| Pantorrilla y tobillo | 4,23 | 23 | 1 | 5–8 |
| Tronco | 5,19 | 35 | 2 | 5–8 |
| Brazos y antebrazo | 3,67 | 27 | 3 | 2–8 |

El control separado consistió en cuatro semanas A–D de 45 minutos en gimnasio, sin deporte externo ni omisiones. Cada grupo reúne músculos relacionados. Por ejemplo, glúteos incluye abductores, aductores y flexores de cadera. Las referencias de Progreso son orientativas, no cuotas obligatorias ni series equivalentes entre ejercicios. Una tracción trabaja también el bíceps aunque no cuente como serie directa de brazo.

## Tiempo y variedad

| Tiempo elegido | Sesiones | Minutos estimados de media | Series de trabajo medias |
|---|---:|---:|---:|
| 20 | 21 | 17,48 | 5,33 |
| 30 | 32 | 25,69 | 8,25 |
| 45 | 106 | 38,60 | 13,85 |
| 60 | 21 | 49,90 | 18,90 |

Se usaron 102 ejercicios distintos del catálogo de 210. Hubo 31 combinaciones A, 29 B, 32 C y 32 D, contando cambios de orden, tiempo y omisiones. Once sesiones incluyeron lanzamientos. Sesenta y tres tuvieron volumen moderado. Los tiempos estimados reservan margen. Con las desviaciones sintéticas, 162 de 180 sesiones terminaron dentro del tiempo, seis se pasaron un minuto, diez se pasaron dos y dos se pasaron tres. En la primera iteración se excedieron 46. El escenario sirvió para ajustar las reglas, por lo que estos resultados no son una validación independiente.

## Prueba reproducible

Se repitió cuatro veces un calendario de 13 semanas. Hubo 8 semanas de dos días, 12 de tres, 24 de cuatro y 8 de cinco. De las 180 sesiones de fuerza, 160 fueron en gimnasio, 12 en hotel y 8 sin material. Se añadieron 8 sesiones E y 68 actividades externas de tenis, golf y surf. Se omitieron 16 ejercicios por tiempo y 7 por molestia. Las duraciones se generaron multiplicando la estimación por factores de 0,88 a 1,15 y redondeando. El RIR, las cargas de partida y las decisiones de aceptar sugerencias son ficticios. El simulador aplicó 272 propuestas de repeticiones o carga. Esta cifra verifica la ejecución de las reglas y no estima ganancias de fuerza.

Para repetir la prueba, descomprimir el ZIP y ejecutar desde esa carpeta con Node 22 o posterior.

- `node test.cjs` comprueba formularios, selección, interrupciones, progresión, actividad prevista, CSV y caché simulada.
- `TZ=UTC node simulate.cjs` genera sesiones.csv y semanas.csv en la carpeta actual. Sustituye solo esos dos ficheros sintéticos. El primero identifica cada ejercicio mediante su ID del catálogo. El segundo recoge series directas por grupo. El día inicial es el lunes 4 de enero de 2027. El modelo no representa esperas reales del gimnasio.
- Se comprobó también una copia anterior de dos entradas con almacenamiento simulado. No se distribuye esa copia. Queda por probar la actualización real sobre Safari de iPhone, la caché en modo avión y el registro táctil.

## Límites y decisiones

Los principales se mantienen hasta que se sustituyan o se cambie el entorno. La fase de seis semanas orienta el RIR. La reducción de volumen depende de la energía, la fatiga y la actividad prevista o reciente. El generador usa el histórico de 7, 14 y 28 días, el tiempo disponible y un conjunto de variantes seleccionadas. La selección de días sigue siendo manual. Una omisión por falta de tiempo puede aumentar la prioridad de un accesorio compatible en la semana. Una molestia no crea esa prioridad. El ejercicio sigue disponible y se avisa si aparece de nuevo. Los avisos no sustituyen la valoración de un profesional.

Las sugerencias de carga y repeticiones pueden aplicarse directamente. Para potencia, movilidad, cardio, tiempo y distancia, la guía es cualitativa. Los datos de ambos lados se pueden registrar por separado, sin diagnóstico automático de asimetrías. Los lanzamientos con balón se pueden desactivar en Ajustes. No se programan saltos ni frenadas automáticamente. Los cambios manuales de ejercicios o series pueden alargar la estimación inicial.
