<template>
  <div class="security-page">
    <!-- 头部导航 -->
    <div class="page-header">
      <button class="back-button" @click="goBack">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M15 18L9 12L15 6" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
        </svg>
      </button>
      <h1 class="page-title">账号安全</h1>
      <div class="header-right"></div>
    </div>

    <!-- 主要内容 -->
    <div class="page-content">
      <!-- 安全等级提示 -->
      <div class="security-level">
        <div class="level-info">
          <h2>安全等级</h2>
          <p class="level-score">85分 <span>（良好）</span></p>
        </div>
        <div class="level-progress">
          <div class="progress-bar">
            <div class="progress-fill" :style="{width: '85%'}"></div>
          </div>
        </div>
        <p class="level-tip">完成以下安全设置可提高账号安全等级</p>
      </div>

      <!-- 安全设置列表 -->
      <div class="security-settings">
        <div class="setting-item" @click="changePassword">
          <div class="setting-info">
            <div class="setting-icon">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M12 15V17M12 7V9M20 12C20 16.4183 16.4183 20 12 20C7.58172 20 4 16.4183 4 12C4 7.58172 7.58172 4 12 4C16.4183 4 20 7.58172 20 12Z" stroke="#ff7a45" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
              </svg>
            </div>
            <div class="setting-text">
              <h3>修改密码</h3>
              <p>建议定期更换密码以保障账号安全</p>
            </div>
          </div>
          <div class="setting-arrow">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M9 18L15 12L9 6" stroke="#d9d9d9" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>
          </div>
        </div>

        <div class="setting-item" @click="bindPhone">
          <div class="setting-info">
            <div class="setting-icon">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M22 16.92V19C22 19.5304 21.7893 20.0391 21.4142 20.4142C21.0391 20.7893 20.5304 21 20 21H18.92C18.4331 21 17.9734 20.7871 17.6213 20.435C17.2692 20.0829 17.0579 19.6232 17.0117 19.1362L16.29 5C16.2438 4.51301 16.4552 4.05326 16.8073 3.69116C17.1594 3.32907 17.6192 3.11769 18.1063 3.16392C18.5933 3.21016 19.0531 3.42259 19.4152 3.77473C19.7772 4.12687 19.9896 4.58663 19.9434 5.07364L19.22 16.92C19.1738 17.407 19.3852 17.8668 19.7373 18.2288C20.0894 18.5909 20.5491 18.8033 21.0362 18.7571C21.5232 18.7108 21.983 18.4984 22.3451 18.1463C22.7071 17.7942 22.9195 17.3344 22.8733 16.8474L22 16.92Z" stroke="#1890ff" stroke-width="2" stroke-linecap="round"/>
              </svg>
            </div>
            <div class="setting-text">
              <h3>绑定手机</h3>
              <p>当前绑定：138****1234</p>
            </div>
          </div>
          <div class="setting-status">
            <span class="status-badge completed">已完成</span>
          </div>
        </div>

        <div class="setting-item" @click="bindEmail">
          <div class="setting-info">
            <div class="setting-icon">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M22 6C22 4.89543 21.1046 4 20 4H4C2.89543 4 2 4.89543 2 6V18C2 19.1046 2.89543 20 4 20H20C21.1046 20 22 19.1046 22 18V6Z" stroke="#722ed1" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                <path d="M22 6L12 13L2 6" stroke="#722ed1" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
              </svg>
            </div>
            <div class="setting-text">
              <h3>绑定邮箱</h3>
              <p>建议绑定邮箱，方便找回账号</p>
            </div>
          </div>
          <div class="setting-arrow">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M9 18L15 12L9 6" stroke="#d9d9d9" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>
          </div>
        </div>

        <div class="setting-item" @click="setPaymentPassword">
          <div class="setting-info">
            <div class="setting-icon">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M12 22C17.5228 22 22 17.5228 22 12C22 6.47715 17.5228 2 12 2C6.47715 2 2 6.47715 2 12C2 17.5228 6.47715 22 12 22Z" stroke="#52c41a" stroke-width="2"/>
                <path d="M8 12H16" stroke="#52c41a" stroke-width="2" stroke-linecap="round"/>
              </svg>
            </div>
            <div class="setting-text">
              <h3>设置支付密码</h3>
              <p>用于提现、转账等资金操作</p>
            </div>
          </div>
          <div class="setting-status">
            <span class="status-badge completed">已完成</span>
          </div>
        </div>

        <div class="setting-item" @click="manageLoginDevices">
          <div class="setting-info">
            <div class="setting-icon">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M9.5 11.5V8H14.5V11.5C14.5 12.0523 14.2239 12.5523 13.7756 12.9045C13.3273 13.2567 12.7273 13.4339 12.175 13.4339C11.6227 13.4339 11.0227 13.2567 10.5744 12.9045C10.1261 12.5523 9.85 12.0523 9.85 11.5H9.5Z" stroke="#faad14" stroke-width="2"/>
                <path d="M17 8V16H7V8H17Z" stroke="#faad14" stroke-width="2" stroke-linecap="round"/>
                <path d="M16 16H18C18.5304 16 19.0391 15.7893 19.4142 15.4142C19.7893 15.0391 20 14.5304 20 14V10C20 9.46957 19.7893 8.96086 19.4142 8.58579C19.0391 8.21071 18.5304 8 18 8H16" stroke="#faad14" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                <path d="M6 16H4C3.46957 16 2.96086 15.7893 2.58579 15.4142C2.21071 15.0391 2 14.5304 2 14V10C2 9.46957 2.21071 8.96086 2.58579 8.58579C2.96086 8.21071 3.46957 8 4 8H6" stroke="#faad14" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
              </svg>
            </div>
            <div class="setting-text">
              <h3>登录设备管理</h3>
              <p>查看和管理登录过的设备</p>
            </div>
          </div>
          <div class="setting-arrow">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M9 18L15 12L9 6" stroke="#d9d9d9" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>
          </div>
        </div>
      </div>

      <!-- 风险提示 -->
      <div class="security-tips">
        <h3>安全提示</h3>
        <ul>
          <li>不要向他人透露您的账号密码和支付密码</li>
          <li>定期更换密码，使用包含字母、数字和特殊字符的复杂密码</li>
          <li>如发现账号异常，请立即联系客服</li>
        </ul>
      </div>
    </div>
  </div>
