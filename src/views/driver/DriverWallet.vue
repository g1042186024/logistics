<template>
  <div class="driver-wallet-container">
    <div class="header">
      <button class="back-button" @click="goBack">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M15 18L9 12L15 6" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
        </svg>
      </button>
      <h1 class="title">我的钱包</h1>
    </div>

    <!-- 钱包概览 -->
    <div class="wallet-overview">
      <div class="balance-section">
        <p class="balance-label">账户余额 (元)</p>
        <p class="balance-amount">{{ balance }}</p>
        <div class="balance-hint">
          <span>可提现余额: ¥{{ availableBalance }}</span>
        </div>
      </div>
      <div class="wallet-actions">
        <button class="action-button withdraw" @click="showWithdrawModal">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M12 20V10" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
            <path d="M7 15L12 10L17 15" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
          </svg>
          提现
        </button>
        <button class="action-button deposit">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M12 14V20" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
            <path d="M7 17L12 22L17 17" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
          </svg>
          充值
        </button>
      </div>
    </div>

    <!-- 提现方式 -->
    <div class="withdrawal-methods">
      <h3 class="section-title">提现方式</h3>
      <div class="method-list">
        <div class="method-item" :class="{ active: selectedMethod === 'alipay' }" @click="selectMethod('alipay')">
          <div class="method-icon alipay"></div>
          <span class="method-name">支付宝</span>
          <div class="method-detail">已绑定: zhang***@example.com</div>
          <div v-if="selectedMethod === 'alipay'" class="method-check">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M20 6L9 17L4 12" stroke="#1890ff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>
          </div>
        </div>
        <div class="method-item" :class="{ active: selectedMethod === 'wechat' }" @click="selectMethod('wechat')">
          <div class="method-icon wechat"></div>
          <span class="method-name">微信支付</span>
          <div class="method-detail">已绑定: 张**</div>
          <div v-if="selectedMethod === 'wechat'" class="method-check">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M20 6L9 17L4 12" stroke="#1890ff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>
          </div>
        </div>
        <div class="method-item" :class="{ active: selectedMethod === 'bank' }" @click="selectMethod('bank')">
          <div class="method-icon bank"></div>
          <span class="method-name">银行卡</span>
          <div class="method-detail">已绑定: 招商银行(****1234)</div>
          <div v-if="selectedMethod === 'bank'" class="method-check">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M20 6L9 17L4 12" stroke="#1890ff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>
          </div>
        </div>
      </div>
    </div>

    <!-- 交易记录 -->
    <div class="transaction-section">
      <div class="section-header">
        <h3 class="section-title">交易记录</h3>
        <button class="view-all-button" @click="viewAllTransactions">查看全部</button>
      </div>
      <div class="transaction-list">
        <div v-for="transaction in recentTransactions" :key="transaction.id" class="transaction-item">
          <div class="transaction-icon" :class="transaction.type">
            <svg v-if="transaction.type === 'income'" width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M12 20V10" stroke="#52c41a" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
              <path d="M7 15L12 10L17 15" stroke="#52c41a" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>
            <svg v-else-if="transaction.type === 'expense'" width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M12 14V4" stroke="#ff4d4f" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
              <path d="M7 9L12 4L17 9" stroke="#ff4d4f" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>
            <svg v-else width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M20 10H4M20 16H4M20 4H4" stroke="#1890ff" stroke-width="2" stroke-linecap="round"/>
            </svg>
          </div>
          <div class="transaction-info">
            <div class="transaction-title">
              <span class="title-text">{{ transaction.title }}</span>
              <span class="transaction-amount" :class="transaction.type">
                {{ transaction.type === 'income' ? '+' : '-' }}{{ transaction.amount }}
              </span>
            </div>
            <div class="transaction-meta">
              <span class="transaction-time">{{ transaction.time }}</span>
              <span class="transaction-status">{{ transaction.status }}</span>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- 提现弹窗 -->
    <div v-if="showWithdraw" class="modal-overlay" @click="closeWithdrawModal">
      <div class="modal-content" @click.stop>
        <div class="modal-header">
          <h3 class="modal-title">提现</h3>
          <button class="close-button" @click="closeWithdrawModal">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M18 6L6 18M6 6L18 18" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>
          </button>
        </div>
        <div class="modal-body">
          <div class="withdraw-form">
            <div class="form-group">
              <label class="form-label">提现金额</label>
              <div class="amount-input-wrapper">
                <span class="amount-symbol">¥</span>
                <input 
                  type="number" 
                  class="amount-input" 
                  v-model="withdrawAmount" 
                  placeholder="请输入提现金额"
                  min="100"
                  :max="parseInt(availableBalance.replace(/,/g, ''))"
                />
              </div>
              <div class="amount-hint">
                <span>最低提现金额: ¥100</span>
                <button class="all-amount-button" @click="withdrawAll">全部提现</button>
              </div>
            </div>
            <div class="form-group">
              <label class="form-label">提现方式</label>
              <div class="withdraw-method">
                <div class="method-icon" :class="selectedMethod"></div>
                <span class="method-name">
                  {{ selectedMethod === 'alipay' ? '支付宝 (zhang***@example.com)' : 
                     selectedMethod === 'wechat' ? '微信支付 (张**)' : 
                     '招商银行 (****1234)' }}
                </span>
              </div>
            </div>
            <div class="fee-info">
              <span>提现手续费: 0元</span>
              <span>预计到账时间: 今日24:00前</span>
            </div>
          </div>
        </div>
        <div class="modal-footer">
          <button class="cancel-button" @click="closeWithdrawModal">取消</button>
          <button 
            class="confirm-button" 
            @click="confirmWithdrawal" 
            :disabled="!isValidWithdrawal"
          >
            确认提现
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()

