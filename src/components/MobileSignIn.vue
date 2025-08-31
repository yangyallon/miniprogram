<template>
  <div class="mobile-sign-in">
    <!-- 状态栏 -->
    <div class="status-bar">
      <div class="status-left">
        <span class="time">9:41</span>
      </div>
      <div class="status-right">
        <div class="signal">
          <div class="signal-bar"></div>
          <div class="signal-bar"></div>
          <div class="signal-bar"></div>
          <div class="signal-bar"></div>
        </div>
        <div class="wifi">
          <svg width="16" height="12" viewBox="0 0 16 12" fill="none">
            <path d="M8 9.5C8.82843 9.5 9.5 10.1716 9.5 11C9.5 11.8284 8.82843 12.5 8 12.5C7.17157 12.5 6.5 11.8284 6.5 11C6.5 10.1716 7.17157 9.5 8 9.5Z" fill="white"/>
            <path d="M4 6.5C5.65685 6.5 7 7.84315 7 9.5C7 11.1569 5.65685 12.5 4 12.5C2.34315 12.5 1 11.1569 1 9.5C1 7.84315 2.34315 6.5 4 6.5Z" fill="white"/>
            <path d="M12 6.5C13.6569 6.5 15 7.84315 15 9.5C15 11.1569 13.6569 12.5 12 12.5C10.3431 12.5 9 11.1569 9 9.5C9 7.84315 10.3431 6.5 12 6.5Z" fill="white"/>
            <path d="M0 3.5C2.76142 3.5 5 5.73858 5 8.5C5 11.2614 2.76142 13.5 0 13.5C-2.76142 13.5 -5 11.2614 -5 8.5C-5 5.73858 -2.76142 3.5 0 3.5Z" fill="white"/>
            <path d="M16 3.5C18.7614 3.5 21 5.73858 21 8.5C21 11.2614 18.7614 13.5 16 13.5C13.2386 13.5 11 11.2614 11 8.5C11 5.73858 13.2386 3.5 16 3.5Z" fill="white"/>
          </svg>
        </div>
        <div class="battery">
          <div class="battery-body">
            <div class="battery-level"></div>
          </div>
          <div class="battery-tip"></div>
        </div>
      </div>
    </div>
    
    <!-- 汉堡菜单按钮 -->
    <div class="hamburger-menu" @click="toggleSidebar">
      <div class="hamburger-line"></div>
      <div class="hamburger-line"></div>
      <div class="hamburger-line"></div>
    </div>
    
    <!-- 侧边栏 -->
    <div class="sidebar" :class="{ 'sidebar-open': isSidebarOpen }">
      <div class="sidebar-header">
        <h3>APP信息</h3>
        <button class="close-btn" @click="closeSidebar">×</button>
      </div>
      <div class="sidebar-content">
        <div class="app-info-item">
          <h4>应用名称</h4>
          <p>丹东旅游</p>
        </div>
        <div class="app-info-item">
          <h4>版本信息</h4>
          <p>v1.0.0</p>
        </div>
        <div class="app-info-item">
          <h4>功能特色</h4>
          <ul>
            <li>景点推荐</li>
            <li>路线规划</li>
            <li>美食指南</li>
            <li>住宿预订</li>
          </ul>
        </div>
        <div class="app-info-item" v-if="userInfo">
          <h4>用户信息</h4>
          <p>用户名: {{ userInfo.username }}</p>
          <p>邮箱: {{ userInfo.email }}</p>
          <p>注册时间: {{ formatDate(userInfo.created_at) }}</p>
        </div>
        <div class="app-info-item" v-if="analytics">
          <h4>使用统计</h4>
          <p>登录次数: {{ analytics.loginCount || 0 }}</p>
          <p>页面访问: {{ analytics.pageViews || 0 }}</p>
          <p>点击次数: {{ analytics.clickCount || 0 }}</p>
        </div>
      </div>
    </div>
    
    <!-- 遮罩层 -->
    <div class="overlay" :class="{ 'overlay-active': isSidebarOpen }" @click="closeSidebar"></div>
    
    <!-- 背景图片 -->
    <img class="rectangle-41" src="/assets/rectangle-410.svg" />
    <img class="background-3" src="/assets/background-30.svg" />
    <img class="_1" src="/assets/_10.png" />
    <img class="weather-app" src="/assets/weather-app0.svg" />
    
    <!-- Google登录按钮 -->
    <div class="button" @click="handleGoogleSignIn">
      <div class="rectangle-1"></div>
      <div class="sign-in-with-google">Sign in with Google</div>
      <img class="icons-8-google-1-1" src="/assets/icons-8-google-1-10.svg" />
    </div>
    
    <!-- 注册链接 -->
    <div class="not-a-member-yet-sign-up">
      <span class="not-a-member-yet-sign-up-span0">Not a member yet? </span>
      <span class="not-a-member-yet-sign-up-span1" @click="showRegisterForm = true">Sign up</span>
      <span class="not-a-member-yet-sign-up-span2"> here</span>
    </div>
    
    <!-- 装饰图片 -->
    <img class="_2" src="/assets/_20.png" />
    <img class="div" src="/assets/div0.png" />
    <img class="div2" src="/assets/div1.png" />
    
    <!-- 标题文字 -->
    <div class="join-in-to">Join in to</div>
    
    <!-- 登录表单 -->
    <div class="login-form" v-if="!showRegisterForm">
      <div class="username">Username</div>
      <input 
        type="text" 
        class="input-field username-input" 
        placeholder="Enter your username" 
        v-model="loginForm.username"
        @focus="logAction('input_focus', { field: 'username' })"
      />
      
      <div class="password">Password</div>
      <input 
        type="password" 
        class="input-field password-input" 
        placeholder="Enter your password" 
        v-model="loginForm.password"
        @focus="logAction('input_focus', { field: 'password' })"
      />
      
      <div class="forgot-password-container">
        <span class="forgot-password" @click="handleForgotPassword">Forgot password?</span>
      </div>
      
      <div class="button-small-secondary-initial" @click="handleLogin">
        <div class="rectangle-12"></div>
        <button class="publish" :disabled="isLoading">
          {{ isLoading ? '登录中...' : 'Login' }}
        </button>
      </div>
    </div>

    <!-- 注册表单 -->
    <div class="login-form" v-if="showRegisterForm">
      <div class="username">Username</div>
      <input 
        type="text" 
        class="input-field username-input" 
        placeholder="Enter your username" 
        v-model="registerForm.username"
        @focus="logAction('input_focus', { field: 'username', form: 'register' })"
      />
      
      <div class="password">Email</div>
      <input 
        type="email" 
        class="input-field password-input" 
        placeholder="Enter your email" 
        v-model="registerForm.email"
        @focus="logAction('input_focus', { field: 'email', form: 'register' })"
      />
      
      <div class="password">Password</div>
      <input 
        type="password" 
        class="input-field password-input" 
        placeholder="Enter your password" 
        v-model="registerForm.password"
        @focus="logAction('input_focus', { field: 'password', form: 'register' })"
        style="top: 662px;"
      />
      
      <div class="button-small-secondary-initial" @click="handleRegister" style="top: 735px;">
        <div class="rectangle-12"></div>
        <button class="publish" :disabled="isLoading">
          {{ isLoading ? '注册中...' : 'Register' }}
        </button>
      </div>

      <div class="not-a-member-yet-sign-up" style="top: 780px;">
        <span class="not-a-member-yet-sign-up-span0">Already have an account? </span>
        <span class="not-a-member-yet-sign-up-span1" @click="showRegisterForm = false">Sign in</span>
        <span class="not-a-member-yet-sign-up-span2"> here</span>
      </div>
    </div>

    <!-- 消息提示 -->
    <div v-if="message" class="message" :class="messageType">
      {{ message }}
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, reactive } from 'vue'

