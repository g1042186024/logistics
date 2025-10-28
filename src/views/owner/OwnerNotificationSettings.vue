<template>
  <div class="notification-settings-container">
    <div class="header">
      <button class="back-button" @click="goBack">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M15 18L9 12L15 6" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
        </svg>
      </button>
      <h1 class="page-title">消息通知</h1>
      <div class="header-placeholder"></div>
    </div>

    <div class="content">
      <!-- 通知设置区域 -->
      <div class="notification-section">
        <h3 class="section-title">通知类型</h3>
        <div class="settings-list">
          <div class="setting-item">
            <div class="setting-info">
              <div class="setting-icon">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M21 16V8C21 6.89543 20.1046 6 19 6H5C3.89543 6 3 6.89543 3 8V16C3 17.1046 3.89543 18 5 18H19C20.1046 18 21 17.1046 21 16Z" stroke="#1989fa" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                  <path d="M3 16L12 21L21 16" stroke="#1989fa" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                  <path d="M12 8V12" stroke="#1989fa" stroke-width="2" stroke-linecap="round"/>
                </svg>
              </div>
              <div class="setting-details">
                <div class="setting-name">订单状态通知</div>
                <div class="setting-desc">接收订单状态更新提醒</div>
              </div>
            </div>
            <div class="setting-switch">
              <label class="switch">
                <input type="checkbox" checked>
                <span class="slider"></span>
              </label>
            </div>
          </div>

          <div class="setting-item">
            <div class="setting-info">
              <div class="setting-icon">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M21 16V8C21 6.89543 20.1046 6 19 6H5C3.89543 6 3 6.89543 3 8V16C3 17.1046 3.89543 18 5 18H19C20.1046 18 21 17.1046 21 16Z" stroke="#52c41a" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                  <path d="M3 16L12 21L21 16" stroke="#52c41a" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                  <path d="M12 8V12" stroke="#52c41a" stroke-width="2" stroke-linecap="round"/>
                </svg>
              </div>
              <div class="setting-details">
                <div class="setting-name">司机接单提醒</div>
                <div class="setting-desc">司机接单后立即通知</div>
              </div>
            </div>
            <div class="setting-switch">
              <label class="switch">
                <input type="checkbox" checked>
                <span class="slider"></span>
              </label>
            </div>
          </div>

          <div class="setting-item">
            <div class="setting-info">
              <div class="setting-icon">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M21 16V8C21 6.89543 20.1046 6 19 6H5C3.89543 6 3 6.89543 3 8V16C3 17.1046 3.89543 18 5 18H19C20.1046 18 21 17.1046 21 16Z" stroke="#faad14" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                  <path d="M3 16L12 21L21 16" stroke="#faad14" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                  <path d="M12 8V12" stroke="#faad14" stroke-width="2" stroke-linecap="round"/>
                </svg>
              </div>
              <div class="setting-details">
                <div class="setting-name">价格变动提醒</div>
                <div class="setting-desc">路线价格波动通知</div>
              </div>
            </div>
            <div class="setting-switch">
              <label class="switch">
                <input type="checkbox" checked>
                <span class="slider"></span>
              </label>
            </div>
          </div>

          <div class="setting-item">
            <div class="setting-info">
              <div class="setting-icon">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M21 16V8C21 6.89543 20.1046 6 19 6H5C3.89543 6 3 6.89543 3 8V16C3 17.1046 3.89543 18 5 18H19C20.1046 18 21 17.1046 21 16Z" stroke="#722ed1" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                  <path d="M3 16L12 21L21 16" stroke="#722ed1" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                  <path d="M12 8V12" stroke="#722ed1" stroke-width="2" stroke-linecap="round"/>
                </svg>
              </div>
              <div class="setting-details">
                <div class="setting-name">优惠活动通知</div>
                <div class="setting-desc">接收平台优惠活动信息</div>
              </div>
            </div>
            <div class="setting-switch">
              <label class="switch">
                <input type="checkbox">
                <span class="slider"></span>
              </label>
            </div>
          </div>

          <div class="setting-item">
            <div class="setting-info">
              <div class="setting-icon">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M21 16V8C21 6.89543 20.1046 6 19 6H5C3.89543 6 3 6.89543 3 8V16C3 17.1046 3.89543 18 5 18H19C20.1046 18 21 17.1046 21 16Z" stroke="#ff4d4f" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                  <path d="M3 16L12 21L21 16" stroke="#ff4d4f" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                  <path d="M12 8V12" stroke="#ff4d4f" stroke-width="2" stroke-linecap="round"/>
                </svg>
              </div>
              <div class="setting-details">
                <div class="setting-name">系统公告</div>
                <div class="setting-desc">接收平台重要通知</div>
              </div>
            </div>
            <div class="setting-switch">
              <label class="switch">
                <input type="checkbox" checked>
                <span class="slider"></span>
              </label>
            </div>
          </div>
        </div>
      </div>

      <!-- 通知方式设置 -->
      <div class="notification-section">
        <h3 class="section-title">通知方式</h3>
        <div class="settings-list">
          <div class="setting-item">
            <div class="setting-info">
              <div class="setting-icon">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M22 16.92V17C21.9999 17.5304 21.8786 18.0533 21.6415 18.5315C21.4043 19.0097 21.0568 19.4386 20.6211 19.7843C20.1855 20.13 19.6762 20.3753 19.1414 20.5033C18.6066 20.6313 18.0557 20.6387 17.511 20.5256C16.9662 20.4124 16.4425 20.1801 15.9818 19.8437C15.5211 19.5074 15.1341 19.075 14.8456 18.5691C14.5571 18.0632 14.3836 17.4895 14.3426 16.8961C14.3016 16.3026 14.3941 15.7107 14.6151 15.1514C14.8362 14.5921 15.1812 14.0888 15.627 13.6766C16.0728 13.2643 16.6036 12.9561 17.1868 12.779C17.77 12.6019 18.3875 12.5631 18.9949 12.6672C19.6024 12.7713 20.1834 13.0146 20.6976 13.3815C21.2117 13.7484 21.6422 14.2307 21.9655 14.7976C22.2887 15.3645 22.4998 16.0007 22.5878 16.6542C22.6758 17.3077 22.6397 17.973 22.4826 18.6069C22.3255 19.2408 22.05 19.8242 21.6727 20.3294C21.2954 20.8346 20.8236 21.2411 20.286 21.5236C19.7484 21.8061 19.1589 21.9523 18.5557 21.9464C17.9525 21.9405 17.3603 21.7828 16.8256 21.4866C16.2909 21.1904 15.8299 20.7633 15.4751 20.2376C15.1203 19.7119 14.8801 19.1021 14.7751 18.4475C14.6701 17.7929 14.7038 17.1203 14.8724 16.4849C15.041 15.8495 15.3395 15.2685 15.7558 14.7823C16.172 14.2961 16.6917 13.9201 17.2811 13.677C17.8706 13.4339 18.5162 13.3311 19.1556 13.3769C19.7951 13.4227 20.4121 13.6138 20.9666 13.9374C21.5211 14.261 22.0022 14.7035 22.3769 15.2404C22.7517 15.7774 23.0071 16.3953 23.1287 17.0536C23.2503 17.7119 23.2356 18.3971 23.0864 19.0535C22.9372 19.7098 22.6556 20.3266 22.2528 20.8721C21.8499 21.4177 21.3365 21.8718 20.746 22.2035C20.1555 22.5351 19.5069 22.7325 18.8323 22.7826C18.1577 22.8328 17.4759 22.7357 16.8445 22.4965C16.2131 22.2573 15.6514 21.8825 15.1881 21.3901C14.7249 20.8977 14.374 20.3079 14.1568 19.6495C13.9396 18.9911 13.8595 18.2762 13.9224 17.5718C13.9852 16.8673 14.188 16.1891 14.5205 15.5815C14.853 14.9739 15.3057 14.4591 15.8533 14.0696C16.4008 13.6801 17.0249 13.4224 17.6782 13.3124C18.3315 13.2025 19.0008 13.2464 19.6356 13.44C19.0864 13.1252 18.4746 12.967 17.8474 12.9722C17.2202 12.9773 16.6043 13.1435 16.0442 13.4614C15.484 13.7793 15.0016 14.2407 14.6239 14.8066C14.2462 15.3724 13.9867 16.0166 13.8628 16.6799C13.7389 17.3432 13.7544 18.0286 13.9072 18.6741C14.06 19.3196 14.3471 19.9152 14.7525 20.4347C15.1579 20.9542 15.6759 21.3755 16.2782 21.6743C16.8805 21.9732 17.5539 22.1376 18.2344 22.1541C18.9149 22.1706 19.5876 22.0379 20.2154 21.7636C20.8431 21.4894 21.4012 21.0794 21.8552 20.5542C22.3092 20.029 22.6453 19.4081 22.8456 18.7231C23.0458 18.0381 23.1072 17.3106 23.0268 16.5938C22.9465 15.877 22.7264 15.1842 22.3744 14.5609C22.0224 13.9375 21.5449 13.3942 20.9676 12.9691C20.3903 12.5439 19.7262 12.2546 18.9997 12.1221C18.2733 11.9897 17.5296 12.0264 16.8226 12.2258C16.1156 12.4252 15.4662 12.7803 14.9095 13.2611C14.3528 13.7419 13.8964 14.3362 13.5598 14.999C13.2233 15.6618 13.0152 16.4029 12.9454 17.1548C12.8756 17.9067 12.9467 18.664 13.1554 19.3871C13.3641 20.1102 13.707 20.7734 14.1608 21.3404C14.6147 21.9075 15.1731 22.3537 15.8036 22.6504C16.4341 22.9471 17.1245 23.0776 17.8081 23.0301C18.4917 22.9826 19.1459 22.7567 19.7249 22.3663C20.3039 21.9759 20.7859 21.4312 21.1446 20.7579C21.5033 20.0846 21.7252 19.3008 21.7929 18.5136C21.8606 17.7264 21.772 16.9386 21.5346 16.2042L22 16.92Z" fill="#1989fa"/>
                </svg>
              </div>
              <div class="setting-details">
                <div class="setting-name">站内消息</div>
                <div class="setting-desc">在应用内接收通知</div>
              </div>
            </div>
            <div class="setting-switch">
              <label class="switch">
                <input type="checkbox" checked>
                <span class="slider"></span>
              </label>
            </div>
          </div>

          <div class="setting-item">
            <div class="setting-info">
              <div class="setting-icon">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M22 16.92V17C21.9999 17.5304 21.8786 18.0533 21.6415 18.5315C21.4043 19.0097 21.0568 19.4386 20.6211 19.7843C20.1855 20.13 19.6762 20.3753 19.1414 20.5033C18.6066 20.6313 18.0557 20.6387 17.511 20.5256C16.9662 20.4124 16.4425 20.1801 15.9818 19.8437C15.5211 19.5074 15.1341 19.075 14.8456 18.5691C14.5571 18.0632 14.3836 17.4895 14.3426 16.8961C14.3016 16.3026 14.3941 15.7107 14.6151 15.1514C14.8362 14.5921 15.1812 14.0888 15.627 13.6766C16.0728 13.2643 16.6036 12.9561 17.1868 12.779C17.77 12.6019 18.3875 12.5631 18.9949 12.6672C19.6024 12.7713 20.1834 13.0146 20.6976 13.3815C21.2117 13.7484 21.6422 14.2307 21.9655 14.7976C22.2887 15.3645 22.4998 16.0007 22.5878 16.6542C22.6758 17.3077 22.6397 17.973 22.4826 18.6069C22.3255 19.2408 22.05 19.8242 21.6727 20.3294C21.2954 20.8346 20.8236 21.2411 20.286 21.5236C19.7484 21.8061 19.1589 21.9523 18.5557 21.9464C17.9525 21.9405 17.3603 21.7828 16.8256 21.4866C16.2909 21.1904 15.8299 20.7633 15.4751 20.2376C15.1203 19.7119 14.8801 19.1021 14.7751 18.4475C14.6701 17.7929 14.7038 17.1203 14.8724 16.4849C15.041 15.8495 15.3395 15.2685 15.7558 14.7823C16.172 14.2961 16.6917 13.9201 17.2811 13.677C17.8706 13.4339 18.5162 13.3311 19.1556 13.3769C19.7951 13.4227 20.4121 13.6138 20.9666 13.9374C21.5211 14.261 22.0022 14.7035 22.3769 15.2404C22.7517 15.7774 23.0071 16.3953 23.1287 17.0536C23.2503 17.7119 23.2356 18.3971 23.0864 19.0535C22.9372 19.7098 22.6556 20.3266 22.2528 20.8721C21.8499 21.4177 21.3365 21.8718 20.746 22.2035C20.1555 22.5351 19.5069 22.7325 18.8323 22.7826C18.1577 22.8328 17.4759 22.7357 16.8445 22.4965C16.2131 22.2573 15.6514 21.8825 15.1881 21.3901C14.7249 20.8977 14.374 20.3079 14.1568 19.6495C13.9396 18.9911 13.8595 18.2762 13.9224 17.5718C13.9852 16.8673 14.188 16.1891 14.5205 15.5815C14.853 14.9739 15.3057 14.4591 15.8533 14.0696C16.4008 13.6801 17.0249 13.4224 17.6782 13.3124C18.3315 13.2025 19.0008 13.2464 19.6356 13.44C19.0864 13.1252 18.4746 12.967 17.8474 12.9722C17.2202 12.9773 16.6043 13.1435 16.0442 13.4614C15.484 13.7793 15.0016 14.2407 14.6239 14.8066C14.2462 15.3724 13.9867 16.0166 13.8628 16.6799C13.7389 17.3432 13.7544 18.0286 13.9072 18.6741C14.06 19.3196 14.3471 19.9152 14.7525 20.4347C15.1579 20.9542 15.6759 21.3755 16.2782 21.6743C16.8805 21.9732 17.5539 22.1376 18.2344 22.1541C18.9149 22.1706 19.5876 22.0379 20.2154 21.7636C20.8431 21.4894 21.4012 21.0794 21.8552 20.5542C22.3092 20.029 22.6453 19.4081 22.8456 18.7231C23.0458 18.0381 23.1072 17.3106 23.0268 16.5938C22.9465 15.877 22.7264 15.1842 22.3744 14.5609C22.0224 13.9375 21.5449 13.3942 20.9676 12.9691C20.3903 12.5439 19.7262 12.2546 18.9997 12.1221C18.2733 11.9897 17.5296 12.0264 16.8226 12.2258C16.1156 12.4252 15.4662 12.7803 14.9095 13.2611C14.3528 13.7419 13.8964 14.3362 13.5598 14.999C13.2233 15.6618 13.0152 16.4029 12.9454 17.1548C12.8756 17.9067 12.9467 18.664 13.1554 19.3871C13.3641 20.1102 13.707 20.7734 14.1608 21.3404C14.6147 21.9075 15.1731 22.3537 15.8036 22.6504C16.4341 22.9471 17.1245 23.0776 17.8081 23.0301C18.4917 22.9826 19.1459 22.7567 19.7249 22.3663C20.3039 21.9759 20.7859 21.4312 21.1446 20.7579C21.5033 20.0846 21.7252 19.3008 21.7929 18.5136C21.8606 17.7264 21.772 16.9386 21.5346 16.2042L22 16.92Z" fill="#1890ff"/>
                </svg>
              </div>
              <div class="setting-details">
                <div class="setting-name">短信通知</div>
                <div class="setting-desc">通过短信接收重要通知</div>
              </div>
            </div>
            <div class="setting-switch">
              <label class="switch">
                <input type="checkbox" checked>
                <span class="slider"></span>
              </label>
            </div>
          </div>

          <div class="setting-item">
            <div class="setting-info">
              <div class="setting-icon">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M22 16.92V17C21.9999 17.5304 21.8786 18.0533 21.6415 18.5315C21.4043 19.0097 21.0568 19.4386 20.6211 19.7843C20.1855 20.13 19.6762 20.3753 19.1414 20.5033C18.6066 20.6313 18.0557 20.6387 17.511 20.5256C16.9662 20.4124 16.4425 20.1801 15.9818 19.8437C15.5211 19.5074 15.1341 19.075 14.8456 18.5691C14.5571 18.0632 14.3836 17.4895 14.3426 16.8961C14.3016 16.3026 14.3941 15.7107 14.6151 15.1514C14.8362 14.5921 15.1812 14.0888 15.627 13.6766C16.0728 13.2643 16.6036 12.9561 17.1868 12.779C17.77 12.6019 18.3875 12.5631 18.9949 12.6672C19.6024 12.7713 20.1834 13.0146 20.6976 13.3815C21.2117 13.7484 21.6422 14.2307 21.9655 14.7976C22.2887 15.3645 22.4998 16.0007 22.5878 16.6542C22.6758 17.3077 22.6397 17.973 22.4826 18.6069C22.3255 19.2408 22.05 19.8242 21.6727 20.3294C21.2954 20.8346 20.8236 21.2411 20.286 21.5236C19.7484 21.8061 19.1589 21.9523 18.5557 21.9464C17.9525 21.9405 17.3603 21.7828 16.8256 21.4866C16.2909 21.1904 15.8299 20.7633 15.4751 20.2376C15.1203 19.7119 14.8801 19.1021 14.7751 18.4475C14.6701 17.7929 14.7038 17.1203 14.8724 16.4849C15.041 15.8495 15.3395 15.2685 15.7558 14.7823C16.172 14.2961 16.6917 13.9201 17.2811 13.677C17.8706 13.4339 18.5162 13.3311 19.1556 13.3769C19.7951 13.4227 20.4121 13.6138 20.9666 13.9374C21.5211 14.261 22.0022 14.7035 22.3769 15.2404C22.7517 15.7774 23.0071 16.3953 23.1287 17.0536C23.2503 17.7119 23.2356 18.3971 23.0864 19.0535C22.9372 19.7098 22.6556 20.3266 22.2528 20.8721C21.8499 21.4177 21.3365 21.8718 20.746 22.2035C20.1555 22.5351 19.5069 22.7325 18.8323 22.7826C18.1577 22.8328 17.4759 22.7357 16.8445 22.4965C16.2131 22.2573 15.6514 21.8825 15.1881 21.3901C14.7249 20.8977 14.374 20.3079 14.1568 19.6495C13.9396 18.9911 13.8595 18.2762 13.9224 17.5718C13.9852 16.8673 14.188 16.1891 14.5205 15.5815C14.853 14.9739 15.3057 14.4591 15.8533 14.0696C16.4008 13.6801 17.0249 13.4224 17.6782 13.3124C18.3315 13.2025 19.0008 13.2464 19.6356 13.44C19.0864 13.1252 18.4746 12.967 17.8474 12.9722C17.2202 12.9773 16.6043 13.1435 16.0442 13.4614C15.484 13.7793 15.0016 14.2407 14.6239 14.8066C14.2462 15.3724 13.9867 16.0166 13.8628 16.6799C13.7389 17.3432 13.7544 18.0286 13.9072 18.6741C14.06 19.3196 14.3471 19.9152 14.7525 20.4347C15.1579 20.9542 15.6759 21.3755 16.2782 21.6743C16.8805 21.9732 17.5539 22.1376 18.2344 22.1541C18.9149 22.1706 19.5876 22.0379 20.2154 21.7636C20.8431 21.4894 21.4012 21.0794 21.8552 20.5542C22.3092 20.029 22.6453 19.4081 22.8456 18.7231C23.0458 18.0381 23.1072 17.3106 23.0268 16.5938C22.9465 15.877 22.7264 15.1842 22.3744 14.5609C22.0224 13.9375 21.5449 13.3942 20.9676 12.9691C20.3903 12.5439 19.7262 12.2546 18.9997 12.1221C18.2733 11.9897 17.5296 12.0264 16.8226 12.2258C16.1156 12.4252 15.4662 12.7803 14.9095 13.2611C14.3528 13.7419 13.8964 14.3362 13.5598 14.999C13.2233 15.6618 13.0152 16.4029 12.9454 17.1548C12.8756 17.9067 12.9467 18.664 13.1554 19.3871C13.3641 20.1102 13.707 20.7734 14.1608 21.3404C14.6147 21.9075 15.1731 22.3537 15.8036 22.6504C16.4341 22.9471 17.1245 23.0776 17.8081 23.0301C18.4917 22.9826 19.1459 22.7567 19.7249 22.3663C20.3039 21.9759 20.7859 21.4312 21.1446 20.7579C21.5033 20.0846 21.7252 19.3008 21.7929 18.5136C21.8606 17.7264 21.772 16.9386 21.5346 16.2042L22 16.92Z" fill="#52c41a"/>
                </svg>
              </div>
              <div class="setting-details">
                <div class="setting-name">邮件通知</div>
                <div class="setting-desc">通过邮件接收详细通知</div>
              </div>
            </div>
            <div class="setting-switch">
              <label class="switch">
                <input type="checkbox">
                <span class="slider"></span>
              </label>
            </div>
          </div>
        </div>
      </div>

      <!-- 通知预览 -->
      <div class="notification-preview">
        <h3 class="section-title">通知预览</h3>
        <div class="preview-list">
          <div class="preview-item">
            <div class="preview-icon">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M21 16V8C21 6.89543 20.1046 6 19 6H5C3.89543 6 3 6.89543 3 8V16C3 17.1046 3.89543 18 5 18H19C20.1046 18 21 17.1046 21 16Z" stroke="#1989fa" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                <path d="M3 16L12 21L21 16" stroke="#1989fa" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                <path d="M12 8V12" stroke="#1989fa" stroke-width="2" stroke-linecap="round"/>
              </svg>
            </div>
            <div class="preview-content">
              <div class="preview-title">您的订单已被司机接单</div>
              <div class="preview-desc">订单编号：OD20231124001 已被司机张师傅接单，司机将在30分钟内到达装货地点。</div>
              <div class="preview-time">10分钟前</div>
            </div>
          </div>

          <div class="preview-item">
            <div class="preview-icon">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M21 16V8C21 6.89543 20.1046 6 19 6H5C3.89543 6 3 6.89543 3 8V16C3 17.1046 3.89543 18 5 18H19C20.1046 18 21 17.1046 21 16Z" stroke="#52c41a" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                <path d="M3 16L12 21L21 16" stroke="#52c41a" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                <path d="M12 8V12" stroke="#52c41a" stroke-width="2" stroke-linecap="round"/>
              </svg>
            </div>
            <div class="preview-content">
              <div class="preview-title">订单已完成</div>
              <div class="preview-desc">订单编号：OD20231123005 已完成配送，请及时确认收货并评价司机服务。</div>
              <div class="preview-time">2小时前</div>
            </div>
          </div>

          <div class="preview-item">
            <div class="preview-icon">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M21 16V8C21 6.89543 20.1046 6 19 6H5C3.89543 6 3 6.89543 3 8V16C3 17.1046 3.89543 18 5 18H19C20.1046 18 21 17.1046 21 16Z" stroke="#faad14" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                <path d="M3 16L12 21L21 16" stroke="#faad14" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                <path d="M12 8V12" stroke="#faad14" stroke-width="2" stroke-linecap="round"/>
              </svg>
            </div>
            <div class="preview-content">
              <div class="preview-title">路线价格更新</div>
              <div class="preview-desc">您经常走的上海-北京路线价格有变动，当前价格较昨日下降5%，建议尽快下单。</div>
              <div class="preview-time">昨天 15:30</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { useRouter } from 'vue-router'

