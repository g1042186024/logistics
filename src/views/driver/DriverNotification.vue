<template>
  <div class="notification-page">
    <!-- 头部导航 -->
    <div class="page-header">
      <button class="back-button" @click="goBack">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M15 18L9 12L15 6" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
        </svg>
      </button>
      <h1 class="page-title">消息通知</h1>
      <button class="clear-button" @click="clearAllNotifications">清空</button>
    </div>

    <!-- 主要内容 -->
    <div class="page-content">
      <!-- 消息分类 -->
      <div class="notification-tabs">
        <button class="tab-button active" @click="switchTab('all')">全部</button>
        <button class="tab-button" @click="switchTab('order')">订单消息</button>
        <button class="tab-button" @click="switchTab('system')">系统通知</button>
        <button class="tab-button" @click="switchTab('activity')">活动消息</button>
      </div>

      <!-- 消息列表 -->
      <div class="notification-list">
        <!-- 未读消息 -->
        <div class="notification-item unread" @click="markAsRead('1')">
          <div class="notification-icon order">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M8 17L12 21L16 17M21 12V7C21 4.23858 18.7614 2 16 2H8C5.23858 2 3 4.23858 3 7V18C3 20.7614 5.23858 23 8 23H16C18.7614 23 21 20.7614 21 18V17" stroke="#1890ff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>
          </div>
          <div class="notification-content">
            <div class="notification-header">
              <h3>订单已被接单</h3>
              <span class="notification-time">10分钟前</span>
            </div>
            <p class="notification-text">您发布的北京到上海的运输订单（订单号：OD20231120001）已被司机接单，司机正在前往装货地点。</p>
          </div>
          <div class="notification-unread-dot"></div>
        </div>

        <!-- 未读消息 -->
        <div class="notification-item unread" @click="markAsRead('2')">
          <div class="notification-icon system">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M12 22C17.5228 22 22 17.5228 22 12C22 6.47715 17.5228 2 12 2C6.47715 2 2 6.47715 2 12C2 17.5228 6.47715 22 12 22Z" stroke="#faad14" stroke-width="2" stroke-linecap="round"/>
              <path d="M12 8V12M12 16H12.01" stroke="#faad14" stroke-width="2" stroke-linecap="round"/>
            </svg>
          </div>
          <div class="notification-content">
            <div class="notification-header">
              <h3>系统维护通知</h3>
              <span class="notification-time">2小时前</span>
            </div>
            <p class="notification-text">尊敬的用户，我们将于今晚23:00-次日凌晨2:00进行系统维护，期间部分功能可能暂时无法使用，请您提前做好准备。</p>
          </div>
          <div class="notification-unread-dot"></div>
        </div>

        <!-- 已读消息 -->
        <div class="notification-item" @click="markAsRead('3')">
          <div class="notification-icon activity">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M19 10C19.6075 10 20.1406 10.2624 20.5303 10.6521C20.9199 11.0418 21.1823 11.5749 21.1823 12.1823C21.1823 12.7896 20.9199 13.3227 20.5303 13.7124C20.1406 14.102 19.6075 14.3644 19 14.3644C18.3925 14.3644 17.8594 14.102 17.4697 13.7124C17.0799 13.3227 16.8177 12.7896 16.8177 12.1823C16.8177 11.5749 17.0799 11.0418 17.4697 10.6521C17.8594 10.2624 18.3925 10 19 10Z" stroke="#52c41a" stroke-width="2"/>
              <path d="M12 22C17.5228 22 22 17.5228 22 12C22 6.47715 17.5228 2 12 2C6.47715 2 2 6.47715 2 12C2 17.5228 6.47715 22 12 22Z" stroke="#52c41a" stroke-width="2" stroke-linecap="round"/>
            </svg>
          </div>
          <div class="notification-content">
            <div class="notification-header">
              <h3>新手司机福利活动</h3>
              <span class="notification-time">昨天</span>
            </div>
            <p class="notification-text">新司机专享福利！完成首单运输即可获得200元新人奖励，更有机会参与抽奖赢取iPhone 14！</p>
          </div>
        </div>

        <!-- 已读消息 -->
        <div class="notification-item" @click="markAsRead('4')">
          <div class="notification-icon order">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M8 17L12 21L16 17M21 12V7C21 4.23858 18.7614 2 16 2H8C5.23858 2 3 4.23858 3 7V18C3 20.7614 5.23858 23 8 23H16C18.7614 23 21 20.7614 21 18V17" stroke="#1890ff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>
          </div>
          <div class="notification-content">
            <div class="notification-header">
              <h3>订单已完成</h3>
              <span class="notification-time">2天前</span>
            </div>
            <p class="notification-text">您的上海到广州的运输订单（订单号：OD20231118003）已完成，感谢您的信任与支持！</p>
          </div>
        </div>

        <!-- 已读消息 -->
        <div class="notification-item" @click="markAsRead('5')">
          <div class="notification-icon system">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M12 22C17.5228 22 22 17.5228 22 12C22 6.47715 17.5228 2 12 2C6.47715 2 2 6.47715 2 12C2 17.5228 6.47715 22 12 22Z" stroke="#faad14" stroke-width="2" stroke-linecap="round"/>
              <path d="M12 8V12M12 16H12.01" stroke="#faad14" stroke-width="2" stroke-linecap="round"/>
            </svg>
          </div>
          <div class="notification-content">
            <div class="notification-header">
              <h3>账号登录提醒</h3>
              <span class="notification-time">3天前</span>
            </div>
            <p class="notification-text">您的账号于2023年11月17日15:30在新设备（iPhone 13 Pro）上登录，如非本人操作，请立即修改密码并联系客服。</p>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()
