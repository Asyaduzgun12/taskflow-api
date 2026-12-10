const express = require('express');
const logger = require('./middlewares/logger');
const taskRoutes = require('./routes/taskRoutes');
const reportRoutes = require('./routes/reportRoutes');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(logger);

app.get('/', (req, res) => {
  res.status(200).json({
    project: 'TASKFLOW API',
    version: '1.0.0',
    message: 'Görev ve Proje Yönetim Sistemi REST API çalışıyor.'
  });
});

app.use('/tasks', taskRoutes);
app.use('/reports', reportRoutes);

app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: 'İstenen endpoint bulunamadı.'
  });
});

app.listen(PORT, () => {
  console.log(`TASKFLOW sunucusu http://localhost:${PORT} adresinde çalışıyor...`);
});