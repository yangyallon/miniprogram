@echo off
chcp 65001 >nul
echo ========================================
echo Vue 登录应用后端 - 快速启动脚本
echo ========================================
echo.

echo 1. 检查 Node.js 安装...
node --version >nul 2>&1
if errorlevel 1 (
    echo ❌ 未找到 Node.js，请先安装 Node.js
    echo 下载地址: https://nodejs.org/
    pause
    exit /b 1
)
echo ✅ Node.js 已安装

echo.
echo 2. 安装依赖包...
call npm install
if errorlevel 1 (
    echo ❌ 依赖安装失败
    pause
    exit /b 1
)
echo ✅ 依赖安装完成

echo.
echo 3. 检查环境配置文件...
if not exist ".env" (
    echo 📝 环境配置文件不存在
    echo 💡 建议运行密码配置脚本
    echo.
    set /p setup_env="是否现在配置密码？(y/n): "
    if /i "%setup_env%"=="y" (
        call setup-env.bat
    ) else (
        echo 📝 创建基本环境配置文件...
        copy "env.example" ".env"
        echo ✅ 已创建 .env 文件，请手动编辑 DB_PASSWORD
        echo.
        pause
    )
) else (
    echo ✅ 环境配置文件已存在
)

echo.
echo 4. 初始化数据库...
echo 正在运行数据库初始化脚本...
call npm run init-db
if errorlevel 1 (
    echo ❌ 数据库初始化失败
    echo.
    echo 💡 可能的解决方案：
    echo 1. 确保 MySQL 服务已启动
    echo 2. 检查 .env 文件中的数据库配置
    echo 3. 查看 数据库初始化指南.md 获取详细帮助
    echo.
    pause
    exit /b 1
)

echo.
echo 5. 启动开发服务器...
echo ✅ 数据库初始化完成！
echo.
echo 🚀 正在启动开发服务器...
echo 📱 前端地址: http://localhost:5173
echo 🔧 后端地址: http://localhost:3000
echo.
echo 按 Ctrl+C 停止服务器
echo.
call npm run dev 