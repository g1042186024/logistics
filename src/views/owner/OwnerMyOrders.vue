<template>
  <div class="my-orders-container">
    <!-- 头部标题 -->
    <div class="header">
      <h1 class="title">我的订单</h1>
    </div>

    <!-- 搜索框 -->
    <div class="search-container">
      <div class="search-box">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M11 19C15.4183 19 19 15.4183 19 11C19 6.58172 15.4183 3 11 3C6.58172 3 3 6.58172 3 11C3 15.4183 6.58172 19 11 19Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
          <path d="M21 21L16.65 16.65" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
        </svg>
        <input type="text" placeholder="搜索订单号、货物名称" v-model="searchQuery" />
      </div>
    </div>

    <!-- 订单分类标签 -->
    <div class="status-tabs">
      <div class="tabs-wrapper">
        <button class="tab" :class="{ active: activeTab === 'all' }" @click="setActiveTab('all')">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M21 12C21 16.9706 16.9706 21 12 21C7.02944 21 3 16.9706 3 12C3 7.02944 7.02944 3 12 3C16.9706 3 21 7.02944 21 12Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
            <path d="M12 8V12" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
            <path d="M12 16H12.01" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
          </svg>
          <span>全部</span>
        </button>
        <button class="tab" :class="{ active: activeTab === 'pending' }" @click="setActiveTab('pending')">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M12 8V12L15 15" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
            <circle cx="12" cy="12" r="9" stroke="currentColor" stroke-width="2"/>
          </svg>
          <span>待接单</span>
        </button>
        <button class="tab" :class="{ active: activeTab === 'transporting' }" @click="setActiveTab('transporting')">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M18 18H19C20.1046 18 21 17.1046 21 16V5C21 3.89543 20.1046 3 19 3H5C3.89543 3 3 3.89543 3 5V16C3 17.1046 3.89543 18 5 18H6" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
            <path d="M7 18V21" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
            <path d="M17 18V21" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
            <path d="M3 8H21" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
          </svg>
          <span>运输中</span>
        </button>
        <button class="tab" :class="{ active: activeTab === 'completed' }" @click="setActiveTab('completed')">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M20 6L9 17L4 12" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
          </svg>
          <span>已完成</span>
        </button>
        <button class="tab" :class="{ active: activeTab === 'unpaid' }" @click="setActiveTab('unpaid')">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M12 2C6.48 2 2 6.48 2 12C2 17.52 6.48 22 12 22C17.52 22 22 17.52 22 12C22 6.48 17.52 2 12 2ZM12 20C7.59 20 4 16.41 4 12C4 7.59 7.59 4 12 4C16.41 4 20 7.59 20 12C20 16.41 16.41 20 12 20ZM16.65 8.35C17.04 8.74 17.04 9.37 16.65 9.76L12.41 14L10.65 12.24C10.26 11.85 10.26 11.22 10.65 10.83C11.04 10.44 11.67 10.44 12.06 10.83L14.34 13.11L16.65 8.35Z" fill="currentColor"/>
          </svg>
          <span>待支付</span>
        </button>
        <button class="tab" :class="{ active: activeTab === 'cancelled' }" @click="setActiveTab('cancelled')">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M18 6L6 18" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
            <path d="M6 6L18 18" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
          </svg>
          <span>已取消</span>
        </button>
      </div>
    </div>

    <!-- 订单列表 -->
    <div class="order-list">
      <!-- 空状态 -->
      <div v-if="filteredOrders.length === 0" class="empty-state">
        <svg width="64" height="64" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M3 7V19C3 20.1046 3.89543 21 5 21H19C20.1046 21 21 20.1046 21 19V7M3 7H21M3 7L10 2L17 7" stroke="#cccccc" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
        </svg>
        <p>暂无订单</p>
        <div class="empty-state-actions">
          <button class="create-order-btn" @click="createNewOrder">发布新订单</button>
        </div>
      </div>
      
      <!-- 订单列表 -->
      <transition-group name="order-list" tag="div">
        <div class="order-card" v-for="order in filteredOrders" :key="order.id">
          <!-- 订单头部 -->
          <div class="card-header">
            <div class="card-header-left">
              <span class="order-number">订单号: {{ order.orderNumber }}</span>
              <span class="order-status" :class="getStatusClass(order.status)">{{ order.status }}</span>
            </div>
            <span class="order-time">{{ order.createTime }}</span>
          </div>
          
          <!-- 订单路线 -->
          <div class="card-route">
            <div class="route-content">
              <div class="route-icon start-icon">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M12 22C17.5228 22 22 17.5228 22 12C22 6.47715 17.5228 2 12 2C6.47715 2 2 6.47715 2 12C2 17.5228 6.47715 22 12 22Z" stroke="#1890ff" stroke-width="2"/>
                  <path d="M12 16V12" stroke="#1890ff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                  <path d="M12 8H12.01" stroke="#1890ff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                </svg>
              </div>
              <div class="route-text">
                <span>{{ order.startAddress }}</span>
              </div>
            </div>
            
            <div class="route-line"></div>
            
            <div class="route-content">
              <div class="route-icon end-icon">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M21 10C21 14.9706 16.9706 19 12 19C7.02944 19 3 14.9706 3 10C3 5.02944 7.02944 1 12 1C16.9706 1 21 5.02944 21 10Z" stroke="#ff4d4f" stroke-width="2"/>
                  <path d="M12 13C13.6569 13 15 11.6569 15 10C15 8.34315 13.6569 7 12 7C10.3431 7 9 8.34315 9 10C9 11.6569 10.3431 13 12 13Z" fill="#ff4d4f"/>
                </svg>
              </div>
              <div class="route-text">
                <span>{{ order.endAddress }}</span>
              </div>
            </div>
          </div>
          
          <!-- 货物信息 -->
          <div class="card-cargo">
            <div class="cargo-info">
              <span class="cargo-name">{{ order.cargoName }}</span>
              <span class="cargo-detail">{{ order.cargoDetail }}</span>
            </div>
          </div>
          
          <!-- 订单底部 -->
          <div class="card-footer">
            <div class="order-price">
              <span v-if="order.status === '已完成'">已支付:</span>
              <span v-else>预估费用:</span>
              <span class="price">¥{{ order.estimatedPrice }}</span>
            </div>
            <div class="order-actions">
              <!-- 为所有订单添加查看详情按钮，确保每个订单都有操作按钮 -->
              <button v-if="order.status === '待接单'" class="action-button cancel-button" @click="cancelOrder(order.id)">
                取消订单
              </button>
              <button v-if="order.status === '运输中'" class="action-button track-button" @click="trackOrder(order.id)">
                查看物流
              </button>
              <button v-if="order.status === '待支付'" class="action-button pay-button" @click="payOrder(order.id)">
                立即支付
              </button>
              <!-- 为已取消订单添加删除按钮 -->
              <button v-if="order.status === '已取消'" class="action-button delete-button" @click="deleteCancelledOrder(order.id)">
                删除订单
              </button>
              <!-- 为所有订单添加查看详情按钮，无论状态如何 -->
              <button class="action-button detail-button" @click="viewDetail(order.id)">
                查看详情
              </button>
            </div>
          </div>
        </div>
      </transition-group>
    </div>
    
    <!-- 取消订单确认对话框 -->
    <div v-if="showCancelDialog" class="dialog-overlay" @click="handleOverlayClick">
      <div class="dialog-content" @click.stop>
        <div class="dialog-header">
          <h3>取消订单确认</h3>
        </div>
        <div class="dialog-body">
          <p>确定要取消该订单吗？取消后无法恢复。</p>
        </div>
        <div class="dialog-footer">
          <button class="dialog-btn cancel" @click="closeCancelDialog">
            取消
          </button>
          <button class="dialog-btn confirm" @click="confirmCancelOrder">
            确认取消
          </button>
        </div>
      </div>
    </div>
    
    <!-- 删除订单确认对话框 -->
    <div v-if="showDeleteDialog" class="dialog-overlay" @click="handleDeleteOverlayClick">
      <div class="dialog-content" @click.stop>
        <div class="dialog-header">
          <h3>删除订单确认</h3>
        </div>
        <div class="dialog-body">
          <p>确定要删除该已取消的订单吗？删除后将无法恢复。</p>
        </div>
        <div class="dialog-footer">
          <button class="dialog-btn cancel" @click="closeDeleteDialog">
            取消
          </button>
          <button class="dialog-btn confirm" style="background-color: var(--danger-color); border-color: var(--danger-color);" @click="confirmDeleteOrder">
            确认删除
          </button>
        </div>
      </div>
    </div>
    
    <!-- 操作结果提示 -->
    <div v-if="showToast" class="toast" :class="{ success: toastType === 'success', error: toastType === 'error' }">
      {{ toastMessage }}
    </div>
    
    <!-- 订单详情对话框 -->
    <div v-if="showDetailDialog" class="dialog-overlay" @click="handleDetailOverlayClick">
      <div class="dialog-content detail-dialog" @click.stop>
        <div class="dialog-header">
          <h3>订单详情</h3>
        </div>
        <div class="dialog-body">
          <div v-if="selectedOrder" class="detail-content">
            <div class="detail-row">
              <span class="detail-label">订单号:</span>
              <span class="detail-value">{{ selectedOrder.orderNumber }}</span>
            </div>
            <div class="detail-row">
              <span class="detail-label">订单状态:</span>
              <span class="detail-value status-badge" :class="getStatusClass(selectedOrder.status)">{{ selectedOrder.status }}</span>
            </div>
            <div class="detail-row">
              <span class="detail-label">创建时间:</span>
              <span class="detail-value">{{ selectedOrder.createTime }}</span>
            </div>
            <div class="detail-section">
              <h4>路线信息</h4>
              <div class="route-detail">
                <div class="route-point">
                  <div class="route-point-icon start">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M12 22C17.5228 22 22 17.5228 22 12C22 6.47715 17.5228 2 12 2C6.47715 2 2 6.47715 2 12C2 17.5228 6.47715 22 12 22Z" stroke="#1890ff" stroke-width="2" fill="#e6f7ff"/>
                      <path d="M12 16V12" stroke="#1890ff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                      <path d="M12 8H12.01" stroke="#1890ff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                    </svg>
                  </div>
                  <div class="route-point-text">{{ selectedOrder.startAddress }}</div>
                </div>
                <div class="route-line-detail"></div>
                <div class="route-point">
                  <div class="route-point-icon end">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M21 10C21 14.9706 16.9706 19 12 19C7.02944 19 3 14.9706 3 10C3 5.02944 7.02944 1 12 1C16.9706 1 21 5.02944 21 10Z" stroke="#ff4d4f" stroke-width="2" fill="#fff1f0"/>
                      <path d="M12 13C13.6569 13 15 11.6569 15 10C15 8.34315 13.6569 7 12 7C10.3431 7 9 8.34315 9 10C9 11.6569 10.3431 13 12 13Z" fill="#ff4d4f"/>
                    </svg>
                  </div>
                  <div class="route-point-text">{{ selectedOrder.endAddress }}</div>
                </div>
              </div>
            </div>
            <div class="detail-section">
              <h4>货物信息</h4>
              <div class="detail-row">
                <span class="detail-label">货物名称:</span>
                <span class="detail-value">{{ selectedOrder.cargoName }}</span>
              </div>
              <div class="detail-row">
                <span class="detail-label">货物详情:</span>
                <span class="detail-value">{{ selectedOrder.cargoDetail }}</span>
              </div>
            </div>
            <div class="detail-section">
              <h4>费用信息</h4>
              <div class="detail-row">
                <span class="detail-label">费用:</span>
                <span class="detail-value price">¥{{ selectedOrder.estimatedPrice }}</span>
              </div>
            </div>
          </div>
          <div v-else class="empty-detail">
            订单信息加载中...
          </div>
        </div>
        <div class="dialog-footer">
          <button class="dialog-btn confirm" @click="closeDetailDialog">
            关闭
          </button>
        </div>
      </div>
    </div>
    
    <!-- 结算页面对话框 -->
    <div v-if="showPaymentDialog" class="dialog-overlay" @click="handlePaymentOverlayClick">
      <div class="dialog-content detail-dialog" @click.stop>
        <div class="dialog-header">
          <h3>结算页面</h3>
        </div>
        <div class="dialog-body">
          <div v-if="orderToPay" class="detail-content">
            <div class="detail-row">
              <span class="detail-label">订单号:</span>
              <span class="detail-value">{{ orderToPay.orderNumber }}</span>
            </div>
            <div class="detail-section">
              <h4>路线信息</h4>
              <div class="route-detail">
                <div class="route-point">
                  <div class="route-point-icon start">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M12 22C17.5228 22 22 17.5228 22 12C22 6.47715 17.5228 2 12 2C6.47715 2 2 6.47715 2 12C2 17.5228 6.47715 22 12 22Z" stroke="#1890ff" stroke-width="2" fill="#e6f7ff"/>
                      <path d="M12 16V12" stroke="#1890ff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                      <path d="M12 8H12.01" stroke="#1890ff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                    </svg>
                  </div>
                  <div class="route-point-text">{{ orderToPay.startAddress }}</div>
                </div>
                <div class="route-line-detail"></div>
                <div class="route-point">
                  <div class="route-point-icon end">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M21 10C21 14.9706 16.9706 19 12 19C7.02944 19 3 14.9706 3 10C3 5.02944 7.02944 1 12 1C16.9706 1 21 5.02944 21 10Z" stroke="#ff4d4f" stroke-width="2" fill="#fff1f0"/>
                      <path d="M12 13C13.6569 13 15 11.6569 15 10C15 8.34315 13.6569 7 12 7C10.3431 7 9 8.34315 9 10C9 11.6569 10.3431 13 12 13Z" fill="#ff4d4f"/>
                    </svg>
                  </div>
                  <div class="route-point-text">{{ orderToPay.endAddress }}</div>
                </div>
              </div>
            </div>
            <div class="detail-section">
              <h4>货物信息</h4>
              <div class="detail-row">
                <span class="detail-label">货物名称:</span>
                <span class="detail-value">{{ orderToPay.cargoName }}</span>
              </div>
              <div class="detail-row">
                <span class="detail-label">货物详情:</span>
                <span class="detail-value">{{ orderToPay.cargoDetail }}</span>
              </div>
            </div>
            <div class="detail-section">
              <h4>费用信息</h4>
              <div class="detail-row">
                <span class="detail-label">应付金额:</span>
                <span class="detail-value price large">¥{{ orderToPay.estimatedPrice }}</span>
              </div>
            </div>
            <div class="payment-notice">
            <p>确认支付后，订单状态将变为"已完成"，感谢您的使用！</p>
          </div>
          </div>
          <div v-else class="empty-detail">
            订单信息加载中...
          </div>
        </div>
        <div class="dialog-footer">
          <button class="dialog-btn cancel" @click="closePaymentDialog">
            取消
          </button>
          <button class="dialog-btn pay-confirm" @click="confirmPayOrder">
            确认支付
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { ownerOrders, cancelOwnerOrder, deleteOwnerOrder } from '../../services/orderService'

