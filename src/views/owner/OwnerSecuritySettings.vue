<template>
  <div class="security-settings-container">
    <div class="header">
      <button class="back-button" @click="goBack">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M15 18L9 12L15 6" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
        </svg>
      </button>
      <h1 class="page-title">账号安全</h1>
      <div class="header-placeholder"></div>
    </div>

    <div class="content">
      <!-- 安全设置列表 -->
      <div class="security-settings-list">
        <div class="security-item">
          <div class="security-info">
            <div class="security-icon">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M12 15V17M12 7V13M21 12C21 16.9706 16.9706 21 12 21C7.02944 21 3 16.9706 3 12C3 7.02944 7.02944 3 12 3C16.9706 3 21 7.02944 21 12Z" stroke="#faad14" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
              </svg>
            </div>
            <div class="security-details">
              <div class="security-name">修改密码</div>
              <div class="security-desc">定期更换密码可以提高账号安全性</div>
            </div>
          </div>
          <div class="security-arrow">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M9 18L15 12L9 6" stroke="#ccc" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>
          </div>
        </div>

        <div class="security-item">
          <div class="security-info">
            <div class="security-icon">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M22 12H2C2 16.9706 6.02944 21 11 21C12.7181 21 14.3187 20.4109 15.626 19.4102C15.8444 19.2568 16.1556 19.2568 16.374 19.4102C17.6813 20.4109 19.2819 21 21 21C25.9706 21 30 16.9706 30 12C30 7.02944 25.9706 3 21 3C19.2819 3 17.6813 3.58908 16.374 4.58976C16.1556 4.74319 15.8444 4.74319 15.626 4.58976C14.3187 3.58908 12.7181 3 11 3C6.02944 3 2 7.02944 2 12Z" stroke="#1890ff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                <path d="M12 8V12L14 14" stroke="#1890ff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
              </svg>
            </div>
            <div class="security-details">
              <div class="security-name">绑定手机</div>
              <div class="security-desc">138****6789</div>
            </div>
          </div>
          <div class="security-arrow">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M9 18L15 12L9 6" stroke="#ccc" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>
          </div>
        </div>

        <div class="security-item">
          <div class="security-info">
            <div class="security-icon">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M21 16V8C21 6.89543 20.1046 6 19 6H5C3.89543 6 3 6.89543 3 8V16C3 17.1046 3.89543 18 5 18H19C20.1046 18 21 17.1046 21 16Z" stroke="#52c41a" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                <path d="M3 16L12 21L21 16" stroke="#52c41a" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                <path d="M3 8L12 13L21 8" stroke="#52c41a" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
              </svg>
            </div>
            <div class="security-details">
              <div class="security-name">绑定邮箱</div>
              <div class="security-desc">zhang***@example.com</div>
            </div>
          </div>
          <div class="security-arrow">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M9 18L15 12L9 6" stroke="#ccc" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>
          </div>
        </div>

        <div class="security-item">
          <div class="security-info">
            <div class="security-icon">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M12 15V17M12 7V13M21 12C21 16.9706 16.9706 21 12 21C7.02944 21 3 16.9706 3 12C3 7.02944 7.02944 3 12 3C16.9706 3 21 7.02944 21 12Z" stroke="#ff4d4f" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
              </svg>
            </div>
            <div class="security-details">
              <div class="security-name">两步验证</div>
              <div class="security-desc">未开启</div>
            </div>
          </div>
          <div class="security-switch">
            <label class="switch">
              <input type="checkbox">
              <span class="slider"></span>
            </label>
          </div>
        </div>

        <div class="security-item">
          <div class="security-info">
            <div class="security-icon">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M12 4V20M4 12H20" stroke="#722ed1" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                <path d="M17.6569 6.34315L6.34315 17.6569M6.34315 6.34315L17.6569 17.6569" stroke="#722ed1" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
              </svg>
            </div>
            <div class="security-details">
              <div class="security-name">登录设备管理</div>
              <div class="security-desc">查看和管理已登录的设备</div>
            </div>
          </div>
          <div class="security-arrow">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M9 18L15 12L9 6" stroke="#ccc" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>
          </div>
        </div>
      </div>

      <!-- 安全提示 -->
      <div class="security-tips">
        <div class="tip-header">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M12 15V17M12 7V13M21 12C21 16.9706 16.9706 21 12 21C7.02944 21 3 16.9706 3 12C3 7.02944 7.02944 3 12 3C16.9706 3 21 7.02944 21 12Z" stroke="#faad14" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
          </svg>
          <span class="tip-title">安全提示</span>
        </div>
        <p class="tip-content">为保障您的账号安全，建议定期修改密码，并开启两步验证功能。不要在不安全的环境下登录账号，不要向他人透露您的验证码。</p>
      </div>
    </div>
  </div>
</template>

<script setup>
import { useRouter } from 'vue-router'

const router = useRouter()

function goBack() {
  router.push('/owner/profile')
}
</script>

<style scoped>
.security-settings-container {
  height: 100%;
  display: flex;
  flex-direction: column;
  background-color: #f5f5f5;
}

.header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 16px;
  background-color: white;
  border-bottom: 1px solid #e8e8e8;
}

.back-button {
  width: 40px;
  height: 40px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: none;
  border: none;
  cursor: pointer;
  color: #333;
  border-radius: 50%;
}

.back-button:hover {
  background-color: #f0f0f0;
}

.page-title {
  font-size: 18px;
  font-weight: 600;
  color: #333;
}

.header-placeholder {
  width: 40px;
}

.content {
  flex: 1;
  padding: 16px;
  overflow-y: auto;
}

.security-settings-list {
  background-color: white;
  border-radius: 12px;
  overflow: hidden;
  margin-bottom: 20px;
}

.security-item {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 16px;
  border-bottom: 1px solid #f0f0f0;
  cursor: pointer;
  transition: background-color 0.3s;
}

.security-item:hover {
  background-color: #f5f5f5;
}

.security-item:last-child {
  border-bottom: none;
}

.security-info {
  display: flex;
  align-items: center;
  flex: 1;
}

.security-icon {
  width: 40px;
  height: 40px;
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: #f5f5f5;
  border-radius: 50%;
  margin-right: 12px;
}

.security-details {
  display: flex;
  flex-direction: column;
}

.security-name {
  font-size: 16px;
  font-weight: 500;
  color: #333;
  margin-bottom: 4px;
}

.security-desc {
  font-size: 14px;
  color: #999;
}

.security-arrow {
  color: #ccc;
}

/* 开关样式 */
.switch {
  position: relative;
  display: inline-block;
  width: 48px;
  height: 24px;
}

.switch input {
  opacity: 0;
  width: 0;
  height: 0;
}

.slider {
  position: absolute;
  cursor: pointer;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-color: #ccc;
  transition: .4s;
  border-radius: 24px;
}

.slider:before {
  position: absolute;
  content: "";
  height: 18px;
  width: 18px;
  left: 3px;
  bottom: 3px;
  background-color: white;
  transition: .4s;
  border-radius: 50%;
}

input:checked + .slider {
  background-color: #1989fa;
}

input:checked + .slider:before {
  transform: translateX(24px);
}

.security-tips {
  background-color: #fff9e6;
  border-radius: 12px;
  padding: 16px;
  border-left: 4px solid #faad14;
}

.tip-header {
  display: flex;
  align-items: center;
  margin-bottom: 12px;
}

.tip-title {
  font-size: 16px;
  font-weight: 600;
  color: #d48806;
  margin-left: 8px;
}

.tip-content {
  font-size: 14px;
  color: #8c6c2d;
  line-height: 1.6;
  margin: 0;
}
</style>