const router = useRouter()

function goBack() {
  router.push('/owner/profile')
}
</script>

<style scoped>
.notification-settings-container {
  height: 100%;
  display: flex;
  flex-direction: column;
  background-color: #f5f5f5;
}

.header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 16px;
  background-color: white;
  border-bottom: 1px solid #e8e8e8;
}

.back-button {
  width: 40px;
  height: 40px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: none;
  border: none;
  cursor: pointer;
  color: #333;
  border-radius: 50%;
}

.back-button:hover {
  background-color: #f0f0f0;
}

.page-title {
  font-size: 18px;
  font-weight: 600;
  color: #333;
}

.header-placeholder {
  width: 40px;
}

.content {
  flex: 1;
  padding: 16px;
  overflow-y: auto;
}

.notification-section {
  margin-bottom: 20px;
}

.section-title {
  font-size: 16px;
  font-weight: 600;
  color: #333;
  margin-bottom: 12px;
}

.settings-list {
  background-color: white;
  border-radius: 12px;
  overflow: hidden;
}

.setting-item {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 16px;
  border-bottom: 1px solid #f0f0f0;
}

.setting-item:last-child {
  border-bottom: none;
}

.setting-info {
  display: flex;
  align-items: center;
  flex: 1;
}

.setting-icon {
  width: 40px;
  height: 40px;
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: #f5f5f5;
  border-radius: 50%;
  margin-right: 12px;
}

