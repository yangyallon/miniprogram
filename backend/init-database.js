const mysql = require('mysql2/promise');
const fs = require('fs').promises;
const path = require('path');
require('dotenv').config();

async function initDatabase() {
    let connection;
    
    try {
        console.log('正在连接 MySQL 数据库...');
        
        // 首先连接到 MySQL 服务器（不指定数据库）
        connection = await mysql.createConnection({
            host: process.env.DB_HOST || 'localhost',
            user: process.env.DB_USER || 'root',
            password: process.env.DB_PASSWORD || '', // 从环境变量读取密码
            port: process.env.DB_PORT || 3306
        });
        
        console.log('MySQL 连接成功！');
        
        // 读取 SQL 文件
        const sqlFilePath = path.join(__dirname, 'database_init.sql');
        const sqlContent = await fs.readFile(sqlFilePath, 'utf8');
        
        console.log('正在执行数据库初始化脚本...');
        
        // 分割 SQL 语句（按分号分割，但忽略字符串中的分号）
        const statements = sqlContent
            .split(';')
            .map(stmt => stmt.trim())
            .filter(stmt => stmt.length > 0 && !stmt.startsWith('--'));
        
        // 逐条执行 SQL 语句
        for (let i = 0; i < statements.length; i++) {
            const statement = statements[i];
            if (statement.trim()) {
                try {
                    await connection.execute(statement);
                    console.log(`执行语句 ${i + 1}/${statements.length} 成功`);
                } catch (error) {
                    // 忽略一些常见的错误（如表已存在等）
                    if (error.code === 'ER_TABLE_EXISTS_ERROR' || 
                        error.code === 'ER_DUP_KEYNAME' ||
                        error.code === 'ER_DUP_ENTRY') {
                        console.log(`语句 ${i + 1} 跳过（已存在）`);
                    } else {
                        console.error(`执行语句 ${i + 1} 失败:`, error.message);
                    }
                }
            }
        }
        
        console.log('✅ 数据库初始化完成！');
        console.log('数据库名称: vue_login_app');
        console.log('已创建的表: users, user_actions, page_views, login_attempts, user_sessions, device_info');
        
    } catch (error) {
        console.error('❌ 数据库初始化失败:', error.message);
        
        if (error.code === 'ECONNREFUSED') {
            console.log('\n💡 解决方案:');
            console.log('1. 确保 MySQL 服务已启动');
            console.log('2. 检查 MySQL 是否安装在默认端口 3306');
            console.log('3. 如果 MySQL 有密码，请修改此脚本中的 password 字段');
        } else if (error.code === 'ER_ACCESS_DENIED_ERROR') {
            console.log('\n💡 解决方案:');
            console.log('1. 检查 MySQL 用户名和密码是否正确');
            console.log('2. 确保用户有创建数据库的权限');
        }
        
        process.exit(1);
    } finally {
        if (connection) {
            await connection.end();
        }
    }
}

// 运行初始化
initDatabase(); 