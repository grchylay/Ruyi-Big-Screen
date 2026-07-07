<template>
  <DashboardLayout title="如意数据大屏" show-nav>
    <!-- Loading -->
    <div v-if="store.salesLoading && !salesData" class="loading-state">
      <div class="loading-spinner"></div>
      <p>正在加载数据...</p>
    </div>

    <!-- Error -->
    <div v-else-if="store.salesError" class="error-state">
      <p>⚠️ {{ store.salesError }}</p>
      <button class="retry-btn" @click="store.loadSalesData()">重试</button>
    </div>

    <!-- Dashboard -->
    <div v-else class="dashboard">
      <!-- ============================================ -->
      <!-- LEFT PANEL -->
      <!-- ============================================ -->
      <aside class="panel panel--left">
        <SectionTitle title="品类销售排名" />
        <RankingList
          v-if="salesData"
          :items="rankingItems"
        />

        <div class="spacer"></div>

        <SectionTitle title="区域订单分布" />
        <div class="region-stats">
          <div
            v-for="r in salesData?.byRegion"
            :key="r.region"
            class="region-stat-item"
          >
            <span class="region-stat-item__name">{{ r.region }}</span>
            <span class="region-stat-item__orders">{{ formatLargeNumber(r.orderCount) }}单</span>
            <div class="region-stat-item__bar">
              <div
                class="region-stat-item__fill"
                :style="{ width: (r.orderCount / maxRegionOrders) * 100 + '%' }"
              ></div>
            </div>
          </div>
        </div>
      </aside>

      <!-- ============================================ -->
      <!-- CENTER PANEL -->
      <!-- ============================================ -->
      <main class="panel panel--center">
        <!-- KPI Row -->
        <section class="kpi-grid">
          <DataCard
            v-for="card in kpiCards"
            :key="card.label"
            v-bind="card"
          />
        </section>

        <!-- DataHubChart: 如意数据中枢 -->
        <section class="hub-chart-area">
          <SectionTitle title="如意数据中枢" />
          <div class="hub-chart-wrap">
            <DataHubChart
              v-if="salesData"
              :nodes="hubNodes"
            />
          </div>
        </section>

        <!-- Bottom row: line chart + radar -->
        <section class="bottom-row">
          <div class="bottom-panel">
            <SectionTitle title="月度营收趋势" />
            <div class="bottom-chart-wrap">
              <BaseLineChart
                v-if="salesData"
                :x-data="months"
                :y-data="salesData.overview.revenueTrend"
                color="#38bdf8"
                smooth
              />
            </div>
          </div>
          <div class="bottom-panel">
            <SectionTitle title="能力雷达" />
            <div class="bottom-chart-wrap">
              <RadarAbilityChart
                :data="radarData"
                color="#2dd4bf"
              />
            </div>
          </div>
        </section>
      </main>

      <!-- ============================================ -->
      <!-- RIGHT PANEL -->
      <!-- ============================================ -->
      <aside class="panel panel--right">
        <SectionTitle title="品类占比" />
        <div class="pie-wrap">
          <BasePieChart
            v-if="salesData"
            :data="categoryPieData"
            :radius="['40%', '65%']"
            :colors="pieColors"
          />
        </div>

        <div class="spacer"></div>

        <SectionTitle title="关键指标" />
        <div class="key-metrics">
          <div class="key-metric">
            <span class="key-metric__label">客单价</span>
            <span class="key-metric__value">¥{{ salesData?.overview.averageOrderValue }}</span>
          </div>
          <div class="key-metric">
            <span class="key-metric__label">总订单数</span>
            <span class="key-metric__value">{{ formatLargeNumber(salesData?.overview.totalOrders ?? 0) }}</span>
          </div>
          <div class="key-metric">
            <span class="key-metric__label">同比增长</span>
            <span class="key-metric__value key-metric__value--up">
              ▲ {{ ((salesData?.overview.growthRate ?? 0) * 100).toFixed(1) }}%
            </span>
          </div>
        </div>

        <div class="spacer"></div>

        <!-- Activity / Alerts list -->
        <SectionTitle title="实时动态" />
        <div class="activity-list">
          <div
            v-for="(item, i) in activityItems"
            :key="i"
            class="activity-item"
            :class="'activity--' + item.level"
          >
            <span class="activity-item__dot"></span>
            <span class="activity-item__msg">{{ item.message }}</span>
            <span class="activity-item__time">{{ item.time }}</span>
          </div>
        </div>
      </aside>
    </div>
  </DashboardLayout>
