<template>
  <router-view />
</template>

<script setup>
</script>

<style>
/* 全局样式 */
:root {
  --primary-color: #1989fa;
  --secondary-color: #07c160;
  --danger-color: #ee0a24;
  --text-color: #333333;
  --text-secondary: #666666;
  --background-color: #f5f5f5;
  --border-color: #eeeeee;
  --white: #ffffff;
}

body {
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;
  background-color: var(--background-color);
  color: var(--text-color);
  line-height: 1.5;
}

/* 基础组件样式 */
.card {
  background-color: var(--white);
  border-radius: 12px;
  padding: 16px;
  margin-bottom: 16px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);
}

.button {
  padding: 12px 24px;
  border: none;
  border-radius: 8px;
  font-size: 16px;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.3s ease;
  outline: none;
}

.button-primary {
  background-color: var(--primary-color);
  color: var(--white);
}

.button-primary:active {
  background-color: #0078d7;
}

.button-secondary {
  background-color: var(--secondary-color);
  color: var(--white);
}

.button-secondary:active {
  background-color: #06ad56;
}

/* 输入框样式 */
.input {
  width: 100%;
  padding: 12px;
  border: 1px solid var(--border-color);
  border-radius: 8px;
  font-size: 14px;
  transition: border-color 0.3s ease;
  outline: none;
}

.input:focus {
  border-color: var(--primary-color);
}

/* 单选框样式 */
.radio-group {
  display: flex;
  gap: 16px;
  margin-bottom: 16px;
}

.radio-item {
  display: flex;
  align-items: center;
  cursor: pointer;
}

.radio-item input[type="radio"] {
  margin-right: 8px;
}

/* 标题样式 */
.title {
  font-size: 20px;
  font-weight: 600;
  margin-bottom: 16px;
  color: var(--text-color);
}

.subtitle {
  font-size: 16px;
  font-weight: 500;
  margin-bottom: 12px;
  color: var(--text-color);
}

/* 滚动条样式 */
::-webkit-scrollbar {
  width: 6px;
  height: 6px;
}

::-webkit-scrollbar-track {
  background: var(--background-color);
}

::-webkit-scrollbar-thumb {
  background: #c8c8c8;
  border-radius: 3px;
}

::-webkit-scrollbar-thumb:hover {
  background: #a8a8a8;
}
</style>