<template>
  <div class="app-container">
    <div class="iphone-frame">
      <!-- 刘海区域 -->
      <div class="notch">
        <div class="speaker"></div>
        <div class="camera"></div>
      </div>
      
      <!-- 手机屏幕 -->
      <div class="phone-screen">
        <MobileSignIn />
      </div>
      
      <!-- 底部Home指示器 -->
      <div class="home-indicator"></div>
    </div>
  </div>
</template>

<script setup>
import MobileSignIn from './components/MobileSignIn.vue'
</script>

<style>
/* 全局样式 */
* {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}

body {
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', 'Oxygen',
    'Ubuntu', 'Cantarell', 'Fira Sans', 'Droid Sans', 'Helvetica Neue',
    sans-serif;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
}

.app-container {
  width: 100%;
  height: 100vh;
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 20px;
}

/* iPhone框架样式 */
.iphone-frame {
  width: 375px;
  height: 812px;
  background: #1a1a1a;
  border-radius: 47px;
  padding: 8px;
  box-shadow: 
    0 0 0 2px #333,
    0 20px 40px #66000000,
    0 0 0 6px #1a1a1a,
    0 0 0 8px #333,
    inset 0 0 0 1px #1affffff;
  position: relative;
  overflow: hidden;
}

/* 刘海区域 */
.notch {
  position: absolute;
  top: 0;
  left: 50%;
  transform: translateX(-50%);
  width: 126px;
  height: 30px;
  background: #1a1a1a;
  border-radius: 0 0 18px 18px;
  z-index: 10;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
}

.speaker {
  width: 40px;
  height: 4px;
  background: #333;
  border-radius: 2px;
}

.camera {
  width: 8px;
  height: 8px;
  background: #333;
  border-radius: 50%;
}

/* 手机屏幕 */
.phone-screen {
  width: 100%;
  height: 100%;
  background: #000;
  border-radius: 39px;
  overflow: hidden;
  position: relative;
}

/* 底部Home指示器 */
.home-indicator {
  position: absolute;
  bottom: 8px;
  left: 50%;
  transform: translateX(-50%);
  width: 134px;
  height: 5px;
  background: #fff;
  border-radius: 3px;
  z-index: 10;
}

/* 响应式设计 */
@media (max-width: 400px) {
  .iphone-frame {
    width: 100vw;
    height: 100vh;
    border-radius: 0;
    padding: 0;
    box-shadow: none;
  }
  
  .notch {
    display: none;
  }
  
  .home-indicator {
    display: none;
  }
  
  .phone-screen {
    border-radius: 0;
  }
  
  .app-container {
    padding: 0;
  }
}

@media (max-height: 850px) {
  .iphone-frame {
    height: 100vh;
    border-radius: 0;
    padding: 0;
    box-shadow: none;
  }
  
  .notch {
    display: none;
  }
  
  .home-indicator {
    display: none;
  }
  
  .phone-screen {
    border-radius: 0;
  }
}

/* 添加一些额外的iPhone细节 */
.iphone-frame::before {
  content: '';
  position: absolute;
  top: 50%;
  right: -2px;
  transform: translateY(-50%);
  width: 3px;
  height: 60px;
  background: #333;
  border-radius: 2px;
  z-index: 5;
}

.iphone-frame::after {
  content: '';
  position: absolute;
  top: 30%;
  left: -2px;
  width: 3px;
  height: 40px;
  background: #333;
  border-radius: 2px;
  z-index: 5;
}
</style>