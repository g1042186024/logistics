// 订单数据服务，用于在不同组件间共享订单数据
import { ref } from 'vue'

// 货主的订单数据
export const ownerOrders = ref([])

// 货主订单初始示例数据 - 演示模式
const getDemoOwnerOrders = () => [
  {
    id: 1,
    orderNumber: 'WL20230416001',
    status: '待接单',
    startAddress: '上海市浦东新区张江高科技园区',
    endAddress: '南京市鼓楼区新街口',
    cargoName: '电子产品',
    cargoDetail: '50箱，约3吨，需要轻拿轻放',
    estimatedPrice: '1200.00',
    createTime: '2023-04-16 08:30'
  },
  {
    id: 2,
    orderNumber: 'WL20230415002',
    status: '运输中',
    startAddress: '杭州市西湖区文三路',
    endAddress: '苏州市工业园区',
    cargoName: '服装',
    cargoDetail: '100箱，约5吨',
    estimatedPrice: '800.00',
    createTime: '2023-04-15 14:20'
  },
  {
    id: 3,
    orderNumber: 'WL20230414003',
    status: '待支付',
    startAddress: '北京市海淀区中关村',
    endAddress: '天津市河西区',
    cargoName: '机械设备',
    cargoDetail: '2台，约8吨，需要专业装卸',
    estimatedPrice: '2500.00',
    createTime: '2023-04-14 10:15'
  },
  {
    id: 4,
    orderNumber: 'WL20230413004',
    status: '已完成',
    startAddress: '广州市天河区体育西路',
    endAddress: '深圳市南山区科技园',
    cargoName: '食品',
    cargoDetail: '80箱，约2吨，需要冷藏',
    estimatedPrice: '1000.00',
    createTime: '2023-04-13 09:45'
  },
  {
    id: 5,
    orderNumber: 'WL20230412005',
    status: '已取消',
    startAddress: '成都市锦江区春熙路',
    endAddress: '重庆市渝中区解放碑',
    cargoName: '日用品',
    cargoDetail: '120箱，约3.5吨',
    estimatedPrice: '1500.00',
    createTime: '2023-04-12 16:40'
  }
]

// 初始化加载货主订单数据 - 演示模式
function loadOwnerOrders() {
  // 演示模式：始终使用初始示例数据，忽略localStorage
  ownerOrders.value = getDemoOwnerOrders()
}

// 保存货主订单数据到localStorage - 演示模式下不实际保存
export function saveOwnerOrders() {
  // 演示模式：不保存到localStorage，确保刷新后恢复初始状态
  // localStorage.setItem('ownerOrders', JSON.stringify(ownerOrders.value))
}

// 初始化加载
loadOwnerOrders()

// 运单大厅的订单数据
export const hallOrders = ref([
  {
    id: 1,
    orderNumber: 'WL20230416001',
    distance: '120',
    publishTime: '2023-04-16 09:30',
    startAddress: '上海市浦东新区张江高科技园区',
    endAddress: '南京市鼓楼区新街口',
    distanceFromDriver: '5.2',
    estimatedTime: '3小时',
    cargoName: '电子产品',
    cargoType: '箱装',
    cargoDetail: '50箱，约3吨，需要轻拿轻放',
    price: '1200.00'
  },
  {
    id: 2,
    orderNumber: 'WL20230416002',
    distance: '80',
    publishTime: '2023-04-16 08:15',
    startAddress: '上海市嘉定区安亭镇',
    endAddress: '苏州市虎丘区',
    distanceFromDriver: '12.8',
    estimatedTime: '2小时',
    cargoName: '食品',
    cargoType: '冷链',
    cargoDetail: '30箱，约2吨，需要冷链运输',
    price: '800.00'
  },
  {
    id: 3,
    orderNumber: 'WL20230416003',
    distance: '200',
    publishTime: '2023-04-16 07:45',
    startAddress: '上海市松江区',
    endAddress: '杭州市西湖区',
    distanceFromDriver: '18.5',
    estimatedTime: '4小时',
    cargoName: '服装',
    cargoType: '袋装',
    cargoDetail: '100箱，约2.5吨',
    price: '1800.00'
  },
  {
    id: 4,
    orderNumber: 'WL20230416004',
    distance: '150',
    publishTime: '2023-04-16 07:30',
    startAddress: '上海市青浦区',
    endAddress: '宁波市鄞州区',
    distanceFromDriver: '25.3',
    estimatedTime: '3.5小时',
    cargoName: '日用品',
    cargoType: '箱装',
    cargoDetail: '80箱，约1.8吨',
    price: '1500.00'
  },
  {
    id: 5,
    orderNumber: 'WL20230416005',
    distance: '250',
    publishTime: '2023-04-16 07:00',
    startAddress: '上海市奉贤区',
    endAddress: '温州市鹿城区',
    distanceFromDriver: '32.1',
    estimatedTime: '5小时',
    cargoName: '机械设备',
    cargoType: '大件',
    cargoDetail: '2台，约5吨，需要专业设备装卸',
    price: '2500.00'
  }
])

