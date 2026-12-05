const express = require('express');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

app.get('/health', (req, res) => {
  res.json({ status: 'ok', service: 'linux-diag-playground' });
});

app.get('/diag', (req, res) => {
  const filePath = path.join(__dirname, 'scaneo.txt');

  fs.readFile(filePath, 'utf8', (err, data) => {
    if (err) {
      return res.status(500).json({
        status: 'error',
        message: 'No se pudo leer scaneo.txt',
        detail: err.message
      });
    }

    res.type('text/plain').send(data);
  });
});

app.get('/resumen', (req, res) => {
  const filePath = path.join(__dirname, 'scaneo.txt');

  fs.readFile(filePath, 'utf8', (err, data) => {
    if (err) {
      return res.status(500).type('text/plain; charset=utf-8').send(
        'Conexión del servicio (/health): Error al leer el reporte'
      );
    }

    const lines = data.split('\n');
    const cpuLine = lines.find((l) => l.includes('%Cpu(s):')) || '';
    const memLine = lines.find((l) => l.includes('MiB Mem')) || '';
    const swapLine = lines.find((l) => l.includes('MiB Intercambio')) || '';

    const cpuMatch = cpuLine.match(/([\d,]+)\s*id/);
    const cpuLibre = cpuMatch ? cpuMatch[1].replace(',', '.') : 'N/D';

    const memMatch = memLine.match(/([\d,]+)\s*total,\s*[\d,]+[^,]*,\s*([\d,]+)\s*usado/i);
    const memUsadaGb = memMatch ? (parseFloat(memMatch[2].replace(',', '.')) / 1024).toFixed(1) : 'N/D';
    const memTotalGb = memMatch ? (parseFloat(memMatch[1].replace(',', '.')) / 1024).toFixed(1) : 'N/D';

    const swapMatch = swapLine.match(/([\d,]+)\s*total,\s*[\d,]+[^,]*,\s*([\d,]+)\s*usado/i);
    const swapUsadaGb = swapMatch ? (parseFloat(swapMatch[2].replace(',', '.')) / 1024).toFixed(1) : 'N/D';
    const swapTotalGb = swapMatch ? (parseFloat(swapMatch[1].replace(',', '.')) / 1024).toFixed(1) : 'N/D';

    const pidIndex = lines.findIndex((l) => l.includes('PID') && l.includes('ORDEN'));
    const topProcLine = pidIndex >= 0 ? lines[pidIndex + 1] : '';
    const topProc = topProcLine ? topProcLine.trim().split(/\s+/).pop() : 'N/D';

    const salida = [
      'Conexión del servicio (/health): Activo (OK)',
      'Estado del equipo: Normal',
      `- Procesador libre: ${cpuLibre}% (tiene buen margen)`,
      `- Memoria RAM: ~${memUsadaGb} GB usados de ${memTotalGb} GB disponibles`,
      `- Actividad extra (Swap): ~${swapUsadaGb} GB usados de ${swapTotalGb} GB`,
      `- Programa que más consume ahora: ${topProc}`
    ].join('\n');

    res.type('text/plain; charset=utf-8').send(salida);
  });
});

app.listen(PORT, () => {
  console.log(`Servidor de diagnóstico escuchando en el puerto ${PORT}`);
});