// 响应式数据
const isSidebarOpen = ref(false)
const showRegisterForm = ref(false)
const isLoading = ref(false)
const message = ref('')
const messageType = ref('success')
const userInfo = ref(null)
const analytics = ref(null)

// 表单数据
const loginForm = reactive({
  username: '',
  password: ''
})

const registerForm = reactive({
  username: '',
  email: '',
  password: ''
})

// API基础URL
const API_BASE_URL = 'http://localhost:3000/api'

// 工具函数
const showMessage = (text, type = 'success') => {
  message.value = text
  messageType.value = type
  setTimeout(() => {
    message.value = ''
  }, 3000)
}

const formatDate = (dateString) => {
  if (!dateString) return ''
  return new Date(dateString).toLocaleDateString('zh-CN')
}

// 记录用户行为
const logAction = async (actionType, actionData = null) => {
  try {
    const token = localStorage.getItem('token')
    const headers = {
      'Content-Type': 'application/json',
      'Session-Id': localStorage.getItem('sessionId') || 'anonymous'
    }
    
    if (token) {
      headers['Authorization'] = `Bearer ${token}`
    }

    await fetch(`${API_BASE_URL}/analytics/action`, {
      method: 'POST',
      headers,
      body: JSON.stringify({
        actionType,
        actionData
      })
    })
  } catch (error) {
    console.error('记录行为失败:', error)
  }
}

