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

app.listen(PORT, () => {
  console.log(`Servidor de diagnóstico escuchando en el puerto ${PORT}`);
});