<template>
  <div class="profile-container">
    <!-- 用户信息卡片 -->
    <div class="user-info-card">
      <div class="avatar-section">
        <div class="avatar">
          <img src="https://picsum.photos/id/1005/200/200" alt="用户头像" />
        </div>
        <div class="user-info">
          <h2 class="username">张老板</h2>
          <p class="user-type">企业认证用户</p>
          <div class="verification-badge">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M20 6L9 17L4 12" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>
            <span>已认证</span>
          </div>
        </div>
      </div>
      
      <div class="account-stats">
        <div class="stat-item">
          <span class="stat-value">12</span>
          <span class="stat-label">发布订单</span>
        </div>
        <div class="stat-item">
          <span class="stat-value">10</span>
          <span class="stat-label">已完成</span>
        </div>
        <div class="stat-item">
          <span class="stat-value">4.9</span>
          <span class="stat-label">用户评分</span>
        </div>
      </div>
    </div>

    <!-- 功能菜单 -->
    <div class="menu-section">
      <h3 class="menu-title">我的服务</h3>
      <div class="menu-grid">
        <div class="menu-item">
          <div class="menu-icon">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M12 22C17.5228 22 22 17.5228 22 12C22 6.47715 17.5228 2 12 2C6.47715 2 2 6.47715 2 12C2 17.5228 6.47715 22 12 22Z" stroke="#1989fa" stroke-width="2"/>
              <path d="M7 12H17" stroke="#1989fa" stroke-width="2" stroke-linecap="round"/>
              <path d="M12 7V17" stroke="#1989fa" stroke-width="2" stroke-linecap="round"/>
            </svg>
          </div>
          <span class="menu-text">订单管理</span>
        </div>
        <div class="menu-item">
          <div class="menu-icon">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M21 12C21 16.9706 16.9706 21 12 21C7.02944 21 3 16.9706 3 12C3 7.02944 7.02944 3 12 3C16.9706 3 21 7.02944 21 12Z" stroke="#52c41a" stroke-width="2"/>
              <path d="M16 12C16 14.2091 14.2091 16 12 16C9.79086 16 8 14.2091 8 12C8 9.79086 9.79086 8 12 8C14.2091 8 16 9.79086 16 12Z" stroke="#52c41a" stroke-width="2"/>
              <path d="M12 12C12 13.1046 11.1046 14 10 14C8.89543 14 8 13.1046 8 12C8 10.8954 8.89543 10 10 10C11.1046 10 12 10.8954 12 12Z" fill="#52c41a"/>
            </svg>
          </div>
          <span class="menu-text">钱包管理</span>
        </div>
        <div class="menu-item">
          <div class="menu-icon">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M3 6H21M3 12H21M3 18H21" stroke="#faad14" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>
          </div>
          <span class="menu-text">优惠券</span>
        </div>
        <div class="menu-item">
          <div class="menu-icon">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M12 15C13.6569 15 15 13.6569 15 12C15 10.3431 13.6569 9 12 9C10.3431 9 9 10.3431 9 12C9 13.6569 10.3431 15 12 15Z" fill="#ff4d4f"/>
              <path d="M12 22C17.5228 22 22 17.5228 22 12C22 6.47715 17.5228 2 12 2C6.47715 2 2 6.47715 2 12C2 17.5228 6.47715 22 12 22Z" stroke="#ff4d4f" stroke-width="2"/>
            </svg>
          </div>
          <span class="menu-text">客户服务</span>
        </div>
      </div>
    </div>

    <!-- 设置菜单 -->
    <div class="settings-section">
      <h3 class="menu-title">设置</h3>
      <div class="settings-list">
        <div class="setting-item" @click="navigateTo('payment')">
          <div class="setting-icon">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M21 16V8C21 6.89543 20.1046 6 19 6H5C3.89543 6 3 6.89543 3 8V16C3 17.1046 3.89543 18 5 18H19C20.1046 18 21 17.1046 21 16Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
              <path d="M21 10H3" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>
          </div>
          <span class="setting-text">支付方式</span>
          <div class="setting-arrow">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M9 18L15 12L9 6" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>
          </div>
        </div>
        
        <div class="setting-item" @click="navigateTo('security')">
          <div class="setting-icon">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M12 15V17M12 7V13M21 12C21 16.9706 16.9706 21 12 21C7.02944 21 3 16.9706 3 12C3 7.02944 7.02944 3 12 3C16.9706 3 21 7.02944 21 12Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>
          </div>
          <span class="setting-text">账号安全</span>
          <div class="setting-arrow">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M9 18L15 12L9 6" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>
          </div>
        </div>
        
        <div class="setting-item" @click="navigateTo('verification')">
          <div class="setting-icon">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M9 12L11 14L15 10M21 12C21 16.9706 16.9706 21 12 21C7.02944 21 3 16.9706 3 12C3 7.02944 7.02944 3 12 3C16.9706 3 21 7.02944 21 12Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>
          </div>
          <span class="setting-text">认证变更</span>
          <div class="setting-arrow">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M9 18L15 12L9 6" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>
          </div>
        </div>
        
        <div class="setting-item" @click="navigateTo('notifications')">
          <div class="setting-icon">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M12 22C13.1046 22 14 21.1046 14 20H10C10 21.1046 10.8954 22 12 22Z" fill="currentColor"/>
              <path d="M20.5 16.8C20.5 16.2477 20.2761 15.7176 19.8823 15.3238C19.4886 14.93 18.9584 14.7059 18.4061 14.7059H5.59388C5.04157 14.7059 4.51136 14.93 4.11757 15.3238C3.72378 15.7176 3.5 16.2477 3.5 16.8V17H20.5V16.8Z" stroke="currentColor" stroke-width="2"/>
              <path d="M15.5 10.5C15.5 10.5 14.5 8 12 8C9.5 8 8.5 10.5 8.5 10.5C8.5 10.5 8 13 12 16C16 13 15.5 10.5 15.5 10.5Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>
          </div>
          <span class="setting-text">消息通知</span>
          <div class="setting-arrow">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M9 18L15 12L9 6" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>
          </div>
        </div>
        
        <div class="setting-item" @click="switchIdentity">
          <div class="setting-icon">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M12 12C14.7614 12 17 9.76142 17 7C17 4.23858 14.7614 2 12 2C9.23858 2 7 4.23858 7 7C7 9.76142 9.23858 12 12 12Z" stroke="currentColor" stroke-width="2"/>
              <path d="M17.66 17.66C16.84 18.48 15.68 19 14.4 19H9.6C8.32 19 7.16 18.48 6.34 17.66C5.52 16.84 5 15.68 5 14.4V10C5 9.45 5.22 8.95 5.58 8.58L7 7.16C7.37 6.79 7.87 6.58 8.42 6.58H15.58C16.13 6.58 16.63 6.79 16.99 7.16L18.41 8.58C18.78 8.95 19 9.45 19 10V14.4C19 15.68 18.48 16.84 17.66 17.66Z" stroke="currentColor" stroke-width="2"/>
            </svg>
          </div>
          <span class="setting-text">身份转换</span>
          <div class="setting-arrow">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M9 18L15 12L9 6" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>
          </div>
        </div>
      </div>
    </div>

    <!-- 退出登录按钮 -->
    <button class="logout-button" @click="logout">
      退出登录
    </button>
  </div>
