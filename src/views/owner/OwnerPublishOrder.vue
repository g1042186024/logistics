<template>
  <div class="publish-order-container">
    <!-- 轮播图 -->
    <div class="carousel">
      <div class="carousel-slide active">
        <img src="https://picsum.photos/id/26/800/300" alt="优惠活动" />
        <div class="carousel-caption">
          <h3>新用户首单立减50元</h3>
          <p>限时优惠，立即下单</p>
        </div>
      </div>
      <div class="carousel-slide">
        <img src="https://picsum.photos/id/28/800/300" alt="优惠活动" />
        <div class="carousel-caption">
          <h3>长途运输8折优惠</h3>
          <p>路程超过500公里即可享受</p>
        </div>
      </div>
      <div class="carousel-slide">
        <img src="https://picsum.photos/id/29/800/300" alt="优惠活动" />
        <div class="carousel-caption">
          <h3>企业客户专享折扣</h3>
          <p>认证企业客户享更多优惠</p>
        </div>
      </div>
      <div class="carousel-indicators">
        <span class="indicator active" @click="goToSlide(0)"></span>
        <span class="indicator" @click="goToSlide(1)"></span>
        <span class="indicator" @click="goToSlide(2)"></span>
      </div>
    </div>

    <!-- 公告栏 -->
    <div class="announcement">
      <svg class="announcement-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M10.25 4.25H13.75V6.75H10.25V4.25Z" fill="currentColor"/>
        <path d="M10.25 10.25H13.75V16.75H10.25V10.25Z" fill="currentColor"/>
        <path d="M12 22C17.5228 22 22 17.5228 22 12C22 6.47715 17.5228 2 12 2C6.47715 2 2 6.47715 2 12C2 17.5228 6.47715 22 12 22Z" stroke="currentColor" stroke-width="2"/>
      </svg>
      <marquee behavior="scroll" direction="left">
        <span>路政通知：近期部分路段施工，请提前规划路线 | 系统升级通知：今晚22:00-次日2:00系统维护</span>
      </marquee>
    </div>

    <!-- 表单区域 -->
    <div class="form-container">
      <!-- 起讫点选择 -->
      <div class="card">
        <h3 class="subtitle">起讫点</h3>
        <div class="address-selector">
          <div class="address-item" @click="selectAddress('start')">
            <div class="address-icon start-icon">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M12 22C17.5228 22 22 17.5228 22 12C22 6.47715 17.5228 2 12 2C6.47715 2 2 6.47715 2 12C2 17.5228 6.47715 22 12 22Z" stroke="currentColor" stroke-width="2"/>
                <path d="M12 16V12" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
                <path d="M12 8H12.01" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
              </svg>
            </div>
            <div class="address-info">
              <p class="address-label">出发地</p>
              <p class="address-text">{{ startAddress || '点击选择出发地' }}</p>
            </div>
            <div class="address-arrow">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M9 18L15 12L9 6" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
              </svg>
            </div>
          </div>
          
          <div class="address-divider">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M12 5V19M5 12H19" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>
          </div>
          
          <!-- 中途点列表 -->
          <div v-for="(waypoint, index) in waypoints" :key="waypoint.id" class="waypoint-container">
            <div class="address-divider">
              <div class="waypoint-icon">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <circle cx="12" cy="12" r="10" stroke="currentColor" stroke-width="2"/>
                  <circle cx="12" cy="12" r="4" stroke="currentColor" stroke-width="2"/>
                </svg>
              </div>
            </div>
            
            <div class="address-item waypoint-item" @click="selectAddress('waypoint', index)">
              <div class="address-icon" :class="waypoint.type === 'load' ? 'load-icon' : 'unload-icon'">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M12 8V16M5 12H19" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                </svg>
              </div>
              <div class="address-info">
                <div class="waypoint-header">
                  <p class="address-label">{{ waypoint.type === 'load' ? '中途装货' : '中途卸货' }}</p>
                  <button class="waypoint-action-btn" @click.stop="toggleWaypointType(index)">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M5 12H19M19 12L12 5M19 12L12 19" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                    </svg>
                  </button>
                  <button class="waypoint-delete-btn" @click.stop="removeWaypoint(index)">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M4 7H20M16 7L16 20C16 20.5304 15.7893 21.0391 15.4142 21.4142C15.0391 21.7893 14.5304 22 14 22H10C9.46957 22 8.96086 21.7893 8.58579 21.4142C8.21071 21.0391 8 20.5304 8 20L8 7M9 7V5C9 4.46957 9.21071 3.96086 9.58579 3.58579C9.96086 3.21071 10.4696 3 11 3H13C13.5304 3 14.0391 3.21071 14.4142 3.58579C14.7893 3.96086 15 4.46957 15 5V7M16 7H8" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                    </svg>
                  </button>
                </div>
                <p class="address-text">{{ waypoint.address || '点击选择中途地点' }}</p>
              </div>
              <div class="address-arrow">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M9 18L15 12L9 6" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                </svg>
              </div>
            </div>
          </div>
          
          <!-- 添加中途点按钮 -->
          <button class="add-waypoint-btn" @click="addWaypoint">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M12 5V19M5 12H19" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>
            <span>添加中途装货/卸货</span>
          </button>
          
          <div class="address-divider" v-if="waypoints.length > 0">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M12 5V19M5 12H19" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>
          </div>
          
          <div class="address-item" @click="selectAddress('end')">
            <div class="address-icon end-icon">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M21 10C21 14.9706 16.9706 19 12 19C7.02944 19 3 14.9706 3 10C3 5.02944 7.02944 1 12 1C16.9706 1 21 5.02944 21 10Z" stroke="currentColor" stroke-width="2"/>
                <path d="M12 13C13.6569 13 15 11.6569 15 10C15 8.34315 13.6569 7 12 7C10.3431 7 9 8.34315 9 10C9 11.6569 10.3431 13 12 13Z" fill="currentColor"/>
              </svg>
            </div>
            <div class="address-info">
              <p class="address-label">目的地</p>
              <p class="address-text">{{ endAddress || '点击选择目的地' }}</p>
            </div>
            <div class="address-arrow">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M9 18L15 12L9 6" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
              </svg>
            </div>
          </div>
        </div>
      </div>

      <!-- 运输方式选择 -->
      <div class="card">
        <h3 class="subtitle">运输方式</h3>
        <div class="transport-options">
          <div class="transport-option" :class="{ active: transportType === 'direct' }" @click="transportType = 'direct'">
            <div class="option-icon">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M8 16H16V21H8V16Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                <path d="M8 11H16V16H8V11Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                <path d="M5 6H19V11H5V6Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                <path d="M12 6V3" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                <path d="M12 21V18" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
              </svg>
            </div>
            <div class="option-text">直达运输</div>
          </div>
          <div class="transport-option" :class="{ active: transportType === 'shared' }" @click="transportType = 'shared'">
            <div class="option-icon">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M12 2V5" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
                <path d="M12 19V22" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
                <path d="M5 12H2" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
                <path d="M19 12H22" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
                <path d="M4.93 4.93L7.76 7.76" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
                <path d="M16.24 16.24L19.07 19.07" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
                <path d="M4.93 19.07L7.76 16.24" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
                <path d="M16.24 7.76L19.07 4.93" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
              </svg>
            </div>
            <div class="option-text">拼单运输</div>
          </div>
          <div class="transport-option" :class="{ active: transportType === 'express' }" @click="transportType = 'express'">
            <div class="option-icon">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M3 9H10L7 14L14 5L17 10H21" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
              </svg>
            </div>
            <div class="option-text">加急运输</div>
          </div>
        </div>
      </div>

      <!-- 货物信息 -->
      <div class="card">
        <h3 class="subtitle">货物信息</h3>
        <div class="form-group">
          <label>货物名称</label>
          <input type="text" class="input" v-model="cargoName" placeholder="请输入货物名称" />
        </div>
        
        <!-- 货物种类选择 -->
        <div class="form-group">
          <label>货物种类</label>
          <div class="category-chips">
            <div 
              v-for="category in cargoCategories" 
              :key="category.value" 
              class="category-chip" 
              :class="{ selected: cargoCategory === category.value }"
              @click="cargoCategory = category.value"
            >
              {{ category.label }}
            </div>
          </div>
        </div>
        
        <h4 class="section-subtitle">货物体积</h4>
          <div class="form-row">
            <div class="form-group">
              <label>长 (m)</label>
              <input type="number" class="input" v-model="cargoLength" placeholder="0" />
            </div>
            <div class="form-group">
              <label>宽 (m)</label>
              <input type="number" class="input" v-model="cargoWidth" placeholder="0" />
            </div>
            <div class="form-group">
              <label>高 (m)</label>
              <input type="number" class="input" v-model="cargoHeight" placeholder="0" />
            </div>
          </div>
        <div class="form-group">
          <label>吨位 (t)</label>
          <input type="number" class="input" v-model="cargoWeight" placeholder="请输入货物重量" />
        </div>
        <div class="form-group">
          <label>货物描述</label>
          <textarea class="input" v-model="cargoDescription" placeholder="请输入货物描述信息" rows="3"></textarea>
        </div>
      </div>

      <!-- 包装需求 -->
      <div class="card">
        <h3 class="subtitle">包装需求</h3>
        <div class="packaging-header">
          <span class="packaging-label">是否需要包装服务</span>
          <label class="toggle-switch">
            <input type="checkbox" v-model="needPackaging" />
            <span class="toggle-slider"></span>
          </label>
        </div>
        
        <div v-if="needPackaging" class="packaging-options-container">
          <div class="packaging-description">
            <p class="description-text">请选择适合您货物的包装方式，不同的包装方式对应不同的包装费用和保护效果</p>
          </div>
          
          <div class="packaging-options">
            <div 
              v-for="option in packagingOptions" 
              :key="option.value" 
              class="packaging-option"
              :class="{ selected: packagingType === option.value }"
              @click="packagingType = option.value"
            >
              <div class="packaging-icon">{{ option.icon }}</div>
              <div class="packaging-info">
                <h4 class="packaging-name">{{ option.label }}</h4>
                <p class="packaging-desc">{{ option.description }}</p>
                <p class="packaging-price">¥{{ option.price }}</p>
              </div>
            </div>
          </div>
          
          <div class="packaging-notes">
            <h4 class="notes-title">包装注意事项</h4>
            <ul class="notes-list">
              <li>包装费用已包含在预估报价中</li>
              <li>特殊货物（易碎品、危险品等）建议选择更高级的包装方式</li>
              <li>定制包装可联系客服获取详细方案</li>
            </ul>
          </div>
        </div>
      </div>

      <!-- 车辆要求 -->
      <div class="card">
        <h3 class="subtitle">车辆要求</h3>
        <div class="form-group">
          <label>车辆类型</label>
          <div class="truck-type-selector">
            <div 
              v-for="type in truckTypes" 
              :key="type.value" 
              class="truck-type-item" 
              :class="{ selected: truckType === type.value }"
              @click="truckType = type.value"
            >
              <div class="truck-icon">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M18 17L18 19C18 19.5523 17.5523 20 17 20H7C6.44772 20 6 19.5523 6 19V17M18 17H19C19.5523 17 20 16.5523 20 16V12C20 11.4477 19.5523 11 19 11H5C4.44772 11 4 11.4477 4 12V16C4 16.5523 4.44772 17 5 17H6M18 17L12 14M6 17L12 14M12 14V8M12 8H5C4.44772 8 4 7.55228 4 7V4C4 3.44772 4.44772 3 5 3H19C19.5523 3 20 3.44772 20 4V7C20 7.55228 19.5523 8 19 8H12Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                </svg>
              </div>
              <div class="truck-name">{{ type.label }}</div>
            </div>
          </div>
        </div>
        <div class="form-row">
          <div class="form-group">
            <label>要求车长 (m)</label>
            <input type="number" class="input" v-model="requiredLength" placeholder="0" />
          </div>
          <div class="form-group">
            <label>要求载重 (t)</label>
            <input type="number" class="input" v-model="requiredCapacity" placeholder="0" />
          </div>
        </div>
      </div>

      <!-- 提交按钮 -->
      <button class="confirm-button" @click="showQuoteModal">
        确认
      </button>

      <!-- 报价确认弹窗 -->
      <div v-if="showQuote" class="modal-overlay" @click.self="showQuote = false">
        <div class="quote-modal">
          <div class="modal-header">
            <h3>订单报价确认</h3>
            <button class="close-btn" @click="showQuote = false">×</button>
          </div>
          <div class="modal-body">
            <div class="quote-summary">
              <div class="quote-item">
                <span class="quote-label">出发地：</span>
                <span class="quote-value">{{ startAddress }}</span>
              </div>
              <div class="quote-item">
                <span class="quote-label">目的地：</span>
                <span class="quote-value">{{ endAddress }}</span>
              </div>
              <div class="quote-item">
                <span class="quote-label">运输方式：</span>
                <span class="quote-value">{{ transportType === 'direct' ? '直达运输' : transportType === 'shared' ? '拼单运输' : '加急运输' }}</span>
              </div>
              <div class="quote-item">
                <span class="quote-label">货物名称：</span>
                <span class="quote-value">{{ cargoName }}</span>
              </div>
              <div class="quote-item">
                <span class="quote-label">货物种类：</span>
                <span class="quote-value">{{ getCargoCategoryLabel(cargoCategory) }}</span>
              </div>
              <div class="quote-item">
                <span class="quote-label">货物重量：</span>
                <span class="quote-value">{{ cargoWeight }} t</span>
              </div>
              <div v-if="waypoints.length > 0" class="quote-item">
                <span class="quote-label">中途点：</span>
                <div class="waypoints-summary">
                  <div v-for="(waypoint, index) in waypoints" :key="waypoint.id">
                    <span>{{ waypoint.type === 'load' ? '装货' : '卸货' }}: {{ waypoint.address }}</span>
                    <span v-if="index < waypoints.length - 1" class="waypoint-separator">→</span>
                  </div>
                </div>
              </div>
              <div class="quote-item">
                <span class="quote-label">预估报价：</span>
                <span class="quote-price">{{ estimatedPrice }} 元</span>
              </div>
            </div>
          </div>
          <div class="modal-footer">
            <button class="cancel-btn" @click="showQuote = false">取消</button>
            <button class="submit-btn" @click="submitOrder">确认发布</button>
          </div>
        </div>
      </div>
    </div>
  </div>
  <!-- 成功提示组件 -->
  <div v-if="showSuccessToast" class="success-toast">
    <span class="success-icon">✓</span>
    <span>订单发布成功！</span>
  </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import { useRouter } from 'vue-router'
