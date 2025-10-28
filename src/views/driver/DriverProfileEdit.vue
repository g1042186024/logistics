<template>
  <div class="profile-edit-page">
    <!-- 头部导航 -->
    <div class="page-header">
      <button class="back-button" @click="goBack">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M15 18L9 12L15 6" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
        </svg>
      </button>
      <h1 class="page-title">个人信息</h1>
      <button class="save-button" @click="saveProfile">保存</button>
    </div>

    <!-- 主要内容 -->
    <div class="page-content">
      <div class="profile-form">
        <!-- 头像部分 -->
        <div class="avatar-section">
          <div class="avatar-container">
            <div class="avatar-preview" :style="{backgroundImage: `url(${userAvatar})`}">
              <div class="avatar-upload-overlay" @click="triggerAvatarUpload">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M12 6V12M12 16H12.01M20 12C20 16.4183 16.4183 20 12 20C7.58172 20 4 16.4183 4 12C4 7.58172 7.58172 4 12 4C16.4183 4 20 7.58172 20 12Z" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                </svg>
              </div>
            </div>
            <p class="avatar-hint">点击更换头像</p>
            <input type="file" ref="avatarInput" class="avatar-input" accept="image/*" @change="handleAvatarChange" style="display: none;">
          </div>
        </div>

        <!-- 基本信息表单 -->
        <div class="form-section">
          <h2>基本信息</h2>
          
          <div class="form-item">
            <label class="form-label">姓名</label>
            <input type="text" v-model="profile.name" class="form-input" placeholder="请输入您的姓名">
          </div>
          
          <div class="form-item">
            <label class="form-label">手机号码</label>
            <input type="tel" v-model="profile.phone" class="form-input" placeholder="请输入您的手机号码" readonly>
          </div>
          
          <div class="form-item">
            <label class="form-label">身份证号</label>
            <input type="text" v-model="profile.idNumber" class="form-input" placeholder="请输入您的身份证号">
          </div>
          
          <div class="form-item">
            <label class="form-label">性别</label>
            <div class="radio-group">
              <label class="radio-item">
                <input type="radio" v-model="profile.gender" value="male">
                <span>男</span>
              </label>
              <label class="radio-item">
                <input type="radio" v-model="profile.gender" value="female">
                <span>女</span>
              </label>
            </div>
          </div>
          
          <div class="form-item">
            <label class="form-label">出生日期</label>
            <input type="date" v-model="profile.birthdate" class="form-input">
          </div>
        </div>

        <!-- 其他信息表单 -->
        <div class="form-section">
          <h2>其他信息</h2>
          
          <div class="form-item">
            <label class="form-label">驾驶年限</label>
            <select v-model="profile.drivingYears" class="form-input">
              <option value="1">1年以下</option>
              <option value="3">1-3年</option>
              <option value="5">3-5年</option>
              <option value="10">5-10年</option>
              <option value="10+">10年以上</option>
            </select>
          </div>
          
          <div class="form-item">
            <label class="form-label">常跑路线</label>
            <input type="text" v-model="profile.frequentRoutes" class="form-input" placeholder="请输入您常跑的路线，如：北京-上海">
          </div>
          
          <div class="form-item">
            <label class="form-label">自我介绍</label>
            <textarea v-model="profile.introduction" class="form-textarea" placeholder="请简单介绍一下自己" rows="4"></textarea>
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
const avatarInput = ref(null)

// 用户信息
const userAvatar = ref('https://randomuser.me/api/portraits/men/32.jpg')
const profile = ref({
  name: '张师傅',
  phone: '138****1234',
  idNumber: '1101********1234',
  gender: 'male',
  birthdate: '1985-01-15',
  drivingYears: '10',
  frequentRoutes: '北京-上海、北京-广州',
  introduction: '拥有10年以上驾驶经验，熟悉多条长途运输路线，安全驾驶无事故记录。'
})

function goBack() {
  router.back()
}

function saveProfile() {
  alert('个人信息保存成功！')
  router.back()
}

function triggerAvatarUpload() {
  avatarInput.value?.click()
}

function handleAvatarChange(e) {
  const file = e.target.files[0]
  if (file) {
    // 在实际应用中，这里应该上传文件到服务器
    // 这里仅做本地预览
    const reader = new FileReader()
    reader.onload = (event) => {
      userAvatar.value = event.target.result
    }
    reader.readAsDataURL(file)
  }
}
</script>

<style scoped>
.profile-edit-page {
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

.save-button {
  background-color: #1890ff;
  color: #ffffff;
  border: none;
  padding: 8px 16px;
  border-radius: 4px;
  font-size: 14px;
  cursor: pointer;
  transition: all 0.3s;
}

.save-button:hover {
  background-color: #40a9ff;
}

.page-content {
  padding: 20px;
}

.profile-form {
  background-color: #ffffff;
  border-radius: 8px;
  padding: 20px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
}

.avatar-section {
  display: flex;
  justify-content: center;
  margin-bottom: 30px;
}

.avatar-container {
  text-align: center;
}

.avatar-preview {
  width: 120px;
  height: 120px;
  border-radius: 50%;
  background-size: cover;
  background-position: center;
  position: relative;
  margin: 0 auto 10px;
  cursor: pointer;
}

.avatar-upload-overlay {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-color: rgba(0, 0, 0, 0.5);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  opacity: 0;
  transition: opacity 0.3s;
}

.avatar-preview:hover .avatar-upload-overlay {
  opacity: 1;
}

.avatar-hint {
  color: #666666;
  font-size: 14px;
  margin: 0;
}

.form-section {
  margin-bottom: 24px;
}

.form-section h2 {
  font-size: 16px;
  color: #333333;
  margin: 0 0 16px 0;
  padding-bottom: 8px;
  border-bottom: 1px solid #f0f0f0;
}

.form-item {
  margin-bottom: 16px;
}

.form-label {
  display: block;
  font-size: 14px;
  color: #666666;
  margin-bottom: 8px;
}

.form-input {
  width: 100%;
  padding: 10px 12px;
  border: 1px solid #d9d9d9;
  border-radius: 4px;
  font-size: 14px;
  transition: all 0.3s;
  box-sizing: border-box;
}

.form-input:focus {
  outline: none;
  border-color: #1890ff;
  box-shadow: 0 0 0 2px rgba(24, 144, 255, 0.2);
}

.form-input[readonly] {
  background-color: #f5f5f5;
  cursor: not-allowed;
}

.radio-group {
  display: flex;
  gap: 24px;
}

.radio-item {
  display: flex;
  align-items: center;
  cursor: pointer;
}

.radio-item input[type="radio"] {
  margin-right: 6px;
}

.form-textarea {
  width: 100%;
  padding: 10px 12px;
  border: 1px solid #d9d9d9;
  border-radius: 4px;
  font-size: 14px;
  transition: all 0.3s;
  resize: vertical;
  box-sizing: border-box;
}

.form-textarea:focus {
  outline: none;
  border-color: #1890ff;
  box-shadow: 0 0 0 2px rgba(24, 144, 255, 0.2);
}
</style>