const router = useRouter()

// 搜索查询
const searchQuery = ref('')

// 活跃标签
const activeTab = ref('all')

// 订单数据 - 直接使用集中式的订单服务
const orders = ownerOrders

// 确保所有订单都有有效的状态值
onMounted(() => {
  // 如果没有订单数据，初始化一些示例订单
  if (orders.value.length === 0) {
    // 初始化示例订单
    const sampleOrders = [
      {
        startAddress: '广州市天河区',
        endAddress: '深圳市南山区',
        cargoName: '电子产品',
        cargoDetail: '5吨',
        estimatedPrice: '1200.00',
        status: '待接单'
      },
      {
        startAddress: '上海市浦东新区',
        endAddress: '杭州市西湖区',
        cargoName: '服装',
        cargoDetail: '3吨',
        estimatedPrice: '800.00',
        status: '运输中'
      },
      {
        startAddress: '北京市海淀区',
        endAddress: '天津市和平区',
        cargoName: '食品',
        cargoDetail: '2吨',
        estimatedPrice: '500.00',
        status: '已完成'
      },
      {
        startAddress: '成都市锦江区',
        endAddress: '重庆市渝中区',
        cargoName: '机械零件',
        cargoDetail: '8吨',
        estimatedPrice: '1800.00',
        status: '待支付'
      }
    ]
    
    // 导入createOwnerOrder函数并添加示例订单
    import('../../services/orderService').then(({ createOwnerOrder }) => {
      sampleOrders.forEach(orderData => {
        createOwnerOrder(orderData)
      })
    })
  } else {
    // 修复现有订单中没有状态或状态无效的情况
    orders.value.forEach(order => {
      if (!order.status || !['待接单', '运输中', '已完成', '待支付', '已取消', '已结算'].includes(order.status)) {
        order.status = '待接单'
      }
    })
    // 强制触发响应式更新并保存
    orders.value = [...orders.value]
    import('../../services/orderService').then(({ saveOwnerOrders }) => {
      saveOwnerOrders()
    })

    // 如果当前在"待支付"分类，确保视图正确刷新
    if (activeTab.value === 'unpaid') {
      // 强制视图重新渲染，确保已支付订单从当前分类消失
      orders.value = [...orders.value]
    }
  }
})