// 司机的订单数据
export const myOrders = ref([
  {
    id: 6,
    orderNumber: 'WL20230416001',
    createTime: '2023-04-16 08:30',
    status: '运输中',
    statusClass: 'status-transporting',
    startAddress: '上海市浦东新区张江高科技园区',
    endAddress: '南京市鼓楼区新街口',
    cargoName: '电子产品',
    cargoDetail: '50箱，约3吨，需要轻拿轻放',
    freight: '1200',
    actions: [
      { type: 'primary', name: '查看详情' },
      { type: 'default', name: '开始导航' }
    ]
  },
  {
    id: 7,
    orderNumber: 'WL20230415002',
    createTime: '2023-04-15 14:20',
    status: '待接单',
    statusClass: 'status-pending',
    startAddress: '杭州市西湖区文三路',
    endAddress: '苏州市工业园区',
    cargoName: '服装',
    cargoDetail: '100箱，约5吨',
    freight: '800',
    actions: [
      { type: 'primary', name: '接单' },
      { type: 'default', name: '查看详情' }
    ]
  },
  {
    id: 8,
    orderNumber: 'WL20230414003',
    createTime: '2023-04-14 10:15',
    status: '已完成',
    statusClass: 'status-completed',
    startAddress: '北京市海淀区中关村',
    endAddress: '天津市河西区',
    cargoName: '机械设备',
    cargoDetail: '2台，约8吨，需要专业装卸',
    freight: '2500',
    actions: [
      { type: 'default', name: '查看详情' },
      { type: 'default', name: '申请结算' }
    ]
  },
  {
    id: 9,
    orderNumber: 'WL20230413004',
    createTime: '2023-04-13 09:45',
    status: '已取消',
    statusClass: 'status-cancelled',
    startAddress: '广州市天河区体育西路',
    endAddress: '深圳市南山区科技园',
    cargoName: '食品',
    cargoDetail: '80箱，约2吨，需要冷藏',
    freight: '1000',
    actions: [
      { type: 'default', name: '查看详情' }
    ]
  }
])

// 生成唯一ID的函数
let orderIdCounter = 10
function generateOrderId() {
  return orderIdCounter++
}

