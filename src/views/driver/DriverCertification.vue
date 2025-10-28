<template>
  <div class="certification-page">
    <!-- 头部导航 -->
    <div class="page-header">
      <button class="back-button" @click="goBack">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M15 18L9 12L15 6" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
        </svg>
      </button>
      <h1 class="page-title">资质认证</h1>
      <div class="header-right"></div>
    </div>

    <!-- 主要内容 -->
    <div class="page-content">
      <div class="certification-status">
        <div class="status-icon">
          <svg width="48" height="48" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M9 12L11 14L15 10" stroke="#52c41a" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
            <path d="M22 11.08V12C22 17.5228 17.5228 22 12 22C6.47715 22 2 17.5228 2 12C2 6.47715 6.47715 2 12 2C12.5304 2 13.0391 2.02107 13.5355 2.06283" stroke="#52c41a" stroke-width="2" stroke-linecap="round"/>
          </svg>
        </div>
        <div class="status-text">
          <h2>已认证</h2>
          <p>您的所有资质已通过审核，可以正常接单</p>
        </div>
      </div>

      <div class="certification-list">
        <!-- 驾驶证认证 -->
        <div class="certification-item">
          <div class="certification-header">
            <div class="certification-info">
              <h3>驾驶证认证</h3>
              <p class="certification-number">证号：1110********1234</p>
            </div>
            <div class="certification-status-badge approved">已通过</div>
          </div>
          <div class="certification-images">
            <div class="image-item" :style="{backgroundImage: `url(${licenseFront})`}"></div>
            <div class="image-item" :style="{backgroundImage: `url(${licenseBack})`}"></div>
          </div>
          <p class="certification-date">认证日期：2023-03-15</p>
        </div>

        <!-- 身份证认证 -->
        <div class="certification-item">
          <div class="certification-header">
            <div class="certification-info">
              <h3>身份证认证</h3>
              <p class="certification-number">证号：1101********1234</p>
            </div>
            <div class="certification-status-badge approved">已通过</div>
          </div>
          <div class="certification-images">
            <div class="image-item" :style="{backgroundImage: `url(${idCardFront})`}"></div>
            <div class="image-item" :style="{backgroundImage: `url(${idCardBack})`}"></div>
          </div>
          <p class="certification-date">认证日期：2023-03-15</p>
        </div>

        <!-- 从业资格证 -->
        <div class="certification-item">
          <div class="certification-header">
            <div class="certification-info">
              <h3>从业资格证</h3>
              <p class="certification-number">证号：JT11********1234</p>
            </div>
            <div class="certification-status-badge approved">已通过</div>
          </div>
          <div class="certification-images">
            <div class="image-item" :style="{backgroundImage: `url(${qualificationCard})`}"></div>
          </div>
          <p class="certification-date">认证日期：2023-03-16</p>
        </div>
      </div>

      <div class="tips-section">
        <h3>认证说明</h3>
        <ul>
          <li>所有认证信息需真实有效，否则可能影响您的正常使用</li>
          <li>如需更新认证信息，请联系客服</li>
          <li>认证信息有效期以证件实际有效期为准</li>
        </ul>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()

// 模拟图片URL（实际应用中应该使用真实的图片URL）
const licenseFront = ref('https://picsum.photos/id/1/300/200')
const licenseBack = ref('https://picsum.photos/id/2/300/200')
const idCardFront = ref('https://picsum.photos/id/3/300/200')
const idCardBack = ref('https://picsum.photos/id/4/300/200')
const qualificationCard = ref('https://picsum.photos/id/5/300/200')

function goBack() {
  router.back()
}
</script>

<style scoped>
.certification-page {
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

.certification-status {
  display: flex;
  align-items: center;
  background-color: #ffffff;
  border-radius: 8px;
  padding: 20px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
  margin-bottom: 20px;
}

.status-icon {
  margin-right: 16px;
  flex-shrink: 0;
}

.status-text h2 {
  margin: 0 0 4px 0;
  color: #52c41a;
  font-size: 18px;
}

.status-text p {
  margin: 0;
  color: #666666;
  font-size: 14px;
}

.certification-list {
  margin-bottom: 20px;
}

.certification-item {
  background-color: #ffffff;
  border-radius: 8px;
  padding: 20px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
  margin-bottom: 16px;
}

.certification-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  margin-bottom: 16px;
}

.certification-info h3 {
  margin: 0 0 4px 0;
  color: #333333;
  font-size: 16px;
}

.certification-number {
  margin: 0;
  color: #666666;
  font-size: 14px;
}

.certification-status-badge {
  padding: 4px 12px;
  border-radius: 16px;
  font-size: 12px;
  font-weight: 500;
}

.certification-status-badge.approved {
  background-color: #f6ffed;
  color: #52c41a;
  border: 1px solid #b7eb8f;
}

.certification-images {
  display: flex;
  gap: 12px;
  margin-bottom: 12px;
  flex-wrap: wrap;
}

.image-item {
  width: calc(50% - 6px);
  height: 180px;
  background-size: cover;
  background-position: center;
  border-radius: 4px;
  border: 1px solid #f0f0f0;
}

@media (max-width: 768px) {
  .image-item {
    width: 100%;
  }
}

.certification-date {
  margin: 0;
  color: #999999;
  font-size: 13px;
}

.tips-section {
  background-color: #fff7e6;
  border-radius: 8px;
  padding: 16px;
}

.tips-section h3 {
  margin: 0 0 12px 0;
  color: #fa8c16;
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