// index.js
const app = getApp()

Page({
  data: {
    showRegisterForm: false,
    isLoading: false,
    message: '',
    messageType: 'success',
    userInfo: null,
    analytics: null,
    loginForm: {
      username: '',
      password: ''
    },
    registerForm: {
      username: '',
      email: '',
      password: ''
    }
  },

  onLoad() {
    this.generateSessionId()
    this.logPageView()
    this.loadUserInfo()
    this.logAction('component_mount', { component: 'MobileSignIn' })
  },

  // 生成会话ID
  generateSessionId() {
    const sessionId = 'session_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9)
    wx.setStorageSync('sessionId', sessionId)
    return sessionId
  },

  // 显示消息
  showMessage(text, type = 'success') {
    this.setData({
      message: text,
      messageType: type
    })
    setTimeout(() => {
      this.setData({
        message: ''
      })
    }, 3000)
  },

  // 记录用户行为
  async logAction(actionType, actionData = null) {
    try {
      const token = wx.getStorageSync('token')
      const sessionId = wx.getStorageSync('sessionId') || 'anonymous'
      
      const headers = {
        'Content-Type': 'application/json',
        'Session-Id': sessionId
      }
      
      if (token) {
        headers['Authorization'] = `Bearer ${token}`
      }

      wx.request({
        url: 'http://localhost:3000/api/analytics/action',
        method: 'POST',
        header: headers,
        data: {
          actionType,
          actionData
        }
      })
    } catch (error) {
      console.error('记录行为失败:', error)
    }
  },

  // 记录页面访问
  async logPageView() {
    try {
      const token = wx.getStorageSync('token')
      const sessionId = wx.getStorageSync('sessionId') || 'anonymous'
      
      const headers = {
        'Content-Type': 'application/json',
        'Session-Id': sessionId
      }
      
      if (token) {
        headers['Authorization'] = `Bearer ${token}`
      }

      wx.request({
        url: 'http://localhost:3000/api/analytics/pageview',
        method: 'POST',
        header: headers,
        data: {
          pageName: 'login'
        }
      })
    } catch (error) {
      console.error('记录页面访问失败:', error)
    }
  },

  // 输入框焦点事件
  onInputFocus(e) {
    const field = e.currentTarget.dataset.field
    const form = e.currentTarget.dataset.form || 'login'
    this.logAction('input_focus', { field, form })
  },

  // Google登录
  async handleGoogleSignIn() {
    this.logAction('google_login_click')
    
    // 模拟Google登录
    const mockGoogleUser = {
      googleId: 'google_' + Date.now(),
      email: 'user@gmail.com',
      name: 'Google User'
    }

    try {
      this.setData({ isLoading: true })
      
      const result = await new Promise((resolve, reject) => {
        wx.request({
          url: 'http://localhost:3000/api/google-login',
          method: 'POST',
          header: {
            'Content-Type': 'application/json'
          },
          data: mockGoogleUser,
          success: resolve,
          fail: reject
        })
      })

      if (result.statusCode === 200) {
        wx.setStorageSync('token', result.data.token)
        wx.setStorageSync('user', JSON.stringify(result.data.user))
        this.showMessage('Google登录成功！', 'success')
        this.loadUserInfo()
      } else {
        this.showMessage(result.data.error || 'Google登录失败', 'error')
      }
    } catch (error) {
      console.error('Google登录失败:', error)
      this.showMessage('网络错误，请稍后重试', 'error')
    } finally {
      this.setData({ isLoading: false })
    }
  },

  // 微信登录
  async handleWeChatLogin() {
    this.logAction('wechat_login_attempt')
    
    try {
      this.setData({ isLoading: true })
      
      // 获取微信登录凭证
      const loginResult = await new Promise((resolve, reject) => {
        wx.login({
          success: resolve,
          fail: reject
        })
      })
      
      if (loginResult.code) {
        // 获取用户信息
        const userInfoResult = await new Promise((resolve, reject) => {
          wx.getUserProfile({
            desc: '用于完善用户资料',
            success: resolve,
            fail: reject
          })
        })
        
        // 发送到服务器验证
        const result = await new Promise((resolve, reject) => {
          wx.request({
            url: 'http://localhost:3000/api/wechat-login',
            method: 'POST',
            header: {
              'Content-Type': 'application/json'
            },
            data: {
              code: loginResult.code,
              userInfo: userInfoResult.userInfo
            },
            success: resolve,
            fail: reject
          })
        })
        
        if (result.statusCode === 200) {
          wx.setStorageSync('token', result.data.token)
          wx.setStorageSync('user', JSON.stringify(result.data.user))
          this.showMessage('微信登录成功！', 'success')
          this.loadUserInfo()
        } else {
          this.showMessage(result.data.error || '微信登录失败', 'error')
        }
      } else {
        this.showMessage('微信登录失败', 'error')
      }
    } catch (error) {
      console.error('微信登录失败:', error)
      this.showMessage('微信登录失败，请稍后重试', 'error')
    } finally {
      this.setData({ isLoading: false })
    }
  },

  // 普通登录
  async handleLogin() {
    if (!this.data.loginForm.username || !this.data.loginForm.password) {
      this.showMessage('请填写用户名和密码', 'error')
      return
    }

    this.logAction('login_attempt', { username: this.data.loginForm.username })

    try {
      this.setData({ isLoading: true })
      
      const result = await new Promise((resolve, reject) => {
        wx.request({
          url: 'http://localhost:3000/api/login',
          method: 'POST',
          header: {
            'Content-Type': 'application/json'
          },
          data: this.data.loginForm,
          success: resolve,
          fail: reject
        })
      })

      if (result.statusCode === 200) {
        wx.setStorageSync('token', result.data.token)
        wx.setStorageSync('user', JSON.stringify(result.data.user))
        this.showMessage('登录成功！', 'success')
        this.loadUserInfo()
        
        // 清空表单
        this.setData({
          'loginForm.username': '',
          'loginForm.password': ''
        })
      } else {
        this.showMessage(result.data.error || '登录失败', 'error')
      }
    } catch (error) {
      console.error('登录失败:', error)
      this.showMessage('网络错误，请稍后重试', 'error')
    } finally {
      this.setData({ isLoading: false })
    }
  },

  // 注册
  async handleRegister() {
    if (!this.data.registerForm.username || !this.data.registerForm.email || !this.data.registerForm.password) {
      this.showMessage('请填写所有字段', 'error')
      return
    }

    if (this.data.registerForm.password.length < 6) {
      this.showMessage('密码长度至少6个字符', 'error')
      return
    }

    this.logAction('register_attempt', { 
      username: this.data.registerForm.username, 
      email: this.data.registerForm.email 
    })

    try {
      this.setData({ isLoading: true })
      
      const result = await new Promise((resolve, reject) => {
        wx.request({
          url: 'http://localhost:3000/api/register',
          method: 'POST',
          header: {
            'Content-Type': 'application/json'
          },
          data: this.data.registerForm,
          success: resolve,
          fail: reject
        })
      })

      if (result.statusCode === 200) {
        this.showMessage('注册成功！请登录', 'success')
        this.setData({ showRegisterForm: false })
        
        // 清空表单
        this.setData({
          'registerForm.username': '',
          'registerForm.email': '',
          'registerForm.password': ''
        })
      } else {
        this.showMessage(result.data.error || '注册失败', 'error')
      }
    } catch (error) {
      console.error('注册失败:', error)
      this.showMessage('网络错误，请稍后重试', 'error')
    } finally {
      this.setData({ isLoading: false })
    }
  },

  // 忘记密码
  handleForgotPassword() {
    this.logAction('forgot_password_click')
    this.showMessage('请联系管理员重置密码', 'info')
  },

  // 显示注册表单
  showRegister() {
    this.setData({ showRegisterForm: true })
    this.logAction('show_register_form')
  },

  // 显示登录表单
  showLogin() {
    this.setData({ showRegisterForm: false })
    this.logAction('show_login_form')
  },

  // 加载用户信息
  async loadUserInfo() {
    const token = wx.getStorageSync('token')
    if (!token) return

    try {
      const result = await new Promise((resolve, reject) => {
        wx.request({
          url: 'http://localhost:3000/api/user/profile',
          method: 'GET',
          header: {
            'Authorization': `Bearer ${token}`
          },
          success: resolve,
          fail: reject
        })
      })

      if (result.statusCode === 200) {
        this.setData({
          userInfo: result.data.user
        })
      }
    } catch (error) {
      console.error('加载用户信息失败:', error)
    }
  }
})