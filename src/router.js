import { createRouter, createWebHistory } from 'vue-router'
import LoginPage from './views/LoginPage.vue'
import OwnerMainPage from './views/owner/OwnerMainPage.vue'
import DriverMainPage from './views/driver/DriverMainPage.vue'
import OwnerPublishOrder from './views/owner/OwnerPublishOrder.vue'
import OwnerTracking from './views/owner/OwnerTracking.vue'
import OwnerLocationTracking from './views/owner/OwnerLocationTracking.vue'
import OwnerMyOrders from './views/owner/OwnerMyOrders.vue'
import OwnerProfile from './views/owner/OwnerProfile.vue'
import OwnerPaymentSettings from './views/owner/OwnerPaymentSettings.vue'
import OwnerSecuritySettings from './views/owner/OwnerSecuritySettings.vue'
import OwnerVerificationSettings from './views/owner/OwnerVerificationSettings.vue'
import OwnerNotificationSettings from './views/owner/OwnerNotificationSettings.vue'
import DriverOrderHall from './views/driver/DriverOrderHall.vue'
import DriverRoutePlan from './views/driver/DriverRoutePlan.vue'
import DriverMyOrders from './views/driver/DriverMyOrders.vue'
import DriverProfile from './views/driver/DriverProfile.vue'
import DriverNavigation from './views/driver/DriverNavigation.vue'
import DriverWallet from './views/driver/DriverWallet.vue'
import DriverVehicle from './views/driver/DriverVehicle.vue'
import DriverProfileEdit from './views/driver/DriverProfileEdit.vue'
import DriverCertification from './views/driver/DriverCertification.vue'
import DriverSecurity from './views/driver/DriverSecurity.vue'
import DriverNotification from './views/driver/DriverNotification.vue'

const routes = [
  {
    path: '/',
    name: 'Login',
    component: LoginPage
  },
  // 货主路由
  {
    path: '/owner',
    name: 'OwnerMain',
    component: OwnerMainPage,
    redirect: '/owner/publish',
    children: [
      {
        path: 'publish',
        name: 'OwnerPublishOrder',
        component: OwnerPublishOrder
      },
      {
        path: 'tracking',
        name: 'OwnerTracking',
        component: OwnerTracking
      },
      {
        path: 'tracking/:id',
        name: 'OwnerLocationTracking',
        component: OwnerLocationTracking
      },
      {
        path: 'my-orders',
        name: 'OwnerMyOrders',
        component: OwnerMyOrders
      },
      {
        path: 'profile',
        name: 'OwnerProfile',
        component: OwnerProfile
      },
      {
        path: 'payment-settings',
        name: 'OwnerPaymentSettings',
        component: OwnerPaymentSettings
      },
      {
        path: 'security-settings',
        name: 'OwnerSecuritySettings',
        component: OwnerSecuritySettings
      },
      {
        path: 'verification-settings',
        name: 'OwnerVerificationSettings',
        component: OwnerVerificationSettings
      },
      {
        path: 'notification-settings',
        name: 'OwnerNotificationSettings',
        component: OwnerNotificationSettings
      }
    ]
  },
  // 司机路由
  {    
    path: '/driver',
    name: 'DriverMain',
    component: DriverMainPage,
    redirect: '/driver/order-hall',
    children: [
      {
        path: 'order-hall',
        name: 'DriverOrderHall',
        component: DriverOrderHall
      },
      {
        path: 'route-plan',
        name: 'DriverRoutePlan',
        component: DriverRoutePlan
      },
      {
        path: 'my-orders',
        name: 'DriverMyOrders',
        component: DriverMyOrders
      },
      {
        path: 'profile',
        name: 'DriverProfile',
        component: DriverProfile
      }
    ]
  },
  // 司机独立页面（不显示tabbar）
  {
    path: '/driver/navigation',
    name: 'DriverNavigation',
    component: DriverNavigation
  },
  {
    path: '/driver/wallet',
    name: 'DriverWallet',
    component: DriverWallet
  },
  {
    path: '/driver/vehicle',
    name: 'DriverVehicle',
    component: DriverVehicle
  },
  {
    path: '/driver/profile-edit',
    name: 'DriverProfileEdit',
    component: DriverProfileEdit
  },
  {
    path: '/driver/certification',
    name: 'DriverCertification',
    component: DriverCertification
  },
  {
    path: '/driver/security',
    name: 'DriverSecurity',
    component: DriverSecurity
  },
  {
    path: '/driver/notification',
    name: 'DriverNotification',
    component: DriverNotification
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router