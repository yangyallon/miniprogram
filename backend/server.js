const express = require('express');
const cors = require('cors');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const mysql = require('mysql2/promise');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3000;

// 中间件
app.use(cors());
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));

// 设置响应头，确保中文正确显示
app.use((req, res, next) => {
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  next();
});

// 数据库连接
const pool = mysql.createPool({
  host: process.env.DB_HOST || 'localhost',
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || '',
  database: process.env.DB_NAME || 'vue_login_app',
  charset: 'utf8mb4',
  collation: 'utf8mb4_unicode_ci',
  connectionLimit: 10,
  acquireTimeout: 60000,
  timeout: 60000,
  reconnect: true
});

// 记录用户行为
const logAction = async (req, actionType, actionData = null, userId = null) => {
  try {
    const connection = await pool.getConnection();
    await connection.execute(
      'INSERT INTO user_actions (user_id, action_type, action_data, ip_address, user_agent) VALUES (?, ?, ?, ?, ?)',
      [userId, actionType, actionData ? JSON.stringify(actionData) : null, req.ip, req.headers['user-agent']]
    );
    connection.release();
  } catch (error) {
    console.error('记录行为失败:', error);
  }
};

// 用户注册
app.post('/api/register', async (req, res) => {
  try {
    const { username, email, password } = req.body;
    const connection = await pool.getConnection();

    // 检查用户是否存在
    const [users] = await connection.execute(
      'SELECT id FROM users WHERE username = ? OR email = ?',
      [username, email]
    );

    if (users.length > 0) {
      connection.release();
      return res.status(400).json({ error: '用户名或邮箱已存在' });
    }

    // 加密密码
    const passwordHash = await bcrypt.hash(password, 10);

    // 创建用户
    const [result] = await connection.execute(
      'INSERT INTO users (username, email, password_hash) VALUES (?, ?, ?)',
      [username, email, passwordHash]
    );

    await logAction(req, 'register', { username, email }, result.insertId);
    connection.release();

    res.status(201).json({ message: '注册成功' });
  } catch (error) {
    console.error('注册失败:', error);
    res.status(500).json({ error: '服务器错误' });
  }
});

// 用户登录
app.post('/api/login', async (req, res) => {
  try {
    const { username, password } = req.body;
    const connection = await pool.getConnection();

    // 查找用户
    const [users] = await connection.execute(
      'SELECT id, username, email, password_hash FROM users WHERE username = ? OR email = ?',
      [username, username]
    );

    if (users.length === 0) {
      connection.release();
      return res.status(401).json({ error: '用户名或密码错误' });
    }

    const user = users[0];

    // 验证密码
    const isValid = await bcrypt.compare(password, user.password_hash);
    if (!isValid) {
      connection.release();
      return res.status(401).json({ error: '用户名或密码错误' });
    }

    // 更新登录时间
    await connection.execute(
      'UPDATE users SET last_login_at = CURRENT_TIMESTAMP WHERE id = ?',
      [user.id]
    );

    // 生成token
    const token = jwt.sign(
      { userId: user.id, username: user.username },
      process.env.JWT_SECRET || 'secret',
      { expiresIn: '24h' }
    );

    await logAction(req, 'login', { username: user.username }, user.id);
    connection.release();

    res.json({
      message: '登录成功',
      token,
      user: { id: user.id, username: user.username, email: user.email }
    });
  } catch (error) {
    console.error('登录失败:', error);
    res.status(500).json({ error: '服务器错误' });
  }
});

// 记录行为
app.post('/api/analytics/action', async (req, res) => {
  try {
    const { actionType, actionData } = req.body;
    const token = req.headers['authorization']?.split(' ')[1];
    let userId = null;

    if (token) {
      try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET || 'secret');
        userId = decoded.userId;
      } catch (error) {
        // Token无效
      }
    }

    await logAction(req, actionType, actionData, userId);
    res.json({ message: '记录成功' });
  } catch (error) {
    console.error('记录失败:', error);
    res.status(500).json({ error: '服务器错误' });
  }
});

// 记录页面访问
app.post('/api/analytics/pageview', async (req, res) => {
  try {
    const { pageName } = req.body;
    const token = req.headers['authorization']?.split(' ')[1];
    let userId = null;

    if (token) {
      try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET || 'secret');
        userId = decoded.userId;
      } catch (error) {
        // Token无效
      }
    }

    const connection = await pool.getConnection();
    await connection.execute(
      'INSERT INTO page_views (user_id, page_name, referrer, device_type, screen_resolution) VALUES (?, ?, ?, ?, ?)',
      [userId, pageName, req.headers['referer'] || null, 'mobile', '375x812']
    );
    connection.release();

    res.json({ message: '页面访问记录成功' });
  } catch (error) {
    console.error('记录页面访问失败:', error);
    res.status(500).json({ error: '服务器错误' });
  }
});

// Google登录
app.post('/api/google-login', async (req, res) => {
  try {
    const { googleId, email, name } = req.body;
    const connection = await pool.getConnection();

    // 查找或创建用户
    let [users] = await connection.execute(
      'SELECT id, username, email FROM users WHERE google_id = ? OR email = ?',
      [googleId, email]
    );

    let user;
    if (users.length === 0) {
      // 创建新用户
      const [result] = await connection.execute(
        'INSERT INTO users (username, email, google_id) VALUES (?, ?, ?)',
        [name, email, googleId]
      );
      user = { id: result.insertId, username: name, email };
    } else {
      user = users[0];
      // 更新Google ID如果不存在
      if (!user.google_id) {
        await connection.execute(
          'UPDATE users SET google_id = ? WHERE id = ?',
          [googleId, user.id]
        );
      }
    }

    // 生成token
    const token = jwt.sign(
      { userId: user.id, username: user.username },
      process.env.JWT_SECRET || 'secret',
      { expiresIn: '24h' }
    );

    await logAction(req, 'google_login', { email, googleId }, user.id);
    connection.release();

    res.json({
      message: 'Google登录成功',
      token,
      user: { id: user.id, username: user.username, email: user.email }
    });
  } catch (error) {
    console.error('Google登录失败:', error);
    res.status(500).json({ error: '服务器错误' });
  }
});

// 获取用户信息
app.get('/api/user/profile', async (req, res) => {
  try {
    const token = req.headers['authorization']?.split(' ')[1];
    if (!token) {
      return res.status(401).json({ error: '未提供认证令牌' });
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET || 'secret');
    const connection = await pool.getConnection();

    const [users] = await connection.execute(
      'SELECT id, username, email, created_at, last_login_at FROM users WHERE id = ?',
      [decoded.userId]
    );

    if (users.length === 0) {
      connection.release();
      return res.status(404).json({ error: '用户不存在' });
    }

    connection.release();
    res.json({ user: users[0] });
  } catch (error) {
    console.error('获取用户信息失败:', error);
    res.status(500).json({ error: '服务器错误' });
  }
});

// 健康检查
app.get('/api/health', async (req, res) => {
  try {
    const connection = await pool.getConnection();
    await connection.ping();
    connection.release();
    res.json({ status: 'healthy' });
  } catch (error) {
    res.status(500).json({ status: 'unhealthy' });
  }
});

app.listen(PORT, () => {
  console.log(`服务器运行在端口 ${PORT}`);
}); 