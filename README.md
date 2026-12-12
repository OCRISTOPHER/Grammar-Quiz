# Práctica de gramática inglesa

NanaStudy es un quiz estático de inglés con 164 preguntas: 128 de práctica gramatical, 16 para identificar tiempos verbales y 20 de `Phrasal Verbs`. Conserva el selector de tema (incluido `Mixto`), el glosario, el panel de progreso, el historial y la persistencia local.

## Funciones

- **Modo diario:** 20 preguntas de práctica, equilibradas entre cinco temas; el modo `Identificar el tiempo` ofrece 8. El lote se fija por fecha local (`YYYY-MM-DD`), cambia a medianoche y la rotación por bloques evita repetir las preguntas del día anterior cuando hay alternativas.
- **Modo libre:** usa el banco completo con los filtros activos. Sus estadísticas y respuestas se guardan aparte y no sobrescriben el lote diario.
- **Filtros:** combina tema, formato y dificultad (`Básico`, `Intermedio`, `Avanzado` o `Todos`). Si la combinación ofrece pocas preguntas, aparece un aviso discreto y se amplía el conjunto.
- **Retroalimentación:** identificar tiempos destaca la forma verbal y explica las pistas y los contrastes; `Phrasal Verbs` incluye ejercicios de opción múltiple y completar espacios con conjugaciones, auxiliares, separabilidad y pronombres objeto.

## Organización

- `questions.mjs`, `identify-questions.mjs` y `phrasal-questions.mjs`: bancos tipados por modo, tema y nivel, con respuestas, glosario y explicaciones.
- `selection.mjs`: fecha local, rotación diaria determinista y mezcla por temas.
- `storage.mjs`: lectura y escritura tolerantes a errores para preferencias y sesiones versionadas.
- `app.mjs`, `index.html` y `styles.css`: interfaz, filtros, progreso, glosario y persistencia de sesiones.

## Ejecutar

Desde esta carpeta, inicia un servidor local:

```sh
python3 -m http.server 8000
```

Abre `http://localhost:8000` en el navegador. No requiere instalar dependencias. Se sirve por HTTP porque la app carga módulos JavaScript nativos.

Ejecuta `node tests.mjs` para validar el banco, los lotes de dos fechas consecutivas, los filtros, el glosario, el progreso y el aislamiento entre sesiones diarias y libres.

## Comprobar fecha y almacenamiento

- Para probar dos días sin modificar el reloj del equipo, ejecuta `node tests.mjs`; el test calcula lotes para fechas fijas. También puedes importar `selectDailyQuestions` desde `selection.mjs` y pasar fechas `YYYY-MM-DD`.
- Para comprobar el cambio en la interfaz, el indicador cuenta hasta la próxima medianoche local; al abrir la página al día siguiente, o al cambiar temporalmente la fecha local del equipo y recargarla, debe aparecer el lote nuevo.
- En las herramientas de desarrollo del navegador, revisa `localStorage.getItem("nanastudy:preferences:v1")` y las claves `nanastudy:session:v1:daily:...` / `nanastudy:session:v1:free:...`. Las sesiones diarias incluyen la fecha y los filtros; la sesión libre usa una clave independiente.

## Atajos

- `Enter`: comprobar la respuesta o avanzar.
- `1`–`4`: elegir una opción múltiple.