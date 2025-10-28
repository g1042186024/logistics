<template>
  <!-- 外层容器 - 固定高度，不滚动 -->
  <div class="driver-my-orders-container">
    <!-- 页面头部 - 固定定位 -->
    <div class="page-header">
      <h1 class="title">我的订单</h1>
      <button class="refresh-button" @click="refreshOrders">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M16.4393 7.56066C17.6924 8.81374 18.5 10.4379 18.5 12.2071C18.5 15.9622 15.4622 19 11.7071 19C10.6002 19 9.56799 18.7107 8.67157 18.1819L6.25 20.6025C7.45965 21.8122 8.95965 22.5 10.5 22.5C15.1944 22.5 19 18.6944 19 14C19 9.30558 15.1944 5.5 10.5 5.5C8.95965 5.5 7.45965 6.18782 6.25 7.39753L8.67157 9.8191C9.56799 9.28934 10.6002 9 11.7071 9C14.5627 9 17 11.4373 17 14.2929C17 14.5692 16.9786 14.8416 16.9364 15.1079" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
        </svg>
        刷新
      </button>
    </div>

    <!-- 搜索框区域 - 固定在头部下方 -->
    <div class="search-container">
      <div class="search-input-wrapper">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M21 21L16.65 16.65M19 10.5C19 15.1944 15.1944 19 10.5 19C5.80558 19 2 15.1944 2 10.5C2 5.80558 5.80558 2 10.5 2C15.1944 2 19 5.80558 19 10.5Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
        </svg>
        <input type="text" placeholder="搜索订单号、起点、终点" class="search-input" v-model="searchKeyword"/>
      </div>
    </div>

    <!-- 订单状态筛选 - 固定在搜索框下方 -->
    <div class="order-filters">
      <button class="filter-button" :class="{ active: selectedFilter === 'all' }" @click="selectFilter('all')">全部</button>
      <button class="filter-button" :class="{ active: selectedFilter === 'transporting' }" @click="selectFilter('transporting')">运输中</button>
      <button class="filter-button" :class="{ active: selectedFilter === 'completed' }" @click="selectFilter('completed')">已完成</button>
      <button class="filter-button" :class="{ active: selectedFilter === 'cancelled' }" @click="selectFilter('cancelled')">已取消</button>
    </div>

    <!-- 订单列表区域 - 可滚动部分 -->
    <div class="order-list-container">
      <div class="order-list">
        <div v-for="order in filteredOrders" :key="order.id" class="order-item" :data-order-id="order.id">
          <div class="order-header">
            <div class="order-number">
              <span>订单号: {{ order.orderNumber }}</span>
              <span class="order-time">{{ order.createTime }}</span>
            </div>
            <div class="order-status" :class="order.statusClass">{{ order.status }}</div>
          </div>
          
          <div class="order-route">
            <div class="route-point start-point">
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M12 22C17.5228 22 22 17.5228 22 12C22 6.47715 17.5228 2 12 2C6.47715 2 2 6.47715 2 12C2 17.5228 6.47715 22 12 22Z" stroke="#1890ff" stroke-width="2"/>
                <path d="M12 16V12" stroke="#1890ff" stroke-width="2" stroke-linecap="round"/>
                <path d="M12 8H12.01" stroke="#1890ff" stroke-width="2" stroke-linecap="round"/>
              </svg>
              <div class="point-address">
                <p class="address-line">{{ order.startAddress }}</p>
              </div>
            </div>
            
            <div class="route-line"></div>
            
            <div class="route-point end-point">
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M21 10C21 14.9706 16.9706 19 12 19C7.02944 19 3 14.9706 3 10C3 5.02944 7.02944 1 12 1C16.9706 1 21 5.02944 21 10Z" stroke="#ff4d4f" stroke-width="2"/>
                <path d="M12 13C13.6569 13 15 11.6569 15 10C15 8.34315 13.6569 7 12 7C10.3431 7 9 8.34315 9 10C9 11.6569 10.3431 13 12 13Z" fill="#ff4d4f"/>
              </svg>
              <div class="point-address">
                <p class="address-line">{{ order.endAddress }}</p>
              </div>
            </div>
          </div>

          <div class="order-cargo">
            <div class="cargo-info">
              <span class="cargo-name">{{ order.cargoName }}</span>
              <span class="cargo-detail">{{ order.cargoDetail }}</span>
            </div>
          </div>

          <div class="order-payment">
            <div class="payment-info">
              <span class="payment-label">运费:</span>
              <span class="payment-amount">¥{{ order.freight }}</span>
            </div>
          </div>

          <div class="order-actions" v-if="order.actions.length > 0">
            <button 
              v-for="action in order.actions" 
              :key="action.type" 
              class="action-button" 
              :class="[action.type, { 'loading': processingOrders[order.id] }]"
              @click="handleAction(order.id, action.type)"
              :disabled="processingOrders[order.id]"
            >
              {{ processingOrders[order.id] ? '处理中...' : action.name }}
            </button>
          </div>
        </div>
      </div>

      <!-- 空状态 -->
      <div class="empty-state" v-if="filteredOrders.length === 0">
        <svg width="80" height="80" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M12 22C17.5228 22 22 17.5228 22 12C22 6.47715 17.5228 2 12 2C6.47715 2 2 6.47715 2 12C2 17.5228 6.47715 22 12 22Z" stroke="#d9d9d9" stroke-width="2"/>
          <path d="M8 12H16" stroke="#d9d9d9" stroke-width="2" stroke-linecap="round"/>
          <path d="M12 8V16" stroke="#d9d9d9" stroke-width="2" stroke-linecap="round"/>
        </svg>
        <p class="empty-text">暂无符合条件的订单</p>
      </div>
    </div>
      <!-- 订单详情模态弹窗 -->
    <div class="modal-overlay" v-if="showDetailModal" @click="closeDetailModal">
      <div class="modal-content" @click.stop>
        <div class="modal-header">
          <h2 class="modal-title">订单详情</h2>
          <button class="modal-close" @click="closeDetailModal">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M18 6L6 18M6 6L18 18" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>
          </button>
        </div>
        <div class="modal-body" v-if="currentDetailOrder">
          <div class="detail-section">
            <h3 class="section-title">基本信息</h3>
            <div class="detail-item">
              <span class="item-label">订单号：</span>
              <span class="item-value">{{ currentDetailOrder.orderNumber }}</span>
            </div>
            <div class="detail-item">
              <span class="item-label">创建时间：</span>
              <span class="item-value">{{ currentDetailOrder.createTime }}</span>
            </div>
            <div class="detail-item">
              <span class="item-label">订单状态：</span>
              <span class="item-value status-badge" :class="'status-' + currentDetailOrder.statusClass">{{ currentDetailOrder.status }}</span>
            </div>
          </div>
          
          <div class="detail-section">
            <h3 class="section-title">路线信息</h3>
            <div class="route-detail">
              <div class="route-point start">
                <div class="point-icon">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M12 22C17.5228 22 22 17.5228 22 12C22 6.47715 17.5228 2 12 2C6.47715 2 2 6.47715 2 12C2 17.5228 6.47715 22 12 22Z" stroke="#1890ff" stroke-width="2"/>
                    <path d="M12 16V12" stroke="#1890ff" stroke-width="2" stroke-linecap="round"/>
                    <path d="M12 8H12.01" stroke="#1890ff" stroke-width="2" stroke-linecap="round"/>
                  </svg>
                </div>
                <div class="point-info">
                  <p class="point-label">装货点</p>
                  <p class="point-address">{{ currentDetailOrder.startAddress }}</p>
                </div>
              </div>
              <div class="route-line"></div>
              <div class="route-point end">
                <div class="point-icon">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M21 10C21 14.9706 16.9706 19 12 19C7.02944 19 3 14.9706 3 10C3 5.02944 7.02944 1 12 1C16.9706 1 21 5.02944 21 10Z" stroke="#ff4d4f" stroke-width="2"/>
                    <path d="M12 13C13.6569 13 15 11.6569 15 10C15 8.34315 13.6569 7 12 7C10.3431 7 9 8.34315 9 10C9 11.6569 10.3431 13 12 13Z" fill="#ff4d4f"/>
                  </svg>
                </div>
                <div class="point-info">
                  <p class="point-label">卸货点</p>
                  <p class="point-address">{{ currentDetailOrder.endAddress }}</p>
                </div>
              </div>
            </div>
          </div>
          
          <div class="detail-section">
            <h3 class="section-title">货物信息</h3>
            <div class="detail-item">
              <span class="item-label">货物名称：</span>
              <span class="item-value">{{ currentDetailOrder.cargoName }}</span>
            </div>
            <div class="detail-item">
              <span class="item-label">货物详情：</span>
              <span class="item-value">{{ currentDetailOrder.cargoDetail }}</span>
            </div>
          </div>
          
          <div class="detail-section">
            <h3 class="section-title">费用信息</h3>
            <div class="detail-item">
              <span class="item-label">运费：</span>
              <span class="item-value freight">{{ currentDetailOrder.freight }}</span>
            </div>
          </div>
        </div>
        <div class="modal-footer">
          <button class="modal-button" @click="closeDetailModal">关闭</button>
        </div>
      </div>
    </div>
    
    <!-- 结算申请模态弹窗 -->
    <div class="modal-overlay" v-if="showSettlementModal" @click="closeSettlementModal">
      <div class="modal-content" @click.stop>
        <div class="modal-header">
          <h2 class="modal-title">申请结算</h2>
          <button class="modal-close" @click="closeSettlementModal">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M18 6L6 18M6 6L18 18" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>
          </button>
        </div>
        <div class="modal-body" v-if="currentSettlementOrder">
          <div class="settlement-info">
            <h3 class="settlement-title">结算信息确认</h3>
            <p class="settlement-description">请确认以下订单信息无误后，点击提交结算申请</p>
            
            <div class="settlement-details">
              <div class="detail-row">
                <span class="detail-label">订单号：</span>
                <span class="detail-value">{{ currentSettlementOrder.orderNumber }}</span>
              </div>
              <div class="detail-row">
                <span class="detail-label">结算金额：</span>
                <span class="detail-value amount">{{ currentSettlementOrder.freight }}</span>
              </div>
              <div class="detail-row">
                <span class="detail-label">货物名称：</span>
                <span class="detail-value">{{ currentSettlementOrder.cargoName }}</span>
              </div>
              <div class="detail-row">
                <span class="detail-label">起止地点：</span>
                <span class="detail-value">{{ currentSettlementOrder.startAddress }} - {{ currentSettlementOrder.endAddress }}</span>
              </div>
            </div>
            
            <div class="settlement-tips">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M12 22C17.5228 22 22 17.5228 22 12C22 6.47715 17.5228 2 12 2C6.47715 2 2 6.47715 2 12C2 17.5228 6.47715 22 12 22Z" stroke="#faad14" stroke-width="2"/>
                <path d="M12 8V12" stroke="#faad14" stroke-width="2" stroke-linecap="round"/>
                <path d="M12 16H12.01" stroke="#faad14" stroke-width="2" stroke-linecap="round"/>
              </svg>
              <p>结算申请提交后，将在1-3个工作日内完成审核，请耐心等待</p>
            </div>
          </div>
        </div>
        <div class="modal-footer settlement-footer">
          <button class="modal-button secondary" @click="closeSettlementModal">取消</button>
          <button class="modal-button primary" @click="submitSettlement">提交结算申请</button>
        </div>
      </div>
    </div>
    
    <!-- 删除确认模态弹窗 -->
    <div class="modal-overlay" v-if="showDeleteConfirmModal" @click="closeDeleteConfirmModal">
      <div class="modal-content" @click.stop>
        <div class="modal-header">
          <h2 class="modal-title">确认删除</h2>
          <button class="modal-close" @click="closeDeleteConfirmModal">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M18 6L6 18M6 6L18 18" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>
          </button>
        </div>
        <div class="modal-body" v-if="currentDeleteOrder">
          <div class="delete-confirm-info">
            <div class="delete-icon">
              <svg width="48" height="48" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M12 22C17.5228 22 22 17.5228 22 12C22 6.47715 17.5228 2 12 2C6.47715 2 2 6.47715 2 12C2 17.5228 6.47715 22 12 22Z" stroke="#ff4d4f" stroke-width="2"/>
                <path d="M12 8V12" stroke="#ff4d4f" stroke-width="2" stroke-linecap="round"/>
                <path d="M12 16H12.01" stroke="#ff4d4f" stroke-width="2" stroke-linecap="round"/>
              </svg>
            </div>
            <h3 class="delete-title">确定要删除该订单吗？</h3>
            <p class="delete-description">删除后将无法恢复，订单信息将被永久移除。</p>
            
            <div class="delete-order-details">
              <p class="delete-order-number">订单号：{{ currentDeleteOrder.orderNumber }}</p>
              <p class="delete-order-route">{{ currentDeleteOrder.startAddress }} - {{ currentDeleteOrder.endAddress }}</p>
            </div>
          </div>
        </div>
        <div class="modal-footer delete-footer">
          <button class="modal-button secondary" @click="closeDeleteConfirmModal">取消</button>
          <button class="modal-button danger" @click="confirmDeleteOrder">确认删除</button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'
