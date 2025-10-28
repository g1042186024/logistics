<template>
  <div class="route-plan-container">
    <div class="header">
      <h1 class="title">路线规划</h1>
      <div class="header-actions">
        <button class="action-button" @click="refreshMap">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M16.4393 7.56066C17.6924 8.81374 18.5 10.4379 18.5 12.2071C18.5 15.9622 15.4622 19 11.7071 19C10.6002 19 9.56799 18.7107 8.67157 18.1819L6.25 20.6025C7.45965 21.8122 8.95965 22.5 10.5 22.5C15.1944 22.5 19 18.6944 19 14C19 9.30558 15.1944 5.5 10.5 5.5C8.95965 5.5 7.45965 6.18782 6.25 7.39753L8.67157 9.8191C9.56799 9.28934 10.6002 9 11.7071 9C14.5627 9 17 11.4373 17 14.2929C17 14.5692 16.9786 14.8416 16.9364 15.1079" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
          </svg>
          刷新
        </button>
        <button class="action-button" @click="reportIssue">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M12 9V11M12 15H12.01M22 12C22 17.5228 17.5228 22 12 22C6.47715 22 2 17.5228 2 12C2 6.47715 6.47715 2 12 2C17.5228 2 22 6.47715 22 12Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
          </svg>
          上报
        </button>
      </div>
    </div>

    <!-- 当前订单信息 -->
    <div class="current-order" v-if="currentOrder">
      <div class="order-header">
        <span class="order-number">订单号: {{ currentOrder.orderNumber }}</span>
        <span class="order-status">{{ currentOrder.status }}</span>
      </div>
      <div class="order-route">
        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M12 22C17.5228 22 22 17.5228 22 12C22 6.47715 17.5228 2 12 2C6.47715 2 2 6.47715 2 12C2 17.5228 6.47715 22 12 22Z" stroke="#1890ff" stroke-width="2"/>
          <path d="M12 16V12" stroke="#1890ff" stroke-width="2" stroke-linecap="round"/>
          <path d="M12 8H12.01" stroke="#1890ff" stroke-width="2" stroke-linecap="round"/>
        </svg>
        <span>{{ currentOrder.startAddress }}</span>
        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M21 10C21 14.9706 16.9706 19 12 19C7.02944 19 3 14.9706 3 10C3 5.02944 7.02944 1 12 1C16.9706 1 21 5.02944 21 10Z" stroke="#ff4d4f" stroke-width="2"/>
          <path d="M12 13C13.6569 13 15 11.6569 15 10C15 8.34315 13.6569 7 12 7C10.3431 7 9 8.34315 9 10C9 11.6569 10.3431 13 12 13Z" fill="#ff4d4f"/>
        </svg>
        <span>{{ currentOrder.endAddress }}</span>
      </div>
    </div>

    <!-- 地图区域 -->
    <div class="map-container">
      <div class="map">
        <!-- 模拟地图 -->
        <img src="https://picsum.photos/id/101/800/400" alt="地图" class="map-image" />
        
        <!-- 路线 -->
        <div class="route-line"></div>
        
        <!-- 起点标记 -->
        <div class="location-marker start-marker" :style="{ top: '30%', left: '20%' }">
          <svg width="32" height="32" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M12 22C17.5228 22 22 17.5228 22 12C22 6.47715 17.5228 2 12 2C6.47715 2 2 6.47715 2 12C2 17.5228 6.47715 22 12 22Z" fill="#1890ff"/>
            <path d="M12 16V12" stroke="#ffffff" stroke-width="2" stroke-linecap="round"/>
            <path d="M12 8H12.01" stroke="#ffffff" stroke-width="2" stroke-linecap="round"/>
          </svg>
        </div>
        
        <!-- 途径点标记 -->
        <div class="location-marker waypoint-marker" :style="{ top: '50%', left: '50%' }">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M12 22C17.5228 22 22 17.5228 22 12C22 6.47715 17.5228 2 12 2C6.47715 2 2 6.47715 2 12C2 17.5228 6.47715 22 12 22Z" fill="#faad14"/>
            <path d="M12 8V12L15 15" stroke="#ffffff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
          </svg>
        </div>
        
        <!-- 终点标记 -->
        <div class="location-marker end-marker" :style="{ top: '60%', left: '80%' }">
          <svg width="32" height="32" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M21 10C21 14.9706 16.9706 19 12 19C7.02944 19 3 14.9706 3 10C3 5.02944 7.02944 1 12 1C16.9706 1 21 5.02944 21 10Z" fill="#ff4d4f"/>
            <path d="M12 13C13.6569 13 15 11.6569 15 10C15 8.34315 13.6569 7 12 7C10.3431 7 9 8.34315 9 10C9 11.6569 10.3431 13 12 13Z" fill="#ffffff"/>
          </svg>
        </div>
        
        <!-- 车辆标记 -->
        <div class="truck-marker" :style="{ top: '40%', left: '35%' }">
          <svg width="36" height="36" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M19 17H5C3.89543 17 3 16.1046 3 15V9C3 7.89543 3.89543 7 5 7H19C20.1046 7 21 7.89543 21 9V15C21 16.1046 20.1046 17 19 17Z" fill="#1989fa"/>
            <path d="M7 7V3" stroke="#ffffff" stroke-width="2" stroke-linecap="round"/>
            <path d="M17 7V3" stroke="#ffffff" stroke-width="2" stroke-linecap="round"/>
            <path d="M3 11H21" stroke="#ffffff" stroke-width="2" stroke-linecap="round"/>
          </svg>
        </div>
        
        <!-- 位置信息 -->
        <div class="location-info">
          <p>{{ currentLocation }}</p>
          <p>距离下一站约 {{ distanceToNextStop }} km</p>
        </div>
      </div>
    </div>

    <!-- 路况信息 -->
    <div class="traffic-info">
      <h3 class="subtitle">路况信息</h3>
      <div class="traffic-items">
        <div class="traffic-item smooth">
          <div class="traffic-icon"></div>
          <span>畅通</span>
        </div>
        <div class="traffic-item slow">
          <div class="traffic-icon"></div>
          <span>缓行</span>
        </div>
        <div class="traffic-item congested">
          <div class="traffic-icon"></div>
          <span>拥堵</span>
        </div>
        <div class="traffic-item construction">
          <div class="traffic-icon"></div>
          <span>施工</span>
        </div>
      </div>
      <div class="traffic-alert" v-if="trafficAlert">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M12 9V11M12 15H12.01M22 12C22 17.5228 17.5228 22 12 22C6.47715 22 2 17.5228 2 12C2 6.47715 6.47715 2 12 2C17.5228 2 22 6.47715 22 12Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
        </svg>
        <span>{{ trafficAlert }}</span>
      </div>
    </div>

    <!-- 路线详情 -->
    <div class="route-details">
      <h3 class="subtitle">路线详情</h3>
      <div class="detail-items">
        <div class="detail-item">
          <span class="detail-label">总距离:</span>
          <span class="detail-value">{{ totalDistance }} km</span>
        </div>
        <div class="detail-item">
          <span class="detail-label">预计时长:</span>
          <span class="detail-value">{{ estimatedTime }}</span>
        </div>
        <div class="detail-item">
          <span class="detail-label">预计到达:</span>
          <span class="detail-value">{{ estimatedArrival }}</span>
        </div>
        <div class="detail-item">
          <span class="detail-label">剩余距离:</span>
          <span class="detail-value">{{ remainingDistance }} km</span>
        </div>
      </div>
    </div>

    <!-- 装卸货点列表 -->
    <div class="stop-list">
      <h3 class="subtitle">装卸货点</h3>
      <div class="stop-item active">
        <div class="stop-header">
          <div class="stop-number">01</div>
          <div class="stop-info">
            <h4 class="stop-name">装货点</h4>
            <p class="stop-address">{{ currentOrder?.startAddress }}</p>
          </div>
          <div class="stop-status">已完成</div>
        </div>
        <div class="stop-actions">
          <button class="stop-action-button" @click="viewDetails">查看详情</button>
        </div>
      </div>
      <div class="stop-item">
        <div class="stop-header">
          <div class="stop-number">02</div>
          <div class="stop-info">
            <h4 class="stop-name">卸货点</h4>
            <p class="stop-address">{{ currentOrder?.endAddress }}</p>
          </div>
          <div class="stop-status">未开始</div>
        </div>
        <div class="stop-actions">
          <button class="stop-action-button primary" @click="startNavigation">开始导航</button>
          <button class="stop-action-button" @click="checkIn">到达签到</button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'

