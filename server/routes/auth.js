const express = require('express');
const router = express.Router();
const bcrypt = require('bcrypt');
const User = require('../models/User');

const ADMIN_USER_ID = '655dfc96b9755296b3ca23c9'; // Замените на ID администратора

// Middleware для проверки, является ли пользователь администратором
const requireAdmin = (req, res, next) => {
  if (req.session.userId === ADMIN_USER_ID) {
    next();
  } else {
    res.status(403).json({ message: "Доступ запрещен. Требуются права администратора." });
  }
};

// POST /api/auth/login
router.post('/login', async (req, res) => {
  try {
    const { login, password } = req.body;

    // Validate input
    if (!login || !password) {
      return res.status(400).json({ message: "Заполните все поля" });
    }

    // Find user by login
    const user = await User.findOne({ login });
    if (!user) {
      return res.status(400).json({ message: "Неверные учетные данные" });
    }

    // Compare passwords
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(400).json({ message: "Неверные учетные данные" });
    }

    // Set user information in the session
    req.session.userId = user.id;
    req.session.isLoggedIn = true; // Флаг, показывающий, что пользователь вошел в систему

    res.json({ message: 'Вход выполнен' });
  } catch (err) {
    console.error(err.message);
    res.status(500).json({ message: "Ошибка сервера" });
  }
});

// GET /api/auth/logout
router.get('/logout', (req, res) => {
  req.session.destroy((err) => {
    if (err) {
      console.error('Ошибка при выходе из системы:', err);
      return res.status(500).json({ message: 'Ошибка сервера' });
    }
    res.json({ message: 'Выход выполнен' });
  });
});

// GET /api/auth/user
router.get('/user', async (req, res) => {
  if (req.session.userId) {
    // Пользователь аутентифицирован
    try {
      const user = await User.findById(req.session.userId);
      if (!user) {
        return res.status(404).json({ message: "Пользователь не найден" });
      }
      res.json({
        id: user.id,
        login: user.login,
        fullname: user.fullname,
        isAdmin: req.session.userId === ADMIN_USER_ID // Check if user is admin
      });
    } catch (err) {
      console.error(err.message);
      res.status(500).json({ message: "Ошибка сервера" });
    }
  } else {
    // Пользователь не аутентифицирован
    res.status(401).json({ message: 'Необходима аутентификация' });
  }
});

// Пример защищенного маршрута для администратора
router.get('/admin', requireAdmin, (req, res) => {
  res.json({ message: 'Привет, администратор!' });
});

module.exports = router;
