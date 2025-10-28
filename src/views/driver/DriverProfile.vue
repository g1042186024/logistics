<template>
  <div class="driver-profile-container">
    <!-- 用户信息卡片 -->
    <div class="user-card">
      <div class="user-info">
        <div class="avatar">
            <div v-if="userAvatar" class="avatar-image" :style="{backgroundImage: `url(${userAvatar})`}"></div>
            <svg v-else width="64" height="64" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M12 12C14.2091 12 16 10.2091 16 8C16 5.79086 14.2091 4 12 4C9.79086 4 8 5.79086 8 8C8 10.2091 9.79086 12 12 12Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
              <path d="M6 20V18C6 15.7909 8.23858 14 11 14H13C15.7614 14 18 15.7909 18 18V20" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>
          </div>
        <div class="user-details">
          <h2 class="user-name">张师傅</h2>
          <div class="user-meta">
            <span class="user-id">ID: 12345678</span>
            <span class="user-level">4.9分</span>
            <span class="user-certified">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M9 12L11 14L15 10" stroke="#1890ff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                <path d="M22 11.08V12C22 17.5228 17.5228 22 12 22C6.47715 22 2 17.5228 2 12C2 6.47715 6.47715 2 12 2C12.5304 2 13.0391 2.02107 13.5355 2.06283" stroke="#1890ff" stroke-width="2" stroke-linecap="round"/>
              </svg>
              已认证
            </span>
          </div>
        </div>
      </div>
      <div class="wallet-balance">
        <div class="balance-info">
          <p class="balance-label">账户余额</p>
          <p class="balance-amount">¥{{ walletBalance }}</p>
        </div>
        <button class="withdraw-button" @click="withdrawMoney">提现</button>
      </div>
    </div>

    <!-- 数据统计 -->
    <div class="stats-section">
      <!-- 原始数据卡片 -->
      <div class="stats-card">
        <div class="stats-item">
          <p class="stats-label">已完成订单</p>
          <p class="stats-value">{{ completedOrders }}</p>
        </div>
        <div class="stats-item">
          <p class="stats-label">司机等级</p>
          <p class="stats-value">{{ driverLevel }}</p>
        </div>
      </div>
      
      <!-- 增强的数据卡片组 -->
      <div class="stats-cards">
        <div class="stat-card">
          <div class="stat-icon">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M3 10H12L10.59 8.59L12 7L17 12L12 17L10.59 15.59L12 14H3V10Z" fill="#1890ff"/>
            </svg>
          </div>
          <div class="stat-content">
            <p class="stat-label">已完成订单</p>
            <p class="stat-value">{{ completedOrders }}</p>
          </div>
          <div class="stat-trend">
            <span class="trend-up">+12.5%</span>
          </div>
        </div>
        
        <div class="stat-card">
          <div class="stat-icon">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M20 10V8H4V10M20 16V18H4V16M20 10V16M20 10H4M20 16H4" stroke="#faad14" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>
          </div>
          <div class="stat-content">
            <p class="stat-label">累计收入</p>
            <p class="stat-value">{{ totalEarnings }}</p>
          </div>
          <div class="stat-trend">
            <span class="trend-up">+8.3%</span>
          </div>
        </div>
        
        <div class="stat-card">
          <div class="stat-icon">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M12 12C14.7614 12 17 9.76142 17 7C17 4.23858 14.7614 2 12 2C9.23858 2 7 4.23858 7 7C7 9.76142 9.23858 12 12 12Z" stroke="#52c41a" stroke-width="2"/>
              <path d="M12 14V19" stroke="#52c41a" stroke-width="2" stroke-linecap="round"/>
              <path d="M8.5 16.5L7 18L8.5 19.5" stroke="#52c41a" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
              <path d="M15.5 16.5L17 18L15.5 19.5" stroke="#52c41a" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>
          </div>
          <div class="stat-content">
            <p class="stat-label">平均评分</p>
            <p class="stat-value">{{ avgRating }}</p>
          </div>
          <div class="stat-stars">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M12 17.27L18.18 21L16.54 13.97L22 9.24L14.81 8.63L12 2L9.19 8.63L2 9.24L7.46 13.97L5.82 21L12 17.27Z" fill="#faad14"/>
            </svg>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M12 17.27L18.18 21L16.54 13.97L22 9.24L14.81 8.63L12 2L9.19 8.63L2 9.24L7.46 13.97L5.82 21L12 17.27Z" fill="#faad14"/>
            </svg>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M12 17.27L18.18 21L16.54 13.97L22 9.24L14.81 8.63L12 2L9.19 8.63L2 9.24L7.46 13.97L5.82 21L12 17.27Z" fill="#faad14"/>
            </svg>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M12 17.27L18.18 21L16.54 13.97L22 9.24L14.81 8.63L12 2L9.19 8.63L2 9.24L7.46 13.97L5.82 21L12 17.27Z" fill="#faad14"/>
            </svg>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M12 17.27L18.18 21L16.54 13.97L22 9.24L14.81 8.63L12 2L9.19 8.63L2 9.24L7.46 13.97L5.82 21L12 17.27Z" fill="#faad14" fill-opacity="0.5"/>
            </svg>
          </div>
        </div>
        
        <div class="stat-card level-card">
          <div class="stat-icon">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M12 8V16M12 8L9 11M12 8L15 11" stroke="#ff7a45" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
              <path d="M19 3H5C3.89543 3 3 3.89543 3 5V19C3 20.1046 3.89543 21 5 21H19C20.1046 21 21 20.1046 21 19V5C21 3.89543 20.1046 3 19 3Z" stroke="#ff7a45" stroke-width="2" stroke-linecap="round"/>
            </svg>
          </div>
          <div class="stat-content">
            <p class="stat-label">司机等级</p>
            <p class="stat-value level-value">{{ driverLevel }}</p>
          </div>
          <div class="level-badge">
            <span class="level-text">Lv.5</span>
          </div>
        </div>
      </div>
      
      <!-- 订单趋势图表 -->
      <div class="chart-container">
        <div class="chart-header">
          <h3 class="chart-title">近6个月订单趋势</h3>
          <div class="chart-filters">
            <button class="chart-filter active">周</button>
            <button class="chart-filter">月</button>
            <button class="chart-filter">季</button>
          </div>
        </div>
        <div class="chart-wrapper">
          <!-- 模拟图表 -->
          <div class="chart-placeholder">
            <div class="chart-grid">
              <div class="chart-bar" style="height: 30%;"></div>
              <div class="chart-bar" style="height: 45%;"></div>
              <div class="chart-bar" style="height: 40%;"></div>
              <div class="chart-bar" style="height: 60%;"></div>
              <div class="chart-bar" style="height: 75%;"></div>
              <div class="chart-bar" style="height: 90%;"></div>
            </div>
            <div class="chart-labels">
              <span>1月</span>
              <span>2月</span>
              <span>3月</span>
              <span>4月</span>
              <span>5月</span>
              <span>6月</span>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- 功能菜单 -->
    <div class="menu-section">
      <h3 class="menu-title">我的业务</h3>
      <div class="menu-items">
        <div class="menu-item" @click="navigateTo('wallet')">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M20 10V8H4V10M20 16V18H4V16M20 10V16M20 10H4M20 16H4" stroke="#faad14" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
          </svg>
          <span>我的钱包</span>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M9 18L15 12L9 6" stroke="#d9d9d9" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
          </svg>
        </div>
        <div class="menu-item" @click="navigateTo('vehicle')">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M19 17H5C3.89543 17 3 16.1046 3 15V9C3 7.89543 3.89543 7 5 7H19C20.1046 7 21 7.89543 21 9V15C21 16.1046 20.1046 17 19 17Z" stroke="#52c41a" stroke-width="2"/>
            <path d="M7 7V3" stroke="#52c41a" stroke-width="2" stroke-linecap="round"/>
            <path d="M17 7V3" stroke="#52c41a" stroke-width="2" stroke-linecap="round"/>
            <path d="M3 11H21" stroke="#52c41a" stroke-width="2" stroke-linecap="round"/>
          </svg>
          <span>我的车辆</span>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M9 18L15 12L9 6" stroke="#d9d9d9" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
          </svg>
        </div>
      </div>
    </div>

    <div class="menu-section">
      <h3 class="menu-title">账户设置</h3>
      <div class="menu-items">
        <div class="menu-item" @click="navigateTo('profile-edit')">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M12 12C14.2091 12 16 10.2091 16 8C16 5.79086 14.2091 4 12 4C9.79086 4 8 5.79086 8 8C8 10.2091 9.79086 12 12 12Z" stroke="#722ed1" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
            <path d="M6 20V18C6 15.7909 8.23858 14 11 14H13C15.7614 14 18 15.7909 18 18V20" stroke="#722ed1" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
          </svg>
          <span>个人信息</span>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M9 18L15 12L9 6" stroke="#d9d9d9" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
          </svg>
        </div>
        <div class="menu-item" @click="navigateTo('certification')">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M9 12L11 14L15 10" stroke="#1890ff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
            <path d="M22 11.08V12C22 17.5228 17.5228 22 12 22C6.47715 22 2 17.5228 2 12C2 6.47715 6.47715 2 12 2C12.5304 2 13.0391 2.02107 13.5355 2.06283" stroke="#1890ff" stroke-width="2" stroke-linecap="round"/>
          </svg>
          <span>资质认证</span>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M9 18L15 12L9 6" stroke="#d9d9d9" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
          </svg>
        </div>
        <div class="menu-item" @click="navigateTo('security')">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M12 22C17.5228 22 22 17.5228 22 12C22 6.47715 17.5228 2 12 2C6.47715 2 2 6.47715 2 12C2 17.5228 6.47715 22 12 22Z" stroke="#ff7a45" stroke-width="2"/>
            <path d="M12 16V12" stroke="#ff7a45" stroke-width="2" stroke-linecap="round"/>
            <path d="M12 8H12.01" stroke="#ff7a45" stroke-width="2" stroke-linecap="round"/>
          </svg>
          <span>账号安全</span>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M9 18L15 12L9 6" stroke="#d9d9d9" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
          </svg>
        </div>
        <div class="menu-item" @click="navigateTo('notification')">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M12 22C13.1046 22 14 21.1046 14 20H10C10 21.1046 10.8954 22 12 22Z" stroke="#faad14" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
            <path d="M18 8C18 8 17.1912 7.28673 16 7C14.8088 6.71327 14 7 14 7H10C10 7 9.19116 6.71327 8 7C6.80884 7.28673 6 8 6 8V16C6 16 6.80884 16.2867 8 16.5C9.19116 16.7133 10 17 10 17H14C14 17 14.8088 16.7133 16 16.5C17.1912 16.2867 18 16 18 16V8Z" stroke="#faad14" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
            <path d="M12 5V4" stroke="#faad14" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
          </svg>
          <span>消息通知</span>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M9 18L15 12L9 6" stroke="#d9d9d9" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
          </svg>
        </div>
      </div>
    </div>

    <div class="menu-section">
      <h3 class="menu-title">其他服务</h3>
      <div class="menu-items">
        <div class="menu-item" @click="navigateTo('customer-service')">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M21 11.5C21 16.75 16.75 21 11.5 21C6.25 21 2 16.75 2 11.5C2 6.25 6.25 2 11.5 2" stroke="#52c41a" stroke-width="2" stroke-linecap="round"/>
            <path d="M8 14V17" stroke="#52c41a" stroke-width="2" stroke-linecap="round"/>
            <path d="M16 14V17" stroke="#52c41a" stroke-width="2" stroke-linecap="round"/>
            <path d="M7.5 10C7.5 10.8284 8.17157 11.5 9 11.5H15C15.8284 11.5 16.5 10.8284 16.5 10V9.5C16.5 8.67157 15.8284 8 15 8H9C8.17157 8 7.5 8.67157 7.5 9.5V10Z" stroke="#52c41a" stroke-width="2" stroke-linecap="round"/>
          </svg>
          <span>联系客服</span>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M9 18L15 12L9 6" stroke="#d9d9d9" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
          </svg>
        </div>
        <div class="menu-item" @click="switchIdentity">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M9 18L15 12L9 6" stroke="#1890ff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
          </svg>
          <span>切换至货主身份</span>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M9 18L15 12L9 6" stroke="#d9d9d9" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
          </svg>
        </div>
      </div>
    </div>

    <!-- 退出登录 -->
    <button class="logout-button" @click="logout">退出登录</button>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()

