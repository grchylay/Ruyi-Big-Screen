import { createRouter, createWebHashHistory } from 'vue-router'
import type { RouteRecordRaw } from 'vue-router'

const routes: RouteRecordRaw[] = [
  {
    path: '/',
    name: 'SalesDashboard',
    component: () => import('@/views/SalesDashboard/index.vue'),
    meta: { title: '销售数据大屏' },
  },
  {
    path: '/monitor',
    name: 'MonitorDashboard',
    component: () => import('@/views/MonitorDashboard/index.vue'),
    meta: { title: '实时监控大屏' },
  },
]

const router = createRouter({
  history: createWebHashHistory(),
  routes,
})

export default router