const route = useRoute()
const router = useRouter()

// 当前订单信息
const currentOrder = ref(null)

// 从URL参数中获取订单信息
onMounted(() => {
  const orderParams = route.query
  if (orderParams.orderId) {
    currentOrder.value = {
      id: orderParams.orderId,
      orderNumber: orderParams.orderNumber,
      status: '运输中',
      startAddress: orderParams.startAddress,
      endAddress: orderParams.endAddress,
      cargoName: orderParams.cargoName,
      cargoDetail: orderParams.cargoDetail
    }
  } else {
    // 如果没有从URL参数中获取到订单信息，使用默认模拟数据
    currentOrder.value = {
      id: 1,
      orderNumber: 'WL20230416001',
      status: '运输中',
      startAddress: '上海市浦东新区张江高科技园区',
      endAddress: '南京市鼓楼区新街口',
      cargoName: '电子产品',
      cargoDetail: '50箱，约3吨，需要轻拿轻放'
    }
  }
})

// 位置信息
const currentLocation = ref('上海市浦东新区张江高科技园区附近')
const distanceToNextStop = ref('85')

// 路况信息
const trafficAlert = ref('前方5公里处有道路施工，请减速慢行')

// 路线详情
const totalDistance = ref('120')
const estimatedTime = ref('3小时20分钟')
const estimatedArrival = ref('2023-04-16 16:30')
const remainingDistance = ref('85')