// 钱包余额
const walletBalance = ref('5,280.00')

// 统计数据
const completedOrders = ref('148')
const totalEarnings = ref('¥86,520')
const avgRating = ref('4.9分')
const driverLevel = ref('钻石司机')

// 用户头像
const userAvatar = ref('https://randomuser.me/api/portraits/men/32.jpg') // 设置默认头像URL

// 导航到其他页面
function navigateTo(page) {
  // 根据page参数导航到对应的页面
  switch(page) {
    case 'wallet':
      router.push('/driver/wallet');
      break;
    case 'vehicle':
      router.push('/driver/vehicle');
      break;
    case 'profile-edit':
      router.push('/driver/profile-edit');
      break;
    case 'certification':
      router.push('/driver/certification');
      break;
    case 'security':
      router.push('/driver/security');
      break;
    case 'notification':
      router.push('/driver/notification');
      break;
    case 'customer-service':
      // 客服页面暂未实现
      alert('即将跳转到客服页面');
      break;
    default:
      alert(`导航到${page}页面`);
  }
}

// 提现操作
function withdrawMoney() {
  // 实际应用中应该弹出提现弹窗
  alert('请输入提现金额')
}

// 切换身份
function switchIdentity() {
  // 实际应用中应该跳转到货主端首页
  router.push('/owner')
}