// 接单功能
export function acceptOrderFromHall(orderId) {
  // 查找要接单的订单
  const orderIndex = hallOrders.value.findIndex(order => order.id === orderId)
  if (orderIndex === -1) return false
  
  const hallOrder = hallOrders.value[orderIndex]
  
  // 从大厅移除订单
  hallOrders.value.splice(orderIndex, 1)
  
  // 确保有有效的状态值
  const validStatuses = ['待接单', '运输中', '已完成', '待支付', '已取消']
  const defaultStatus = '运输中'
  
  // 创建司机订单对象
  const myOrder = {
    id: generateOrderId(),
    orderNumber: hallOrder.orderNumber,
    createTime: new Date().toLocaleString('zh-CN', {
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit'
    }).replace(/\//g, '-'),
    status: defaultStatus,
    statusClass: 'status-transporting',
    startAddress: hallOrder.startAddress,
    endAddress: hallOrder.endAddress,
    cargoName: hallOrder.cargoName,
    cargoDetail: hallOrder.cargoDetail,
    freight: hallOrder.price,
    actions: [
      { type: 'primary', name: '查看详情' },
      { type: 'default', name: '开始导航' }
    ]
  }
  
  // 添加到司机订单列表
  myOrders.value.unshift(myOrder) // 添加到列表开头
  
  return true
}

// 模拟刷新运单大厅
export function refreshHallOrders() {
  // 在实际应用中，这里应该调用API获取最新订单
  // 这里仅做演示，添加一个新的模拟订单
  if (hallOrders.value.length < 5) {
    hallOrders.value.push({
      id: generateOrderId(),
      orderNumber: `WL${new Date().getFullYear()}${String(new Date().getMonth() + 1).padStart(2, '0')}${String(new Date().getDate()).padStart(2, '0')}${String(Math.floor(Math.random() * 1000)).padStart(3, '0')}`,
      distance: String(Math.floor(Math.random() * 200) + 50),
      publishTime: new Date().toLocaleString('zh-CN', {
        year: 'numeric',
        month: '2-digit',
        day: '2-digit',
        hour: '2-digit',
        minute: '2-digit'
      }).replace(/\//g, '-'),
      startAddress: '上海市浦东新区'+['张江高科技园区', '陆家嘴', '世纪大道', '金桥'][Math.floor(Math.random() * 4)],
      endAddress: ['南京市', '杭州市', '苏州市', '宁波市'][Math.floor(Math.random() * 4)]+['鼓楼区', '西湖区', '工业园区', '鄞州区'][Math.floor(Math.random() * 4)],
      distanceFromDriver: String((Math.random() * 30 + 2).toFixed(1)),
      estimatedTime: `${Math.floor(Math.random() * 4) + 2}小时`,
      cargoName: ['电子产品', '食品', '服装', '日用品', '机械设备'][Math.floor(Math.random() * 5)],
      cargoType: ['箱装', '冷链', '袋装', '大件'][Math.floor(Math.random() * 4)],
      cargoDetail: `${Math.floor(Math.random() * 100) + 30}箱，约${(Math.random() * 5 + 1).toFixed(1)}吨${Math.random() > 0.5 ? '，需要轻拿轻放' : ''}`,
      price: String(Math.floor(Math.random() * 2000) + 800)+'.00'
    })
  }
}

// 处理订单状态更新
export function updateOrderStatus(orderId, newStatus) {
  const orderIndex = myOrders.value.findIndex(order => order.id === orderId)
  if (orderIndex === -1) return false
  
  myOrders.value[orderIndex].status = newStatus
  
  // 更新状态样式类
  const statusClassMap = {
    '待接单': 'status-pending',
    '运输中': 'status-transporting',
    '已完成': 'status-completed',
    '已取消': 'status-cancelled'
  }
  myOrders.value[orderIndex].statusClass = statusClassMap[newStatus] || 'status-pending'
  
  // 更新操作按钮
  if (newStatus === '运输中') {
    myOrders.value[orderIndex].actions = [
      { type: 'primary', name: '查看详情' },
      { type: 'default', name: '开始导航' }
    ]
  } else if (newStatus === '已完成') {
    myOrders.value[orderIndex].actions = [
      { type: 'default', name: '查看详情' },
      { type: 'default', name: '申请结算' },
      { type: 'danger', name: '删除订单' }
    ]
  } else if (newStatus === '已取消') {
    myOrders.value[orderIndex].actions = [
      { type: 'default', name: '查看详情' },
      { type: 'danger', name: '删除订单' }
    ]
  }
  
  return true
}

// 删除订单功能
export function deleteOrder(orderId) {
  const orderIndex = myOrders.value.findIndex(order => order.id === orderId)
  if (orderIndex === -1) return false
  
  // 从订单列表中删除订单
  myOrders.value.splice(orderIndex, 1)
  
  return true
}

// 创建新的货主订单
export function createOwnerOrder(orderData) {
  // 生成订单号
  const orderNumber = `WL${new Date().getFullYear()}${String(new Date().getMonth() + 1).padStart(2, '0')}${String(new Date().getDate()).padStart(2, '0')}${String(Math.floor(Math.random() * 1000)).padStart(3, '0')}`
  
  // 确保有有效的状态值
  const validStatuses = ['待接单', '运输中', '已完成', '待支付', '已取消']
  const orderStatus = orderData.status && validStatuses.includes(orderData.status) ? orderData.status : '待接单'
  
  // 创建订单对象
  const newOrder = {
    id: generateOrderId(),
    orderNumber,
    status: orderStatus, // 使用有效的状态值
    startAddress: orderData.startAddress || '未选择出发地',
    endAddress: orderData.endAddress || '未选择目的地',
    cargoName: orderData.cargoName || '未填写货物名称',
    cargoDetail: orderData.cargoDetail || `${orderData.cargoWeight || '0'}吨`,
    estimatedPrice: orderData.estimatedPrice || '0.00',
    createTime: new Date().toLocaleString('zh-CN')
    // 注意：不直接展开orderData，防止覆盖已有字段，特别是status
  }
  
  // 添加到货主订单列表
  ownerOrders.value.unshift(newOrder) // 添加到列表开头
  
  // 保存到localStorage
  saveOwnerOrders()
  
  return newOrder
}

// 取消货主订单
export function cancelOwnerOrder(orderId) {
  console.log('尝试取消订单，订单ID:', orderId)
  console.log('当前订单列表:', ownerOrders.value)
  
  const orderIndex = ownerOrders.value.findIndex(order => order.id === orderId)
  if (orderIndex === -1) {
    console.log('未找到订单:', orderId)
    return false
  }
  
  console.log('找到订单索引:', orderIndex)
  // 将订单状态更改为'已取消'而不是删除订单
  ownerOrders.value[orderIndex].status = '已取消'
  
  // 强制触发响应式更新
  ownerOrders.value = [...ownerOrders.value]
  
  console.log('取消后订单列表:', ownerOrders.value)
  
  // 保存到localStorage
  saveOwnerOrders()
  console.log('已保存到localStorage')
  
  return true
}

// 删除已取消的货主订单
export function deleteOwnerOrder(orderId) {
  console.log('尝试删除订单，订单ID:', orderId)
  console.log('当前订单列表:', ownerOrders.value)
  
  const orderIndex = ownerOrders.value.findIndex(order => order.id === orderId)
  if (orderIndex === -1) {
    console.log('未找到订单:', orderId)
    return false
  }
  
  // 检查订单状态是否为'已取消'
  if (ownerOrders.value[orderIndex].status !== '已取消') {
    console.log('订单状态不是已取消，无法删除:', ownerOrders.value[orderIndex].status)
    return false
  }
  
  console.log('找到订单索引:', orderIndex)
  // 从订单列表中删除订单
  ownerOrders.value.splice(orderIndex, 1)
  
  // 强制触发响应式更新
  ownerOrders.value = [...ownerOrders.value]
  
  console.log('删除后订单列表:', ownerOrders.value)
  
  // 保存到localStorage
  saveOwnerOrders()
  console.log('已保存到localStorage')
  
  return true
}