// 刷新地图
function refreshMap() {
  // 实际应用中应该刷新地图数据
  alert('地图已刷新')
}

// 上报异常
function reportIssue() {
  // 实际应用中应该弹出上报异常的表单
  alert('请描述异常情况')
}

// 查看详情
function viewDetails() {
  // 实际应用中应该显示详细信息
  alert('查看装卸货点详情')
}

// 开始导航
function startNavigation() {
  if (currentOrder.value) {
    // 导航到专门的导航页面
    router.push({
      path: '/driver/navigation',
      query: {
        orderId: currentOrder.value.id,
        orderNumber: currentOrder.value.orderNumber,
        startAddress: currentOrder.value.startAddress,
        endAddress: currentOrder.value.endAddress,
        cargoName: currentOrder.value.cargoName,
        cargoDetail: currentOrder.value.cargoDetail
      }
    });
  }
}

// 到达签到
function checkIn() {
  // 实际应用中应该进行签到操作
  alert('签到成功！请进行货物核验')
}
</script>

<style scoped>
.route-plan-container {
  height: 100%;
  display: flex;
  flex-direction: column;
  overflow-y: auto;
  padding: 16px;
}

.header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20px;
}

.header-actions {
  display: flex;
  gap: 8px;
}

.action-button {
  display: flex;
  align-items: center;
  gap: 4px;
  padding: 8px 12px;
  background-color: #f5f5f5;
  border: none;
  border-radius: 8px;
  font-size: 12px;
  color: var(--text-secondary);
  cursor: pointer;
  transition: all 0.3s ease;
}

.action-button:hover {
  background-color: #e8e8e8;
}

/* 当前订单信息 */
.current-order {
  background-color: var(--white);
  border-radius: 12px;
  padding: 16px;
  margin-bottom: 20px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);
}

.order-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 8px;
}

.order-number {
  font-size: 14px;
  font-weight: 500;
  color: var(--text-color);
}

.order-status {
  padding: 4px 8px;
  background-color: #e6f7ff;
  color: #1890ff;
  border-radius: 12px;
  font-size: 12px;
}

.order-route {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 14px;
  color: var(--text-color);
}

/* 地图区域 */
.map-container {
  margin-bottom: 20px;
}

.map {
  position: relative;
  width: 100%;
  height: 300px;
  border-radius: 12px;
  overflow: hidden;
  background-color: #f5f5f5;
}

