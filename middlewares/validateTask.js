const validateTask = (req, res, next) => {
  const { title, description, priority, assignee, status } = req.body;

  if (!title || typeof title !== 'string' || title.trim().length < 3) {
    return res.status(400).json({
      success: false,
      message: 'Görev başlığı (title) zorunludur ve en az 3 karakter olmalıdır.'
    });
  }

  if (!description || typeof description !== 'string' || description.trim().length < 5) {
    return res.status(400).json({
      success: false,
      message: 'Görev açıklaması (description) zorunludur ve en az 5 karakter olmalıdır.'
    });
  }

  if (!assignee || typeof assignee !== 'string' || assignee.trim().length < 2) {
    return res.status(400).json({
      success: false,
      message: 'Atanan kişi (assignee) alanı zorunludur.'
    });
  }

  const allowedPriorities = ['low', 'medium', 'high'];
  if (!priority || !allowedPriorities.includes(priority)) {
    return res.status(400).json({
      success: false,
      message: 'Geçersiz öncelik (priority). Sadece "low", "medium" veya "high" değerleri kabul edilir.'
    });
  }

  const allowedStatuses = ['pending', 'in-progress', 'completed'];
  if (status && !allowedStatuses.includes(status)) {
    return res.status(400).json({
      success: false,
      message: 'Geçersiz durum (status). Sadece "pending", "in-progress" veya "completed" değerleri kabul edilir.'
    });
  }

  next();
};

module.exports = validateTask;