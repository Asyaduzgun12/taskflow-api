const fs = require('fs');
const path = require('path');

const logFilePath = path.join(__dirname, '..', 'logs.txt');

const logger = (req, res, next) => {
  const timestamp = new Date().toISOString();
  const logEntry = `[${timestamp}] ${req.method} ${req.originalUrl}\n`;

  console.log(logEntry.trim());

  fs.appendFile(logFilePath, logEntry, (err) => {
    if (err) {
      console.error('Log dosyasına yazılırken hata oluştu:', err);
    }
  });

  next();
};

module.exports = logger;