import { createOwnerOrder } from '../../services/orderService'

// 轮播图相关
const currentSlide = ref(0)
let slideInterval = null

// 表单数据
const startAddress = ref('')
const endAddress = ref('')
const waypoints = ref([]) // 中途点数组
const transportType = ref('direct')
const cargoName = ref('')
const cargoCategory = ref('') // 货物种类
const cargoLength = ref('')
const cargoWidth = ref('')
const cargoHeight = ref('')
const cargoWeight = ref('')
const cargoDescription = ref('')
const needPackaging = ref(false)
const packagingType = ref('')
const truckType = ref('')
const requiredLength = ref('')
const requiredCapacity = ref('')

// 路由实例
const router = useRouter()

// 包装选项
const packagingOptions = ref([
  { 
    value: 'carton', 
    label: '纸箱包装', 
    description: '适合普通货物的基础包装，提供基本保护',
    icon: '📦',
    price: 50
  },
  { 
    value: 'wooden', 
    label: '木箱包装', 
    description: '适合贵重、易碎物品的高强度包装',
    icon: '🪵',
    price: 150
  },
  { 
    value: 'pallet', 
    label: '托盘包装', 
    description: '适合大宗货物的集合包装，方便装卸运输',
    icon: '🧱',
    price: 100
  },
  { 
    value: 'bubble', 
    label: '气泡膜包装', 
    description: '适合易碎、精密物品的缓冲包装',
    icon: '🛁',
    price: 80
  },
  { 
    value: 'custom', 
    label: '定制包装', 
    description: '根据货物特性定制专属包装方案',
    icon: '🎁',
    price: 200
  }
])