// 退出登录
function logout() {
  // 实际应用中应该清除用户信息并跳转到登录页
  alert('确认退出登录？')
  router.push('/login')
}
</script>

<style scoped>
.driver-profile-container {
  height: 100%;
  display: flex;
  flex-direction: column;
  overflow-y: auto;
  padding: 16px;
}

/* 用户信息卡片 */
.user-card {
  background-color: var(--white);
  border-radius: 12px;
  padding: 20px;
  margin-bottom: 20px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);
}

.user-info {
  display: flex;
  align-items: center;
  margin-bottom: 20px;
}

.avatar {
  width: 64px;
  height: 64px;
  border-radius: 50%;
  background-color: #f0f7ff;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-right: 16px;
  color: var(--primary-color);
}

.avatar-image {
  width: 100%;
  height: 100%;
  border-radius: 50%;
  background-size: cover;
  background-position: center;
  background-repeat: no-repeat;
}

.user-details {
  flex: 1;
}

.user-name {
  font-size: 18px;
  font-weight: 600;
  color: var(--text-color);
  margin-bottom: 8px;
}

.user-meta {
  display: flex;
  align-items: center;
  gap: 16px;
}

.user-id,
.user-level {
  font-size: 12px;
  color: var(--text-secondary);
}

.user-certified {
  display: flex;
  align-items: center;
  gap: 4px;
  font-size: 12px;
  color: var(--primary-color);
}