import { myOrders, updateOrderStatus, deleteOrder } from '../../services/orderService.js'

const router = useRouter()

// 搜索关键词
const searchKeyword = ref('')

// 选中的筛选条件
const selectedFilter = ref('all')
// 使用对象存储每个订单的处理状态，键为订单ID字符串，值为是否处理中
const processingOrders = ref({})

// 筛选后的订单
const filteredOrders = computed(() => {
  let filtered = myOrders.value
  
  // 始终排除"待接单"状态的订单
  filtered = filtered.filter(order => order.status !== '待接单')
  
  // 按状态筛选
  if (selectedFilter.value !== 'all') {
    const statusMap = {
      transporting: '运输中',
      completed: '已完成',
      cancelled: '已取消'
    }
    filtered = filtered.filter(order => order.status === statusMap[selectedFilter.value])
  }
  
  // 按关键词搜索
  if (searchKeyword.value) {
    const keyword = searchKeyword.value.toLowerCase()
    filtered = filtered.filter(order => 
      order.orderNumber.toLowerCase().includes(keyword) ||
      order.startAddress.toLowerCase().includes(keyword) ||
      order.endAddress.toLowerCase().includes(keyword) ||
      order.cargoName.toLowerCase().includes(keyword)
    )
  }
  
  return filtered
})

