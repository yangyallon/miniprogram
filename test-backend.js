const http = require('http');

// 测试后端服务器连接
const testBackend = () => {
  const options = {
    hostname: 'localhost',
    port: 3000,
    path: '/api/health',
    method: 'GET'
  };

  const req = http.request(options, (res) => {
    console.log(`状态码: ${res.statusCode}`);
    console.log('后端服务器运行正常！');
  });

  req.on('error', (e) => {
    console.log('后端服务器未启动或连接失败');
    console.log('请确保：');
    console.log('1. MySQL数据库已启动');
    console.log('2. 数据库配置正确');
    console.log('3. 后端服务器已启动');
  });

  req.end();
};

// 添加健康检查接口到后端服务器
console.log('正在测试后端服务器连接...');
testBackend(); 