// 记录页面访问
const logPageView = async () => {
  try {
    const token = localStorage.getItem('token')
    const headers = {
      'Content-Type': 'application/json',
      'Session-Id': localStorage.getItem('sessionId') || 'anonymous'
    }
    
    if (token) {
      headers['Authorization'] = `Bearer ${token}`
    }

    await fetch(`${API_BASE_URL}/analytics/pageview`, {
      method: 'POST',
      headers,
      body: JSON.stringify({
        pageName: 'login'
      })
    })
  } catch (error) {
    console.error('记录页面访问失败:', error)
  }
}

// 侧边栏控制
const toggleSidebar = () => {
  isSidebarOpen.value = !isSidebarOpen.value
  logAction('sidebar_toggle', { isOpen: isSidebarOpen.value })
}

const closeSidebar = () => {
  isSidebarOpen.value = false
  logAction('sidebar_close')
}

// Google登录
const handleGoogleSignIn = async () => {
  logAction('google_login_click')
  
  // 模拟Google登录
  const mockGoogleUser = {
    googleId: 'google_' + Date.now(),
    email: 'user@gmail.com',
    name: 'Google User'
  }

  try {
    isLoading.value = true
    const response = await fetch(`${API_BASE_URL}/google-login`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(mockGoogleUser)
    })

    const data = await response.json()

    if (response.ok) {
      localStorage.setItem('token', data.token)
      localStorage.setItem('user', JSON.stringify(data.user))
      showMessage('Google登录成功！', 'success')
      await loadUserInfo()
    } else {
      showMessage(data.error || 'Google登录失败', 'error')
    }
  } catch (error) {
    console.error('Google登录失败:', error)
    showMessage('网络错误，请稍后重试', 'error')
  } finally {
    isLoading.value = false
  }
}

// 普通登录
const handleLogin = async () => {
  if (!loginForm.username || !loginForm.password) {
    showMessage('请填写用户名和密码', 'error')
    return
  }

  logAction('login_attempt', { username: loginForm.username })

  try {
    isLoading.value = true
    const response = await fetch(`${API_BASE_URL}/login`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(loginForm)
    })

    const data = await response.json()

    if (response.ok) {
      localStorage.setItem('token', data.token)
      localStorage.setItem('user', JSON.stringify(data.user))
      showMessage('登录成功！', 'success')
      await loadUserInfo()
      
      // 清空表单
      loginForm.username = ''
      loginForm.password = ''
    } else {
      showMessage(data.error || '登录失败', 'error')
    }
  } catch (error) {
    console.error('登录失败:', error)
    showMessage('网络错误，请稍后重试', 'error')
  } finally {
    isLoading.value = false
  }
}

// 注册
const handleRegister = async () => {
  if (!registerForm.username || !registerForm.email || !registerForm.password) {
    showMessage('请填写所有字段', 'error')
    return
  }

  if (registerForm.password.length < 6) {
    showMessage('密码长度至少6个字符', 'error')
    return
  }

  logAction('register_attempt', { username: registerForm.username, email: registerForm.email })

  try {
    isLoading.value = true
    const response = await fetch(`${API_BASE_URL}/register`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(registerForm)
    })

    const data = await response.json()

    if (response.ok) {
      showMessage('注册成功！请登录', 'success')
      showRegisterForm.value = false
      
      // 清空表单
      registerForm.username = ''
      registerForm.email = ''
      registerForm.password = ''
    } else {
      showMessage(data.error || '注册失败', 'error')
    }
  } catch (error) {
    console.error('注册失败:', error)
    showMessage('网络错误，请稍后重试', 'error')
  } finally {
    isLoading.value = false
  }
}

