-- Vue登录应用数据库初始化脚本（修复版）
-- 创建时间: 2025年7月22日
-- 用途: 为Vue前端项目提供后端数据支持

-- 创建数据库
CREATE DATABASE IF NOT EXISTS vue_login_app CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE vue_login_app;

-- 用户表
CREATE TABLE IF NOT EXISTS users (
    id INT PRIMARY KEY AUTO_INCREMENT,
    username VARCHAR(50) UNIQUE NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    google_id VARCHAR(100) UNIQUE,
    avatar_url VARCHAR(255),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    last_login_at TIMESTAMP NULL,
    is_active BOOLEAN DEFAULT TRUE,
    INDEX idx_username (username),
    INDEX idx_email (email),
    INDEX idx_google_id (google_id),
    INDEX idx_created_at (created_at)
);

-- 用户行为日志表
CREATE TABLE IF NOT EXISTS user_actions (
    id INT PRIMARY KEY AUTO_INCREMENT,
    user_id INT,
    action_type ENUM('login', 'logout', 'google_login', 'click', 'page_view', 'form_submit', 'sidebar_open', 'sidebar_close', 'register') NOT NULL,
    action_data JSON,
    ip_address VARCHAR(45),
    user_agent TEXT,
    session_id VARCHAR(255),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE SET NULL,
    INDEX idx_user_id (user_id),
    INDEX idx_action_type (action_type),
    INDEX idx_created_at (created_at),
    INDEX idx_ip_address (ip_address)
);

-- 页面访问记录表
CREATE TABLE IF NOT EXISTS page_views (
    id INT PRIMARY KEY AUTO_INCREMENT,
    user_id INT,
    page_name VARCHAR(100) NOT NULL,
    referrer VARCHAR(255),
    device_type VARCHAR(50),
    screen_resolution VARCHAR(20),
    time_spent_seconds INT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE SET NULL,
    INDEX idx_user_id (user_id),
    INDEX idx_page_name (page_name),
    INDEX idx_created_at (created_at),
    INDEX idx_device_type (device_type)
);

-- 登录尝试记录表
CREATE TABLE IF NOT EXISTS login_attempts (
    id INT PRIMARY KEY AUTO_INCREMENT,
    username VARCHAR(50),
    email VARCHAR(100),
    ip_address VARCHAR(45),
    success BOOLEAN DEFAULT FALSE,
    failure_reason VARCHAR(255),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    INDEX idx_username (username),
    INDEX idx_email (email),
    INDEX idx_ip_address (ip_address),
    INDEX idx_success (success),
    INDEX idx_created_at (created_at)
);

-- 用户会话表
CREATE TABLE IF NOT EXISTS user_sessions (
    id INT PRIMARY KEY AUTO_INCREMENT,
    user_id INT NOT NULL,
    session_token VARCHAR(255) UNIQUE NOT NULL,
    expires_at TIMESTAMP NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    INDEX idx_user_id (user_id),
    INDEX idx_session_token (session_token),
    INDEX idx_expires_at (expires_at)
);

-- 设备信息表
CREATE TABLE IF NOT EXISTS device_info (
    id INT PRIMARY KEY AUTO_INCREMENT,
    user_id INT,
    device_type VARCHAR(50),
    browser VARCHAR(100),
    os VARCHAR(100),
    screen_resolution VARCHAR(20),
    user_agent TEXT,
    ip_address VARCHAR(45),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE SET NULL,
    INDEX idx_user_id (user_id),
    INDEX idx_device_type (device_type),
    INDEX idx_browser (browser),
    INDEX idx_created_at (created_at)
);

-- 创建示例数据（简化版，避免特殊字符）

-- 插入示例用户（密码: Test123!）
INSERT IGNORE INTO users (username, email, password_hash, created_at) VALUES 
('demo_user', 'demo@example.com', '$2a$12$LQv3c1yqBWVHxkd0LHAkCOYz6TtxMQJqhN8/LewdBPj4J/HS.iK8O', NOW()),
('test_user', 'test@example.com', '$2a$12$LQv3c1yqBWVHxkd0LHAkCOYz6TtxMQJqhN8/LewdBPj4J/HS.iK8O', NOW()),
('admin_user', 'admin@example.com', '$2a$12$LQv3c1yqBWVHxkd0LHAkCOYz6TtxMQJqhN8/LewdBPj4J/HS.iK8O', NOW());

-- 插入示例登录尝试记录
INSERT IGNORE INTO login_attempts (username, ip_address, success, failure_reason, created_at) VALUES 
('demo_user', '192.168.1.100', TRUE, NULL, NOW() - INTERVAL 1 HOUR),
('demo_user', '192.168.1.100', TRUE, NULL, NOW() - INTERVAL 2 HOUR),
('unknown_user', '192.168.1.101', FALSE, '用户不存在', NOW() - INTERVAL 30 MINUTE),
('test_user', '192.168.1.102', FALSE, '密码错误', NOW() - INTERVAL 15 MINUTE),
('test_user', '192.168.1.102', TRUE, NULL, NOW() - INTERVAL 10 MINUTE);