// 返回上一页
const goBack = () => {
  router.back()
}

// 钱包余额
const balance = ref('5,280.00')
const availableBalance = ref('5,280.00')

// 提现方式
const selectedMethod = ref('alipay')

// 提现弹窗相关
const showWithdraw = ref(false)
const withdrawAmount = ref('')

// 最近交易记录
const recentTransactions = ref([
  {
    id: 1,
    title: '订单收入 (WL20230414003)',
    amount: '2,500.00',
    time: '2023-04-15 16:30',
    status: '已完成',
    type: 'income'
  },
  {
    id: 2,
    title: '提现 (支付宝)',
    amount: '1,000.00',
    time: '2023-04-10 10:20',
    status: '已完成',
    type: 'expense'
  },
  {
    id: 3,
    title: '订单收入 (WL20230408002)',
    amount: '800.00',
    time: '2023-04-09 14:15',
    status: '已完成',
    type: 'income'
  },
  {
    id: 4,
    title: '订单收入 (WL20230405001)',
    amount: '1,200.00',
    time: '2023-04-06 09:45',
    status: '已完成',
    type: 'income'
  }
])

// 检查提现金额是否有效
const isValidWithdrawal = computed(() => {
  const amount = parseInt(withdrawAmount.value)
  const minAmount = 100
  const maxAmount = parseInt(availableBalance.value.replace(/,/g, ''))
  return !isNaN(amount) && amount >= minAmount && amount <= maxAmount
})

// 选择提现方式
function selectMethod(method) {
  selectedMethod.value = method
}

// 显示提现弹窗
function showWithdrawModal() {
  showWithdraw.value = true
  withdrawAmount.value = ''
}

// 关闭提现弹窗
function closeWithdrawModal() {
  showWithdraw.value = false
}

// 全部提现
function withdrawAll() {
  withdrawAmount.value = availableBalance.value.replace(/,/g, '')
}

// 确认提现
function confirmWithdrawal() {
  if (isValidWithdrawal.value) {
    // 实际应用中应该调用提现接口
    alert(`确认提现 ${withdrawAmount.value} 元到 ${selectedMethod.value === 'alipay' ? '支付宝' : selectedMethod.value === 'wechat' ? '微信支付' : '银行卡'}`)
    closeWithdrawModal()
  }
}

// 查看全部交易记录
function viewAllTransactions() {
  // 实际应用中应该跳转到交易记录列表页
  alert('查看全部交易记录')
}
</script>

<style scoped>
.driver-wallet-container {
  height: 100%;
  display: flex;
  flex-direction: column;
  overflow-y: auto;
  padding: 16px;
}

.header {
  display: flex;
  justify-content: center;
  align-items: center;
  margin-bottom: 20px;
  position: relative;
}

.back-button {
  position: absolute;
  left: 0;
  background: none;
  border: none;
  color: var(--text-color);
  cursor: pointer;
  padding: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.back-button:hover {
  color: var(--primary-color);
}

/* 钱包概览 */
.wallet-overview {
  background-color: var(--white);
  border-radius: 12px;
  padding: 20px;
  margin-bottom: 20px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);
}