.wallet-balance {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 16px;
  background-color: #f0f7ff;
  border-radius: 8px;
}

.balance-info {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.balance-label {
  font-size: 14px;
  color: var(--text-secondary);
  margin: 0;
}

.balance-amount {
  font-size: 20px;
  font-weight: 600;
  color: var(--primary-color);
  margin: 0;
}

.withdraw-button {
  padding: 8px 16px;
  background-color: var(--primary-color);
  color: white;
  border: none;
  border-radius: 6px;
  font-size: 14px;
  cursor: pointer;
  transition: all 0.3s ease;
}

.withdraw-button:hover {
  background-color: #0078d7;
}

/* 数据统计 */
.stats-section {
  background-color: var(--white);
  border-radius: 12px;
  margin-bottom: 20px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);
  overflow: hidden;
}

/* 原始数据卡片 */
.stats-card {
  display: flex;
  justify-content: space-around;
  padding: 16px;
  border-bottom: 1px solid var(--border-color);
}

.stats-item {
  text-align: center;
}

.stats-label {
  font-size: 14px;
  color: var(--text-secondary);
  margin-bottom: 4px;
}

.stats-value {
  font-size: 20px;
  font-weight: 600;
  color: var(--text-color);
}

/* 数据卡片组 */
.stats-cards {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 12px;
  padding: 16px;
  border-bottom: 1px solid var(--border-color);
}

/* 数据卡片 */
.stat-card {
  display: flex;
  align-items: center;
  padding: 12px;
  background-color: #f9f9f9;
  border-radius: 8px;
  transition: all 0.3s ease;
}

.stat-card:hover {
  background-color: #f0f7ff;
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08);
}

/* 图标区域 */
.stat-icon {
  width: 40px;
  height: 40px;
  border-radius: 12px;
  background-color: white;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-right: 12px;
  flex-shrink: 0;
}