// 过滤后的订单
const filteredOrders = computed(() => {
  let result = [...orders.value]
  
  // 根据标签过滤
  if (activeTab.value !== 'all') {
    const statusMap = {
      'pending': '待接单',
      'transporting': '运输中',
      'completed': ['已完成', '已结算'],  // 已完成标签页显示已完成和已结算的订单
      'unpaid': '待支付',
      'cancelled': '已取消'
    }
    const targetStatus = statusMap[activeTab.value]
    if (Array.isArray(targetStatus)) {
      result = result.filter(order => targetStatus.includes(order.status))
    } else {
      result = result.filter(order => order.status === targetStatus)
    }
  }
  
  // 根据搜索查询过滤
  if (searchQuery.value) {
    const query = searchQuery.value.toLowerCase()
    result = result.filter(order => 
      order.orderNumber.toLowerCase().includes(query) ||
      order.cargoName.toLowerCase().includes(query) ||
      order.startAddress.toLowerCase().includes(query) ||
      order.endAddress.toLowerCase().includes(query)
    )
  }
  
  return result
})

// 设置活跃标签
function setActiveTab(tab) {
  activeTab.value = tab
}

// 获取状态样式类
function getStatusClass(status) {
  const statusMap = {
    '待接单': 'status-pending',
    '运输中': 'status-transporting',
    '已完成': 'status-completed',
    '待支付': 'status-unpaid',
    '已取消': 'status-cancelled',
    '已结算': 'status-settled'
  }
  return statusMap[status] || ''
}

