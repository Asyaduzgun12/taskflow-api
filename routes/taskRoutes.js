const express = require('express');
const fs = require('fs');
const path = require('path');

const router = express.Router();
const dataPath = path.join(__dirname, '..', 'data', 'tasks.json');

const readTasks = () => {
  const rawData = fs.readFileSync(dataPath, 'utf-8');
  return JSON.parse(rawData);
};

const writeTasks = (tasks) => {
  fs.writeFileSync(dataPath, JSON.stringify(tasks, null, 2), 'utf-8');
};

// 1. TÜM GÖREVLERİ LİSTELEME (GET /tasks)
router.get('/', (req, res) => {
  try {
    const tasks = readTasks();
    res.status(200).json({
      success: true,
      count: tasks.length,
      data: tasks
    });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Görevler listelenirken hata oluştu.' });
  }
});

// 2. TEK BİR GÖREVİN DETAYINI GÖRME (GET /tasks/:id)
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

// 3. YENİ GÖREV EKLEME (POST /tasks)
router.post('/', (req, res) => {
  try {
    const { title, description, status, priority, assignee } = req.body;

    if (!title || !assignee) {
      return res.status(400).json({
        success: false,
        message: 'Görev başlığı (title) ve atanan kişi (assignee) zorunludur.'
      });
    }

    const tasks = readTasks();
    const newTask = {
      id: Date.now().toString(),
      title,
      description: description || '',
      status: status || 'pending',
      priority: priority || 'medium',
      assignee,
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

// 4. GÖREV GÜNCELLEME (PUT /tasks/:id)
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

// 5. GÖREV SİLME (DELETE /tasks/:id)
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