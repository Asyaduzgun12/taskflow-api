const express = require('express');
const fs = require('fs');
const path = require('path');
const validateTask = require('../middlewares/validateTask');

const router = express.Router();
const dataPath = path.join(__dirname, '..', 'data', 'tasks.json');

const readTasks = () => {
  const rawData = fs.readFileSync(dataPath, 'utf-8');
  return JSON.parse(rawData);
};

const writeTasks = (tasks) => {
  fs.writeFileSync(dataPath, JSON.stringify(tasks, null, 2), 'utf-8');
};


router.get('/search', (req, res) => {
  try {
    const { keyword } = req.query;
    if (!keyword) {
      return res.status(400).json({ success: false, message: 'Arama için keyword parametresi gereklidir.' });
    }

    const tasks = readTasks();
    const lowerKeyword = keyword.toLowerCase();
    const results = tasks.filter(
      (t) =>
        t.title.toLowerCase().includes(lowerKeyword) ||
        (t.description && t.description.toLowerCase().includes(lowerKeyword))
    );

    res.status(200).json({
      success: true,
      count: results.length,
      data: results
    });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Arama sırasında hata oluştu.' });
  }
});


router.get('/assignee/:name', (req, res) => {
  try {
    const tasks = readTasks();
    const targetName = req.params.name.toLowerCase();
    const results = tasks.filter((t) => t.assignee.toLowerCase().includes(targetName));

    res.status(200).json({
      success: true,
      count: results.length,
      data: results
    });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Kullanıcı görevleri listelenirken hata oluştu.' });
  }
});


router.get('/', (req, res) => {
  try {
    let tasks = readTasks();
    const { status, priority, sort } = req.query;

    if (status) {
      tasks = tasks.filter((t) => t.status === status);
    }

    if (priority) {
      tasks = tasks.filter((t) => t.priority === priority);
    }

    if (sort === 'createdAt') {
      tasks.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
    }

    res.status(200).json({
      success: true,
      count: tasks.length,
      data: tasks
    });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Görevler listelenirken hata oluştu.' });
  }
});


router.get('/:id', (req, res) => {
  try {
    const tasks = readTasks();
    const task = tasks.find((t) => t.id === req.params.id);

    if (!task) {
      return res.status(404).json({ success: false, message: 'Görev bulunamadı.' });
    }

    res.status(200).json({
      success: true,
      data: task
    });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Görev detayı alınırken hata oluştu.' });
  }
});


router.post('/', validateTask, (req, res) => {
  try {
    const { title, description, status, priority, assignee } = req.body;

    const tasks = readTasks();
    const newTask = {
      id: Date.now().toString(),
      title: title.trim(),
      description: description.trim(),
      status: status || 'pending',
      priority,
      assignee: assignee.trim(),
      createdAt: new Date().toISOString()
    };

    tasks.push(newTask);
    writeTasks(tasks);

    res.status(201).json({
      success: true,
      message: 'Yeni görev başarıyla oluşturuldu.',
      data: newTask
    });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Görev oluşturulurken hata oluştu.' });
  }
});


router.put('/:id', (req, res) => {
  try {
    const tasks = readTasks();
    const taskIndex = tasks.findIndex((t) => t.id === req.params.id);

    if (taskIndex === -1) {
      return res.status(404).json({ success: false, message: 'Güncellenecek görev bulunamadı.' });
    }

    const updatedTask = {
      ...tasks[taskIndex],
      ...req.body,
      id: tasks[taskIndex].id
    };

    tasks[taskIndex] = updatedTask;
    writeTasks(tasks);

    res.status(200).json({
      success: true,
      message: 'Görev başarıyla güncellendi.',
      data: updatedTask
    });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Görev güncellenirken hata oluştu.' });
  }
});


router.delete('/:id', (req, res) => {
  try {
    const tasks = readTasks();
    const filteredTasks = tasks.filter((t) => t.id !== req.params.id);

    if (tasks.length === filteredTasks.length) {
      return res.status(404).json({ success: false, message: 'Silinecek görev bulunamadı.' });
    }

    writeTasks(filteredTasks);

    res.status(200).json({
      success: true,
      message: 'Görev başarıyla silindi.'
    });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Görev silinirken hata oluştu.' });
  }
});

module.exports = router;