</template>

<script setup lang="ts">
import { computed, onMounted } from 'vue'
import DashboardLayout from '@/layouts/DashboardLayout.vue'
import DataCard from '@/components/common/DataCard.vue'
import SectionTitle from '@/components/common/SectionTitle.vue'
import RankingList from '@/components/common/RankingList.vue'
import BaseLineChart from '@/components/charts/BaseLineChart.vue'
import BasePieChart from '@/components/charts/BasePieChart.vue'
import DataHubChart from '@/components/charts/DataHubChart.vue'
import RadarAbilityChart from '@/components/charts/RadarAbilityChart.vue'
import type { HubNode } from '@/components/charts/DataHubChart.vue'
import type { RadarDataItem } from '@/components/charts/RadarAbilityChart.vue'
import { useDataStore } from '@/stores/useDataStore'
import { usePolling } from '@/composables/usePolling'
import { useLogger } from '@/composables/useLogger'
import { formatLargeNumber } from '@/utils/format'

const logger = useLogger('SalesDashboard')
const store = useDataStore()

onMounted(async () => {
  await store.loadSalesData()
  logger.info('Sales dashboard ready')
})

usePolling(() => store.loadSalesData(), 30_000)

const salesData = computed(() => store.salesData)

const months = ['1月', '2月', '3月', '4月', '5月', '6月', '7月', '8月', '9月', '10月', '11月', '12月']

// --- KPI cards ---
const kpiCards = computed(() => {
  const d = salesData.value?.overview
  if (!d) return []
  return [
    { label: '年度总营收', value: d.totalRevenue, format: 'currency' as const, trend: d.growthRate, icon: '💰', accent: '#38bdf8' },
    { label: '总订单量', value: d.totalOrders, format: 'number' as const, icon: '📋', accent: '#22d3ee' },
    { label: '平均客单价', value: d.averageOrderValue, unit: '元', format: 'currency' as const, icon: '🛒', accent: '#818cf8' },
    { label: '月均增长率', value: d.growthRate, format: 'percent' as const, trend: d.growthRate, icon: '📈', accent: '#2dd4bf' },
  ]
})

// --- Hub nodes for DataHubChart ---
const hubNodes = computed<HubNode[]>(() => [
  {
    id: 'course',
    name: '课程学习',
    value: 92,
    coord: [50, 15],
    status: 'good',
    description: '课程访问与学习进度保持高活跃',
  },
  {
    id: 'project',
    name: '项目实战',
    value: 86,
    coord: [80, 30],
    status: 'good',
    description: '实战任务提交量稳定增长',
  },
  {
    id: 'download',
    name: '资料下载',
    value: 78,
    coord: [88, 58],
    status: 'good',
    description: '教学资源日均下载量',
  },
  {
    id: 'teacher',
    name: '教师端',
    value: 65,
    coord: [72, 82],
    status: 'warning',
    description: '教师端活跃度略降，需关注',
  },
  {
    id: 'student',
    name: '学员端',
    value: 95,
    coord: [28, 82],
    status: 'good',
    description: '学员端 DAU 持续增长',
  },
  {
    id: 'qa',
    name: '问答互动',
    value: 71,
    coord: [12, 58],
    status: 'good',
    description: '问答板块日均互动量',
  },
  {
    id: 'alert',
    name: '告警中心',
    value: 45,
    coord: [20, 30],
    status: 'good',
    description: '系统告警处理及时率',
  },
  {
    id: 'data',
    name: '数据服务',
    value: 88,
    coord: [60, 88],
    status: 'good',
    description: '数据 API 调用量稳步上升',
  },
])

