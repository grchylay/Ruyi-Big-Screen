<template>
  <DashboardLayout title="如意数据大屏 · 实时监控">
    <!-- Loading state -->
    <div v-if="store.monitorLoading && !store.monitorData" class="loading-state">
      <div class="loading-spinner"></div>
      <p>正在加载数据...</p>
    </div>

    <!-- Error state -->
    <div v-else-if="store.monitorError" class="error-state">
      <p>⚠️ 数据加载失败：{{ store.monitorError }}</p>
      <button class="retry-btn" @click="store.loadMonitorData()">重试</button>
    </div>

    <!-- Dashboard -->
    <div v-else class="monitor-dashboard">
      <!-- Metrics grid -->
      <section class="metrics-grid">
        <div v-for="metric in store.monitorData?.metrics" :key="metric.name" class="metric-item">
          <div class="metric-item__header">
            <span class="metric-item__name">{{ metric.name }}</span>
            <span class="metric-item__status" :class="'status--' + metric.status"></span>
          </div>
          <div class="metric-item__value">
            {{ metric.value }}<small>{{ metric.unit }}</small>
          </div>
          <div class="metric-item__sparkline">
            <BaseLineChart
              :x-data="metric.history.map((_, i) => String(i + 1))"
              :y-data="metric.history"
              :color="statusColor(metric.status)"
            />
          </div>
        </div>
      </section>

      <!-- Alert list -->
      <section class="alerts-panel">
        <BorderBox title="实时告警" color="#f87171">
          <div class="alerts-list">
            <div
              v-for="alert in store.monitorData?.alerts"
              :key="alert.id"
              class="alert-item"
              :class="'alert--' + alert.level"
            >
              <span class="alert-item__dot"></span>
              <span class="alert-item__msg">{{ alert.message }}</span>
              <span class="alert-item__time">{{ formatAlertTime(alert.timestamp) }}</span>
            </div>
          </div>
        </BorderBox>
      </section>
    </div>
  </DashboardLayout>
</template>

<script setup lang="ts">
import { onMounted } from 'vue'
import DashboardLayout from '@/layouts/DashboardLayout.vue'
import BorderBox from '@/components/common/BorderBox.vue'
import BaseLineChart from '@/components/charts/BaseLineChart.vue'
import { useDataStore } from '@/stores/useDataStore'
import { usePolling } from '@/composables/usePolling'
import { useLogger } from '@/composables/useLogger'

const logger = useLogger('MonitorDashboard')
const store = useDataStore()

onMounted(async () => {
  await store.loadMonitorData()
  logger.info('Monitor dashboard ready')
})

// Poll every 10 seconds for real-time feel
usePolling(() => store.loadMonitorData(), 10_000)

function statusColor(status: string): string {
  switch (status) {
    case 'warning': return '#f59e0b'
    case 'critical': return '#f87171'
    default: return '#2dd4bf'
  }
}

function formatAlertTime(ts: string): string {
  const d = new Date(ts)
  const h = String(d.getHours()).padStart(2, '0')
  const m = String(d.getMinutes()).padStart(2, '0')
  const s = String(d.getSeconds()).padStart(2, '0')
  return `${h}:${m}:${s}`
}
</script>

<style scoped>
.monitor-dashboard {
  width: 100%;
  height: 100%;
  padding: 24px 40px;
  display: flex;
  flex-direction: column;
  gap: 20px;
}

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

@keyframes spin {
  to { transform: rotate(360deg); }
}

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

.error-state {
  color: #f87171;
}

.metrics-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 18px;
}

.metric-item {
  position: relative;
  background: linear-gradient(160deg, rgba(13, 22, 42, 0.6) 0%, rgba(8, 13, 24, 0.85) 100%);
  border: 1px solid rgba(56, 189, 248, 0.08);
  border-radius: 10px;
  padding: 22px 20px 16px;
  overflow: hidden;
  transition: all 0.25s ease;
}

.metric-item:hover {
  border-color: rgba(56, 189, 248, 0.18);
  transform: translateY(-2px);
  box-shadow: 0 6px 24px rgba(0, 0, 0, 0.3);
}

/* Top accent */
.metric-item::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 2px;
  background: linear-gradient(90deg, rgba(56, 189, 248, 0.4), transparent);
}

.metric-item__header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 6px;
}

.metric-item__name {
  font-size: 13px;
  color: #94a3b8;
  font-weight: 500;
  letter-spacing: 0.3px;
}

.metric-item__status {
  width: 9px;
  height: 9px;
  border-radius: 50%;
}

.status--normal { background: #2dd4bf; box-shadow: 0 0 8px #2dd4bf; }
.status--warning { background: #f59e0b; box-shadow: 0 0 8px #f59e0b; animation: pulse 2s ease-in-out infinite; }
.status--critical { background: #f87171; box-shadow: 0 0 8px #f87171; animation: pulse 1s ease-in-out infinite; }

@keyframes pulse {
  0%, 100% { opacity: 1; }
  50% { opacity: 0.5; }
}

.metric-item__value {
  font-size: 30px;
  font-weight: 800;
  color: #f8fafc;
  margin-bottom: 12px;
  font-variant-numeric: tabular-nums;
  letter-spacing: -0.5px;
  text-shadow: 0 0 20px rgba(56, 189, 248, 0.1);
}

.metric-item__value small {
  font-size: 14px;
  color: #64748b;
  margin-left: 6px;
}

.metric-item__sparkline {
  height: 80px;
}

.alerts-panel {
  flex: 1;
  min-height: 200px;
}

.alerts-list {
  display: flex;
  flex-direction: column;
  gap: 8px;
  max-height: 100%;
  overflow-y: auto;
}

.alert-item {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 12px 16px;
  border-radius: 8px;
  font-size: 14px;
  background: rgba(13, 22, 40, 0.35);
  transition: background 0.2s ease;
}

.alert-item:hover {
  background: rgba(13, 22, 40, 0.55);
}

.alert-item__dot {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  flex-shrink: 0;
}

.alert--info .alert-item__dot { background: #38bdf8; }
.alert--warning .alert-item__dot { background: #f59e0b; }
.alert--error .alert-item__dot { background: #f87171; }
.alert--info { border-left: 3px solid #38bdf8; }
.alert--warning { border-left: 3px solid #f59e0b; }
.alert--error { border-left: 3px solid #f87171; }

.alert-item__msg {
  flex: 1;
  color: #cbd5e1;
}

.alert-item__time {
  color: #64748b;
  font-size: 12px;
  font-family: 'Courier New', monospace;
}
</style>
