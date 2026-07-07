// ---------------------------------------------------------------------------
// Core domain types for DataCanvas (RuyiBigScreen)
// ---------------------------------------------------------------------------

/** Log level enum */
export type LogLevel = 'DEBUG' | 'INFO' | 'WARN' | 'ERROR'

/** Logger configuration */
export interface LoggerConfig {
  level: LogLevel
  prefix?: string
}

/** Generic query parameters */
export interface QueryParams {
  startTime?: string
  endTime?: string
  [key: string]: unknown
}

// ---------------------------------------------------------------------------
// Sales domain
// ---------------------------------------------------------------------------

export interface SalesOverview {
  totalRevenue: number
  totalOrders: number
  averageOrderValue: number
  growthRate: number
  revenueTrend: number[] // 12 months
  orderTrend: number[]
}

export interface SalesByCategory {
  category: string
  revenue: number
  percentage: number
}

export interface SalesByRegion {
  region: string
  revenue: number
  orderCount: number
}

export interface SalesDashboardData {
  overview: SalesOverview
  byCategory: SalesByCategory[]
  byRegion: SalesByRegion[]
}

// ---------------------------------------------------------------------------
// Monitor domain
// ---------------------------------------------------------------------------

export interface MonitorMetric {
  name: string
  value: number
  unit: string
  status: 'normal' | 'warning' | 'critical'
  history: number[]
}

export interface MonitorDashboardData {
  metrics: MonitorMetric[]
  alerts: MonitorAlert[]
}

export interface MonitorAlert {
  id: string
  level: 'info' | 'warning' | 'error'
  message: string
  timestamp: string
}

// ---------------------------------------------------------------------------
// Theme
// ---------------------------------------------------------------------------

export type ThemeMode = 'light' | 'dark'

export interface ThemeConfig {
  mode: ThemeMode
  colors: Record<string, string>
}

// ---------------------------------------------------------------------------
// API Adapter
// ---------------------------------------------------------------------------

export interface DataAdapter {
  fetchSalesData(params?: QueryParams): Promise<SalesDashboardData>
  fetchMonitorData(params?: QueryParams): Promise<MonitorDashboardData>
}
