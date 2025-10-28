<template>
  <div class="login-container">
    <div class="logo-area">
      <h1>物流运输App</h1>
      <p>选择您的身份</p>
    </div>
    
    <div class="identity-selector">
      <div class="identity-card" :class="{ active: selectedIdentity === 'owner' }" @click="selectIdentity('owner')">
        <div class="identity-icon">
          <svg width="48" height="48" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M19 21H5C3.89543 21 3 20.1046 3 19V5C3 3.89543 3.89543 3 5 3H19C20.1046 3 21 3.89543 21 5V19C21 20.1046 20.1046 21 19 21Z" stroke="currentColor" stroke-width="2"/>
            <path d="M7 7H17V17H7V7Z" stroke="currentColor" stroke-width="2"/>
            <path d="M7 12H17" stroke="currentColor" stroke-width="2"/>
          </svg>
        </div>
        <div class="identity-info">
          <h3>货主</h3>
          <p>发布运输订单，跟踪物流信息</p>
        </div>
      </div>
      
      <div class="identity-card" :class="{ active: selectedIdentity === 'driver' }" @click="selectIdentity('driver')">
        <div class="identity-icon">
          <svg width="48" height="48" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M19 17H5C3.89543 17 3 16.1046 3 15V9C3 7.89543 3.89543 7 5 7H19C20.1046 7 21 7.89543 21 9V15C21 16.1046 20.1046 17 19 17Z" stroke="currentColor" stroke-width="2"/>
            <path d="M7 7V3" stroke="currentColor" stroke-width="2"/>
            <path d="M17 7V3" stroke="currentColor" stroke-width="2"/>
            <path d="M3 11H21" stroke="currentColor" stroke-width="2"/>
          </svg>
        </div>
        <div class="identity-info">
          <h3>司机</h3>
          <p>接单运输，管理运输路线</p>
        </div>
      </div>
    </div>
    
    <button class="confirm-button" :disabled="!selectedIdentity" @click="confirmIdentity">
      确认选择
    </button>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()
const selectedIdentity = ref('')

function selectIdentity(identity) {
  selectedIdentity.value = identity
}

function confirmIdentity() {
  if (selectedIdentity.value === 'owner') {
    router.push('/owner')
  } else if (selectedIdentity.value === 'driver') {
    router.push('/driver')
  }
}
</script>

<style scoped>
.login-container {
  height: 100vh;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  padding: 20px;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
}

.logo-area {
  text-align: center;
  margin-bottom: 60px;
  color: white;
}

.logo-area h1 {
  font-size: 32px;
  font-weight: bold;
  margin-bottom: 10px;
}

.logo-area p {
  font-size: 18px;
  opacity: 0.9;
}

.identity-selector {
  width: 100%;
  max-width: 400px;
  display: flex;
  flex-direction: column;
  gap: 20px;
  margin-bottom: 40px;
}

.identity-card {
  display: flex;
  align-items: center;
  padding: 20px;
  background-color: white;
  border-radius: 12px;
  cursor: pointer;
  transition: all 0.3s ease;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
  border: 2px solid transparent;
}

.identity-card:hover {
  transform: translateY(-2px);
  box-shadow: 0 6px 16px rgba(0, 0, 0, 0.15);
}

.identity-card.active {
  border-color: var(--primary-color);
  box-shadow: 0 4px 12px rgba(25, 137, 250, 0.3);
}

.identity-icon {
  width: 60px;
  height: 60px;
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: #f0f7ff;
  border-radius: 50%;
  margin-right: 16px;
  color: var(--primary-color);
}

.identity-info h3 {
  font-size: 18px;
  font-weight: 600;
  margin-bottom: 4px;
  color: var(--text-color);
}

.identity-info p {
  font-size: 14px;
  color: var(--text-secondary);
}

.confirm-button {
  width: 100%;
  max-width: 400px;
  padding: 16px;
  background-color: var(--primary-color);
  color: white;
  border: none;
  border-radius: 12px;
  font-size: 16px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
}

.confirm-button:hover:not(:disabled) {
  background-color: #0078d7;
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(25, 137, 250, 0.4);
}

.confirm-button:disabled {
  background-color: #cccccc;
  cursor: not-allowed;
}
</style>