// 忘记密码
const handleForgotPassword = () => {
  logAction('forgot_password_click')
  showMessage('请联系管理员重置密码', 'info')
}

// 加载用户信息
const loadUserInfo = async () => {
  const token = localStorage.getItem('token')
  if (!token) return

  try {
    const response = await fetch(`${API_BASE_URL}/user/profile`, {
      headers: {
        'Authorization': `Bearer ${token}`
      }
    })

    if (response.ok) {
      const data = await response.json()
      userInfo.value = data.user
    }
  } catch (error) {
    console.error('加载用户信息失败:', error)
  }
}

// 生成会话ID
const generateSessionId = () => {
  const sessionId = 'session_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9)
  localStorage.setItem('sessionId', sessionId)
  return sessionId
}

// 组件挂载时执行
onMounted(() => {
  // 生成会话ID
  if (!localStorage.getItem('sessionId')) {
    generateSessionId()
  }

  // 记录页面访问
  logPageView()

  // 加载用户信息（如果已登录）
  loadUserInfo()

  // 记录组件加载
  logAction('component_mount', { component: 'MobileSignIn' })
})
</script>

<style scoped>
.mobile-sign-in {
  width: 375px;
  height: 812px;
  position: relative;
  background: #ffffff;
  overflow: hidden;
  border-radius: 39px;
}

/* 状态栏样式 */
.status-bar {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 44px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0 20px;
  z-index: 100;
  border-radius: 39px 39px 0 0;
}

.status-left {
  display: flex;
  align-items: center;
}

.time {
  font-size: 15px;
  font-weight: 600;
  color: white;
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
}

.status-right {
  display: flex;
  align-items: center;
  gap: 6px;
}

/* 信号样式 */
.signal {
  display: flex;
  align-items: flex-end;
  gap: 1px;
  height: 12px;
}

.signal-bar {
  width: 3px;
  background: white;
  border-radius: 1px;
}

.signal-bar:nth-child(1) {
  height: 4px;
}

.signal-bar:nth-child(2) {
  height: 6px;
}

.signal-bar:nth-child(3) {
  height: 8px;
}

.signal-bar:nth-child(4) {
  height: 12px;
}

/* WiFi样式 */
.wifi {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 16px;
  height: 12px;
}

/* 电池样式 */
.battery {
  display: flex;
  align-items: center;
  gap: 2px;
}

.battery-body {
  width: 22px;
  height: 12px;
  border: 1px solid white;
  border-radius: 2px;
  padding: 1px;
  position: relative;
}

.battery-level {
  width: 16px;
  height: 8px;
  background: white;
  border-radius: 1px;
}

.battery-tip {
  width: 2px;
  height: 6px;
  background: white;
  border-radius: 0 1px 1px 0;
}

/* 汉堡菜单样式 */
.hamburger-menu {
  position: absolute;
  top: 54px;
  left: 20px;
  width: 30px;
  height: 25px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  cursor: pointer;
  z-index: 1000;
  padding: 5px;
}

.hamburger-line {
  width: 100%;
  height: 3px;
  background-color: #333;
  border-radius: 2px;
  transition: all 0.3s ease;
}

.hamburger-menu:hover .hamburger-line {
  background-color: #de27a1;
}

/* 侧边栏样式 */
.sidebar {
  position: absolute;
  top: 0;
  left: -280px;
  width: 280px;
  height: 100%;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  box-shadow: 2px 0 10px #4d4d4d;
  transition: left 0.3s ease;
  z-index: 2000;
  overflow-y: auto;
  border-radius: 0 39px 39px 0;
}

.sidebar-open {
  left: 0;
}

.sidebar-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 34px 20px 20px;
  border-bottom: 1px solid #33ffffff;
  background: #1affffff;
}

.sidebar-header h3 {
  color: white;
  font-size: 18px;
  font-weight: 600;
  margin: 0;
}