// 控制取消订单对话框显示
const showCancelDialog = ref(false)
const orderIdToCancel = ref(null)

// 控制删除订单对话框显示
const showDeleteDialog = ref(false)
const orderIdToDelete = ref(null)

// 控制详情对话框显示
const showDetailDialog = ref(false)
const selectedOrder = ref(null)

// 控制结算对话框显示
const showPaymentDialog = ref(false)
const orderToPay = ref(null)

// 控制提示消息显示
const showToast = ref(false)
const toastMessage = ref('')
const toastType = ref('success') // 'success' 或 'error'

// 显示取消订单对话框
function showCancelConfirmDialog(id) {
  orderIdToCancel.value = id
  showCancelDialog.value = true
}

// 关闭取消订单对话框
function closeCancelDialog() {
  showCancelDialog.value = false
  orderIdToCancel.value = null
}

// 点击遮罩层关闭对话框
function handleOverlayClick() {
  closeCancelDialog()
}

// 显示删除订单对话框
function showDeleteConfirmDialog(id) {
  orderIdToDelete.value = id
  showDeleteDialog.value = true
}

// 关闭删除订单对话框
function closeDeleteDialog() {
  showDeleteDialog.value = false
  orderIdToDelete.value = null
}

// 点击遮罩层关闭删除对话框
function handleDeleteOverlayClick() {
  closeDeleteDialog()
}