.balance-section {
  text-align: center;
  margin-bottom: 20px;
}

.balance-label {
  font-size: 14px;
  color: var(--text-secondary);
  margin-bottom: 8px;
}

.balance-amount {
  font-size: 32px;
  font-weight: 600;
  color: var(--text-color);
  margin-bottom: 8px;
}

.balance-hint {
  font-size: 12px;
  color: var(--text-secondary);
}

.wallet-actions {
  display: flex;
  gap: 16px;
}

.action-button {
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  padding: 12px;
  border: none;
  border-radius: 8px;
  font-size: 14px;
  cursor: pointer;
  transition: all 0.3s ease;
}

.action-button.withdraw {
  background-color: var(--primary-color);
  color: white;
}

.action-button.withdraw:hover {
  background-color: #0078d7;
}

.action-button.deposit {
  background-color: #f5f5f5;
  color: var(--text-secondary);
}

.action-button.deposit:hover {
  background-color: #e8e8e8;
}

/* 提现方式 */
.withdrawal-methods {
  background-color: var(--white);
  border-radius: 12px;
  padding: 16px;
  margin-bottom: 20px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);
}

.section-title {
  font-size: 16px;
  font-weight: 500;
  color: var(--text-color);
  margin-bottom: 16px;
}

.method-list {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.method-item {
  display: flex;
  align-items: center;
  padding: 12px;
  border: 1px solid var(--border-color);
  border-radius: 8px;
  cursor: pointer;
  transition: all 0.3s ease;
}

.method-item:hover {
  border-color: var(--primary-color);
  background-color: #f0f7ff;
}

.method-item.active {
  border-color: var(--primary-color);
  background-color: #f0f7ff;
}

.method-icon {
  width: 36px;
  height: 36px;
  border-radius: 6px;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-right: 12px;
}

.method-icon.alipay {
  background-color: #1677ff;
  background-image: url('data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="24" height="24"><path fill="white" d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm4.2 15.8H7.8c-.5 0-.9-.4-.9-.9s.4-.9.9-.9h8.4c.5 0 .9.4.9.9s-.4.9-.9.9zm0-3.6H7.8c-.5 0-.9-.4-.9-.9s.4-.9.9-.9h8.4c.5 0 .9.4.9.9s-.4.9-.9.9zm0-3.6H7.8c-.5 0-.9-.4-.9-.9s.4-.9.9-.9h8.4c.5 0 .9.4.9.9s-.4.9-.9.9z"/></svg>');
  background-size: 20px;
  background-repeat: no-repeat;
  background-position: center;
}

.method-icon.wechat {
  background-color: #07c160;
  background-image: url('data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="24" height="24"><path fill="white" d="M18.76 11.19a1 1 0 0 0-.75-.62C16.69 10 12 10 12 10s-4.69 0-6 .57a1 1 0 0 0-.76.62 1 1 0 0 0 .17 1.07l1.93 1.68a1 1 0 0 0 .72.29c1.13-.17 1.7-.5 2.42-.5 1.23 0 1.95.74 2.94.74s1.7-.74 2.94-.74c.72 0 1.3.33 2.42.5a1 1 0 0 0 .72-.29l1.93-1.68a1 1 0 0 0 .17-1.07zm-2.27 2.02a1.5 1.5 0 0 1-1.18-.32c-.3-.27-.87-.64-1.9-.64-.99 0-1.55.37-1.87.64a1.5 1.5 0 0 1-2.38-1.5c.16-.63.42-1.24.77-1.79C8.67 10.24 10.45 10 12 10s3.33.24 4.5 1.6a1.5 1.5 0 0 1-.52 2.01z"/></svg>');
  background-size: 20px;
  background-repeat: no-repeat;
  background-position: center;
}

.method-icon.bank {
  background-color: #f5f5f5;
  background-image: url('data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="24" height="24"><path fill="#333" d="M5 3h14c1.1 0 2 .9 2 2v14c0 1.1-.9 2-2 2H5c-1.1 0-2-.9-2-2V5c0-1.1.9-2 2-2zm1 4v10h12V7H6zm2 2h8v2H8V9zm0 4h8v2H8v-2zm0 4h8v2H8v-2z"/></svg>');
  background-size: 20px;
  background-repeat: no-repeat;
  background-position: center;
}

.method-name {
  font-size: 14px;
  font-weight: 500;
  color: var(--text-color);
  margin-right: auto;
}

.method-detail {
  font-size: 12px;
  color: var(--text-secondary);
  margin-right: 12px;
}

.method-check {
  display: flex;
  align-items: center;
  justify-content: center;
}

/* 交易记录 */
.transaction-section {
  background-color: var(--white);
  border-radius: 12px;
  padding: 16px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);
}

