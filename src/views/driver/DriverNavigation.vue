<template>
  <div class="navigation-container">
    <!-- 导航头部 -->
    <div class="navigation-header">
      <h1 class="navigation-title">开始导航</h1>
      <button class="back-button" @click="goBack">返回</button>
    </div>

    <!-- 订单信息卡片 -->
    <div class="order-info-card">
      <div class="order-header">
        <span class="order-number">订单编号：{{ currentOrder?.orderNumber }}</span>
        <span class="order-status">运输中</span>
      </div>
      <div class="order-route">
        <div class="route-point">
          <div class="point-marker start">起点</div>
          <div class="point-address">{{ currentOrder?.startAddress }}</div>
        </div>
        <div class="route-line"></div>
        <div class="route-point">
          <div class="point-marker end">终点</div>
          <div class="point-address">{{ currentOrder?.endAddress }}</div>
        </div>
      </div>
      <div class="cargo-info">
        <div class="cargo-item">
          <span class="label">货物名称：</span>
          <span class="value">{{ currentOrder?.cargoName }}</span>
        </div>
        <div class="cargo-item">
          <span class="label">货物详情：</span>
          <span class="value">{{ currentOrder?.cargoDetail }}</span>
        </div>
      </div>
    </div>

    <!-- 地图区域 -->
    <div class="map-section">
      <div class="map-container">
        <div class="map-placeholder">
          <div class="map-loading">地图加载中...</div>
        </div>
        <div class="map-controls">
          <button class="map-button" @click="zoomIn">+</button>
          <button class="map-button" @click="zoomOut">-</button>
          <button class="map-button" @click="refreshMap">刷新</button>
        </div>
      </div>
    </div>

    <!-- 导航信息 -->
    <div class="navigation-info">
      <div class="info-item">
        <span class="info-label">总距离</span>
        <span class="info-value">{{ totalDistance }} 公里</span>
      </div>
      <div class="info-item">
        <span class="info-label">预计时间</span>
        <span class="info-value">{{ estimatedTime }}</span>
      </div>
      <div class="info-item">
        <span class="info-label">预计到达</span>
        <span class="info-value">{{ estimatedArrival }}</span>
      </div>
      <div class="info-item">
        <span class="info-label">剩余距离</span>
        <span class="info-value">{{ remainingDistance }} 公里</span>
      </div>
    </div>

    <!-- 路况信息 -->
    <div class="traffic-info" v-if="trafficAlert">
      <div class="traffic-icon">⚠️</div>
      <div class="traffic-message">{{ trafficAlert }}</div>
    </div>

    <!-- 操作按钮 -->
    <div class="navigation-actions">
      <button class="action-button primary" @click="startNavigation">开始导航</button>
      <button class="action-button" @click="pauseNavigation" v-if="isNavigating">暂停导航</button>
      <button class="action-button" @click="resumeNavigation" v-else-if="isPaused">继续导航</button>
      <button class="action-button" @click="endNavigation">结束导航</button>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRouter, useRoute } from 'vue-router'

const router = useRouter()
const route = useRoute()

// 当前订单信息
const currentOrder = ref(null)

// 导航状态
const isNavigating = ref(false)
const isPaused = ref(false)

// 导航信息
const totalDistance = ref('120')
const estimatedTime = ref('3小时20分钟')
const estimatedArrival = ref('2023-04-16 16:30')
const remainingDistance = ref('85')

// 路况信息
const trafficAlert = ref('前方5公里处有道路施工，请减速慢行')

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
    generateEstimatedTime()
  }
})

// 生成预计时间（模拟）
function generateEstimatedTime() {
  const hours = Math.floor(Math.random() * 3) + 2
  const minutes = Math.floor(Math.random() * 60)
  estimatedTime.value = `${hours}小时${minutes}分钟`
  
  const now = new Date()
  now.setHours(now.getHours() + hours)
  now.setMinutes(now.getMinutes() + minutes)
  
  const year = now.getFullYear()
  const month = String(now.getMonth() + 1).padStart(2, '0')
  const day = String(now.getDate()).padStart(2, '0')
  const hour = String(now.getHours()).padStart(2, '0')
  const minute = String(now.getMinutes()).padStart(2, '0')
  
  estimatedArrival.value = `${year}-${month}-${day} ${hour}:${minute}`
}

// 开始导航
function startNavigation() {
  isNavigating.value = true
  isPaused.value = false
  // 实际应用中，这里可以调用地图导航API
}

// 暂停导航
function pauseNavigation() {
  isNavigating.value = false
  isPaused.value = true
}

// 继续导航
function resumeNavigation() {
  isNavigating.value = true
  isPaused.value = false
}

// 结束导航
function endNavigation() {
  isNavigating.value = false
  isPaused.value = false
  goBack()
}

