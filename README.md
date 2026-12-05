# Linux Diag Playground

Laboratorio práctico de diagnóstico en Linux y empaquetado de servicios con Docker orientado a **Soporte TI, Infraestructura y Monitoreo**.

## Qué hace este proyecto

Permite levantar un servicio ligero en **Node.js / Express** dentro de un contenedor Docker para consultar el estado del servicio y leer métricas del sistema (`top`, CPU, memoria RAM, swap y procesos) de forma sencilla.

### Endpoints disponibles (puerto `3000`)

* **`GET /health`** — Verifica si el servicio está activo y responde en formato JSON.
* **`GET /diag`** — Devuelve la salida limpia del reporte de diagnóstico (`scaneo.txt`) en texto plano.
* **`GET /resumen`** — Unifica el estado de conexión con un resumen legible en texto plano (procesador libre, RAM, swap y proceso con mayor consumo).

## Estructura del proyecto

* **`Dockerfile`** — Define la imagen basada en `node:20-alpine` para ejecutar el servicio en el puerto `3000`.
* **`app/index.js`** — Servidor en Node.js / Express con las rutas `/health`, `/diag` y `/resumen`.
* **`app/scaneo.txt`** — Captura de diagnóstico del sistema (por ejemplo, salida de `top` con carga, memoria/swap y procesos).
* **`app/package.json` y `app/package-lock.json`** — Dependencias y configuración de Node.js (`express`).

## Uso rápido con Docker

1. **Construir la imagen:**
   ```bash
   docker build -t linux-diag-playground:1.3 .
