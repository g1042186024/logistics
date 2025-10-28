<template>
  <div class="location-tracking-container">
    <div class="header">
      <button class="back-button" @click="goBack">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M15 19L8 12L15 5" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
        </svg>
        返回列表
      </button>
      <h1 class="title">实时位置追踪</h1>
      <div class="header-right"></div>
    </div>

    <!-- 订单基本信息卡片 -->
    <div class="order-info-card">
      <div class="order-header">
        <span class="order-number">订单号: {{ orderDetail.orderNumber }}</span>
        <span class="order-status">{{ orderDetail.status }}</span>
      </div>
      <div class="order-route">
        <div class="route-icon">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M12 22C17.5228 22 22 17.5228 22 12C22 6.47715 17.5228 2 12 2C6.47715 2 2 6.47715 2 12C2 17.5228 6.47715 22 12 22Z" stroke="#1890ff" stroke-width="2"/>
            <path d="M12 16V12" stroke="#1890ff" stroke-width="2" stroke-linecap="round"/>
            <path d="M12 8H12.01" stroke="#1890ff" stroke-width="2" stroke-linecap="round"/>
          </svg>
        </div>
        <div class="route-info">
          <div class="address-line">
            <span class="address-label">出发地:</span>
            <span class="address-text">{{ orderDetail.startAddress }}</span>
          </div>
          <div class="address-line">
            <span class="address-label">目的地:</span>
            <span class="address-text">{{ orderDetail.endAddress }}</span>
          </div>
        </div>
      </div>
      <div class="order-cargo">
        <div class="cargo-info">
          <span class="info-label">货物名称:</span>
          <span class="info-value">{{ orderDetail.cargoName }}</span>
        </div>
        <div class="cargo-info">
          <span class="info-label">预计到达:</span>
          <span class="info-value">{{ orderDetail.estimatedArrival }}</span>
        </div>
      </div>
    </div>

    <!-- 实时地图区域 -->
    <div class="map-section">
      <div class="map-header">
        <h2 class="subtitle">实时位置</h2>
        <div class="map-actions">
          <button class="refresh-button" @click="refreshLocation">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M3 2V6M21 22V18M16.4393 7.56066C17.6924 8.81374 18.5 10.4379 18.5 12.2071C18.5 15.9622 15.4622 19 11.7071 19C10.6002 19 9.56799 18.7107 8.67157 18.1819L6.25 20.6025C7.45965 21.8122 8.95965 22.5 10.5 22.5C15.1944 22.5 19 18.6944 19 14C19 9.30558 15.1944 5.5 10.5 5.5C8.95965 5.5 7.45965 6.18782 6.25 7.39753L8.67157 9.8191C9.56799 9.28934 10.6002 9 11.7071 9C14.5627 9 17 11.4373 17 14.2929C17 14.5692 16.9786 14.8416 16.9364 15.1079" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>
            刷新位置
          </button>
          <button class="fullscreen-button" @click="toggleFullscreen">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M8 3V5M8 19V21M16 3V5M16 19V21M3 8H5M19 8H21M3 16H5M19 16H21" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
            </svg>
            全屏
          </button>
        </div>
      </div>
      
      <!-- 地图容器 -->
      <div class="map-container" :class="{ fullscreen: isFullscreen }">
        <img src="https://picsum.photos/id/101/1200/800" alt="地图" class="map-image" />
        
        <!-- 卡车标记 -->
        <div class="truck-marker" :style="{ top: truckPosition.top, left: truckPosition.left }">
          <svg width="32" height="32" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M19 17H5C3.89543 17 3 16.1046 3 15V9C3 7.89543 3.89543 7 5 7H19C20.1046 7 21 7.89543 21 9V15C21 16.1046 20.1046 17 19 17Z" fill="#1989fa"/>
            <path d="M7 7V3" stroke="#ffffff" stroke-width="2" stroke-linecap="round"/>
            <path d="M17 7V3" stroke="#ffffff" stroke-width="2" stroke-linecap="round"/>
            <path d="M3 11H21" stroke="#ffffff" stroke-width="2" stroke-linecap="round"/>
          </svg>
          <div class="pulse-animation"></div>
        </div>
        
        <!-- 起点标记 -->
        <div class="location-marker start-marker" style="top: 20%; left: 15%"></div>
        
        <!-- 终点标记 -->
        <div class="location-marker end-marker" style="top: 70%; left: 85%"></div>
        
        <!-- 位置信息 -->
        <div class="location-info">
          <p class="current-location">{{ orderDetail.driverLocation }}</p>
          <p class="distance-info">距离目的地约 {{ orderDetail.distanceToDestination }} km</p>
          <p class="last-updated">最后更新: {{ lastUpdatedTime }}</p>
        </div>
        
        <!-- 退出全屏按钮 -->
        <button 
          v-if="isFullscreen" 
          class="exit-fullscreen-button" 
          @click="toggleFullscreen"
          title="退出全屏"
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M5 3H7M5 21H7M17 3H19M17 21H19M3 5V7M21 5V7M3 17V19M21 17V19" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
          </svg>
        </button>
      </div>
    </div>

    <!-- 详细信息区域 -->
    <div class="details-section">
      <div class="detail-cards">
        <!-- 司机信息卡片 -->
        <div class="detail-card">
          <h3 class="card-title">司机信息</h3>
          <div class="driver-info">
            <div class="driver-avatar">
              <img src="https://picsum.photos/id/1005/60/60" alt="司机头像" class="avatar-image" />
            </div>
            <div class="driver-details">
              <div class="info-item">
                <span class="info-label">姓名:</span>
                <span class="info-value">{{ orderDetail.driverName }}</span>
              </div>
              <div class="info-item">
                <span class="info-label">联系电话:</span>
                <span class="info-value">{{ orderDetail.driverPhone }}</span>
              </div>
              <div class="info-item">
                <span class="info-label">车辆信息:</span>
                <span class="info-value">{{ orderDetail.truckInfo }}</span>
              </div>
            </div>
          </div>
          <div class="contact-buttons">
            <button class="button call-button">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M20 15.5C18.8 15.5 17.55 15.3 16.33 14.9C15.12 14.5 14.04 13.9 13.12 13.13C12.2 12.36 11.5 11.28 11.1 10.07C10.7 8.86 10.5 7.62 10.5 6.4C10.5 5.2 10.7 4 11.1 2.8L11.7 2.2C11.9 2 12.2 1.8 12.5 1.8C12.8 1.8 13.1 2 13.3 2.2L17.5 6.4C17.7 6.6 17.9 6.9 17.9 7.2C17.9 7.5 17.7 7.8 17.5 8C17.3 8.2 17 8.4 16.8 8.4C16.5 8.4 16.2 8.2 16 8L15.4 7.4C15.2 7.2 15 7.1 14.8 7.1C14.6 7.1 14.4 7.2 14.2 7.4C13.6 8 13.1 8.7 12.8 9.5C14.4 10.3 15.8 11.5 16.9 13.1C18.5 15.2 19.2 17.7 19 20.2V20.5C19 20.8 18.8 21.1 18.5 21.3C18.2 21.5 17.9 21.3 17.7 21V18.5C17.6 16.8 16.8 15.5 15.5 15.5H20Z" fill="currentColor"/>
              </svg>
              电话联系
            </button>
            <button class="button message-button">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M21 11.5C21 16.75 16.75 21 11.5 21H2.5C2.22386 21 2 20.7761 2 20.5V3.5C2 3.22386 2.22386 3 2.5 3H9.5L12 5.5L14.5 3H21.5C21.7761 3 22 3.22386 22 3.5V11.5H21Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
              </svg>
              在线交流
            </button>
          </div>
        </div>

        <!-- 订单详情卡片 -->
        <div class="detail-card">
          <h3 class="card-title">订单详情</h3>
          <div class="order-detail-items">
            <div class="info-item">
              <span class="info-label">运输天数:</span>
              <span class="info-value">{{ orderDetail.transportDays }} 天</span>
            </div>
            <div class="info-item">
              <span class="info-label">物流单号:</span>
              <span class="info-value">{{ orderDetail.trackingNumber }}</span>
            </div>
            <div class="info-item">
              <span class="info-label">货物详情:</span>
              <span class="info-value">{{ orderDetail.cargoDetail || '--' }}</span>
            </div>
            <div class="info-item">
              <span class="info-label">预计运费:</span>
              <span class="info-value">{{ orderDetail.estimatedPrice || '--' }}</span>
            </div>
          </div>
        </div>
      </div>

      <!-- 物流时间轴 -->
      <div class="timeline-section">
        <h3 class="section-title">物流时间轴</h3>
        <div class="timeline">
          <div class="timeline-item" v-for="(event, index) in orderDetail.timeline" :key="index" :class="{ current: index === 0 }">
            <div class="timeline-dot"></div>
            <div class="timeline-content">
              <h5>{{ event.status }}</h5>
              <p class="timeline-time">{{ event.time }}</p>
              <p class="timeline-location">{{ event.location }}</p>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- 底部操作栏 -->
    <div class="bottom-action-bar">
      <button class="bottom-button report-button">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M12 8V12L15 15" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
          <path d="M21 12C21 16.9706 16.9706 21 12 21C7.02944 21 3 16.9706 3 12C3 7.02944 7.02944 3 12 3C16.9706 3 21 7.02944 21 12Z" stroke="currentColor" stroke-width="2"/>
        </svg>
        问题反馈
      </button>
      <button class="bottom-button emergency-button">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M12 9V13M12 17H12.01M22 12C22 17.5228 17.5228 22 12 22C6.47715 22 2 17.5228 2 12C2 6.47715 6.47715 2 12 2C17.5228 2 22 6.47715 22 12Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
        </svg>
        紧急联系
      </button>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'