// 添加中途点
function addWaypoint() {
  waypoints.value.push({
    id: Date.now(),
    address: '',
    type: 'load' // 默认装货点
  })
}

// 删除中途点
function removeWaypoint(index) {
  waypoints.value.splice(index, 1)
}

// 切换中途点类型
function toggleWaypointType(index) {
  waypoints.value[index].type = waypoints.value[index].type === 'load' ? 'unload' : 'load'
}

// 报价相关状态
const showQuote = ref(false)
const estimatedPrice = ref(0)

// 货物种类选项
const cargoCategories = ref([
  { value: 'general', label: '普通货物' },
  { value: 'fragile', label: '易碎品' },
  { value: 'liquid', label: '液体' },
  { value: 'dangerous', label: '危险品' },
  { value: 'perishable', label: '生鲜食品' },
  { value: 'oversized', label: '大件货物' },
  { value: 'valuable', label: '贵重物品' },
  { value: 'other', label: '其他' }
])

// 车辆类型选项
const truckTypes = ref([
  { value: 'van', label: '面包车' },
  { value: 'small', label: '小型货车' },
  { value: 'medium', label: '中型货车' },
  { value: 'large', label: '大型货车' },
  { value: 'container', label: '集装箱车' },
  { value: 'refrigerated', label: '冷藏车' },
  { value: 'flatbed', label: '平板车' },
  { value: 'tanker', label: '罐装车' },
  { value: 'special', label: '特种车辆' }
])