// 选择筛选条件
function selectFilter(filter) {
  selectedFilter.value = filter
}

// 刷新订单
function refreshOrders() {
  // 添加刷新动画效果
  const refreshButton = document.querySelector('.refresh-button');
  if (refreshButton) {
    refreshButton.style.transition = 'transform 0.5s ease';
    refreshButton.style.transform = 'rotate(180deg)';
    
    setTimeout(() => {
      refreshButton.style.transform = 'rotate(0deg)';
      
      // 模拟刷新成功
      alert('订单已刷新，查看最新订单状态');
    }, 500);
  }
}

// 用于详情弹窗的状态
const showDetailModal = ref(false)
const currentDetailOrder = ref(null)

// 用于结算弹窗的状态
const showSettlementModal = ref(false)
const currentSettlementOrder = ref(null)

// 用于删除确认弹窗的状态
const showDeleteConfirmModal = ref(false)
const currentDeleteOrder = ref(null)

// 处理订单操作
function handleAction(orderId, actionType) {
  // 检查此订单是否正在处理中，防止重复点击
  if (processingOrders.value[orderId]) {
    return;
  }
  
  const order = myOrders.value.find(o => o.id === orderId)
  if (!order) return;
  
  // 设置此订单为处理中状态
  processingOrders.value[orderId] = true;
  
  // 添加操作延迟，模拟网络请求
  setTimeout(() => {
    if (actionType === 'primary') {
      if (order.status === '待接单') {
        // 接单操作 - 更新状态为运输中
        const success = updateOrderStatus(orderId, '运输中');
        if (success) {
          // 添加状态变化动画效果
          const orderElement = document.querySelector(`[data-order-id="${orderId}"]`);
          if (orderElement) {
            orderElement.style.backgroundColor = '#e6f7ff';
            setTimeout(() => {
              orderElement.style.backgroundColor = '';
            }, 1000);
          }
          alert(`已接单：${order.orderNumber}\n订单状态已更新为运输中`);
        }
      } else if (order.status === '运输中') {
        // 查看详情操作 - 打开模态弹窗
        currentDetailOrder.value = order;
        showDetailModal.value = true;
      }
    } else if (actionType === 'default') {
      if (order.status === '运输中') {
        // 开始导航操作 - 跳转到导航页面
        router.push({
          path: '/driver/navigation',
          query: {
            orderId: order.id,
            orderNumber: order.orderNumber,
            startAddress: order.startAddress,
            endAddress: order.endAddress,
            cargoName: order.cargoName,
            cargoDetail: order.cargoDetail
          }
        });
      } else if (order.status === '已完成') {
        // 申请结算操作 - 打开结算弹窗
        openSettlementModal(order);
      } else {
        // 查看详情操作 - 打开模态弹窗
        currentDetailOrder.value = order;
        showDetailModal.value = true;
      }
    } else if (actionType === 'danger') {
      // 删除订单操作 - 打开删除确认弹窗
      currentDeleteOrder.value = order;
      showDeleteConfirmModal.value = true;
    }
    
    // 重置此订单的处理状态
    processingOrders.value[orderId] = false;
  }, 600); // 模拟600ms的网络延迟
}