// 确认删除订单
function confirmDeleteOrder() {
  if (!orderIdToDelete.value) return
  
  // 使用订单服务删除订单
  const success = deleteOwnerOrder(orderIdToDelete.value)
  
  // 关闭对话框
  closeDeleteDialog()
  
  // 显示操作结果
  if (success) {
    showToastMessage('订单已删除')
    
    // 强制刷新订单列表
    orders.value = [...orders.value]
  } else {
    showToastMessage('删除订单失败，请重试', 'error')
  }
}

// 显示提示消息
function showToastMessage(message, type = 'success') {
  toastMessage.value = message
  toastType.value = type
  showToast.value = true
  
  // 2秒后自动隐藏
  setTimeout(() => {
    showToast.value = false
  }, 2000)
}

// 订单操作
function cancelOrder(id) {
  // 显示自定义的取消确认对话框
  showCancelConfirmDialog(id)
}

// 确认取消订单
function confirmCancelOrder() {
  if (!orderIdToCancel.value) return
  
  // 使用订单服务取消订单
  const success = cancelOwnerOrder(orderIdToCancel.value)
  
  // 关闭对话框
  closeCancelDialog()
  
  // 显示操作结果
  if (success) {
    showToastMessage('订单已取消')
    
    // 强制刷新订单列表，确保已取消的订单不会显示在当前分类中
    // 检查当前是否在'待接单'分类，如果是，强制重新渲染列表
    if (activeTab.value === 'pending') {
      // 模拟一个微小的状态变化来触发重新渲染
      orders.value = [...orders.value]
    }
  } else {
    showToastMessage('取消订单失败，请重试', 'error')
  }
}

function trackOrder(id) {
  // 跳转到物流跟踪页面
  router.push('/owner/tracking')
}

function payOrder(id) {
  // 查找要支付的订单
  orderToPay.value = orders.value.find(order => order.id === id)
  // 显示结算对话框
  showPaymentDialog.value = true
}

// 关闭结算对话框
function closePaymentDialog() {
  showPaymentDialog.value = false
  orderToPay.value = null
}

// 点击遮罩层关闭结算对话框
function handlePaymentOverlayClick() {
  closePaymentDialog()
}

// 确认支付订单
function confirmPayOrder() {
  if (!orderToPay.value) return
  
  // 显示支付中动画效果
  const payButton = event?.currentTarget;
  if (payButton) {
    payButton.disabled = true;
    payButton.textContent = '支付中...';
  }
  
  // 显示支付成功提示
  showToastMessage('支付成功，正在处理...')
  
  // 1秒后将订单状态改为"已完成"
  setTimeout(() => {
    // 直接在orders数组中找到并更新对应的订单状态
      const orderIndex = orders.value.findIndex(order => order.id === orderToPay.value.id)
      if (orderIndex !== -1) {
        orders.value[orderIndex].status = '已完成'
      
      // 强制触发响应式更新并保存
      orders.value = [...orders.value]
      import('../../services/orderService').then(({ saveOwnerOrders }) => {
        saveOwnerOrders()
      })
    }
    
    // 重置按钮状态
    if (payButton) {
      payButton.disabled = false;
      payButton.textContent = '确认支付';
    }
    
    // 关闭对话框
    closePaymentDialog()
    
    // 显示操作结果
    showToastMessage('订单已完成')
  }, 1000)
}

function viewDetail(id) {
  // 查找选中的订单
  selectedOrder.value = orders.value.find(order => order.id === id)
  // 显示详情对话框
  showDetailDialog.value = true
}

// 关闭详情对话框
function closeDetailDialog() {
  showDetailDialog.value = false
  selectedOrder.value = null
}

// 点击遮罩层关闭详情对话框
function handleDetailOverlayClick() {
  closeDetailDialog()
}

function createNewOrder() {
  // 跳转到发布订单页面
  router.push('/owner/publish')
}

// 删除已取消的订单
function deleteCancelledOrder(orderId) {
  // 显示自定义的删除确认对话框
  showDeleteConfirmDialog(orderId)
}
</script>

<style scoped>
/* CSS 变量定义 */
:root {
  --primary-color: #1890ff;
  --primary-hover: #096dd9;
  --success-color: #52c41a;
  --warning-color: #faad14;
  --danger-color: #ff4d4f;
  --text-primary: #262626;
  --text-secondary: #8c8c8c;
  --text-tertiary: #bfbfbf;
  --bg-color: #f5f5f5;
  --white: #ffffff;
  --border-color: #e8e8e8;
  --shadow-light: 0 2px 8px rgba(0, 0, 0, 0.06);
  --shadow-medium: 0 4px 16px rgba(0, 0, 0, 0.08);
  --shadow-heavy: 0 8px 32px rgba(0, 0, 0, 0.12);
}

/* 主容器 - 设置高度为视口高度，确保内容可以正常滚动 */
.my-orders-container {
  width: 100%;
  min-height: 100vh;
  height: 100vh;
  background-color: var(--bg-color);
  padding: 20px;
  display: flex;
  flex-direction: column;
  gap: 24px;
  box-sizing: border-box;
  overflow: hidden;
}

/* 头部标题 */
.header {
  margin-bottom: 0;
}

.title {
  font-size: 24px;
  font-weight: 600;
  color: var(--text-primary);
  margin: 0;
}