.close-btn {
  background: none;
  border: none;
  color: white;
  font-size: 24px;
  cursor: pointer;
  padding: 0;
  width: 30px;
  height: 30px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 50%;
  transition: background-color 0.3s ease;
}

.close-btn:hover {
  background-color: #33ffffff;
}

.sidebar-content {
  padding: 20px;
}

.app-info-item {
  margin-bottom: 25px;
  padding: 15px;
  background: #1affffff;
  border-radius: 10px;
  backdrop-filter: blur(10px);
}

.app-info-item h4 {
  color: white;
  font-size: 16px;
  font-weight: 600;
  margin-bottom: 8px;
  border-bottom: 2px solid #4dffffff;
  padding-bottom: 5px;
}

.app-info-item p {
  color: #e6ffffff;
  font-size: 14px;
  line-height: 1.4;
  margin: 0;
}

.app-info-item ul {
  list-style: none;
  padding: 0;
}

.app-info-item li {
  color: #e6ffffff;
  font-size: 14px;
  line-height: 1.6;
  padding: 3px 0;
  position: relative;
  padding-left: 15px;
}

.app-info-item li::before {
  content: "•";
  color: #de27a1;
  font-weight: bold;
  position: absolute;
  left: 0;
}

/* 遮罩层样式 */
.overlay {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: #80000000;
  opacity: 0;
  visibility: hidden;
  transition: all 0.3s ease;
  z-index: 1500;
}

.overlay-active {
  opacity: 1;
  visibility: visible;
}

/* 背景图片样式 */
.rectangle-41 {
  width: 105px;
  height: 124px;
  position: absolute;
  left: 1499px;
  top: 1234px;
  overflow: visible;
}

.background-3 {
  width: 100%;
  height: 100%;
  position: absolute;
  left: 0px;
  top: 0px;
  overflow: visible;
}

._1 {
  width: 100%;
  height: 450px;
  position: absolute;
  left: 0px;
  top: 0px;
  box-shadow: 0px 4px 4px 0px #40000000;
  object-fit: cover;
  object-position: center;
  max-width: 100%;
}

.weather-app {
  width: 100%;
  height: 398px;
  position: absolute;
  left: 0px;
  top: 413px;
  overflow: visible;
  max-width: 100%;
}

/* Google登录按钮样式 */
.button {
  width: 285px;
  height: 36px;
  position: absolute;
  left: 45px;
  top: 657px;
  cursor: pointer;
}

.rectangle-1 {
  background: #ffffff;
  border-radius: 10px;
  width: 100%;
  height: 100%;
  position: absolute;
  right: 0%;
  left: 0%;
  bottom: 0%;
  top: 0%;
  border: 1px solid #e0e0e0;
  box-shadow: 0px 2px 4px #1a000000;
}

.sign-in-with-google {
  color: #333333;
  text-align: center;
  font-family: "Axiforma-SemiBold", sans-serif;
  font-size: 14px;
  font-weight: 600;
  position: absolute;
  left: 50%;
  translate: -50% -50%;
  top: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 100%;
  background: none;
  color: inherit;
  font: inherit;
  border: none;
  cursor: pointer;
}

.icons-8-google-1-1 {
  width: 18px;
  height: 18px;
  position: absolute;
  left: 16px;
  top: 50%;
  transform: translateY(-50%);
  object-fit: cover;
}

/* 注册链接样式 */
.not-a-member-yet-sign-up {
  color: #000000;
  text-align: center;
  font-family: "Axiforma-Medium", sans-serif;
  font-size: 13px;
  font-weight: 500;
  position: absolute;
  left: 91px;
  top: 720px;
}

.not-a-member-yet-sign-up-span0 {
  color: #000000;
  font-family: "Axiforma-Medium", sans-serif;
  font-weight: 500;
}

.not-a-member-yet-sign-up-span1 {
  color: #de27a1;
  font-family: "Axiforma-SemiBold", sans-serif;
  font-weight: 600;
  text-decoration: underline;
  cursor: pointer;
}

.not-a-member-yet-sign-up-span2 {
  color: #de27a1;
  font-family: "Axiforma-SemiBold", sans-serif;
  font-weight: 600;
  text-decoration: underline;
}