// 地图控制
function zoomIn() {
  alert('地图已放大')
}

function zoomOut() {
  alert('地图已缩小')
}

function refreshMap() {
  alert('地图已刷新')
}

// 返回上一页
function goBack() {
  router.back()
}
</script>

<style scoped>
.navigation-container {
  height: 100%;
  display: flex;
  flex-direction: column;
  background-color: #f5f5f5;
  padding: 16px;
  overflow-y: auto;
  -webkit-overflow-scrolling: touch;
}

/* 导航头部 */
.navigation-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20px;
}

.navigation-title {
  font-size: 24px;
  font-weight: 600;
  color: #333;
  margin: 0;
}

.back-button {
  padding: 8px 16px;
  background-color: #fff;
  border: 1px solid #ddd;
  border-radius: 6px;
  cursor: pointer;
  font-size: 14px;
}

.back-button:hover {
  background-color: #f0f0f0;
}

/* 订单信息卡片 */
.order-info-card {
  background-color: #fff;
  border-radius: 12px;
  padding: 20px;
  margin-bottom: 20px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);
}

.order-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 16px;
}

.order-number {
  font-size: 14px;
  color: #666;
}

.order-status {
  padding: 4px 12px;
  background-color: #e6f7ff;
  color: #1890ff;
  border-radius: 12px;
  font-size: 12px;
  font-weight: 500;
}

/* 路线信息 */
.order-route {
  display: flex;
  align-items: center;
  margin-bottom: 16px;
  position: relative;
}

.route-line {
  position: absolute;
  top: 50%;
  left: 0;
  right: 0;
  height: 2px;
  background-color: #1890ff;
  z-index: 1;
}

.route-point {
  flex: 1;
  position: relative;
  z-index: 2;
}

.point-marker {
  width: 32px;
  height: 32px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 50%;
  color: #fff;
  font-size: 12px;
  font-weight: 500;
  margin-bottom: 8px;
}

.point-marker.start {
  background-color: #52c41a;
}

.point-marker.end {
  background-color: #ff4d4f;
}

.point-address {
  font-size: 14px;
  color: #333;
  line-height: 1.5;
}

/* 货物信息 */
.cargo-info {
  border-top: 1px solid #f0f0f0;
  padding-top: 16px;
}

.cargo-item {
  display: flex;
  margin-bottom: 8px;
  font-size: 14px;
}

.cargo-item:last-child {
  margin-bottom: 0;
}

.cargo-item .label {
  color: #666;
  min-width: 80px;
}

.cargo-item .value {
  color: #333;
  flex: 1;
}

/* 地图区域 */
.map-section {
  margin-bottom: 20px;
}

.map-container {
  position: relative;
  width: 100%;
  height: 300px;
  background-color: #f0f0f0;
  border-radius: 12px;
  overflow: hidden;
}

.map-placeholder {
  width: 100%;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: #f0f0f0;
}

.map-loading {
  color: #666;
  font-size: 14px;
}

.map-controls {
  position: absolute;
  bottom: 16px;
  right: 16px;
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.map-button {
  width: 36px;
  height: 36px;
  border-radius: 50%;
  border: none;
  background-color: #fff;
  color: #333;
  font-size: 16px;
  font-weight: bold;
  cursor: pointer;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
}

.map-button:hover {
  background-color: #f0f0f0;
}

/* 导航信息 */
.navigation-info {
  background-color: #fff;
  border-radius: 12px;
  padding: 16px;
  margin-bottom: 20px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 16px;
}

.info-item {
  text-align: center;
}

.info-label {
  display: block;
  font-size: 12px;
  color: #666;
  margin-bottom: 4px;
}

.info-value {
  display: block;
  font-size: 16px;
  font-weight: 500;
  color: #333;
}

/* 路况信息 */
.traffic-info {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 12px 16px;
  background-color: #fff9e6;
  border: 1px solid #ffe7ba;
  border-radius: 8px;
  margin-bottom: 20px;
}

.traffic-icon {
  font-size: 20px;
}

.traffic-message {
  font-size: 14px;
  color: #fa8c16;
  flex: 1;
}

/* 操作按钮 */
.navigation-actions {
  display: flex;
  gap: 12px;
}

.action-button {
  flex: 1;
  padding: 12px 24px;
  border: none;
  border-radius: 8px;
  font-size: 16px;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.3s ease;
  outline: none;
  -webkit-tap-highlight-color: transparent;
}

.action-button:active {
  transform: scale(0.97);
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
}

.action-button.primary {
  background-color: #1890ff;
  color: #fff;
}

.action-button.primary:hover {
  background-color: #40a9ff;
}

.action-button:not(.primary) {
  background-color: #fff;
  color: #333;
  border: 1px solid #ddd;
}

.action-button:not(.primary):hover {
  background-color: #f0f0f0;
}
</style>