// 轮播图方法
function goToSlide(index) {
  currentSlide.value = index
  document.querySelectorAll('.carousel-slide').forEach((slide, i) => {
    slide.classList.toggle('active', i === currentSlide.value)
  })
  document.querySelectorAll('.carousel-indicators .indicator').forEach((indicator, i) => {
    indicator.classList.toggle('active', i === currentSlide.value)
  })
}

function nextSlide() {
  currentSlide.value = (currentSlide.value + 1) % 3
  goToSlide(currentSlide.value)
}

// 地址选择方法
function selectAddress(type, index = null) {
  // 这里应该跳转到地址选择页面
  // 模拟选择了地址
  if (type === 'start') {
    startAddress.value = '上海市浦东新区张江高科技园区'
  } else if (type === 'end') {
    endAddress.value = '北京市海淀区中关村科技园区'
  } else if (type === 'waypoint' && index !== null) {
    // 为中途点选择地址，根据索引选择不同的示例地址
    if (index === 0) {
      waypoints.value[index].address = '南京市玄武区珠江路'
    } else if (index === 1) {
      waypoints.value[index].address = '武汉市江汉区江汉路'
    } else {
      waypoints.value[index].address = '郑州市金水区文化路'
    }
  }
}

// 显示报价弹窗
function showQuoteModal() {
  // 简单的价格计算逻辑
  // 这里可以根据实际业务需求调整计算方式
  let basePrice = 0
  
  // 假设基础价格为1000元
  basePrice = 1000
  
  // 根据运输方式调整价格
  if (transportType.value === 'direct') {
    basePrice *= 1.2 // 直达运输贵20%
  } else if (transportType.value === 'shared') {
    basePrice *= 0.8 // 拼单运输便宜20%
  } else if (transportType.value === 'express') {
    basePrice *= 1.5 // 加急运输贵50%
  }
  
  // 根据货物重量调整价格
  if (cargoWeight.value) {
    const weight = parseFloat(cargoWeight.value)
    if (weight > 5) {
      basePrice += (weight - 5) * 100 // 超过5吨的部分每吨加100元
    }
  }
  
  // 根据货物种类调整价格
  if (cargoCategory.value === 'fragile') {
    basePrice *= 1.3 // 易碎品贵30%
  } else if (cargoCategory.value === 'dangerous') {
    basePrice *= 1.4 // 危险品贵40%
  } else if (cargoCategory.value === 'perishable') {
    basePrice *= 1.25 // 生鲜食品贵25%
  } else if (cargoCategory.value === 'valuable') {
    basePrice *= 1.5 // 贵重物品贵50%
  }
  
  // 根据是否需要包装调整价格
  if (needPackaging.value && packagingType.value) {
    const selectedPackage = packagingOptions.value.find(option => option.value === packagingType.value)
    if (selectedPackage) {
      basePrice += selectedPackage.price // 根据选择的包装方式添加相应费用
    } else {
      basePrice += 200 // 默认包装费用
    }
  }
  
  // 存储预估价格
  estimatedPrice.value = Math.round(basePrice)
  
  // 显示报价弹窗
  showQuote.value = true
}