// 确认删除订单
function confirmDeleteOrder() {
  if (!currentDeleteOrder.value) return;
  
  const orderId = currentDeleteOrder.value.id;
  const orderNumber = currentDeleteOrder.value.orderNumber;
  
  // 执行删除操作
  const success = deleteOrder(orderId);
  
  if (success) {
    // 添加删除成功的动画效果
    const orderElement = document.querySelector(`[data-order-id="${orderId}"]`);
    if (orderElement) {
      orderElement.style.transition = 'all 0.5s ease';
      orderElement.style.opacity = '0';
      orderElement.style.height = '0';
      orderElement.style.marginBottom = '0';
      orderElement.style.padding = '0';
      orderElement.style.overflow = 'hidden';
      
      // 1秒后完全移除元素
      setTimeout(() => {
        orderElement.remove();
      }, 500);
    }
    
    // 关闭确认弹窗
    closeDeleteConfirmModal();
  }
}

// 关闭删除确认弹窗
function closeDeleteConfirmModal() {
  showDeleteConfirmModal.value = false;
  currentDeleteOrder.value = null;
}

// 关闭详情弹窗
function closeDetailModal() {
  showDetailModal.value = false;
  currentDetailOrder.value = null;
}

// 打开结算弹窗
function openSettlementModal(order) {
  currentSettlementOrder.value = order;
  showSettlementModal.value = true;
}

