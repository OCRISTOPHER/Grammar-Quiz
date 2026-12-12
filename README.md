# Práctica de gramática inglesa

Quiz estático para practicar Present Simple, Present Continuous, Present Simple con `to be` y Past Continuous. Incluye 128 preguntas (32 por tema), modo mixto, opción múltiple, completar espacios, explicaciones, estadísticas de sesión y repaso de errores.

## Ejecutar

Desde esta carpeta, inicia un servidor local:

```sh
python3 -m http.server 8000
```

Abre `http://localhost:8000` en el navegador. No requiere instalar dependencias. Se sirve por HTTP porque la app carga módulos JavaScript nativos.

Ejecuta `node tests.mjs` para validar el banco y los recorridos principales del quiz.

## Atajos

- `Enter`: comprobar la respuesta o avanzar.
- `1`–`4`: elegir una opción múltiple.