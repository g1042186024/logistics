<template>
  <div class="order-hall-container">
    <div class="header">
      <h1 class="title">运单大厅</h1>
      <div class="filter-buttons">
        <button class="filter-button" :class="{ active: filterType === 'all' }" @click="setFilterType('all')">
          全部
        </button>
        <button class="filter-button" :class="{ active: filterType === 'nearby' }" @click="setFilterType('nearby')">
          附近订单
        </button>
        <button class="filter-button" :class="{ active: filterType === 'suitable' }" @click="setFilterType('suitable')">
          适合我的
        </button>
      </div>
    </div>

    <!-- 运单列表 -->
    <div class="order-list">
      <div v-if="filteredOrders.length === 0" class="empty-state">
        <svg width="64" height="64" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M12 22C17.5228 22 22 17.5228 22 12C22 6.47715 17.5228 2 12 2C6.47715 2 2 6.47715 2 12C2 17.5228 6.47715 22 12 22Z" stroke="#cccccc" stroke-width="2"/>
          <path d="M9 12H15M9 6H15M12 18H12.01" stroke="#cccccc" stroke-width="2" stroke-linecap="round"/>
        </svg>
        <p>暂无可用订单</p>
      </div>
      
      <div class="order-item" v-for="order in filteredOrders" :key="order.id" :data-order-id="order.id">
        <!-- 订单头部 -->
        <div class="order-header">
          <div class="order-main">
            <span class="order-number">订单号: {{ order.orderNumber }}</span>
            <span class="order-distance">{{ order.distance }} km</span>
          </div>
          <span class="order-time">发布时间: {{ order.publishTime }}</span>
        </div>
        
        <!-- 路线信息 -->
        <div class="order-route">
          <div class="route-item">
            <div class="route-icon start-icon">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M12 22C17.5228 22 22 17.5228 22 12C22 6.47715 17.5228 2 12 2C6.47715 2 2 6.47715 2 12C2 17.5228 6.47715 22 12 22Z" stroke="currentColor" stroke-width="2"/>
                <path d="M12 16V12" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
                <path d="M12 8H12.01" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
              </svg>
            </div>
            <div class="route-info">
              <p class="route-address">{{ order.startAddress }}</p>
              <p class="route-distance">{{ order.distanceFromDriver }} km 距离您</p>
            </div>
          </div>
          
          <div class="route-divider">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M12 5V19M5 12H19" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>
          </div>
          
          <div class="route-item">
            <div class="route-icon end-icon">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M21 10C21 14.9706 16.9706 19 12 19C7.02944 19 3 14.9706 3 10C3 5.02944 7.02944 1 12 1C16.9706 1 21 5.02944 21 10Z" stroke="currentColor" stroke-width="2"/>
                <path d="M12 13C13.6569 13 15 11.6569 15 10C15 8.34315 13.6569 7 12 7C10.3431 7 9 8.34315 9 10C9 11.6569 10.3431 13 12 13Z" fill="currentColor"/>
              </svg>
            </div>
            <div class="route-info">
              <p class="route-address">{{ order.endAddress }}</p>
              <p class="route-time">预计时效: {{ order.estimatedTime }}</p>
            </div>
          </div>
        </div>
        
        <!-- 货物信息 -->
        <div class="order-cargo">
          <div class="cargo-info">
            <div class="cargo-main">
              <span class="cargo-name">{{ order.cargoName }}</span>
              <span class="cargo-type">{{ order.cargoType }}</span>
            </div>
            <span class="cargo-detail">{{ order.cargoDetail }}</span>
          </div>
        </div>
        
        <!-- 价格和接单按钮 -->
        <div class="order-footer">
          <div class="order-price">
            <span class="price-label">收入金额:</span>
            <span class="price-value">¥{{ order.price }}</span>
          </div>
          <div v-if="!isAccepting">
            <button class="accept-button" @click="processAcceptOrder(order.id)">
              立即接单
            </button>
          </div>
          <div v-else class="loading-container">
            <div class="loading-spinner"></div>
            <span>接单中...</span>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, onUnmounted } from 'vue'
import { useRouter } from 'vue-router'
import { hallOrders, acceptOrderFromHall, refreshHallOrders } from '../../services/orderService.js'

const router = useRouter()

// 筛选类型
const filterType = ref('all')
const isAccepting = ref(false) // 控制接单按钮状态

// 筛选后的订单
const filteredOrders = computed(() => {
  if (filterType.value === 'all') {
    return hallOrders.value
  } else if (filterType.value === 'nearby') {
    return hallOrders.value.filter(order => parseFloat(order.distanceFromDriver) < 15)
  } else if (filterType.value === 'suitable') {
    // 模拟筛选适合司机的订单（比如价格较高、距离合适的）
    return hallOrders.value.filter(order => parseFloat(order.price) > 1000 && parseFloat(order.distanceFromDriver) < 20)
  }
  return hallOrders.value
})

// 设置筛选类型
function setFilterType(type) {
  filterType.value = type
}



