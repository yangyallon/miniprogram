@echo off
chcp 65001 >nul
echo 启动Vue登录应用...

echo.
echo 1. 启动后端服务器...
cd backend
start cmd /k "npm install && npm start"

echo.
echo 2. 等待后端启动...
timeout /t 5

echo.
echo 3. 启动前端开发服务器...
cd ..
start cmd /k "npm install && npm run dev"

echo.
echo 应用启动完成！
echo 前端地址: http://localhost:5173
echo 后端地址: http://localhost:3000
echo.
echo 请确保MySQL数据库已启动并运行了数据库初始化脚本
echo 数据库初始化命令: mysql -u root -p vue_login_app < backend/database_init.sql
pause 