<template>
  <div class="driver-main-container">
    <router-view />
    
    <!-- 底部TabBar -->
    <div class="tabbar">
      <router-link 
        to="/driver/order-hall" 
        class="tabbar-item" 
        :class="{ active: $route.path.includes('order-hall') }"
      >
        <div class="tabbar-icon">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M19 21H5C3.89543 21 3 20.1046 3 19V5C3 3.89543 3.89543 3 5 3H19C20.1046 3 21 3.89543 21 5V19C21 20.1046 20.1046 21 19 21Z" stroke="currentColor" stroke-width="2"/>
            <path d="M9 12H15M9 6H15M12 18H12.01" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
          </svg>
        </div>
        <span class="tabbar-text">运单大厅</span>
      </router-link>
      
      <router-link 
        to="/driver/route-plan" 
        class="tabbar-item" 
        :class="{ active: $route.path.includes('route-plan') }"
      >
        <div class="tabbar-icon">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M12 19C15.866 19 19 15.866 19 12C19 8.13401 15.866 5 12 5C8.13401 5 5 8.13401 5 12C5 15.866 8.13401 19 12 19Z" stroke="currentColor" stroke-width="2"/>
            <path d="M12 8V12L15 15" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
          </svg>
        </div>
        <span class="tabbar-text">路线规划</span>
      </router-link>
      
      <router-link 
        to="/driver/my-orders" 
        class="tabbar-item" 
        :class="{ active: $route.path.includes('my-orders') }"
      >
        <div class="tabbar-icon">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M3 7V19C3 20.1046 3.89543 21 5 21H19C20.1046 21 21 20.1046 21 19V7M3 7H21M3 7L10 2L17 7" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
          </svg>
        </div>
        <span class="tabbar-text">我的订单</span>
      </router-link>
      
      <router-link 
        to="/driver/profile" 
        class="tabbar-item" 
        :class="{ active: $route.path.includes('profile') }"
      >
        <div class="tabbar-icon">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M12 12C15.3137 12 18 9.31371 18 6C18 2.68629 15.3137 0 12 0C8.68629 0 6 2.68629 6 6C6 9.31371 8.68629 12 12 12Z" stroke="currentColor" stroke-width="2"/>
            <path d="M19 21C19 17.134 15.366 14 11 14C6.63401 14 3 17.134 3 21" stroke="currentColor" stroke-width="2"/>
          </svg>
        </div>
        <span class="tabbar-text">个人中心</span>
      </router-link>
    </div>
  </div>
</template>

<script setup>
</script>

<style scoped>
.driver-main-container {
  height: 100vh;
  display: flex;
  flex-direction: column;
  overflow: hidden;
  padding-bottom: 60px; /* 为固定的tabbar留出空间 */
}

.tabbar {
  position: fixed;
  bottom: 0;
  left: 0;
  right: 0;
  height: 60px;
  display: flex;
  border-top: 1px solid var(--border-color);
  background-color: var(--white);
  padding: 8px 0;
  z-index: 100; /* 确保在最上层 */
  box-shadow: 0 -2px 10px rgba(0, 0, 0, 0.05); /* 添加顶部阴影 */
}

.tabbar-item {
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 8px 0;
  color: var(--text-secondary);
  text-decoration: none;
  transition: all 0.3s ease;
}

.tabbar-item.active {
  color: var(--primary-color);
}

.tabbar-icon {
  margin-bottom: 4px;
}

.tabbar-text {
  font-size: 12px;
}
</style>