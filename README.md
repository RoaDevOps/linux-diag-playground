# Linux Diag Playground

Laboratorio práctico de diagnóstico en Linux y empaquetado de servicios con Docker para entornos de Soporte TI e Infraestructura.

## Estructura del proyecto

- `Dockerfile`: Define la imagen basada en `node:20-alpine` para ejecutar el servicio en el puerto `3000`.
- `app/index.js`: Servidor en Node.js / Express con endpoints `/health` (estado del servicio) y `/diag` (lectura de diagnóstico).
- `app/scaneo.txt`: Captura de diagnóstico del sistema (por ejemplo, salida de `top` con carga, memoria/swap y procesos).
- `app/package.json` & `app/package-lock.json`: Dependencias y configuración de Node.js (`express`).

## Uso rápido con Docker

1. Construir la imagen:
   ```bash
   docker build -t linux-diag-playground:1.1 .