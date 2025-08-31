@echo off
chcp 65001 >nul
echo ========================================
echo 环境变量配置脚本
echo ========================================
echo.

echo 请选择配置方式：
echo 1. 创建 .env 文件（推荐）
echo 2. 设置系统环境变量
echo 3. 使用 MySQL 配置文件
echo.
set /p choice="请输入选择 (1-3): "

if "%choice%"=="1" goto create_env
if "%choice%"=="2" goto set_system_env
if "%choice%"=="3" goto mysql_config
goto end

:create_env
echo.
echo 正在创建 .env 文件...
if exist ".env" (
    echo 警告：.env 文件已存在，将备份为 .env.backup
    copy ".env" ".env.backup"
)

echo # 服务器配置 > .env
echo PORT=3000 >> .env
echo NODE_ENV=development >> .env
echo. >> .env
echo # 数据库配置 >> .env
echo DB_HOST=localhost >> .env
echo DB_USER=root >> .env
set /p mysql_password="请输入您的 MySQL 密码: "
echo DB_PASSWORD=%mysql_password% >> .env
echo DB_NAME=vue_login_app >> .env
echo DB_PORT=3306 >> .env
echo. >> .env
echo # JWT配置 >> .env
echo JWT_SECRET=your-super-secret-jwt-key-change-this-in-production >> .env
echo JWT_EXPIRES_IN=7d >> .env
echo. >> .env
echo # 前端URL >> .env
echo FRONTEND_URL=http://localhost:5173 >> .env

echo ✅ .env 文件创建完成！
echo 💡 现在您可以使用 npm run init-db 来初始化数据库，无需输入密码
goto end

:set_system_env
echo.
echo 设置系统环境变量...
set /p mysql_password="请输入您的 MySQL 密码: "
setx DB_PASSWORD "%mysql_password%"
echo ✅ 系统环境变量设置完成！
echo 💡 请重新打开命令行窗口以使环境变量生效
goto end

:mysql_config
echo.
echo 创建 MySQL 配置文件...
echo 这将在用户目录创建 .my.cnf 文件
set /p mysql_password="请输入您的 MySQL 密码: "

echo [client] > "%USERPROFILE%\.my.cnf"
echo host=localhost >> "%USERPROFILE%\.my.cnf"
echo user=root >> "%USERPROFILE%\.my.cnf"
echo password=%mysql_password% >> "%USERPROFILE%\.my.cnf"

echo ✅ MySQL 配置文件创建完成！
echo 💡 现在您可以直接使用 mysql 命令而无需输入密码
goto end

:end
echo.
echo 配置完成！您可以：
echo 1. 运行 npm run init-db 初始化数据库
echo 2. 运行 npm run test-db 测试数据库连接
echo 3. 运行 npm run dev 启动开发服务器
echo.
pause 