// 处理接单逻辑
function processAcceptOrder(id) {
  isAccepting.value = true
  
  // 添加视觉反馈：模拟网络请求延迟
  setTimeout(() => {
    const success = acceptOrderFromHall(id);
    if (success) {
      // 接单成功后的交互效果
      const orderElement = document.querySelector(`[data-order-id="${id}"]`);
      if (orderElement) {
        orderElement.style.transition = 'all 0.5s ease';
        orderElement.style.opacity = '0';
        orderElement.style.transform = 'translateY(20px)';
        
        setTimeout(() => {
          // 直接跳转到我的订单页面
          router.push('/driver/my-orders');
        }, 500);
      }
    } else {
      alert('接单失败，请重试！');
    }
    isAccepting.value = false;
  }, 800); // 模拟800ms的网络延迟
}
</script>

<style scoped>
.order-hall-container {
  height: 100%;
  display: flex;
  flex-direction: column;
  overflow-y: auto;
  padding: 16px;
}

.header {
  margin-bottom: 20px;
}

/* 筛选按钮 */
.filter-buttons {
  display: flex;
  gap: 8px;
  margin-top: 12px;
}

.filter-button {
  padding: 8px 16px;
  background-color: #f5f5f5;
  border: none;
  border-radius: 20px;
  font-size: 14px;
  color: var(--text-secondary);
  cursor: pointer;
  transition: all 0.3s ease;
}

.filter-button:hover {
  background-color: #e8e8e8;
}

.filter-button.active {
  background-color: var(--primary-color);
  color: white;
}

/* 订单列表 */
.order-list {
  flex: 1;
}

.empty-state {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 60px 20px;
  color: #999999;
}

.empty-state svg {
  margin-bottom: 16px;
  opacity: 0.5;
}

.order-item {
  background-color: var(--white);
  border-radius: 12px;
  padding: 16px;
  margin-bottom: 12px;
  transition: all 0.3s ease;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);
}

.order-item:hover {
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
  transform: translateY(-2px);
}

/* 订单头部 */
.order-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  margin-bottom: 12px;
}

.order-main {
  display: flex;
  align-items: center;
  gap: 12px;
}

.order-number {
  font-size: 14px;
  font-weight: 500;
  color: var(--text-color);
}

.order-distance {
  padding: 4px 8px;
  background-color: #e6f7ff;
  color: #1890ff;
  border-radius: 12px;
  font-size: 12px;
}

.order-time {
  font-size: 12px;
  color: var(--text-secondary);
}

/* 路线信息 */
.order-route {
  margin-bottom: 16px;
}

.route-item {
  display: flex;
  align-items: flex-start;
  margin-bottom: 8px;
}

.route-icon {
  width: 40px;
  height: 40px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 50%;
  margin-right: 12px;
  flex-shrink: 0;
}

.start-icon {
  background-color: #e6f7ff;
  color: #1890ff;
}

.end-icon {
  background-color: #fff1f0;
  color: #ff4d4f;
}

.route-info {
  flex: 1;
}

.route-address {
  font-size: 14px;
  color: var(--text-color);
  margin-bottom: 4px;
}

.route-distance,
.route-time {
  font-size: 12px;
  color: var(--text-secondary);
}

.route-divider {
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 4px 0;
  color: var(--text-secondary);
}

/* 货物信息 */
.order-cargo {
  margin-bottom: 16px;
  padding: 12px;
  background-color: #f5f5f5;
  border-radius: 8px;
}

.cargo-main {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 8px;
}

.cargo-name {
  font-size: 14px;
  font-weight: 500;
  color: var(--text-color);
}

.cargo-type {
  padding: 4px 8px;
  background-color: #fff7e6;
  color: #d48806;
  border-radius: 12px;
  font-size: 12px;
}

.cargo-detail {
  font-size: 12px;
  color: var(--text-secondary);
  line-height: 1.4;
}

/* 订单底部 */
.order-footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.order-price {
  display: flex;
  flex-direction: column;
}

.price-label {
  font-size: 12px;
  color: var(--text-secondary);
}

.price-value {
  font-size: 20px;
  font-weight: 600;
  color: var(--danger-color);
}

/* 接单按钮样式 */
.accept-button {
  padding: 12px 24px;
  background-color: var(--primary-color);
  color: white;
  border: none;
  border-radius: 24px;
  font-size: 14px;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.3s ease;
  box-shadow: 0 2px 8px rgba(25, 137, 250, 0.2);
}

.accept-button:hover {
  background-color: #40a9ff;
  box-shadow: 0 4px 12px rgba(25, 137, 250, 0.3);
  transform: translateY(-1px);
}

.accept-button:active {
  transform: translateY(0);
  box-shadow: 0 2px 8px rgba(25, 137, 250, 0.2);
}

/* 加载状态样式 */
.loading-container {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 12px 24px;
  background-color: #f5f5f5;
  border-radius: 8px;
  color: var(--text-secondary);
  font-size: 14px;
}

.loading-spinner {
  width: 16px;
  height: 16px;
  border: 2px solid rgba(0, 0, 0, 0.1);
  border-radius: 50%;
  border-top-color: var(--primary-color);
  animation: spin 0.8s linear infinite;
}

@keyframes spin {
  to {
    transform: rotate(360deg);
  }
}
</style>