// 获取货物种类的中文名称
function getCargoCategoryLabel(value) {
  const category = cargoCategories.value.find(cat => cat.value === value)
  return category ? category.label : '未选择'
}

// 控制成功提示显示
const showSuccessToast = ref(false)

// 提交订单
function submitOrder() {
  // 准备订单数据
  const orderData = {
    startAddress: startAddress.value || '未选择出发地',
    endAddress: endAddress.value || '未选择目的地',
    cargoName: cargoName.value || '未填写货物名称',
    cargoCategory: getCargoCategoryLabel(cargoCategory.value),
    cargoWeight: cargoWeight.value || '0',
    cargoDetail: `${cargoWeight.value || '0'}吨，${cargoCategory.value ? getCargoCategoryLabel(cargoCategory.value) : '未选择货物类别'}`,
    transportType: transportType.value === 'direct' ? '直达运输' : transportType.value === 'shared' ? '拼单运输' : '加急运输',
    estimatedPrice: estimatedPrice.value,
    waypoints: waypoints.value.map(wp => ({
      address: wp.address || '未选择地点',
      type: wp.type === 'load' ? '装货' : '卸货'
    }))
  }
  
  // 使用订单服务创建订单
  createOwnerOrder(orderData)
  
  showQuote.value = false
  
  // 显示成功提示
  showSuccessToast.value = true
  
  // 2秒后隐藏提示并跳转
  setTimeout(() => {
    showSuccessToast.value = false
    // 跳转到我的订单页面
    router.push('/owner/my-orders')
  }, 2000)
}

// 生命周期
onMounted(() => {
  slideInterval = setInterval(nextSlide, 3000)
})

onUnmounted(() => {
  if (slideInterval) {
    clearInterval(slideInterval)
  }
})
</script>

<style scoped>
/* 全局变量 */
:root {
  --primary-color: #1890ff;
  --primary-hover: #40a9ff;
  --text-color: #333333;
  --text-secondary: #8c8c8c;
  --bg-color: #f5f5f5;
  --card-bg: #ffffff;
  --border-color: #e8e8e8;
  --shadow-light: 0 2px 8px rgba(0, 0, 0, 0.08);
  --shadow-medium: 0 4px 16px rgba(0, 0, 0, 0.12);
  --radius-small: 8px;
  --radius-medium: 12px;
  --radius-large: 16px;
}

.publish-order-container {
  height: 100%;
  display: flex;
  flex-direction: column;
  overflow-y: auto;
  background-color: #fafafa;
}

/* 轮播图样式 */
.carousel {
  position: relative;
  width: 100%;
  height: 180px;
  overflow: hidden;
  border-radius: 0 0 var(--radius-large) var(--radius-large);
  box-shadow: var(--shadow-light);
}

.carousel-slide {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  opacity: 0;
  transition: opacity 0.5s ease-in-out;
}

.carousel-slide.active {
  opacity: 1;
}

.carousel-slide img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.carousel-caption {
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  padding: 16px;
  background: linear-gradient(to top, rgba(0, 0, 0, 0.7), transparent);
  color: white;
}

.carousel-caption h3 {
  font-size: 16px;
  font-weight: 600;
  margin-bottom: 4px;
}