</template>

<script setup>
import { useRouter } from 'vue-router'

const router = useRouter()

function goBack() {
  router.back()
}

function changePassword() {
  // 实际应用中应该跳转到修改密码页面
  alert('跳转到修改密码页面')
}

function bindPhone() {
  // 实际应用中应该跳转到绑定手机页面
  alert('跳转到绑定手机页面')
}

function bindEmail() {
  // 实际应用中应该跳转到绑定邮箱页面
  alert('跳转到绑定邮箱页面')
}

function setPaymentPassword() {
  // 实际应用中应该跳转到设置支付密码页面
  alert('跳转到设置支付密码页面')
}

function manageLoginDevices() {
  // 实际应用中应该跳转到登录设备管理页面
  alert('跳转到登录设备管理页面')
}
</script>

<style scoped>
.security-page {
  min-height: 100vh;
  background-color: #f5f5f5;
}

.page-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 16px 20px;
  background-color: #ffffff;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  position: sticky;
  top: 0;
  z-index: 10;
}

.back-button {
  background: none;
  border: none;
  cursor: pointer;
  padding: 8px;
  color: #333333;
}

.page-title {
  font-size: 18px;
  font-weight: 600;
  color: #333333;
  margin: 0;
}

.header-right {
  width: 40px;
}

.page-content {
  padding: 20px;
}

.security-level {
  background-color: #ffffff;
  border-radius: 8px;
  padding: 20px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
  margin-bottom: 20px;
}

.level-info {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 12px;
}

.level-info h2 {
  margin: 0;
  color: #333333;
  font-size: 16px;
}

.level-score {
  margin: 0;
  color: #1890ff;
  font-size: 16px;
  font-weight: 600;
}

.level-score span {
  color: #666666;
  font-weight: normal;
  font-size: 14px;
}

.level-progress {
  margin-bottom: 8px;
}

.progress-bar {
  width: 100%;
  height: 8px;
  background-color: #f0f0f0;
  border-radius: 4px;
  overflow: hidden;
}

.progress-fill {
  height: 100%;
  background-color: #1890ff;
  transition: width 0.3s ease;
}

.level-tip {
  margin: 0;
  color: #999999;
  font-size: 13px;
}

.security-settings {
  background-color: #ffffff;
  border-radius: 8px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
  margin-bottom: 20px;
}

.setting-item {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 16px 20px;
  border-bottom: 1px solid #f0f0f0;
  cursor: pointer;
  transition: background-color 0.3s;
}

.setting-item:hover {
  background-color: #fafafa;
}

.setting-item:last-child {
  border-bottom: none;
}

.setting-info {
  display: flex;
  align-items: center;
  flex: 1;
}

.setting-icon {
  margin-right: 16px;
  color: #ff7a45;
}

.setting-text h3 {
  margin: 0 0 4px 0;
  color: #333333;
  font-size: 16px;
}

.setting-text p {
  margin: 0;
  color: #666666;
  font-size: 14px;
}

.setting-arrow {
  color: #d9d9d9;
}

.setting-status {
  margin-left: 12px;
}

.status-badge {
  padding: 4px 12px;
  border-radius: 16px;
  font-size: 12px;
  font-weight: 500;
}

.status-badge.completed {
  background-color: #f6ffed;
  color: #52c41a;
  border: 1px solid #b7eb8f;
}

.security-tips {
  background-color: #fff1f0;
  border-radius: 8px;
  padding: 16px;
}

.security-tips h3 {
  margin: 0 0 12px 0;
  color: #ff4d4f;
  font-size: 16px;
}

.security-tips ul {
  margin: 0;
  padding-left: 20px;
}

.security-tips li {
  color: #595959;
  line-height: 1.8;
  font-size: 14px;
}
</style>