-- 插入示例用户行为记录（简化user_agent）
INSERT IGNORE INTO user_actions (user_id, action_type, action_data, ip_address, user_agent, created_at) VALUES 
(1, 'login', '{"login_method": "password", "ip_address": "192.168.1.100"}', '192.168.1.100', 'Mozilla/5.0 iPhone Safari', NOW() - INTERVAL 1 HOUR),
(1, 'click', '{"element_id": "login-btn", "element_type": "button", "page_name": "login"}', '192.168.1.100', 'Mozilla/5.0 iPhone Safari', NOW() - INTERVAL 1 HOUR),
(1, 'sidebar_open', '{"ip_address": "192.168.1.100"}', '192.168.1.100', 'Mozilla/5.0 iPhone Safari', NOW() - INTERVAL 50 MINUTE),
(1, 'sidebar_close', '{"ip_address": "192.168.1.100"}', '192.168.1.100', 'Mozilla/5.0 iPhone Safari', NOW() - INTERVAL 45 MINUTE),
(2, 'login', '{"login_method": "password", "ip_address": "192.168.1.102"}', '192.168.1.102', 'Mozilla/5.0 Windows Chrome', NOW() - INTERVAL 10 MINUTE),
(2, 'click', '{"element_id": "google-login-btn", "element_type": "button", "page_name": "login"}', '192.168.1.102', 'Mozilla/5.0 Windows Chrome', NOW() - INTERVAL 8 MINUTE);

-- 插入示例页面访问记录
INSERT INTO page_views (user_id, page_name, referrer, device_type, screen_resolution, time_spent_seconds, created_at) VALUES 
(1, 'login', NULL, 'mobile', '375x812', 120, NOW() - INTERVAL 1 HOUR),
(1, 'dashboard', 'login', 'mobile', '375x812', 300, NOW() - INTERVAL 50 MINUTE),
(2, 'login', NULL, 'desktop', '1920x1080', 90, NOW() - INTERVAL 10 MINUTE),
(2, 'profile', 'dashboard', 'desktop', '1920x1080', 180, NOW() - INTERVAL 5 MINUTE);

-- 插入示例设备信息（简化user_agent）
INSERT INTO device_info (user_id, device_type, browser, os, screen_resolution, user_agent, ip_address, created_at) VALUES 
(1, 'mobile', 'Safari', 'iOS 14.0', '375x812', 'Mozilla/5.0 iPhone Safari', '192.168.1.100', NOW() - INTERVAL 1 HOUR),
(2, 'desktop', 'Chrome', 'Windows 10', '1920x1080', 'Mozilla/5.0 Windows Chrome', '192.168.1.102', NOW() - INTERVAL 10 MINUTE);

-- 创建视图用于数据分析

-- 用户活跃度视图
CREATE VIEW user_activity_summary AS
SELECT 
    u.id,
    u.username,
    u.email,
    u.created_at as registration_date,
    u.last_login_at,
    COUNT(ua.id) as total_actions,
    COUNT(DISTINCT DATE(ua.created_at)) as active_days,
    MAX(ua.created_at) as last_action
FROM users u
LEFT JOIN user_actions ua ON u.id = ua.user_id
GROUP BY u.id, u.username, u.email, u.created_at, u.last_login_at;

-- 登录成功率视图
CREATE VIEW login_success_rate AS
SELECT 
    DATE(created_at) as date,
    COUNT(*) as total_attempts,
    SUM(CASE WHEN success = 1 THEN 1 ELSE 0 END) as successful_logins,
    SUM(CASE WHEN success = 0 THEN 1 ELSE 0 END) as failed_logins,
    ROUND((SUM(CASE WHEN success = 1 THEN 1 ELSE 0 END) / COUNT(*)) * 100, 2) as success_rate
FROM login_attempts
GROUP BY DATE(created_at)
ORDER BY date DESC;

-- 页面访问统计视图
CREATE VIEW page_visit_stats AS
SELECT 
    page_name,
    COUNT(*) as total_visits,
    COUNT(DISTINCT user_id) as unique_users,
    AVG(time_spent_seconds) as avg_time_spent,
    COUNT(DISTINCT DATE(created_at)) as active_days
FROM page_views
GROUP BY page_name
ORDER BY total_visits DESC;

-- 创建索引优化查询性能
CREATE INDEX idx_user_actions_composite ON user_actions(user_id, action_type, created_at);
CREATE INDEX idx_page_views_composite ON page_views(user_id, page_name, created_at);
CREATE INDEX idx_login_attempts_composite ON login_attempts(username, success, created_at);

-- 显示创建结果
SELECT 'Database and tables created successfully!' as status;

-- 显示表信息
SHOW TABLES;

-- 显示示例数据统计
SELECT 
    'users' as table_name, COUNT(*) as record_count FROM users
UNION ALL
SELECT 'user_actions', COUNT(*) FROM user_actions
UNION ALL
SELECT 'page_views', COUNT(*) FROM page_views
UNION ALL
SELECT 'login_attempts', COUNT(*) FROM login_attempts
UNION ALL
SELECT 'device_info', COUNT(*) FROM device_info; 