// --- Radar data ---
const radarData = computed<RadarDataItem[]>(() => [
  { name: '课程完成率', value: 92, max: 100 },
  { name: '项目通过率', value: 86, max: 100 },
  { name: '学员满意度', value: 94, max: 100 },
  { name: '教师活跃度', value: 78, max: 100 },
  { name: '内容更新', value: 88, max: 100 },
  { name: '系统稳定', value: 96, max: 100 },
])

// --- Ranking ---
const rankingItems = computed(() =>
  salesData.value?.byCategory.map((c) => ({
    name: c.category,
    value: formatLargeNumber(c.revenue),
  })) ?? [],
)

// --- Pie ---
const categoryPieData = computed(() =>
  salesData.value?.byCategory.map((c) => ({
    name: c.category,
    value: c.revenue,
  })) ?? [],
)

const pieColors = ['#38bdf8', '#22d3ee', '#2dd4bf', '#818cf8', '#f59e0b', '#a78bfa']

// --- Region orders ---
const maxRegionOrders = computed(() =>
  Math.max(...(salesData.value?.byRegion.map((r) => r.orderCount) ?? [1])),
)

// --- Activity list ---
const activityItems = computed(() => [
  { level: 'info' as const, message: '课程「Vue 3 实战」新增 12 个课时', time: '2分钟前' },
  { level: 'success' as const, message: '项目「数据大屏」通过审核，评分 98', time: '8分钟前' },
  { level: 'warning' as const, message: '资料库磁盘使用率达到 75%', time: '15分钟前' },
  { level: 'info' as const, message: '新学员注册量突破 5000 人', time: '28分钟前' },
  { level: 'success' as const, message: '系统自动备份完成', time: '45分钟前' },
])
</script>

<style scoped>
/* ================================================================ */
/* DASHBOARD — 3-column layout, Ruyi National-Style Tech Blue       */
/* ================================================================ */
.dashboard {
  width: 100%;
  height: 100%;
  padding: 20px 32px 24px;
  display: flex;
  gap: 20px;
}

/* ---- Panels ---- */
.panel {
  display: flex;
  flex-direction: column;
  padding: 18px;
  background: linear-gradient(160deg, rgba(13, 22, 42, 0.55) 0%, rgba(8, 13, 24, 0.75) 100%);
  border: 1px solid rgba(56, 189, 248, 0.08);
  border-radius: 12px;
  backdrop-filter: blur(6px);
}

.panel--left {
  width: 320px;
  flex-shrink: 0;
}

.panel--center {
  flex: 1;
  min-width: 0;
  background: transparent;
  border: none;
  padding: 0;
  backdrop-filter: none;
}

.panel--right {
  width: 320px;
  flex-shrink: 0;
}

.spacer {
  height: 24px;
}

/* ---- KPI Grid ---- */
.kpi-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 16px;
  margin-bottom: 16px;
}

/* ---- Hub Chart (DataHubChart) ---- */
.hub-chart-area {
  flex: 1;
  display: flex;
  flex-direction: column;
  min-height: 0;
  background: linear-gradient(160deg, rgba(13, 22, 42, 0.55) 0%, rgba(8, 13, 24, 0.75) 100%);
  border: 1px solid rgba(56, 189, 248, 0.08);
  border-radius: 12px;
  padding: 16px 18px 12px;
  margin-bottom: 16px;
}

.hub-chart-wrap {
  flex: 1;
  min-height: 280px;
}

/* ---- Bottom row: line + radar ---- */
.bottom-row {
  display: grid;
  grid-template-columns: 1.5fr 1fr;
  gap: 16px;
  height: 200px;
}