.carousel-caption p {
  font-size: 12px;
  opacity: 0.9;
}

.carousel-indicators {
  position: absolute;
  bottom: 8px;
  right: 16px;
  display: flex;
  gap: 6px;
}

.indicator {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background-color: rgba(255, 255, 255, 0.5);
  cursor: pointer;
  transition: all 0.3s ease;
}

.indicator.active {
  width: 24px;
  border-radius: 4px;
  background-color: white;
}

/* 公告栏样式 */
.announcement {
  display: flex;
  align-items: center;
  padding: 12px 16px;
  background-color: #fff9e6;
  border-top: 1px solid #ffe58f;
  border-bottom: 1px solid #ffe58f;
  margin-bottom: 16px;
}

.announcement-icon {
  color: #faad14;
  margin-right: 8px;
  flex-shrink: 0;
}

.announcement marquee {
  font-size: 14px;
  color: #d48806;
}

/* 表单容器 */
.form-container {
  padding: 0 16px 100px;
}

/* 卡片样式 */
.card {
  background-color: var(--card-bg);
  border-radius: var(--radius-medium);
  padding: 16px;
  margin-bottom: 16px;
  box-shadow: var(--shadow-light);
  transition: box-shadow 0.3s ease;
}

.card:hover {
  box-shadow: var(--shadow-medium);
}

.subtitle {
  font-size: 16px;
  font-weight: 600;
  color: var(--text-color);
  margin-bottom: 16px;
  padding-bottom: 8px;
  border-bottom: 1px solid var(--border-color);
}

/* 地址选择器 */
.address-selector {
  position: relative;
}

.waypoint-container {
  width: 100%;
}

.waypoint-item {
  background-color: #e6f7ff;
}

.waypoint-header {
  display: flex;
  align-items: center;
  margin-bottom: 4px;
}

.waypoint-icon {
  width: 20px;
  height: 20px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--primary-color);
  margin: 0 auto;
}

.load-icon {
  background-color: #f6ffed;
  color: #52c41a;
}

.unload-icon {
  background-color: #fff2f0;
  color: #ff4d4f;
}

.waypoint-action-btn,
.waypoint-delete-btn {
  background: none;
  border: none;
  padding: 4px;
  margin-left: 8px;
  cursor: pointer;
  color: var(--text-secondary);
  transition: color 0.3s ease;
}

.waypoint-action-btn:hover {
  color: var(--primary-color);
}

.waypoint-delete-btn:hover {
  color: #ff4d4f;
}

.add-waypoint-btn {
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  padding: 12px;
  margin: 12px 0;
  background-color: #f0f0f0;
  border: 1px dashed var(--border-color);
  border-radius: var(--radius-small);
  color: var(--text-secondary);
  font-size: 14px;
  cursor: pointer;
  transition: all 0.3s ease;
}

.add-waypoint-btn:hover {
  background-color: #e6f7ff;
  border-color: var(--primary-color);
  color: var(--primary-color);
}

.address-item {
  display: flex;
  align-items: center;
  padding: 16px;
  background-color: #f5f5f5;
  border-radius: var(--radius-small);
  cursor: pointer;
  transition: all 0.3s ease;
}

.address-item:hover {
  background-color: #e8e8e8;
  transform: translateY(-1px);
}

.address-icon {
  width: 40px;
  height: 40px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 50%;
  margin-right: 12px;
}

.start-icon {
  background-color: #e6f7ff;
  color: #1890ff;
}

.end-icon {
  background-color: #fff1f0;
  color: #ff4d4f;
}

.address-info {
  flex: 1;
}

.address-label {
  font-size: 12px;
  color: var(--text-secondary);
  margin-bottom: 4px;
}

.address-text {
  font-size: 14px;
  color: var(--text-color);
  font-weight: 500;
}

.address-arrow {
  color: var(--text-secondary);
}

.address-divider {
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 8px 0;
  color: var(--text-secondary);
}

/* 表单行 */
.form-row {
  display: flex;
  gap: 12px;
}

.form-row .form-group {
  flex: 1;
}

/* 表单组 */
.form-group {
  margin-bottom: 16px;
}

.form-group label {
  display: block;
  font-size: 14px;
  color: var(--text-color);
  margin-bottom: 8px;
  font-weight: 500;
}

/* 输入框样式 */
.input {
  width: 100%;
  padding: 12px;
  border: 1px solid var(--border-color);
  border-radius: var(--radius-small);
  font-size: 14px;
  transition: all 0.3s ease;
  background-color: white;
}

.input:focus {
  outline: none;
  border-color: var(--primary-color);
  box-shadow: 0 0 0 2px rgba(24, 144, 255, 0.2);
}

.input::placeholder {
  color: var(--text-secondary);
}

/* 运输方式选项 */
.transport-options {
  display: flex;
  gap: 12px;
  flex-wrap: wrap;
}