const route = useRoute()
const router = useRouter()
const orderId = ref(Number(route.params.id) || 1)

// 模拟订单详情数据
const orderDetail = ref({
  id: 1,
  orderNumber: 'WL20230415001',
  status: '运输中',
  startAddress: '上海市浦东新区张江高科技园区',
  endAddress: '北京市海淀区中关村',
  cargoName: '电子产品',
  cargoDetail: '50箱，约3吨，需要轻拿轻放',
  estimatedPrice: '2500.00元',
  estimatedArrival: '2023-04-18 18:00',
  transportDays: 3,
  trackingNumber: 'TRK20230415001',
  driverName: '张三',
  driverPhone: '13800138000',
  truckInfo: '沪A12345 (厢式货车 9.6米)',
  driverLocation: '山东省济南市历下区经十路',
  distanceToDestination: 420,
  timeline: [
    {
      status: '运输中',
      time: '2023-04-16 12:30',
      location: '山东省济南市历下区经十路'
    },
    {
      status: '已发货',
      time: '2023-04-15 10:15',
      location: '上海市浦东新区张江高科技园区'
    },
    {
      status: '开始装货',
      time: '2023-04-15 08:30',
      location: '上海市浦东新区张江高科技园区'
    },
    {
      status: '司机已接单',
      time: '2023-04-14 18:45',
      location: '上海市'
    },
    {
      status: '订单已发布',
      time: '2023-04-14 16:20',
      location: '上海市'
    }
  ]
})