/* 输入框背景样式 */
.rectangle-60 {
  background: #efefef;
  border-radius: 10px;
  width: 285px;
  height: 36px;
  position: absolute;
  left: 45px;
  top: 506px;
}

.rectangle-61 {
  background: #efefef;
  border-radius: 10px;
  width: 285px;
  height: 36px;
  position: absolute;
  left: 45px;
  top: 584px;
}

/* 表单样式 */
.login-form {
  position: relative;
  z-index: 10;
}

.username {
  color: #000000;
  text-align: left;
  font-family: "Axiforma-SemiBold", sans-serif;
  font-size: 16px;
  font-weight: 600;
  position: absolute;
  left: 46px;
  top: 482px;
  width: 244px;
  height: 19px;
}

.password {
  color: #000000;
  text-align: left;
  font-family: "Axiforma-SemiBold", sans-serif;
  font-size: 16px;
  font-weight: 600;
  position: absolute;
  left: 46px;
  top: 560px;
  width: 244px;
  height: 19px;
}

.input-field {
  position: absolute;
  width: 285px;
  height: 36px;
  padding: 8px 16px;
  border-radius: 10px;
  border: 1.5px solid #ccc;
  font-size: 1rem;
  background: #fff;
  color: #222;
  z-index: 20;
  box-sizing: border-box;
}

.username-input {
  left: 45px;
  top: 506px;
}

.password-input {
  left: 45px;
  top: 584px;
}

.forgot-password-container {
  position: absolute;
  left: 214px;
  top: 622px;
}

.forgot-password {
  color: #de27a1;
  text-align: center;
  font-family: "Axiforma-Medium", sans-serif;
  font-size: 13px;
  font-weight: 500;
  text-decoration: underline;
  cursor: pointer;
}

/* 登录按钮样式 */
.button-small-secondary-initial {
  width: 284px;
  height: 36px;
  position: absolute;
  left: 45px;
  top: 657px;
}

.rectangle-12 {
  background: #de27a1;
  border-radius: 10px;
  width: 100%;
  height: 100%;
  position: absolute;
  right: 0%;
  left: 0%;
  bottom: 0%;
  top: 0%;
}

.publish {
  color: #ffffff;
  text-align: center;
  font-family: "Axiforma-SemiBold", sans-serif;
  font-size: 14px;
  font-weight: 600;
  position: absolute;
  left: 50%;
  translate: -50% -50%;
  top: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 100%;
  background: none;
  color: inherit;
  font: inherit;
  border: none;
  cursor: pointer;
}

.publish:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

/* 图片元素样式 */
._2 {
  border-radius: 42px;
  width: 178px;
  height: 178px;
  position: absolute;
  left: 31px;
  top: 210px;
  object-fit: cover;
  aspect-ratio: 1;
}

.div {
  border-radius: 14px;
  width: 104px;
  height: 104px;
  position: absolute;
  left: 188.57px;
  top: 239px;
  transform-origin: 0 0;
  transform: rotate(20deg) scale(1, 1);
  object-fit: cover;
  aspect-ratio: 1;
}

.join-in-to {
  color: #000000;
  text-align: center;
  font-family: "Alexandria-SemiBold", sans-serif;
  font-size: 24px;
  font-weight: 600;
  position: absolute;
  left: 91px;
  top: 443px;
}

.div2 {
  border-radius: 14px;
  width: 73px;
  height: 73px;
  position: absolute;
  left: 199px;
  top: 415px;
  object-fit: cover;
  aspect-ratio: 1;
}

/* 消息提示样式 */
.message {
  position: fixed;
  top: 20px;
  left: 50%;
  transform: translateX(-50%);
  padding: 12px 24px;
  border-radius: 8px;
  font-size: 14px;
  font-weight: 500;
  z-index: 10000;
  max-width: 300px;
  text-align: center;
  box-shadow: 0 4px 12px #26000000;
}

.message.success {
  background-color: #4caf50;
  color: white;
}

.message.error {
  background-color: #f44336;
  color: white;
}

.message.info {
  background-color: #2196f3;
  color: white;
}

/* 响应式设计 */
@media (max-width: 375px) {
  .mobile-sign-in {
    width: 100vw;
    border-radius: 0;
  }
}
</style> 