.transport-option {
  flex: 1;
  min-width: 100px;
  padding: 16px 12px;
  border: 2px solid var(--border-color);
  border-radius: var(--radius-small);
  display: flex;
  flex-direction: column;
  align-items: center;
  cursor: pointer;
  transition: all 0.3s ease;
  background-color: white;
}

.transport-option:hover {
  border-color: var(--primary-color);
  transform: translateY(-1px);
}

.transport-option.active {
  border-color: var(--primary-color);
  background-color: #e6f7ff;
}

.option-icon {
  margin-bottom: 8px;
  color: var(--primary-color);
}

.option-text {
  font-size: 14px;
  color: var(--text-color);
  font-weight: 500;
}

/* 货物种类选择 */
.category-chips {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.category-chip {
  padding: 8px 16px;
  border: 1px solid var(--border-color);
  border-radius: 20px;
  font-size: 14px;
  color: var(--text-color);
  cursor: pointer;
  transition: all 0.3s ease;
  background-color: white;
}

.category-chip:hover {
  border-color: var(--primary-color);
  color: var(--primary-color);
}

.category-chip.selected {
    background-color: var(--primary-color);
    color: white;
    border-color: var(--primary-color);
  }

  /* 体积标题样式 */
  .section-subtitle {
    font-size: 14px;
    font-weight: 600;
    color: var(--text-color);
    margin-bottom: 12px;
    padding-left: 4px;
  }

  /* 车辆类型选择 */
  .truck-type-selector {
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
  }

.truck-type-item {
  flex: 1;
  min-width: 120px;
  padding: 12px;
  border: 1px solid var(--border-color);
  border-radius: var(--radius-small);
  display: flex;
  flex-direction: column;
  align-items: center;
  cursor: pointer;
  transition: all 0.3s ease;
  background-color: white;
}

.truck-type-item:hover {
  border-color: var(--primary-color);
  transform: translateY(-1px);
}

.truck-type-item.selected {
  border-color: var(--primary-color);
  background-color: #e6f7ff;
}

.truck-icon {
  margin-bottom: 8px;
  color: var(--primary-color);
}

.truck-name {
  font-size: 14px;
  color: var(--text-color);
  font-weight: 500;
}

/* 包装需求样式 */
.packaging-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 16px;
}

.packaging-label {
  font-size: 14px;
  color: var(--text-color);
  font-weight: 500;
}

/* 开关样式 */
.toggle-switch {
  position: relative;
  display: inline-block;
  width: 50px;
  height: 26px;
}

.toggle-switch input {
  opacity: 0;
  width: 0;
  height: 0;
}

.toggle-slider {
  position: absolute;
  cursor: pointer;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-color: #ccc;
  transition: .4s;
  border-radius: 26px;
}

.toggle-slider:before {
  position: absolute;
  content: "";
  height: 18px;
  width: 18px;
  left: 4px;
  bottom: 4px;
  background-color: white;
  transition: .4s;
  border-radius: 50%;
}

input:checked + .toggle-slider {
  background-color: var(--primary-color);
}

input:focus + .toggle-slider {
  box-shadow: 0 0 1px var(--primary-color);
}

input:checked + .toggle-slider:before {
  transform: translateX(24px);
}

.packaging-options-container {
  animation: fadeIn 0.3s ease-in;
}

@keyframes fadeIn {
  from { opacity: 0; transform: translateY(10px); }
  to { opacity: 1; transform: translateY(0); }
}

.packaging-description {
  background-color: #f6ffed;
  border: 1px solid #b7eb8f;
  border-radius: var(--radius-small);
  padding: 12px;
  margin-bottom: 16px;
}

.description-text {
  font-size: 13px;
  color: #389e0d;
  margin: 0;
}

.packaging-options {
  display: flex;
  flex-direction: column;
  gap: 12px;
  margin-bottom: 20px;
}

.packaging-option {
  display: flex;
  align-items: flex-start;
  padding: 16px;
  border: 2px solid var(--border-color);
  border-radius: var(--radius-medium);
  cursor: pointer;
  transition: all 0.3s ease;
  background-color: white;
}

.packaging-option:hover {
  border-color: var(--primary-color);
  transform: translateY(-1px);
  box-shadow: var(--shadow-light);
}

.packaging-option.selected {
  border-color: var(--primary-color);
  background-color: #e6f7ff;
}

.packaging-icon {
  font-size: 32px;
  margin-right: 16px;
  flex-shrink: 0;
}

.packaging-info {
  flex: 1;
}

.packaging-name {
  font-size: 16px;
  font-weight: 600;
  color: var(--text-color);
  margin: 0 0 4px 0;
}

.packaging-desc {
  font-size: 14px;
  color: var(--text-secondary);
  margin: 0 0 8px 0;
  line-height: 1.4;
}

.packaging-price {
  font-size: 16px;
  font-weight: 600;
  color: var(--primary-color);
  margin: 0;
}