/* 搜索框 */
.search-container {
  position: relative;
  margin-bottom: 0;
}

.search-box {
  display: flex;
  align-items: center;
  background-color: var(--white);
  border-radius: 12px;
  padding: 12px 16px;
  box-shadow: var(--shadow-light);
  transition: all 0.3s ease;
  border: 1px solid transparent;
}

.search-box:hover {
  box-shadow: var(--shadow-medium);
  border-color: var(--border-color);
}

.search-box svg {
  color: var(--text-tertiary);
  margin-right: 12px;
  transition: color 0.3s ease;
}

.search-box:focus-within svg {
  color: var(--primary-color);
}

.search-box input {
  flex: 1;
  background: transparent;
  border: none;
  outline: none;
  font-size: 15px;
  color: var(--text-primary);
  padding: 4px 0;
}

.search-box input::placeholder {
  color: var(--text-tertiary);
  transition: color 0.3s ease;
}

.search-box:focus-within input::placeholder {
  color: var(--text-secondary);
}

.search-box:focus-within {
  border-color: var(--primary-color);
  box-shadow: 0 0 0 2px rgba(24, 144, 255, 0.2);
}

/* 订单分类标签 */
.status-tabs {
  background-color: var(--white);
  border-radius: 16px;
  box-shadow: var(--shadow-light);
  padding: 6px;
  position: relative;
  z-index: 5;
  margin-bottom: 0;
}

.tabs-wrapper {
  display: flex;
  gap: 8px;
  padding: 4px;
  flex-wrap: nowrap;
  overflow-x: auto;
  -webkit-overflow-scrolling: touch;
  scrollbar-width: none;
}

/* 修复Webkit浏览器的滚动条问题 */
.tabs-wrapper::-webkit-scrollbar {
  display: none;
}

.tab {
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 10px 16px;
  background-color: transparent;
  border: 1px solid transparent;
  border-radius: 24px;
  font-size: 14px;
  color: var(--text-secondary);
  cursor: pointer;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  white-space: nowrap;
  font-weight: 500;
  flex-shrink: 0;
  min-height: 40px;
  user-select: none;
}

.tab:hover {
  background-color: #f0f7ff;
  color: var(--primary-color);
  border-color: #bae0ff;
  transform: translateY(-1px);
}

.tab.active {
  background-color: var(--primary-color) !important;
  color: var(--white) !important;
  border-color: var(--primary-color);
  box-shadow: 0 4px 12px rgba(24, 144, 255, 0.3);
  transform: translateY(0);
}

.tab.active:hover {
  background-color: var(--primary-hover);
  border-color: var(--primary-hover);
}

.tab svg {
  transition: all 0.3s ease;
  width: 16px;
  height: 16px;
}

.tab span {
  display: inline-block;
  min-width: 40px;
  text-align: center;
}

/* 订单列表 - 增加底部内边距防止被tabbar遮挡 */
.order-list {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 16px;
  overflow-y: auto;
  padding-bottom: 150px; /* 进一步增加底部内边距防止被tabbar遮挡 */
}

/* 空状态 */
.empty-state {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 80px 20px;
  color: var(--text-tertiary);
  height: 400px;
  background-color: var(--white);
  border-radius: 16px;
  box-shadow: var(--shadow-light);
  transition: all 0.3s ease;
  margin-top: 16px;
}

.empty-state:hover {
  box-shadow: var(--shadow-medium);
}

.empty-state svg {
  margin-bottom: 20px;
  opacity: 0.4;
  transition: all 0.3s ease;
  width: 80px;
  height: 80px;
}

.empty-state:hover svg {
  opacity: 0.6;
  transform: scale(1.05);
}

.empty-state p {
  font-size: 18px;
  margin-bottom: 32px;
  color: var(--text-secondary);
}

.create-order-btn {
  padding: 14px 32px;
  background-color: var(--primary-color);
  color: var(--white);
  border: none;
  border-radius: 12px;
  font-size: 15px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
  box-shadow: 0 2px 8px rgba(24, 144, 255, 0.2);
}

.create-order-btn:hover {
  background-color: var(--primary-hover);
  transform: translateY(-2px);
  box-shadow: 0 6px 20px rgba(24, 144, 255, 0.35);
}

/* 订单卡片 */
.order-card {
  background-color: var(--white);
  border-radius: 16px;
  padding: 20px;
  transition: all 0.3s ease;
  position: relative;
  box-shadow: var(--shadow-light);
  border: 1px solid var(--border-color);
  overflow: hidden;
}

.order-card:hover {
  box-shadow: var(--shadow-medium);
  transform: translateY(-2px);
  border-color: var(--primary-color);
}

/* 订单卡片头部 */
.card-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 16px;
  flex-wrap: wrap;
  gap: 12px;
}

.card-header-left {
  display: flex;
  align-items: center;
  gap: 12px;
  flex-wrap: wrap;
}

.order-number {
  font-size: 15px;
  font-weight: 600;
  color: var(--text-primary);
}

.order-status {
  padding: 4px 10px;
  border-radius: 12px;
  font-size: 12px;
  font-weight: 500;
  transition: all 0.3s ease;
}

