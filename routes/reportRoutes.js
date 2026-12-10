const express = require('express');
const fs = require('fs');
const path = require('path');

const router = express.Router();
const dataPath = path.join(__dirname, '..', 'data', 'tasks.json');

const readTasks = () => {
  const rawData = fs.readFileSync(dataPath, 'utf-8');
  return JSON.parse(rawData);
};


router.get('/completed', (req, res) => {
  try {
    const tasks = readTasks();
    const completedTasks = tasks.filter((t) => t.status === 'completed');

    res.status(200).json({
      success: true,
      completedCount: completedTasks.length,
      data: completedTasks
    });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Rapor oluşturulurken hata oluştu.' });
  }
});


router.get('/pending', (req, res) => {
  try {
    const tasks = readTasks();
    const pendingTasks = tasks.filter((t) => t.status === 'pending');

    res.status(200).json({
      success: true,
      pendingCount: pendingTasks.length,
      data: pendingTasks
    });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Rapor oluşturulurken hata oluştu.' });
  }
});


router.get('/summary', (req, res) => {
  try {
    const tasks = readTasks();

    const summary = {
      totalTasks: tasks.length,
      completed: tasks.filter((t) => t.status === 'completed').length,
      inProgress: tasks.filter((t) => t.status === 'in-progress').length,
      pending: tasks.filter((t) => t.status === 'pending').length,
      highPriority: tasks.filter((t) => t.priority === 'high').length
    };

    res.status(200).json({
      success: true,
      summary
    });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Sistem özeti oluşturulurken hata oluştu.' });
  }
});

module.exports = router;