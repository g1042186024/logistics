<template>
  <div class="driver-vehicle-page">
    <!-- 头部导航 -->
    <div class="page-header">
      <button class="back-button" @click="goBack">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M15 18L9 12L15 6" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
        </svg>
      </button>
      <h1 class="page-title">我的车辆</h1>
      <div class="header-right"></div>
    </div>

    <!-- 主要内容 -->
    <div class="page-content">
      <div class="vehicle-card">
        <div class="vehicle-header">
          <div class="vehicle-info">
            <h2 class="vehicle-name">解放 J6P 牵引车</h2>
            <p class="vehicle-license">车牌号：京A12345</p>
          </div>
          <div class="vehicle-status">
            <span class="status-tag active">正常使用</span>
          </div>
        </div>
        
        <div class="vehicle-details">
          <div class="detail-item">
            <span class="detail-label">车辆类型：</span>
            <span class="detail-value">牵引车</span>
          </div>
          <div class="detail-item">
            <span class="detail-label">核定载重：</span>
            <span class="detail-value">49吨</span>
          </div>
          <div class="detail-item">
            <span class="detail-label">车辆长度：</span>
            <span class="detail-value">13米</span>
          </div>
          <div class="detail-item">
            <span class="detail-label">注册日期：</span>
            <span class="detail-value">2020-05-15</span>
          </div>
          <div class="detail-item">
            <span class="detail-label">下次保养：</span>
            <span class="detail-value">2023-12-20</span>
          </div>
        </div>
        
        <div class="vehicle-actions">
          <button class="action-button primary">编辑车辆信息</button>
          <button class="action-button secondary">添加车辆</button>
        </div>
      </div>

      <div class="tips-section">
        <h3>温馨提示</h3>
        <ul>
          <li>请确保车辆信息真实有效，否则可能影响接单</li>
          <li>车辆信息变更后，需要重新进行审核</li>
          <li>定期保养车辆，确保运输安全</li>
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
</script>

<style scoped>
.driver-vehicle-page {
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

.vehicle-card {
  background-color: #ffffff;
  border-radius: 8px;
  padding: 20px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
  margin-bottom: 20px;
}

.vehicle-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  margin-bottom: 20px;
}

.vehicle-info h2 {
  margin: 0 0 8px 0;
  font-size: 18px;
  color: #333333;
}

.vehicle-info p {
  margin: 0;
  color: #666666;
}

.status-tag {
  padding: 4px 12px;
  border-radius: 16px;
  font-size: 12px;
  font-weight: 500;
}

.status-tag.active {
  background-color: #f6ffed;
  color: #52c41a;
  border: 1px solid #b7eb8f;
}

.vehicle-details {
  border-top: 1px solid #f0f0f0;
  border-bottom: 1px solid #f0f0f0;
  padding: 16px 0;
  margin-bottom: 16px;
}

.detail-item {
  display: flex;
  padding: 8px 0;
}

.detail-label {
  color: #666666;
  margin-right: 8px;
  min-width: 80px;
}

.detail-value {
  color: #333333;
  flex: 1;
}

.vehicle-actions {
  display: flex;
  gap: 12px;
}

.action-button {
  flex: 1;
  padding: 10px 16px;
  border-radius: 6px;
  border: none;
  font-size: 14px;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.3s;
}

.action-button.primary {
  background-color: #1890ff;
  color: #ffffff;
}

.action-button.primary:hover {
  background-color: #40a9ff;
}

.action-button.secondary {
  background-color: #f0f0f0;
  color: #666666;
}

.action-button.secondary:hover {
  background-color: #e6f7ff;
  color: #1890ff;
}

.tips-section {
  background-color: #e6f7ff;
  border-radius: 8px;
  padding: 16px;
}

.tips-section h3 {
  margin: 0 0 12px 0;
  color: #1890ff;
  font-size: 16px;
}

.tips-section ul {
  margin: 0;
  padding-left: 20px;
}

.tips-section li {
  color: #595959;
  line-height: 1.8;
  font-size: 14px;
}
</style>