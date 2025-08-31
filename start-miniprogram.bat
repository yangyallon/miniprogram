@echo off
echo ========================================
echo 丹东旅游微信小程序启动脚本
echo ========================================
echo.
echo 请按照以下步骤操作：
echo.
echo 1. 打开微信开发者工具
echo 2. 选择"导入项目"
echo 3. 项目目录选择: %cd%\miniprogram
echo 4. AppID填写: wx1234567890123456 (测试用)
echo 5. 项目名称: 丹东旅游
echo.
echo 注意事项：
echo - 确保后端服务器已启动 (http://localhost:3000)
echo - 如需真机预览，请配置正确的AppID
echo - 建议在真机上测试以获得最佳效果
echo.
echo 项目文件结构：
echo miniprogram/
echo ├── app.js                 # 小程序入口文件
echo ├── app.json              # 小程序配置文件
echo ├── app.wxss              # 全局样式文件
echo ├── assets/               # 图片资源文件夹
echo └── pages/index/          # 主页面文件
echo.
echo 按任意键退出...
pause > nul 