.status-pending {
  background-color: #fff7e6;
  color: #d46b08;
}

.status-transporting {
  background-color: #e6f7ff;
  color: #096dd9;
}

.status-completed {
  background-color: #f6ffed;
  color: #389e0d;
}

.status-unpaid {
  background-color: #fff1f0;
  color: #cf1322;
}

.status-settled {
  background-color: #f0f5ff;
  color: #1890ff;
}

.status-cancelled {
  background-color: #f5f5f5;
  color: #8c8c8c;
}

.order-time {
  font-size: 12px;
  color: var(--text-tertiary);
  white-space: nowrap;
}

/* 订单路线 */
.card-route {
  display: flex;
  align-items: flex-start;
  gap: 12px;
  margin-bottom: 16px;
  padding: 12px 0;
}

.route-content {
  display: flex;
  align-items: center;
  gap: 8px;
  flex: 1;
}

.route-icon {
  flex-shrink: 0;
  width: 24px;
  height: 24px;
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: var(--white);
  z-index: 2;
}

.route-text {
  flex: 1;
}

.route-text span {
  font-size: 14px;
  font-weight: 500;
  color: var(--text-primary);
  line-height: 1.5;
}

.route-line {
  width: 2px;
  background-color: #f0f0f0;
  flex-shrink: 0;
  margin-left: 12px;
  height: calc(100% + 8px);
  position: relative;
  top: -4px;
  z-index: 1;
}

/* 货物信息 */
.card-cargo {
  margin-bottom: 16px;
  padding: 8px 0;
}

.cargo-info {
  display: flex;
  align-items: center;
  gap: 12px;
  flex-wrap: wrap;
}

.cargo-name {
  font-size: 15px;
  font-weight: 600;
  color: var(--text-primary);
}

.cargo-detail {
  font-size: 12px;
  color: var(--text-secondary);
  background-color: #fafafa;
  padding: 4px 10px;
  border-radius: 12px;
}

/* 订单底部 */
.card-footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding-top: 16px;
  border-top: 1px solid #f0f0f0;
  flex-wrap: wrap;
  gap: 12px;
}

.order-price {
  font-size: 13px;
  color: var(--text-secondary);
  display: flex;
  align-items: center;
}

.price {
  font-size: 17px;
  font-weight: 700;
  color: var(--danger-color);
  margin-left: 6px;
}

.order-actions {
  display: flex;
  gap: 10px;
  flex-wrap: wrap;
}

.action-button {
  padding: 6px 14px;
  border: 1px solid transparent;
  border-radius: 6px;
  font-size: 13px;
  cursor: pointer;
  transition: all 0.3s ease;
  font-weight: 500;
  min-width: 70px;
  text-align: center;
}

/* 订单详情对话框样式 */
.detail-dialog {
  width: 600px;
  max-width: 90vw;
  max-height: 80vh;
  overflow-y: auto;
  display: flex;
  flex-direction: column;
}

/* 确保对话框内容区域可以滚动 */
.detail-dialog .dialog-body {
  flex: 1;
  overflow-y: auto;
  padding: 24px;
  max-height: calc(80vh - 120px); /* 为头部和底部留出空间 */
}

.detail-content {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.detail-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 8px 0;
  border-bottom: 1px solid var(--border-color);
}

.detail-label {
  font-weight: 500;
  color: var(--text-primary);
  min-width: 100px;
}

.detail-value {
  color: var(--text-secondary);
  text-align: right;
  flex: 1;
}

.detail-section {
  margin-top: 8px;
}

.detail-section h4 {
  margin: 0 0 12px 0;
  color: var(--text-primary);
  font-size: 16px;
}

.route-detail {
  padding: 12px;
  background-color: #fafafa;
  border-radius: 8px;
}

.route-point {
  display: flex;
  align-items: flex-start;
  gap: 8px;
  padding: 8px 0;
}

.route-point-icon {
  margin-top: 2px;
  flex-shrink: 0;
}

.route-point-text {
  color: var(--text-primary);
  line-height: 1.4;
}

.route-line-detail {
  height: 20px;
  width: 2px;
  background-color: var(--border-color);
  margin-left: 8px;
}

.status-badge {
  padding: 2px 8px;
  border-radius: 4px;
  font-size: 12px;
}

.empty-detail {
  text-align: center;
  color: var(--text-tertiary);
  padding: 40px 0;
}

/* 价格样式 */
.price {
  font-weight: 600;
  color: var(--danger-color);
  font-size: 16px;
}

.price.large {
  font-size: 20px;
  font-weight: 700;
}

/* 删除订单按钮样式 */
.delete-button {
  background-color: var(--danger-color);
  color: var(--white);
  border-color: var(--danger-color);
}

.delete-button:hover {
  background-color: #cf1322;
  border-color: #cf1322;
  transform: translateY(-1px);
  box-shadow: 0 2px 8px rgba(255, 77, 79, 0.3);
}

/* 支付提示 */
.payment-notice {
  margin-top: 16px;
  padding: 12px;
  background-color: #fff7e6;
  border-radius: 8px;
  border-left: 4px solid var(--warning-color);
}

