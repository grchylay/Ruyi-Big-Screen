// ---------------------------------------------------------------------------
// Mock Data Adapter
// Returns static mock data. Used during front-end-only development.
// ---------------------------------------------------------------------------

import type { IDataAdapter } from './DataAdapter'
import type { QueryParams, SalesDashboardData, MonitorDashboardData } from '@/types'
import { mockSalesDashboard } from '@/mock/salesData'
import { mockMonitorDashboard } from '@/mock/monitorData'

export class MockAdapter implements IDataAdapter {
  async fetchSalesData(_params?: QueryParams): Promise<SalesDashboardData> {
    // Simulate network delay
    await delay(300 + Math.random() * 400)
    return mockSalesDashboard
  }

  async fetchMonitorData(_params?: QueryParams): Promise<MonitorDashboardData> {
    await delay(200 + Math.random() * 300)
    return mockMonitorDashboard
  }
}

function delay(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms))
}
