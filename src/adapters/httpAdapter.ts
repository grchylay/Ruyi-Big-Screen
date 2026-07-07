// ---------------------------------------------------------------------------
// HTTP Data Adapter
// Connects to a real backend API. Activated when VITE_USE_MOCK=false.
// ---------------------------------------------------------------------------

import axios from 'axios'
import type { IDataAdapter } from './DataAdapter'
import type { QueryParams, SalesDashboardData, MonitorDashboardData } from '@/types'

const http = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL,
  timeout: 10_000,
})

export class HttpAdapter implements IDataAdapter {
  async fetchSalesData(params?: QueryParams): Promise<SalesDashboardData> {
    const { data } = await http.get<SalesDashboardData>('/sales/dashboard', { params })
    return data
  }

  async fetchMonitorData(params?: QueryParams): Promise<MonitorDashboardData> {
    const { data } = await http.get<MonitorDashboardData>('/monitor/dashboard', { params })
    return data
  }
}