.section-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 16px;
}

.view-all-button {
  padding: 4px 8px;
  background-color: transparent;
  border: none;
  font-size: 14px;
  color: var(--primary-color);
  cursor: pointer;
}

.transaction-list {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.transaction-item {
  display: flex;
  align-items: center;
  padding: 12px 0;
  border-bottom: 1px solid var(--border-color);
}

.transaction-item:last-child {
  border-bottom: none;
}

.transaction-icon {
  width: 40px;
  height: 40px;
  border-radius: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-right: 12px;
}

.transaction-icon.income {
  background-color: #f6ffed;
}

.transaction-icon.expense {
  background-color: #fff1f0;
}

.transaction-icon.system {
  background-color: #e6f7ff;
}

.transaction-info {
  flex: 1;
}

.transaction-title {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 4px;
}

.title-text {
  font-size: 14px;
  color: var(--text-color);
}

.transaction-amount {
  font-size: 14px;
  font-weight: 500;
}

.transaction-amount.income {
  color: #52c41a;
}

.transaction-amount.expense {
  color: #ff4d4f;
}

.transaction-amount.system {
  color: var(--primary-color);
}

.transaction-meta {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.transaction-time {
  font-size: 12px;
  color: var(--text-secondary);
}

.transaction-status {
  font-size: 12px;
  color: var(--text-secondary);
}

/* 提现弹窗 */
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

.modal-content {
  background-color: var(--white);
  border-radius: 12px;
  width: 90%;
  max-width: 400px;
  max-height: 80vh;
  overflow-y: auto;
}

.modal-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 16px;
  border-bottom: 1px solid var(--border-color);
}

.modal-title {
  font-size: 16px;
  font-weight: 500;
  color: var(--text-color);
}

.close-button {
  width: 32px;
  height: 32px;
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: transparent;
  border: none;
  border-radius: 6px;
  color: var(--text-secondary);
  cursor: pointer;
  transition: all 0.3s ease;
}

.close-button:hover {
  background-color: #f5f5f5;
}

.modal-body {
  padding: 16px;
}

.form-group {
  margin-bottom: 16px;
}

.form-label {
  display: block;
  font-size: 14px;
  color: var(--text-secondary);
  margin-bottom: 8px;
}

.amount-input-wrapper {
  display: flex;
  align-items: center;
  padding: 12px;
  border: 1px solid var(--border-color);
  border-radius: 8px;
  margin-bottom: 8px;
}

.amount-symbol {
  font-size: 16px;
  color: var(--text-secondary);
  margin-right: 8px;
}

.amount-input {
  flex: 1;
  border: none;
  outline: none;
  font-size: 16px;
  color: var(--text-color);
}

.amount-hint {
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-size: 12px;
  color: var(--text-secondary);
}

.all-amount-button {
  padding: 4px 8px;
  background-color: transparent;
  border: none;
  font-size: 12px;
  color: var(--primary-color);
  cursor: pointer;
}

.withdraw-method {
  display: flex;
  align-items: center;
  padding: 12px;
  border: 1px solid var(--border-color);
  border-radius: 8px;
}

.fee-info {
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding: 12px;
  background-color: #f5f5f5;
  border-radius: 8px;
  font-size: 12px;
  color: var(--text-secondary);
}

.modal-footer {
  display: flex;
  gap: 12px;
  padding: 16px;
  border-top: 1px solid var(--border-color);
}

.cancel-button,
.confirm-button {
  flex: 1;
  padding: 12px;
  border: none;
  border-radius: 8px;
  font-size: 14px;
  cursor: pointer;
  transition: all 0.3s ease;
}

.cancel-button {
  background-color: #f5f5f5;
  color: var(--text-secondary);
}

.cancel-button:hover {
  background-color: #e8e8e8;
}

.confirm-button {
  background-color: var(--primary-color);
  color: white;
}

.confirm-button:hover:not(:disabled) {
  background-color: #0078d7;
}

.confirm-button:disabled {
  background-color: #d9d9d9;
  cursor: not-allowed;
}
</style>