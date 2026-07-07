// ---------------------------------------------------------------------------
// Data Adapter Interface
// All data access goes through this interface.
// Swap implementations via VITE_USE_MOCK env variable — zero code changes.
// ---------------------------------------------------------------------------

import type { QueryParams, SalesDashboardData, MonitorDashboardData } from '@/types'

/**
 * Every adapter (mock or real) must implement this interface.
 */
export interface IDataAdapter {
  fetchSalesData(params?: QueryParams): Promise<SalesDashboardData>
  fetchMonitorData(params?: QueryParams): Promise<MonitorDashboardData>
}
