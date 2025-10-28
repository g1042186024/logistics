<template>
  <div class="verification-settings-container">
    <div class="header">
      <button class="back-button" @click="goBack">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M15 18L9 12L15 6" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
        </svg>
      </button>
      <h1 class="page-title">认证变更</h1>
      <div class="header-placeholder"></div>
    </div>

    <div class="content">
      <!-- 认证状态卡片 -->
      <div class="verification-status-card">
        <div class="status-header">
          <div class="status-icon">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M20 6L9 17L4 12" stroke="#52c41a" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>
          </div>
          <div class="status-info">
            <h3 class="status-title">已认证</h3>
            <p class="status-desc">您已完成企业认证</p>
          </div>
        </div>
        <div class="verification-details">
          <div class="detail-item">
            <span class="detail-label">认证类型：</span>
            <span class="detail-value">企业认证</span>
          </div>
          <div class="detail-item">
            <span class="detail-label">认证时间：</span>
            <span class="detail-value">2023-06-15</span>
          </div>
          <div class="detail-item">
            <span class="detail-label">有效期至：</span>
            <span class="detail-value">2025-06-14</span>
          </div>
        </div>
      </div>

      <!-- 认证变更选项 -->
      <div class="verification-options">
        <h3 class="section-title">认证管理</h3>
        <div class="options-list">
          <div class="option-item">
            <div class="option-info">
              <div class="option-icon">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M12 8V12L14 14" stroke="#1890ff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                  <path d="M22 12H2C2 16.9706 6.02944 21 11 21C12.7181 21 14.3187 20.4109 15.626 19.4102C15.8444 19.2568 16.1556 19.2568 16.374 19.4102C17.6813 20.4109 19.2819 21 21 21C25.9706 21 30 16.9706 30 12C30 7.02944 25.9706 3 21 3C19.2819 3 17.6813 3.58908 16.374 4.58976C16.1556 4.74319 15.8444 4.74319 15.626 4.58976C14.3187 3.58908 12.7181 3 11 3C6.02944 3 2 7.02944 2 12Z" stroke="#1890ff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                </svg>
              </div>
              <div class="option-details">
                <div class="option-name">更新认证信息</div>
                <div class="option-desc">更新企业营业执照、法人信息等</div>
              </div>
            </div>
            <div class="option-arrow">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M9 18L15 12L9 6" stroke="#ccc" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
              </svg>
            </div>
          </div>

          <div class="option-item">
            <div class="option-info">
              <div class="option-icon">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M21 16V8C21 6.89543 20.1046 6 19 6H5C3.89543 6 3 6.89543 3 8V16C3 17.1046 3.89543 18 5 18H19C20.1046 18 21 17.1046 21 16Z" stroke="#52c41a" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                  <path d="M3 16L12 21L21 16" stroke="#52c41a" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                  <path d="M3 8L12 13L21 8" stroke="#52c41a" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                </svg>
              </div>
              <div class="option-details">
                <div class="option-name">查看认证详情</div>
                <div class="option-desc">查看当前认证的详细信息和资料</div>
              </div>
            </div>
            <div class="option-arrow">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M9 18L15 12L9 6" stroke="#ccc" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
              </svg>
            </div>
          </div>

          <div class="option-item">
            <div class="option-info">
              <div class="option-icon">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M12 22C17.5228 22 22 17.5228 22 12C22 6.47715 17.5228 2 12 2C6.47715 2 2 6.47715 2 12C2 17.5228 6.47715 22 12 22Z" stroke="#faad14" stroke-width="2"/>
                  <path d="M8 12L12 16L16 12" stroke="#faad14" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                  <path d="M12 8V16" stroke="#faad14" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                </svg>
              </div>
              <div class="option-details">
                <div class="option-name">认证延期</div>
                <div class="option-desc">申请延长认证有效期</div>
              </div>
            </div>
            <div class="option-arrow">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M9 18L15 12L9 6" stroke="#ccc" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
              </svg>
            </div>
          </div>
        </div>
      </div>

      <!-- 认证提示 -->
      <div class="verification-tips">
        <div class="tip-header">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M12 15V17M12 7V13M21 12C21 16.9706 16.9706 21 12 21C7.02944 21 3 16.9706 3 12C3 7.02944 7.02944 3 12 3C16.9706 3 21 7.02944 21 12Z" stroke="#faad14" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
          </svg>
          <span class="tip-title">温馨提示</span>
        </div>
        <ul class="tip-list">
          <li>1. 认证信息变更需要重新审核，预计1-3个工作日完成</li>
          <li>2. 认证有效期为2年，请在到期前30天申请延期</li>
          <li>3. 提交虚假材料将导致认证失败并影响账号信用</li>
          <li>4. 如有疑问，请联系客服：400-888-8888</li>
        </ul>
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
.verification-settings-container {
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

.verification-status-card {
  background-color: white;
  border-radius: 12px;
  padding: 20px;
  margin-bottom: 20px;
  border-left: 4px solid #52c41a;
}

.status-header {
  display: flex;
  align-items: center;
  margin-bottom: 16px;
}

.status-icon {
  width: 48px;
  height: 48px;
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: #f6ffed;
  border-radius: 50%;
  margin-right: 16px;
}

.status-info {
  flex: 1;
}

.status-title {
  font-size: 18px;
  font-weight: 600;
  color: #333;
  margin: 0 0 4px 0;
}

.status-desc {
  font-size: 14px;
  color: #999;
  margin: 0;
}

.verification-details {
  border-top: 1px solid #f0f0f0;
  padding-top: 16px;
}

.detail-item {
  display: flex;
  margin-bottom: 12px;
}

.detail-item:last-child {
  margin-bottom: 0;
}

.detail-label {
  font-size: 14px;
  color: #999;
  width: 100px;
}

.detail-value {
  font-size: 14px;
  color: #333;
  flex: 1;
}

.verification-options {
  margin-bottom: 20px;
}

.section-title {
  font-size: 16px;
  font-weight: 600;
  color: #333;
  margin-bottom: 12px;
}

.options-list {
  background-color: white;
  border-radius: 12px;
  overflow: hidden;
}

.option-item {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 16px;
  border-bottom: 1px solid #f0f0f0;
  cursor: pointer;
  transition: background-color 0.3s;
}

.option-item:hover {
  background-color: #f5f5f5;
}

.option-item:last-child {
  border-bottom: none;
}

.option-info {
  display: flex;
  align-items: center;
  flex: 1;
}

.option-icon {
  width: 40px;
  height: 40px;
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: #f5f5f5;
  border-radius: 50%;
  margin-right: 12px;
}

.option-details {
  display: flex;
  flex-direction: column;
}

.option-name {
  font-size: 16px;
  font-weight: 500;
  color: #333;
  margin-bottom: 4px;
}

.option-desc {
  font-size: 14px;
  color: #999;
}

.option-arrow {
  color: #ccc;
}

.verification-tips {
  background-color: #e6f7ff;
  border-radius: 12px;
  padding: 16px;
  border-left: 4px solid #1890ff;
}

.tip-header {
  display: flex;
  align-items: center;
  margin-bottom: 12px;
}

.tip-title {
  font-size: 16px;
  font-weight: 600;
  color: #0050b3;
  margin-left: 8px;
}

.tip-list {
  padding-left: 28px;
  margin: 0;
}

.tip-list li {
  font-size: 14px;
  color: #0050b3;
  line-height: 1.8;
  margin-bottom: 8px;
}

.tip-list li:last-child {
  margin-bottom: 0;
}
</style>