// 卡车位置（随机生成模拟移动）
const truckPosition = ref({ top: '40%', left: '60%' })
const isFullscreen = ref(false)
const lastUpdatedTime = ref(new Date().toLocaleTimeString())

// 模拟位置更新
function simulateLocationUpdate() {
  // 随机小幅度调整位置
  const currentTop = parseFloat(truckPosition.value.top)
  const currentLeft = parseFloat(truckPosition.value.left)
  
  const newTop = Math.max(10, Math.min(90, currentTop + (Math.random() - 0.5) * 2))
  const newLeft = Math.max(10, Math.min(90, currentLeft + (Math.random() - 0.5) * 2))
  
  truckPosition.value = { top: `${newTop}%`, left: `${newLeft}%` }
}

// 刷新位置
function refreshLocation() {
  simulateLocationUpdate()
  lastUpdatedTime.value = new Date().toLocaleTimeString()
  
  // 显示刷新成功提示
  const toast = document.createElement('div')
  toast.className = 'refresh-toast'
  toast.textContent = '位置已刷新'
  document.body.appendChild(toast)
  
  setTimeout(() => {
    toast.remove()
  }, 2000)
}

// 切换全屏
function toggleFullscreen() {
  isFullscreen.value = !isFullscreen.value
}

// 返回上一页
function goBack() {
  router.push('/owner/tracking')
}

// 组件挂载时
onMounted(() => {
  // 模拟位置自动更新
  const updateInterval = setInterval(simulateLocationUpdate, 15000) // 每15秒更新一次
  
  // 清理函数
  return () => clearInterval(updateInterval)
})
</script>

<style scoped>
.location-tracking-container {
  height: 100%;
  display: flex;
  flex-direction: column;
  overflow-y: auto;
  padding: 16px;
  background-color: var(--bg-color);
}

/* 头部样式 */
.header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 20px;
}