</template>

<script setup>
import { useRouter } from 'vue-router'

const router = useRouter()

// 导航到设置页面
function navigateTo(page) {
  // 根据页面类型跳转到对应的设置页面
  switch(page) {
    case 'payment':
      router.push('/owner/payment-settings')
      break
    case 'security':
      router.push('/owner/security-settings')
      break
    case 'verification':
      router.push('/owner/verification-settings')
      break
    case 'notifications':
      router.push('/owner/notification-settings')
      break
    default:
      console.warn('未知的设置页面:', page)
  }
}

// 切换身份
function switchIdentity() {
  if (confirm('确定要切换为司机身份吗？')) {
    // 清除用户信息
    // 跳转到司机首页
    router.push('/driver')
  }
}

// 退出登录
function logout() {
  if (confirm('确定要退出登录吗？')) {
    // 清除用户信息
    // 跳转到登录页
    router.push('/')
  }
}
</script>

<style scoped>
.profile-container {
  height: 100%;
  display: flex;
  flex-direction: column;
  overflow-y: auto;
  padding: 16px;
}

/* 用户信息卡片 */
.user-info-card {
  background-color: var(--white);
  border-radius: 12px;
  padding: 20px;
  margin-bottom: 20px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);
}

.avatar-section {
  display: flex;
  align-items: center;
  margin-bottom: 20px;
}