.setting-details {
  display: flex;
  flex-direction: column;
}

.setting-name {
  font-size: 16px;
  font-weight: 500;
  color: #333;
  margin-bottom: 4px;
}

.setting-desc {
  font-size: 14px;
  color: #999;
}

/* 开关样式 */
.switch {
  position: relative;
  display: inline-block;
  width: 48px;
  height: 24px;
}

.switch input {
  opacity: 0;
  width: 0;
  height: 0;
}

.slider {
  position: absolute;
  cursor: pointer;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-color: #ccc;
  transition: .4s;
  border-radius: 24px;
}

.slider:before {
  position: absolute;
  content: "";
  height: 18px;
  width: 18px;
  left: 3px;
  bottom: 3px;
  background-color: white;
  transition: .4s;
  border-radius: 50%;
}

input:checked + .slider {
  background-color: #1989fa;
}

input:checked + .slider:before {
  transform: translateX(24px);
}

/* 通知预览样式 */
.notification-preview {
  margin-bottom: 20px;
}

.preview-list {
  background-color: white;
  border-radius: 12px;
  overflow: hidden;
}

.preview-item {
  display: flex;
  padding: 16px;
  border-bottom: 1px solid #f0f0f0;
  transition: background-color 0.3s;
}

.preview-item:hover {
  background-color: #f5f5f5;
}

.preview-item:last-child {
  border-bottom: none;
}

.preview-icon {
  width: 40px;
  height: 40px;
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: #f5f5f5;
  border-radius: 50%;
  margin-right: 12px;
}

.preview-content {
  flex: 1;
}

.preview-title {
  font-size: 16px;
  font-weight: 500;
  color: #333;
  margin-bottom: 8px;
}

.preview-desc {
  font-size: 14px;
  color: #666;
  line-height: 1.5;
  margin-bottom: 8px;
}

.preview-time {
  font-size: 12px;
  color: #999;
}
</style>