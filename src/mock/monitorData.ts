// ---------------------------------------------------------------------------
// Mock monitor dashboard data
// ---------------------------------------------------------------------------

import type { MonitorDashboardData } from '@/types'

export const mockMonitorDashboard: MonitorDashboardData = {
  metrics: [
    {
      name: '系统可用率',
      value: 99.97,
      unit: '%',
      status: 'normal',
      history: [99.9, 99.93, 99.95, 99.91, 99.97, 99.98, 99.96, 99.97],
    },
    {
      name: '接口响应时间',
      value: 142,
      unit: 'ms',
      status: 'normal',
      history: [180, 165, 155, 148, 150, 142, 138, 142],
    },
    {
      name: 'CPU使用率',
      value: 72.3,
      unit: '%',
      status: 'warning',
      history: [60, 62, 65, 68, 70, 71, 73, 72.3],
    },
    {
      name: '内存使用率',
      value: 58.1,
      unit: '%',
      status: 'normal',
      history: [55, 54, 56, 57, 59, 58, 57, 58.1],
    },
    {
      name: '并发连接数',
      value: 3840,
      unit: '',
      status: 'normal',
      history: [3200, 3400, 3500, 3600, 3700, 3750, 3800, 3840],
    },
    {
      name: '错误率',
      value: 0.12,
      unit: '%',
      status: 'normal',
      history: [0.3, 0.25, 0.2, 0.18, 0.15, 0.14, 0.13, 0.12],
    },
  ],
  alerts: [
    {
      id: 'alt-001',
      level: 'warning',
      message: 'CPU使用率超过70%，建议关注',
      timestamp: new Date(Date.now() - 5 * 60_000).toISOString(),
    },
    {
      id: 'alt-002',
      level: 'info',
      message: '系统自动扩容完成，新增2个节点',
      timestamp: new Date(Date.now() - 23 * 60_000).toISOString(),
    },
    {
      id: 'alt-003',
      level: 'error',
      message: '数据库连接池短暂耗尽，已自动恢复',
      timestamp: new Date(Date.now() - 52 * 60_000).toISOString(),
    },
    {
      id: 'alt-004',
      level: 'info',
      message: '每日数据备份完成',
      timestamp: new Date(Date.now() - 2 * 3600_000).toISOString(),
    },
    {
      id: 'alt-005',
      level: 'warning',
      message: '磁盘使用率达到80%',
      timestamp: new Date(Date.now() - 5 * 3600_000).toISOString(),
    },
  ],
}