.back-button {
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 8px 12px;
  background-color: transparent;
  border: 1px solid var(--border-color);
  border-radius: 8px;
  color: var(--text-color);
  cursor: pointer;
  transition: all 0.3s ease;
}

.back-button:hover {
  background-color: var(--primary-color);
  color: white;
  border-color: var(--primary-color);
}

.title {
  font-size: 20px;
  font-weight: 600;
  color: var(--text-color);
  margin: 0;
}

/* 订单信息卡片 */
.order-info-card {
  background-color: white;
  border-radius: 16px;
  padding: 20px;
  margin-bottom: 20px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.06);
}

.order-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 16px;
}

.order-number {
  font-size: 16px;
  font-weight: 600;
  color: var(--text-color);
}

.order-status {
  padding: 6px 12px;
  background-color: #e6f7ff;
  color: #1890ff;
  border-radius: 16px;
  font-size: 14px;
  font-weight: 500;
}

.order-route {
  display: flex;
  gap: 12px;
  margin-bottom: 16px;
  padding: 12px;
  background-color: #f6ffed;
  border-radius: 12px;
}

.route-icon {
  flex-shrink: 0;
  margin-top: 2px;
}

.route-info {
  flex: 1;
}

.address-line {
  display: flex;
  align-items: flex-start;
  gap: 8px;
  margin-bottom: 6px;
}

.address-line:last-child {
  margin-bottom: 0;
}

.address-label {
  font-size: 12px;
  color: var(--text-secondary);
  flex-shrink: 0;
  margin-top: 2px;
}

.address-text {
  font-size: 14px;
  color: var(--text-color);
  flex: 1;
}

.order-cargo {
  display: flex;
  gap: 24px;
}

.cargo-info {
  display: flex;
  align-items: center;
  gap: 8px;
}

.info-label {
  font-size: 12px;
  color: var(--text-secondary);
}

.info-value {
  font-size: 14px;
  color: var(--text-color);
  font-weight: 500;
}

/* 地图区域 */
.map-section {
  margin-bottom: 20px;
}

.map-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 12px;
}

.subtitle {
  font-size: 18px;
  font-weight: 600;
  color: var(--text-color);
  margin: 0;
}

.map-actions {
  display: flex;
  gap: 8px;
}

.refresh-button, .fullscreen-button {
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 8px 12px;
  background-color: white;
  border: 1px solid var(--border-color);
  border-radius: 8px;
  font-size: 14px;
  color: var(--text-color);
  cursor: pointer;
  transition: all 0.3s ease;
}

.refresh-button:hover, .fullscreen-button:hover {
  background-color: var(--primary-color);
  color: white;
  border-color: var(--primary-color);
}

/* 地图容器 */
.map-container {
  position: relative;
  width: 100%;
  height: 300px;
  border-radius: 12px;
  overflow: hidden;
  background-color: #f5f5f5;
  transition: all 0.3s ease;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.06);
}

.map-container.fullscreen {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  z-index: 1000;
  height: 100vh;
  border-radius: 0;
}

/* 退出全屏按钮 */
.exit-fullscreen-button {
  position: absolute;
  top: 20px;
  right: 20px;
  width: 40px;
  height: 40px;
  background-color: rgba(0, 0, 0, 0.7);
  color: white;
  border: none;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  z-index: 1001;
  transition: all 0.3s ease;
}

.exit-fullscreen-button:hover {
  background-color: rgba(255, 77, 79, 0.9);
  transform: scale(1.1);
}

.map-image {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

/* 卡车标记 */
.truck-marker {
  position: absolute;
  transform: translate(-50%, -50%);
  transition: all 1s ease-out;
  z-index: 2;
}

.pulse-animation {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  width: 40px;
  height: 40px;
  border-radius: 50%;
  background-color: var(--primary-color);
  opacity: 0.5;
  animation: pulse 2s infinite;
  z-index: 1;
}

@keyframes pulse {
  0% {
    transform: translate(-50%, -50%) scale(1);
    opacity: 0.5;
  }
  70% {
    transform: translate(-50%, -50%) scale(2);
    opacity: 0;
  }
  100% {
    transform: translate(-50%, -50%) scale(1);
    opacity: 0;
  }
}

/* 位置标记 */
.location-marker {
  position: absolute;
  transform: translate(-50%, -50%);
  width: 24px;
  height: 24px;
  border-radius: 50%;
  z-index: 2;
}

.start-marker {
  background-color: #1890ff;
}

.end-marker {
  background-color: #ff4d4f;
}

/* 位置信息 */
.location-info {
  position: absolute;
  bottom: 12px;
  left: 12px;
  right: 12px;
  background-color: rgba(0, 0, 0, 0.8);
  color: white;
  padding: 12px;
  border-radius: 8px;
  font-size: 13px;
}

.current-location {
  font-weight: 500;
  margin-bottom: 4px;
}

.distance-info {
  margin-bottom: 2px;
  font-size: 12px;
}

.last-updated {
  font-size: 11px;
  opacity: 0.8;
}

/* 详细信息区域 */
.details-section {
  margin-bottom: 80px;
}

.detail-cards {
  display: flex;
  flex-direction: column;
  gap: 16px;
  margin-bottom: 24px;
}

.detail-card {
  background-color: white;
  border-radius: 16px;
  padding: 20px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.06);
}

