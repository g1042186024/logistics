<template>
  <div class="payment-settings-container">
    <div class="header">
      <button class="back-button" @click="goBack">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M15 18L9 12L15 6" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
        </svg>
      </button>
      <h1 class="page-title">支付方式</h1>
      <div class="header-placeholder"></div>
    </div>

    <div class="content">
      <!-- 支付方式列表 -->
      <div class="payment-methods-list">
        <div class="payment-method-item active">
          <div class="payment-info">
            <div class="payment-icon">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M3 9V19C3 20.1046 3.89543 21 5 21H19C20.1046 21 21 20.1046 21 19V9" stroke="#1989fa" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                <path d="M21 9H3C2.44772 9 2 8.55228 2 8V5C2 3.89543 2.89543 3 4 3H20C21.1046 3 22 3.89543 22 5V8C22 8.55228 21.5523 9 21 9Z" stroke="#1989fa" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                <path d="M8 21V17" stroke="#1989fa" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                <path d="M16 21V17" stroke="#1989fa" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
              </svg>
            </div>
            <div class="payment-details">
              <div class="payment-name">微信支付</div>
              <div class="payment-status">已绑定</div>
            </div>
          </div>
          <div class="payment-check">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M20 6L9 17L4 12" stroke="#52c41a" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>
          </div>
        </div>

        <div class="payment-method-item">
          <div class="payment-info">
            <div class="payment-icon">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M3 9V19C3 20.1046 3.89543 21 5 21H19C20.1046 21 21 20.1046 21 19V9" stroke="#faad14" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                <path d="M21 9H3C2.44772 9 2 8.55228 2 8V5C2 3.89543 2.89543 3 4 3H20C21.1046 3 22 3.89543 22 5V8C22 8.55228 21.5523 9 21 9Z" stroke="#faad14" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                <path d="M8 21V17" stroke="#faad14" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                <path d="M16 21V17" stroke="#faad14" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
              </svg>
            </div>
            <div class="payment-details">
              <div class="payment-name">支付宝</div>
              <div class="payment-status">未绑定</div>
            </div>
          </div>
          <div class="payment-action">
            <button class="bind-button">绑定</button>
          </div>
        </div>

        <div class="payment-method-item">
          <div class="payment-info">
            <div class="payment-icon">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M3 9V19C3 20.1046 3.89543 21 5 21H19C20.1046 21 21 20.1046 21 19V9" stroke="#1890ff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                <path d="M21 9H3C2.44772 9 2 8.55228 2 8V5C2 3.89543 2.89543 3 4 3H20C21.1046 3 22 3.89543 22 5V8C22 8.55228 21.5523 9 21 9Z" stroke="#1890ff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                <path d="M8 21V17" stroke="#1890ff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                <path d="M16 21V17" stroke="#1890ff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
              </svg>
            </div>
            <div class="payment-details">
              <div class="payment-name">银行卡</div>
              <div class="payment-status">未绑定</div>
            </div>
          </div>
          <div class="payment-action">
            <button class="bind-button">绑定</button>
          </div>
        </div>
      </div>

      <!-- 支付设置说明 -->
      <div class="payment-info-section">
        <h3 class="section-title">支付说明</h3>
        <ul class="info-list">
          <li>1. 您可以选择多种支付方式，方便快捷地完成订单支付</li>
          <li>2. 默认支付方式将优先用于自动扣款</li>
          <li>3. 更换支付方式后，将对所有未完成的订单生效</li>
          <li>4. 如需解绑支付方式，请先确保没有待支付的订单</li>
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
.payment-settings-container {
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

.payment-methods-list {
  background-color: white;
  border-radius: 12px;
  overflow: hidden;
  margin-bottom: 20px;
}

.payment-method-item {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 16px;
  border-bottom: 1px solid #f0f0f0;
}

.payment-method-item:last-child {
  border-bottom: none;
}

.payment-method-item.active {
  background-color: #f6ffed;
}

.payment-info {
  display: flex;
  align-items: center;
}

.payment-icon {
  width: 40px;
  height: 40px;
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: #f5f5f5;
  border-radius: 50%;
  margin-right: 12px;
}

.payment-details {
  display: flex;
  flex-direction: column;
}

.payment-name {
  font-size: 16px;
  font-weight: 500;
  color: #333;
  margin-bottom: 4px;
}

.payment-status {
  font-size: 12px;
  color: #999;
}

.payment-check {
  color: #52c41a;
}

.bind-button {
  padding: 6px 16px;
  background-color: #1989fa;
  color: white;
  border: none;
  border-radius: 6px;
  font-size: 14px;
  cursor: pointer;
  transition: background-color 0.3s;
}

.bind-button:hover {
  background-color: #0e80d2;
}

.payment-info-section {
  background-color: white;
  border-radius: 12px;
  padding: 16px;
}

.section-title {
  font-size: 16px;
  font-weight: 600;
  color: #333;
  margin-bottom: 12px;
}

.info-list {
  padding-left: 20px;
  margin: 0;
}

.info-list li {
  font-size: 14px;
  color: #666;
  line-height: 1.8;
  margin-bottom: 8px;
}

.info-list li:last-child {
  margin-bottom: 0;
}
</style>