const currentTab = ref('all')
const unreadCount = ref(2)

function goBack() {
  router.back()
}

function switchTab(tab) {
  currentTab.value = tab
}

function markAsRead(id) {
  // 实际应用中应该调用API标记消息为已读
  // 这里仅做演示，从UI上移除未读状态
  const element = document.querySelector(`.notification-item[data-id="${id}"]`)
  if (element) {
    element.classList.remove('unread')
    const dot = element.querySelector('.notification-unread-dot')
    if (dot) {
      dot.remove()
    }
    // 更新未读数量
    if (unreadCount.value > 0) {
      unreadCount.value--
    }
  }
}

function clearAllNotifications() {
  if (confirm('确定要清空所有消息吗？')) {
    // 实际应用中应该调用API清空消息
    // 这里仅做演示
    const notificationList = document.querySelector('.notification-list')
    notificationList.innerHTML = '<p class="no-notifications">暂无消息通知</p>'
    unreadCount.value = 0
  }
}
</script>

<style scoped>
.notification-page {
  min-height: 100vh;
  background-color: #f5f5f5;
}

.page-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 16px 20px;
  background-color: #ffffff;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  position: sticky;
  top: 0;
  z-index: 10;
}

.back-button {
  background: none;
  border: none;
  cursor: pointer;
  padding: 8px;
  color: #333333;
}

.page-title {
  font-size: 18px;
  font-weight: 600;
  color: #333333;
  margin: 0;
}

.clear-button {
  background: none;
  border: none;
  color: #1890ff;
  font-size: 14px;
  cursor: pointer;
  padding: 8px;
}

.clear-button:hover {
  color: #40a9ff;
}

.page-content {
  padding: 0;
}

.notification-tabs {
  display: flex;
  background-color: #ffffff;
  border-bottom: 1px solid #f0f0f0;
  position: sticky;
  top: 60px;
  z-index: 9;
}

.tab-button {
  flex: 1;
  padding: 16px;
  background: none;
  border: none;
  font-size: 14px;
  color: #666666;
  cursor: pointer;
  transition: all 0.3s;
  position: relative;
}

.tab-button:hover {
  color: #1890ff;
}

.tab-button.active {
  color: #1890ff;
}

.tab-button.active::after {
  content: '';
  position: absolute;
  bottom: 0;
  left: 50%;
  transform: translateX(-50%);
  width: 20px;
  height: 2px;
  background-color: #1890ff;
}

.notification-list {
  padding: 0 20px 20px 20px;
}

.notification-item {
  display: flex;
  background-color: #ffffff;
  border-radius: 8px;
  padding: 16px;
  margin-top: 12px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
  cursor: pointer;
  transition: all 0.3s;
  position: relative;
}

.notification-item:hover {
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.12);
}

.notification-item.unread {
  border-left: 3px solid #1890ff;
}

.notification-icon {
  width: 40px;
  height: 40px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-right: 16px;
  flex-shrink: 0;
}

.notification-icon.order {
  background-color: #e6f7ff;
  color: #1890ff;
}

.notification-icon.system {
  background-color: #fff7e6;
  color: #faad14;
}

.notification-icon.activity {
  background-color: #f6ffed;
  color: #52c41a;
}

.notification-content {
  flex: 1;
}

.notification-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  margin-bottom: 8px;
}

.notification-header h3 {
  margin: 0;
  font-size: 16px;
  color: #333333;
}

.notification-time {
  font-size: 12px;
  color: #999999;
}

.notification-text {
  margin: 0;
  font-size: 14px;
  color: #666666;
  line-height: 1.6;
}

.notification-unread-dot {
  position: absolute;
  top: 20px;
  right: 20px;
  width: 8px;
  height: 8px;
  background-color: #ff4d4f;
  border-radius: 50%;
}

.no-notifications {
  text-align: center;
  color: #999999;
  padding: 40px 0;
  margin: 0;
}
</style>