.packaging-notes {
  background-color: #fff7e6;
  border: 1px solid #ffd591;
  border-radius: var(--radius-small);
  padding: 16px;
}

.notes-title {
  font-size: 14px;
  font-weight: 600;
  color: #fa8c16;
  margin: 0 0 8px 0;
}

.notes-list {
  margin: 0;
  padding-left: 16px;
}

.notes-list li {
  font-size: 13px;
  color: #d46b08;
  line-height: 1.6;
}

/* 复选框样式 */
.checkbox-item {
  display: flex;
  align-items: center;
  cursor: pointer;
}

.checkbox-item input[type="checkbox"] {
  margin-right: 8px;
  width: 16px;
  height: 16px;
}

/* 确认按钮 */
.confirm-button {
  width: 100%;
  padding: 16px;
  background-color: var(--primary-color);
  color: white;
  border: none;
  border-radius: var(--radius-large);
  font-size: 16px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
  margin-top: 24px;
  box-shadow: 0 4px 12px rgba(24, 144, 255, 0.3);
}

.confirm-button:hover {
  background-color: var(--primary-hover);
  transform: translateY(-2px);
  box-shadow: 0 6px 20px rgba(24, 144, 255, 0.4);
}

.confirm-button:active {
    transform: translateY(0);
  }

  /* 弹窗样式 */
  .modal-overlay {
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background-color: rgba(0, 0, 0, 0.5);
    display: flex;
    align-items: center;
    justify-content: center;
    z-index: 1000;
  }

  .quote-modal {
    background-color: white;
    border-radius: var(--radius-medium);
    width: 90%;
    max-width: 500px;
    max-height: 80vh;
    overflow-y: auto;
  }

  .modal-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 16px 20px;
    border-bottom: 1px solid var(--border-color);
  }

  .modal-header h3 {
    font-size: 18px;
    font-weight: 600;
    color: var(--text-color);
    margin: 0;
  }

  .close-btn {
    background: none;
    border: none;
    font-size: 24px;
    color: var(--text-secondary);
    cursor: pointer;
    width: 30px;
    height: 30px;
    display: flex;
    align-items: center;
    justify-content: center;
    border-radius: 50%;
    transition: all 0.3s ease;
  }

  .close-btn:hover {
    background-color: var(--bg-color);
    color: var(--text-color);
  }

  .modal-body {
    padding: 20px;
  }

  .quote-summary {
    display: flex;
    flex-direction: column;
    gap: 12px;
  }

  .quote-item {
    display: flex;
    padding: 8px 0;
    border-bottom: 1px solid var(--border-color);
  }

  .quote-item:last-child {
    border-bottom: none;
    padding-bottom: 0;
  }

  .quote-label {
    font-size: 14px;
    color: var(--text-secondary);
    width: 100px;
    flex-shrink: 0;
  }

  .quote-value {
    font-size: 14px;
    color: var(--text-color);
    flex: 1;
  }
  
  .waypoints-summary {
    display: flex;
    flex-direction: column;
    gap: 4px;
    flex: 1;
  }
  
  .waypoint-separator {
    margin: 0 8px;
    color: var(--text-secondary);
  }

  .quote-price {
    font-size: 18px;
    font-weight: 600;
    color: var(--primary-color);
    flex: 1;
  }

  .modal-footer {
    display: flex;
    gap: 12px;
    padding: 16px 20px;
    border-top: 1px solid var(--border-color);
  }

  .cancel-btn {
    flex: 1;
    padding: 12px;
    background-color: white;
    color: var(--text-color);
    border: 1px solid var(--border-color);
    border-radius: var(--radius-small);
    font-size: 14px;
    font-weight: 500;
    cursor: pointer;
    transition: all 0.3s ease;
  }

  .cancel-btn:hover {
    background-color: var(--bg-color);
  }

  .submit-btn {
    flex: 1;
    padding: 12px;
    background-color: var(--primary-color);
    color: white;
    border: none;
    border-radius: var(--radius-small);
    font-size: 14px;
    font-weight: 500;
    cursor: pointer;
    transition: all 0.3s ease;
  }

  .submit-btn:hover {
    background-color: var(--primary-hover);
  }
  
  /* 成功提示样式 */
  .success-toast {
    position: fixed;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    background-color: rgba(0, 0, 0, 0.7);
    color: white;
    padding: 16px 24px;
    border-radius: 8px;
    z-index: 9999;
    font-size: 16px;
    display: flex;
    align-items: center;
    gap: 8px;
    animation: fadeInOut 2s ease-in-out;
  }
  
  .success-icon {
    font-size: 20px;
  }
  
  @keyframes fadeInOut {
    0% {
      opacity: 0;
      transform: translate(-50%, -50%) scale(0.8);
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
      transform: translate(-50%, -50%) scale(0.8);
    }
  }
</style>