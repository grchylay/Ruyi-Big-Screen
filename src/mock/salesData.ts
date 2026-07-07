// ---------------------------------------------------------------------------
// Mock sales dashboard data
// ---------------------------------------------------------------------------

import type { SalesDashboardData } from '@/types'

export const mockSalesDashboard: SalesDashboardData = {
  overview: {
    totalRevenue: 12_834_600,
    totalOrders: 85_432,
    averageOrderValue: 150.2,
    growthRate: 0.124,
    revenueTrend: [
      980_000, 1_020_000, 950_000, 1_080_000, 1_150_000, 1_200_000,
      1_180_000, 1_250_000, 1_100_000, 1_300_000, 1_220_000, 1_340_000,
    ],
    orderTrend: [
      5_800, 6_100, 6_000, 6_300, 6_500, 6_800,
      7_000, 7_200, 7_100, 7_500, 7_300, 7_800,
    ],
  },
  byCategory: [
    { category: '电子产品', revenue: 5_210_000, percentage: 0.406 },
    { category: '服装鞋帽', revenue: 2_890_000, percentage: 0.225 },
    { category: '家居用品', revenue: 1_950_000, percentage: 0.152 },
    { category: '食品饮料', revenue: 1_480_000, percentage: 0.115 },
    { category: '图书教育', revenue: 830_000, percentage: 0.065 },
    { category: '其他', revenue: 474_600, percentage: 0.037 },
  ],
  byRegion: [
    { region: '华东', revenue: 4_120_000, orderCount: 27_300 },
    { region: '华南', revenue: 3_240_000, orderCount: 21_500 },
    { region: '华北', revenue: 2_560_000, orderCount: 17_200 },
    { region: '西南', revenue: 1_670_000, orderCount: 11_100 },
    { region: '华中', revenue: 1_244_600, orderCount: 8_332 },
  ],
}