.avatar {
  width: 80px;
  height: 80px;
  border-radius: 50%;
  overflow: hidden;
  margin-right: 20px;
  border: 3px solid var(--primary-color);
}

.avatar img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.user-info h2 {
  font-size: 20px;
  font-weight: 600;
  color: var(--text-color);
  margin-bottom: 4px;
}

.user-type {
  font-size: 14px;
  color: var(--text-secondary);
  margin-bottom: 8px;
}

.verification-badge {
  display: flex;
  align-items: center;
  gap: 4px;
  font-size: 12px;
  color: var(--secondary-color);
}

.account-stats {
  display: flex;
  justify-content: space-around;
  padding-top: 20px;
  border-top: 1px solid var(--border-color);
}

.stat-item {
  display: flex;
  flex-direction: column;
  align-items: center;
}

.stat-value {
  font-size: 20px;
  font-weight: 600;
  color: var(--text-color);
  margin-bottom: 4px;
}

.stat-label {
  font-size: 12px;
  color: var(--text-secondary);
}

/* 功能菜单 */
.menu-section {
  margin-bottom: 20px;
}

.menu-title {
  font-size: 16px;
  font-weight: 600;
  color: var(--text-color);
  margin-bottom: 12px;
}

.menu-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 16px;
}

.menu-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  background-color: var(--white);
  border-radius: 12px;
  padding: 20px 12px;
  cursor: pointer;
  transition: all 0.3s ease;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);
}

.menu-item:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
}

.menu-icon {
  width: 48px;
  height: 48px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 50%;
  background-color: #f5f5f5;
  margin-bottom: 8px;
}

.menu-text {
  font-size: 12px;
  color: var(--text-color);
  text-align: center;
}

/* 设置菜单 */
.settings-section {
  margin-bottom: 30px;
}

.settings-list {
  background-color: var(--white);
  border-radius: 12px;
  overflow: hidden;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);
}

.setting-item {
  display: flex;
  align-items: center;
  padding: 16px;
  cursor: pointer;
  transition: background-color 0.3s ease;
  border-bottom: 1px solid var(--border-color);
}

.setting-item:last-child {
  border-bottom: none;
}

.setting-item:hover {
  background-color: #f5f5f5;
}

.setting-icon {
  width: 24px;
  height: 24px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--text-secondary);
  margin-right: 16px;
}

.setting-text {
  flex: 1;
  font-size: 14px;
  color: var(--text-color);
}

.setting-arrow {
  color: var(--text-secondary);
}

/* 退出按钮 */
.logout-button {
  width: 100%;
  padding: 16px;
  background-color: var(--white);
  color: var(--danger-color);
  border: 1px solid #ffccc7;
  border-radius: 12px;
  font-size: 16px;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.3s ease;
  margin-bottom: 100px;
}

.logout-button:hover {
  background-color: #fff1f0;
}
</style>