.payment-notice p {
  margin: 0;
  font-size: 14px;
  color: #d46b08;
  line-height: 1.5;
}

/* 确认支付按钮样式 */
.dialog-btn.pay-confirm {
  background-color: var(--danger-color);
  color: white;
}

.dialog-btn.pay-confirm:hover {
  background-color: #cf1322;
}

.cancel-button {
  background-color: #fafafa;
  color: var(--text-secondary);
  border-color: var(--border-color);
}

.cancel-button:hover {
  background-color: #f0f0f0;
  border-color: #d9d9d9;
  transform: translateY(-1px);
}

.track-button {
  background-color: var(--primary-color);
  color: var(--white);
  border-color: var(--primary-color);
}

.track-button:hover {
  background-color: var(--primary-hover);
  border-color: var(--primary-hover);
  transform: translateY(-1px);
  box-shadow: 0 2px 8px rgba(24, 144, 255, 0.3);
}

.pay-button {
  background-color: var(--danger-color);
  color: var(--white);
  border-color: var(--danger-color);
}

.pay-button:hover {
  background-color: #cf1322;
  border-color: #cf1322;
  transform: translateY(-1px);
  box-shadow: 0 2px 8px rgba(255, 77, 79, 0.3);
}

.detail-button {
  background-color: #fafafa;
  color: var(--text-secondary);
  border-color: var(--border-color);
}

.detail-button:hover {
  background-color: var(--success-color);
  color: var(--white);
  border-color: var(--success-color);
  transform: translateY(-1px);
  box-shadow: 0 2px 8px rgba(82, 196, 26, 0.3);
}

/* 订单列表动画 */
.order-list-enter-active,
.order-list-leave-active {
  transition: all 0.5s cubic-bezier(0.4, 0, 0.2, 1);
}

.order-list-enter-from {
  opacity: 0;
  transform: translateY(20px) scale(0.98);
}

.order-list-leave-to {
  opacity: 0;
  transform: translateY(-20px) scale(0.98);
}

.order-list-leave-active {
  position: absolute;
  width: calc(100% - 40px);
}

.order-list-move {
  transition: transform 0.5s cubic-bezier(0.4, 0, 0.2, 1);
}

/* 对话框样式 */
.dialog-overlay {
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

.dialog-content {
  background-color: white;
  border-radius: 12px;
  width: 90%;
  max-width: 400px;
  overflow: hidden;
  animation: dialogFadeIn 0.3s ease;
}

@keyframes dialogFadeIn {
  from {
    opacity: 0;
    transform: scale(0.9);
  }
  to {
    opacity: 1;
    transform: scale(1);
  }
}

.dialog-header {
  padding: 20px 24px;
  border-bottom: 1px solid var(--border-color);
}

.dialog-header h3 {
  margin: 0;
  font-size: 18px;
  font-weight: 600;
  color: var(--text-color);
}

.dialog-body {
  padding: 24px;
}

.dialog-body p {
  margin: 0;
  font-size: 14px;
  color: var(--text-secondary);
  line-height: 1.5;
}

.dialog-footer {
  padding: 16px 24px;
  border-top: 1px solid var(--border-color);
  display: flex;
  gap: 12px;
}

.dialog-btn {
  flex: 1;
  padding: 12px;
  border-radius: 8px;
  font-size: 14px;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.3s ease;
  border: none;
}

.dialog-btn.cancel {
  background-color: #f5f5f5;
  color: var(--text-color);
}

.dialog-btn.cancel:hover {
  background-color: #e8e8e8;
}

.dialog-btn.confirm {
  background-color: var(--primary-color);
  color: white;
}

.dialog-btn.confirm:hover {
  background-color: var(--primary-hover);
}

/* 提示消息样式 */
.toast {
  position: fixed;
  top: 20px;
  left: 50%;
  transform: translateX(-50%);
  padding: 12px 20px;
  border-radius: 8px;
  color: white;
  font-size: 14px;
  z-index: 1001;
  animation: toastSlideIn 0.3s ease;
}

@keyframes toastSlideIn {
  from {
    opacity: 0;
    transform: translate(-50%, -20px);
  }
  to {
    opacity: 1;
    transform: translate(-50%, 0);
  }
}

.toast.success {
  background-color: #52c41a;
}

.toast.error {
  background-color: #ff4d4f;
}

/* 响应式设计 */
@media (max-width: 768px) {
  .my-orders-container {
    padding: 12px;
    gap: 16px;
  }
  
  .title {
    font-size: 20px;
  }
  
  .tab {
    padding: 8px 14px;
    font-size: 13px;
  }
  
  .order-card {
    padding: 16px;
  }
  
  .card-header {
    flex-direction: column;
    align-items: flex-start;
    gap: 8px;
  }
  
  .route-content {
    flex-direction: column;
    align-items: flex-start;
    gap: 4px;
  }
  
  .card-cargo {
    margin-bottom: 12px;
  }
  
  .card-footer {
    flex-direction: column;
    align-items: flex-start;
  }
  
  .order-actions {
    width: 100%;
    justify-content: flex-start;
  }
  
  .action-button {
    flex: 1;
    min-width: auto;
  }
}
</style>