.map-image {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.route-line {
  position: absolute;
  top: 30%;
  left: 20%;
  width: 60%;
  height: 30%;
  background: linear-gradient(90deg, #1890ff, #52c41a);
  opacity: 0.3;
  clip-path: path('M0,50 Q30,0 60,50 T120,50');
  z-index: 1;
}

.location-marker {
  position: absolute;
  transform: translate(-50%, -50%);
  z-index: 2;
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

.truck-marker {
  position: absolute;
  transform: translate(-50%, -50%);
  z-index: 3;
  animation: bounce 1s infinite;
}

@keyframes bounce {
  0%, 100% {
    transform: translate(-50%, -50%) translateY(0);
  }
  50% {
    transform: translate(-50%, -50%) translateY(-5px);
  }
}

.location-info {
  position: absolute;
  bottom: 8px;
  left: 8px;
  right: 8px;
  background-color: rgba(0, 0, 0, 0.7);
  color: white;
  padding: 8px 12px;
  border-radius: 6px;
  font-size: 12px;
  z-index: 2;
}

.location-info p {
  margin: 0;
  line-height: 1.4;
}

/* 路况信息 */
.traffic-info {
  background-color: var(--white);
  border-radius: 12px;
  padding: 16px;
  margin-bottom: 20px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);
}

.traffic-items {
  display: flex;
  gap: 12px;
  margin-bottom: 12px;
}

.traffic-item {
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 12px;
  color: var(--text-secondary);
}

.traffic-icon {
  width: 8px;
  height: 8px;
  border-radius: 50%;
}

.traffic-item.smooth .traffic-icon {
  background-color: #52c41a;
}

.traffic-item.slow .traffic-icon {
  background-color: #faad14;
}

.traffic-item.congested .traffic-icon {
  background-color: #ff4d4f;
}

.traffic-item.construction .traffic-icon {
  background-color: #722ed1;
}

.traffic-alert {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 8px 12px;
  background-color: #fff7e6;
  border-radius: 8px;
  font-size: 12px;
  color: #d48806;
}

/* 路线详情 */
.route-details {
  background-color: var(--white);
  border-radius: 12px;
  padding: 16px;
  margin-bottom: 20px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);
}

.detail-items {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 12px;
}

.detail-item {
  display: flex;
  justify-content: space-between;
  padding: 8px 0;
  border-bottom: 1px solid var(--border-color);
}

.detail-item:last-child {
  border-bottom: none;
}

.detail-label {
  font-size: 14px;
  color: var(--text-secondary);
}

.detail-value {
  font-size: 14px;
  color: var(--text-color);
  font-weight: 500;
}

/* 装卸货点列表 */
.stop-list {
  background-color: var(--white);
  border-radius: 12px;
  padding: 16px;
  margin-bottom: 100px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);
}

.stop-item {
  padding: 16px 0;
  border-bottom: 1px solid var(--border-color);
}

.stop-item:last-child {
  border-bottom: none;
}

.stop-item.active {
  background-color: #f0f7ff;
  border-radius: 8px;
  padding: 16px;
}

.stop-header {
  display: flex;
  align-items: center;
  margin-bottom: 12px;
}

.stop-number {
  width: 32px;
  height: 32px;
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: var(--primary-color);
  color: white;
  border-radius: 50%;
  font-size: 12px;
  font-weight: 600;
  margin-right: 12px;
}

.stop-info {
  flex: 1;
}

.stop-name {
  font-size: 14px;
  font-weight: 600;
  color: var(--text-color);
  margin-bottom: 4px;
}

.stop-address {
  font-size: 12px;
  color: var(--text-secondary);
}

.stop-status {
  padding: 4px 8px;
  background-color: #f6ffed;
  color: #52c41a;
  border-radius: 12px;
  font-size: 12px;
}

.stop-actions {
  display: flex;
  gap: 8px;
}

.stop-action-button {
  padding: 6px 12px;
  background-color: #f5f5f5;
  border: none;
  border-radius: 6px;
  font-size: 12px;
  color: var(--text-secondary);
  cursor: pointer;
  transition: all 0.3s ease;
}

.stop-action-button:hover {
  background-color: #e8e8e8;
}

.stop-action-button.primary {
  background-color: var(--primary-color);
  color: white;
}

.stop-action-button.primary:hover {
  background-color: #0078d7;
}
</style>