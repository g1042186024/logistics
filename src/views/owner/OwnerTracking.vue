<template>
  <div class="tracking-container">
    <div class="header">
      <h1 class="title">物流跟踪</h1>
    </div>

    <!-- 物流列表 -->
    <div class="order-list">
      <h3 class="subtitle">进行中的订单</h3>
      <div 
        class="order-item" 
        v-for="order in activeOrders" 
        :key="order.id" 
        @click="navigateToTrackingDetail(order.id)"
      >
        <div class="order-info">
          <div class="order-header">
            <span class="order-number">订单号: {{ order.orderNumber }}</span>
            <span class="order-status">{{ order.status }}</span>
          </div>
          <div class="order-route">
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M12 22C17.5228 22 22 17.5228 22 12C22 6.47715 17.5228 2 12 2C6.47715 2 2 6.47715 2 12C2 17.5228 6.47715 22 12 22Z" stroke="#1890ff" stroke-width="2"/>
              <path d="M12 16V12" stroke="#1890ff" stroke-width="2" stroke-linecap="round"/>
              <path d="M12 8H12.01" stroke="#1890ff" stroke-width="2" stroke-linecap="round"/>
            </svg>
            <span>{{ order.startAddress }}</span>
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M21 10C21 14.9706 16.9706 19 12 19C7.02944 19 3 14.9706 3 10C3 5.02944 7.02944 1 12 1C16.9706 1 21 5.02944 21 10Z" stroke="#ff4d4f" stroke-width="2"/>
              <path d="M12 13C13.6569 13 15 11.6569 15 10C15 8.34315 13.6569 7 12 7C10.3431 7 9 8.34315 9 10C9 11.6569 10.3431 13 12 13Z" fill="#ff4d4f"/>
            </svg>
            <span>{{ order.endAddress }}</span>
          </div>
          <div class="order-cargo">
            <span>货物: {{ order.cargoName }}</span>
            <span>预计到达: {{ order.estimatedArrival }}</span>
          </div>
        </div>
        <div class="arrow-icon">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M9 18L15 12L9 6" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
          </svg>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'

// 路由
const router = useRouter()

// 活跃订单列表（模拟数据）
const activeOrders = ref([
  {
    id: 1,
    orderNumber: 'WL20230415001',
    status: '运输中',
    startAddress: '上海市浦东新区',
    endAddress: '北京市海淀区',
    cargoName: '电子产品',
    estimatedArrival: '2023-04-18 18:00'
  },
  {
    id: 2,
    orderNumber: 'WL20230414002',
    status: '待取货',
    startAddress: '广州市天河区',
    endAddress: '深圳市南山区',
    cargoName: '服装',
    estimatedArrival: '2023-04-16 12:00'
  }
])

// 跳转到订单详情页
function navigateToTrackingDetail(orderId) {
  router.push(`/owner/tracking/${orderId}`)
}
</script>

<style scoped>
.tracking-container {
  height: 100%;
  display: flex;
  flex-direction: column;
  overflow-y: auto;
  padding: 16px;
}

.header {
  margin-bottom: 20px;
}

/* 订单列表 */
.order-list {
  margin-bottom: 20px;
}

.order-item {
  background-color: var(--white);
  border-radius: 12px;
  margin-bottom: 12px;
  cursor: pointer;
  transition: all 0.3s ease;
  border: 2px solid transparent;
  overflow: hidden;
}

.order-item:hover {
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08);
}

.order-item.active {
  border-color: var(--primary-color);
  box-shadow: 0 4px 12px rgba(25, 137, 250, 0.2);
}

.order-info {
  padding: 16px;
}

.order-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 8px;
}

.order-number {
  font-size: 14px;
  color: var(--text-color);
  font-weight: 500;
}

.order-status {
  font-size: 12px;
  padding: 4px 8px;
  border-radius: 12px;
  background-color: #e6f7ff;
  color: #1890ff;
}

.order-route {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 8px;
  font-size: 14px;
  color: var(--text-color);
}

.order-cargo {
  display: flex;
  justify-content: space-between;
  font-size: 12px;
  color: var(--text-secondary);
}

/* 展开的内容区域 */
.expanded-content {
  background-color: #fafafa;
  padding: 16px;
  border-top: 1px solid var(--border-color);
}

/* 地图区域 */
.map-container {
  margin-bottom: 16px;
}

.map-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 8px;
}

.refresh-button {
  display: flex;
  align-items: center;
  gap: 4px;
  padding: 4px 8px;
  background-color: #f0f7ff;
  color: var(--primary-color);
  border: none;
  border-radius: 4px;
  font-size: 11px;
  cursor: pointer;
  transition: all 0.3s ease;
}

.refresh-button:hover {
  background-color: #e6f7ff;
}

.map {
  position: relative;
  width: 100%;
  height: 150px;
  border-radius: 6px;
  overflow: hidden;
  background-color: #f5f5f5;
}

.map-image {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.truck-marker {
  position: absolute;
  transform: translate(-50%, -50%);
  animation: pulse 2s infinite;
}

@keyframes pulse {
  0% {
    transform: translate(-50%, -50%) scale(1);
    opacity: 1;
  }
  50% {
    transform: translate(-50%, -50%) scale(1.2);
    opacity: 0.8;
  }
  100% {
    transform: translate(-50%, -50%) scale(1);
    opacity: 1;
  }
}

.location-info {
  position: absolute;
  bottom: 6px;
  left: 6px;
  right: 6px;
  background-color: rgba(0, 0, 0, 0.7);
  color: white;
  padding: 6px 8px;
  border-radius: 4px;
  font-size: 11px;
}

.location-info p {
  margin: 0;
  line-height: 1.3;
}

/* 物流信息 */
.logistics-info {
  margin-bottom: 16px;
}

.info-item {
  display: flex;
  justify-content: space-between;
  padding: 8px 0;
  border-bottom: 1px solid var(--border-color);
}

.info-label {
  font-size: 12px;
  color: var(--text-secondary);
}

.info-value {
  font-size: 12px;
  color: var(--text-color);
  font-weight: 500;
}

.action-buttons {
  display: flex;
  gap: 8px;
  margin-top: 12px;
}

.button {
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  padding: 8px;
  border: none;
  border-radius: 6px;
  font-size: 12px;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.3s ease;
}

.call-button {
  background-color: var(--secondary-color);
  color: white;
}

.call-button:hover {
  background-color: #06ad56;
}

.message-button {
  background-color: var(--primary-color);
  color: white;
}

.message-button:hover {
  background-color: #0078d7;
}

/* 时间轴 */
.timeline {
  position: relative;
  padding-left: 16px;
}

.timeline::before {
  content: '';
  position: absolute;
  top: 0;
  bottom: 0;
  left: 6px;
  width: 2px;
  background-color: var(--border-color);
}

.timeline-item {
  position: relative;
  padding-bottom: 12px;
}

.timeline-dot {
  position: absolute;
  left: -16px;
  width: 12px;
  height: 12px;
  border-radius: 50%;
  background-color: var(--white);
  border: 2px solid var(--primary-color);
  transition: all 0.3s ease;
}

.timeline-item.current .timeline-dot {
  background-color: var(--primary-color);
  box-shadow: 0 0 0 3px rgba(25, 137, 250, 0.2);
}

.timeline-content h5 {
  font-size: 12px;
  font-weight: 600;
  color: var(--text-color);
  margin-bottom: 2px;
}

.timeline-content p {
  font-size: 10px;
  color: var(--text-secondary);
  margin: 1px 0;
}
</style>