// 关闭结算弹窗
function closeSettlementModal() {
  showSettlementModal.value = false;
  currentSettlementOrder.value = null;
}

// 提交结算申请
function submitSettlement() {
  if (!currentSettlementOrder.value) return;
  
  // 模拟提交结算申请的网络请求
  setTimeout(() => {
    // 提交成功后直接关闭弹窗，不显示alert提示
    closeSettlementModal();
  }, 800);
}
</script>

<style scoped>
:root {
  --primary-color: #1890ff;
  --white: #ffffff;
  --border-color: #d9d9d9;
  --text-secondary: #8c8c8c;
  --text-color: #333333;
  --bg-color: #f5f5f5;
}

.driver-my-orders-container {
  height: 100%;
  display: flex;
  flex-direction: column;
  background-color: var(--bg-color);
}

/* 页面头部 - 固定定位 */
.page-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 16px;
  background-color: var(--white);
  border-bottom: 1px solid var(--border-color);
}

.refresh-button {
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

.refresh-button:hover {
  background-color: #e8e8e8;
}

/* 搜索框区域 - 固定在头部下方 */
.search-container {
  padding: 16px;
  padding-top: 12px;
  background-color: var(--white);
  border-bottom: 1px solid var(--border-color);
}

.search-input-wrapper {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 8px 12px;
  background-color: var(--bg-color);
  border: 1px solid var(--border-color);
  border-radius: 8px;
}

.search-input {
  flex: 1;
  border: none;
  outline: none;
  font-size: 14px;
  color: var(--text-color);
  background-color: transparent;
}

/* 订单筛选 - 固定在搜索框下方 */
.order-filters {
  display: flex;
  gap: 8px;
  padding: 12px 16px;
  padding-bottom: 8px;
  background-color: var(--white);
  border-bottom: 1px solid var(--border-color);
  overflow-x: auto;
  position: relative;
  z-index: 100;
}

.order-filters::-webkit-scrollbar {
  height: 4px;
}

.order-filters::-webkit-scrollbar-thumb {
  background-color: var(--border-color);
  border-radius: 2px;
}

.filter-button {
  padding: 8px 16px;
  background-color: var(--white);
  border: 1px solid var(--border-color);
  border-radius: 20px;
  font-size: 14px;
  color: var(--text-secondary);
  cursor: pointer;
  transition: all 0.3s ease;
  white-space: nowrap;
}

.filter-button:hover {
  border-color: var(--primary-color);
  color: var(--primary-color);
}

.filter-button.active {
  background-color: var(--primary-color);
  border-color: var(--primary-color);
  color: white;
}

/* 订单列表区域 - 可滚动部分 */
.order-list-container {
  flex: 1;
  overflow-y: auto;
  padding: 16px;
  padding-bottom: 80px; /* 为固定的tabbar留出足够空间 */
}

.order-list {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.order-item {
  background-color: var(--white);
  border-radius: 12px;
  padding: 16px;
  margin-bottom: 12px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);
}

.order-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 16px;
}