/* 内容区域 */
.stat-content {
  flex: 1;
  min-width: 0;
}

.stat-label {
  font-size: 12px;
  color: var(--text-secondary);
  margin: 0 0 4px 0;
}

.stat-value {
  font-size: 18px;
  font-weight: 600;
  color: var(--text-color);
  margin: 0;
  line-height: 1.2;
}

/* 趋势指示器 */
.stat-trend {
  margin-left: 8px;
  flex-shrink: 0;
}

.trend-up {
  display: inline-block;
  padding: 2px 6px;
  background-color: #f6ffed;
  color: #52c41a;
  font-size: 11px;
  border-radius: 10px;
}

/* 星级评分 */
.stat-stars {
  display: flex;
  gap: 2px;
  margin-left: 8px;
  flex-shrink: 0;
}

/* 等级卡片特殊样式 */
.level-card {
  position: relative;
}

.level-value {
  color: #ff7a45;
}

.level-badge {
  position: absolute;
  top: -8px;
  right: -8px;
  width: 32px;
  height: 32px;
  border-radius: 50%;
  background: linear-gradient(135deg, #ff7a45, #ff4d4f);
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 2px 8px rgba(255, 122, 69, 0.4);
}

.level-text {
  color: white;
  font-size: 12px;
  font-weight: 600;
}

/* 图表区域 */
.chart-container {
  padding: 16px;
}

.chart-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 16px;
}

.chart-title {
  font-size: 14px;
  font-weight: 500;
  color: var(--text-color);
  margin: 0;
}

.chart-filters {
  display: flex;
  gap: 4px;
}

.chart-filter {
  padding: 4px 12px;
  background-color: #f5f5f5;
  border: none;
  border-radius: 16px;
  font-size: 12px;
  color: var(--text-secondary);
  cursor: pointer;
  transition: all 0.3s ease;
}

.chart-filter:hover {
  background-color: #e8e8e8;
}

.chart-filter.active {
  background-color: #1890ff;
  color: white;
}

/* 图表容器 */
.chart-wrapper {
  height: 200px;
  position: relative;
}

/* 模拟图表 */
.chart-placeholder {
  height: 100%;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
}

.chart-grid {
  flex: 1;
  display: flex;
  align-items: flex-end;
  gap: 12px;
  padding-top: 12px;
}

.chart-bar {
  flex: 1;
  background: linear-gradient(180deg, #1890ff, #40a9ff);
  border-radius: 4px 4px 0 0;
  position: relative;
  transition: height 0.8s cubic-bezier(0.23, 1, 0.32, 1);
}

.chart-bar::after {
  content: '';
  position: absolute;
  top: -6px;
  left: 50%;
  transform: translateX(-50%);
  width: 8px;
  height: 8px;
  background-color: white;
  border-radius: 50%;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
}

.chart-labels {
  display: flex;
  justify-content: space-between;
  padding-top: 8px;
}

.chart-labels span {
  font-size: 11px;
  color: var(--text-secondary);
  text-align: center;
  flex: 1;
}

/* 响应式调整 */
@media (max-width: 375px) {
  .stats-cards {
    grid-template-columns: 1fr;
  }
  
  .chart-grid {
    gap: 8px;
  }
}

/* 菜单部分 */
.menu-section {
  background-color: var(--white);
  border-radius: 12px;
  margin-bottom: 20px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);
}

.menu-title {
  font-size: 14px;
  font-weight: 500;
  color: var(--text-secondary);
  padding: 16px 16px 0;
  margin-bottom: 8px;
}

.menu-items {
  padding: 8px 0;
}

.menu-item {
  display: flex;
  align-items: center;
  padding: 16px;
  cursor: pointer;
  transition: all 0.3s ease;
}

.menu-item:hover {
  background-color: #f5f5f5;
}

.menu-item span {
  flex: 1;
  font-size: 14px;
  color: var(--text-color);
  margin-left: 12px;
}

/* 退出登录按钮 */
.logout-button {
  margin-top: auto;
  padding: 12px;
  background-color: var(--white);
  color: #ff4d4f;
  border: 1px solid #ffccc7;
  border-radius: 8px;
  font-size: 14px;
  cursor: pointer;
  transition: all 0.3s ease;
}

.logout-button:hover {
  background-color: #fff1f0;
}
</style>