.bottom-panel {
  background: linear-gradient(160deg, rgba(13, 22, 42, 0.55) 0%, rgba(8, 13, 24, 0.75) 100%);
  border: 1px solid rgba(56, 189, 248, 0.08);
  border-radius: 12px;
  padding: 14px 18px;
  display: flex;
  flex-direction: column;
}

.bottom-chart-wrap {
  flex: 1;
  min-height: 0;
}

/* ---- Region stats ---- */
.region-stats {
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.region-stat-item {
  display: grid;
  grid-template-columns: 60px 1fr;
  grid-template-rows: auto auto;
  align-items: center;
  gap: 4px 12px;
  font-size: 13px;
}

.region-stat-item__name {
  color: #cbd5e1;
  font-weight: 500;
}

.region-stat-item__orders {
  color: #94a3b8;
  text-align: right;
  font-size: 12px;
  font-variant-numeric: tabular-nums;
  font-family: 'SF Mono', 'JetBrains Mono', 'Courier New', monospace;
}

.region-stat-item__bar {
  grid-column: 1 / -1;
  height: 5px;
  background: rgba(13, 22, 40, 0.5);
  border-radius: 3px;
  overflow: hidden;
}

.region-stat-item__fill {
  height: 100%;
  background: linear-gradient(90deg, #38bdf8, #22d3ee);
  border-radius: 3px;
  transition: width 0.8s cubic-bezier(0.4, 0, 0.2, 1);
}

/* ---- Pie wrap ---- */
.pie-wrap {
  height: 270px;
}

/* ---- Key metrics ---- */
.key-metrics {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.key-metric {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 14px 18px;
  background: rgba(13, 22, 40, 0.35);
  border: 1px solid rgba(56, 189, 248, 0.06);
  border-radius: 8px;
  transition: all 0.2s ease;
}

.key-metric:hover {
  border-color: rgba(56, 189, 248, 0.18);
  background: rgba(13, 22, 40, 0.5);
}

.key-metric__label {
  font-size: 14px;
  color: #94a3b8;
  font-weight: 500;
}

.key-metric__value {
  font-size: 20px;
  font-weight: 700;
  color: #f1f5f9;
  font-variant-numeric: tabular-nums;
}

.key-metric__value--up {
  color: #2dd4bf;
}

/* ---- Activity list ---- */
.activity-list {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.activity-item {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 10px 14px;
  font-size: 13px;
  border-radius: 6px;
  background: rgba(13, 22, 40, 0.35);
  border-left: 3px solid transparent;
  transition: background 0.2s ease;
}

.activity-item:hover {
  background: rgba(13, 22, 40, 0.5);
}

.activity--info { border-left-color: #38bdf8; }
.activity--success { border-left-color: #2dd4bf; }
.activity--warning { border-left-color: #f59e0b; }

.activity-item__dot {
  width: 5px;
  height: 5px;
  border-radius: 50%;
  flex-shrink: 0;
}

.activity--info .activity-item__dot { background: #38bdf8; }
.activity--success .activity-item__dot { background: #2dd4bf; }
.activity--warning .activity-item__dot { background: #f59e0b; }

.activity-item__msg {
  flex: 1;
  color: #cbd5e1;
}

.activity-item__time {
  color: #64748b;
  font-size: 11px;
  white-space: nowrap;
  font-family: 'Courier New', monospace;
}

/* ---- Loading / Error ---- */
.loading-state,
.error-state {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  height: 100%;
  color: #94a3b8;
  font-size: 18px;
  gap: 16px;
}

.loading-spinner {
  width: 48px;
  height: 48px;
  border: 3px solid rgba(56, 189, 248, 0.2);
  border-top-color: #38bdf8;
  border-radius: 50%;
  animation: spin 0.8s linear infinite;
}

@keyframes spin { to { transform: rotate(360deg); } }

.error-state { color: #f87171; }

.retry-btn {
  padding: 8px 24px;
  background: #38bdf8;
  color: #fff;
  border: none;
  border-radius: 6px;
  cursor: pointer;
  font-size: 14px;
}

.retry-btn:hover {
  background: #0ea5e9;
}
</style>