.order-number {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.order-number span {
  font-size: 14px;
  color: var(--text-secondary);
}

.order-time {
  font-size: 12px !important;
}

.order-status {
  padding: 4px 8px;
  border-radius: 12px;
  font-size: 12px;
  font-weight: 500;
}

.status-pending {
  background-color: #fff1f0;
  color: #ff4d4f;
}

.status-transporting {
  background-color: #e6f7ff;
  color: #1890ff;
}

.status-completed {
  background-color: #f6ffed;
  color: #52c41a;
}

.status-cancelled {
  background-color: #f5f5f5;
  color: #8c8c8c;
}

/* 订单路线 */
.order-route {
  position: relative;
  padding-left: 20px;
  margin-bottom: 16px;
}

.route-point {
  display: flex;
  align-items: flex-start;
  gap: 8px;
  position: relative;
}

.route-point.start-point {
  margin-bottom: 12px;
}

.point-address {
  flex: 1;
}

.address-line {
  font-size: 14px;
  color: var(--text-color);
  line-height: 1.4;
  margin: 0;
}

.route-line {
  position: absolute;
  top: 12px;
  left: 5px;
  width: 2px;
  height: calc(100% - 24px);
  background-color: var(--border-color);
  z-index: 0;
}

/* 货物信息 */
.order-cargo {
  margin-bottom: 16px;
}

.cargo-info {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.cargo-name {
  font-size: 14px;
  font-weight: 500;
  color: var(--text-color);
}

.cargo-detail {
  font-size: 12px;
  color: var(--text-secondary);
}

/* 支付信息 */
.order-payment {
  margin-bottom: 16px;
}

.payment-info {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.payment-label {
  font-size: 14px;
  color: var(--text-secondary);
}

.payment-amount {
  font-size: 16px;
  font-weight: 600;
  color: var(--primary-color);
}

/* 订单操作 */
.order-actions {
  display: flex;
  gap: 8px;
}

.action-button {
  flex: 1;
  padding: 8px 16px;
  border: none;
  border-radius: 8px;
  font-size: 14px;
  cursor: pointer;
  transition: all 0.3s ease;
}

.action-button.primary {
  background-color: var(--primary-color);
  color: white;
}

.action-button.primary:hover {
  background-color: #0078d7;
}

.action-button.default {
  background-color: #f5f5f5;
  color: var(--text-secondary);
}

.action-button.default:hover {
  background-color: #e8e8e8;
}

.action-button.danger {
  background-color: #fff1f0;
  color: #ff4d4f;
}

.action-button.danger:hover {
  background-color: #fff1f0;
  color: #cf1322;
}

.action-button:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

.action-button.loading::after {
  content: '';
  display: inline-block;
  width: 12px;
  height: 12px;
  margin-left: 8px;
  border: 2px solid rgba(255, 255, 255, 0.3);
  border-radius: 50%;
  border-top-color: white;
  animation: spin 0.8s linear infinite;
}

.action-button.default.loading::after {
  border-color: rgba(140, 140, 140, 0.3);
  border-top-color: #8c8c8c;
}

@keyframes spin {
  to {
    transform: rotate(360deg);
  }
}

/* 空状态 */
.empty-state {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 60px 20px;
  color: var(--text-secondary);
}

.empty-text {
  margin-top: 16px;
  font-size: 14px;
}

/* 模态弹窗样式 */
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
  padding: 20px;
  animation: fadeIn 0.2s ease-out;
}

/* 删除确认弹窗样式 */
.delete-confirm-info {
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  padding: 20px 0;
}

.delete-icon {
  margin-bottom: 20px;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 64px;
  height: 64px;
  border-radius: 50%;
  background-color: #fff1f0;
}

.delete-title {
  font-size: 18px;
  font-weight: 600;
  color: var(--text-color);
  margin-bottom: 8px;
}

.delete-description {
  font-size: 14px;
  color: var(--text-secondary);
  margin-bottom: 20px;
  line-height: 1.5;
}

.delete-order-details {
  width: 100%;
  padding: 16px;
  background-color: #f5f5f5;
  border-radius: 8px;
  text-align: left;
}

.delete-order-number {
  font-size: 14px;
  color: var(--text-color);
  margin-bottom: 8px;
}

.delete-order-route {
  font-size: 14px;
  color: var(--text-secondary);
  line-height: 1.4;
}

.delete-footer {
  border-top: 1px solid var(--border-color);
  padding: 16px 20px;
  display: flex;
  justify-content: flex-end;
  gap: 12px;
}

.modal-content {
  background-color: white;
  border-radius: 12px;
  width: 100%;
  max-width: 500px;
  max-height: 80vh;
  overflow-y: auto;
  animation: slideIn 0.3s ease-out;
}

@keyframes fadeIn {
  from {
    opacity: 0;
  }
  to {
    opacity: 1;
  }
}

@keyframes slideIn {
  from {
    opacity: 0;
    transform: translateY(-20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.modal-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 20px;
  border-bottom: 1px solid var(--border-color);
}

.modal-title {
  font-size: 18px;
  font-weight: 600;
  color: var(--text-color);
  margin: 0;
}

.modal-close {
  background: none;
  border: none;
  color: var(--text-secondary);
  cursor: pointer;
  padding: 4px;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: color 0.3s ease;
}

.modal-close:hover {
  color: var(--text-color);
}

.modal-body {
  padding: 20px;
}

.detail-section {
  margin-bottom: 20px;
}

.section-title {
  font-size: 16px;
  font-weight: 500;
  color: var(--text-color);
  margin-bottom: 12px;
}

.detail-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 8px 0;
  border-bottom: 1px solid #f0f0f0;
}

.detail-item:last-child {
  border-bottom: none;
}

.item-label {
  font-size: 14px;
  color: var(--text-secondary);
}

.item-value {
  font-size: 14px;
  color: var(--text-color);
  text-align: right;
}

.status-badge {
  padding: 4px 8px;
  border-radius: 12px;
  font-size: 12px;
  font-weight: 500;
}

/* 路线详情样式 */
.route-detail {
  position: relative;
  padding-left: 24px;
}

.route-point {
  display: flex;
  gap: 12px;
  margin-bottom: 16px;
  position: relative;
}

.route-point.end {
  margin-bottom: 0;
}

.point-icon {
  flex-shrink: 0;
  width: 24px;
  height: 24px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.point-info {
  flex: 1;
}

.point-label {
  font-size: 12px;
  color: var(--text-secondary);
  margin: 0 0 4px 0;
}

.point-address {
  font-size: 14px;
  color: var(--text-color);
  margin: 0;
  line-height: 1.4;
}

.route-line {
  position: absolute;
  top: 24px;
  left: 36px;
  width: 2px;
  height: calc(100% - 48px);
  background-color: var(--border-color);
  z-index: 0;
}

.freight {
  font-size: 16px;
  font-weight: 600;
  color: var(--primary-color);
}

.modal-footer {
  padding: 20px;
  border-top: 1px solid var(--border-color);
  display: flex;
  justify-content: flex-end;
}

.modal-button {
  padding: 8px 20px;
  background-color: var(--primary-color);
  color: white;
  border: none;
  border-radius: 8px;
  font-size: 14px;
  cursor: pointer;
  transition: all 0.3s ease;
  margin-left: 8px;
}

.modal-button:hover {
  background-color: #0078d7;
}

.modal-button.secondary {
  background-color: #f5f5f5;
  color: var(--text-secondary);
  margin-left: 0;
}

.modal-button.secondary:hover {
  background-color: #e8e8e8;
  color: var(--text-color);
}

.modal-button.primary {
  background-color: var(--primary-color);
  color: white;
}

.modal-button.primary:hover {
  background-color: #0078d7;
}

/* 结算弹窗特有样式 */
.settlement-info {
  text-align: center;
}

.settlement-title {
  font-size: 16px;
  font-weight: 600;
  color: var(--text-color);
  margin: 0 0 8px 0;
}

.settlement-description {
  font-size: 14px;
  color: var(--text-secondary);
  margin: 0 0 24px 0;
}

.settlement-details {
  background-color: #fafafa;
  border-radius: 8px;
  padding: 20px;
  margin-bottom: 20px;
  text-align: left;
}

.detail-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 10px 0;
  border-bottom: 1px solid #f0f0f0;
}

.detail-row:last-child {
  border-bottom: none;
}

.detail-label {
  font-size: 14px;
  color: var(--text-secondary);
}

.detail-value {
  font-size: 14px;
  color: var(--text-color);
  text-align: right;
}

.detail-value.amount {
  font-size: 18px;
  font-weight: 600;
  color: var(--primary-color);
}

.settlement-tips {
  display: flex;
  align-items: flex-start;
  gap: 8px;
  background-color: #fffbe6;
  border: 1px solid #ffe58f;
  border-radius: 8px;
  padding: 12px;
  color: #fa8c16;
  font-size: 13px;
}

.settlement-tips svg {
  flex-shrink: 0;
  margin-top: 1px;
}

.settlement-tips p {
  margin: 0;
  text-align: left;
  line-height: 1.5;
}

.settlement-footer {
  justify-content: space-between;
}

.settlement-footer .modal-button {
  flex: 1;
  margin-left: 12px;
}

.settlement-footer .modal-button:first-child {
  margin-left: 0;
}
</style>