.card-title {
  font-size: 16px;
  font-weight: 600;
  color: var(--text-color);
  margin: 0 0 16px 0;
}

/* 司机信息 */
.driver-info {
  display: flex;
  gap: 16px;
  margin-bottom: 16px;
}

.driver-avatar {
  width: 60px;
  height: 60px;
  border-radius: 50%;
  overflow: hidden;
  flex-shrink: 0;
}

.avatar-image {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.driver-details {
  flex: 1;
}

.contact-buttons {
  display: flex;
  gap: 12px;
}

.button {
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  padding: 10px;
  border: none;
  border-radius: 8px;
  font-size: 14px;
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

/* 订单详情 */
.order-detail-items {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

/* 物流时间轴 */
.section-title {
  font-size: 16px;
  font-weight: 600;
  color: var(--text-color);
  margin: 0 0 16px 0;
}

.timeline {
  position: relative;
  padding-left: 24px;
}

.timeline::before {
  content: '';
  position: absolute;
  top: 0;
  bottom: 0;
  left: 8px;
  width: 2px;
  background-color: var(--border-color);
}

.timeline-item {
  position: relative;
  padding-bottom: 20px;
}

.timeline-item.current::before {
  background-color: var(--primary-color);
}

.timeline-dot {
  position: absolute;
  left: -24px;
  top: 2px;
  width: 16px;
  height: 16px;
  border-radius: 50%;
  background-color: var(--border-color);
  border: 2px solid white;
  box-shadow: 0 0 0 2px var(--border-color);
}

.timeline-item.current .timeline-dot {
  background-color: var(--primary-color);
  box-shadow: 0 0 0 2px var(--primary-color);
}

.timeline-content h5 {
  font-size: 14px;
  font-weight: 600;
  color: var(--text-color);
  margin: 0 0 4px 0;
}

.timeline-time {
  font-size: 12px;
  color: var(--text-secondary);
  margin: 0 0 2px 0;
}

.timeline-location {
  font-size: 12px;
  color: var(--text-secondary);
  margin: 0;
}

/* 底部操作栏 */
.bottom-action-bar {
  position: fixed;
  bottom: 0;
  left: 0;
  right: 0;
  display: flex;
  gap: 12px;
  padding: 16px;
  background-color: white;
  border-top: 1px solid var(--border-color);
  box-shadow: 0 -2px 8px rgba(0, 0, 0, 0.06);
}

.bottom-button {
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  padding: 12px;
  border: none;
  border-radius: 8px;
  font-size: 14px;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.3s ease;
}

.report-button {
  background-color: #fff7e6;
  color: #fa8c16;
}

.report-button:hover {
  background-color: #fff1d6;
}

.emergency-button {
  background-color: #fff1f0;
  color: #ff4d4f;
}

.emergency-button:hover {
  background-color: #ffe7e6;
}

/* 刷新提示 */
.refresh-toast {
  position: fixed;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  padding: 12px 20px;
  background-color: rgba(0, 0, 0, 0.8);
  color: white;
  border-radius: 8px;
  font-size: 14px;
  z-index: 2000;
  animation: fadeInOut 2s ease;
}

@keyframes fadeInOut {
  0% {
    opacity: 0;
    transform: translate(-50%, -50%) scale(0.9);
  }
  20% {
    opacity: 1;
    transform: translate(-50%, -50%) scale(1);
  }
  80% {
    opacity: 1;
    transform: translate(-50%, -50%) scale(1);
  }
  100% {
    opacity: 0;
    transform: translate(-50%, -50%) scale(0.9);
  }
}
</style>