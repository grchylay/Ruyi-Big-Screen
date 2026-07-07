// ---------------------------------------------------------------------------
// Data Store — holds dashboard data, exposes loading/error states.
// ---------------------------------------------------------------------------

import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import { getAdapter } from '@/adapters/useAdapter'
import { useLogger } from '@/composables/useLogger'
import type { SalesDashboardData, MonitorDashboardData } from '@/types'

export const useDataStore = defineStore('data', () => {
  const logger = useLogger('DataStore')
  const adapter = getAdapter()

  // ---- Sales dashboard ----
  const salesData = ref<SalesDashboardData | null>(null)
  const salesLoading = ref(false)
  const salesError = ref<string | null>(null)

  async function loadSalesData() {
    salesLoading.value = true
    salesError.value = null
    try {
      logger.debug('Loading sales data...')
      salesData.value = await adapter.fetchSalesData()
      logger.info('Sales data loaded', salesData.value)
    } catch (e) {
      const msg = e instanceof Error ? e.message : 'Unknown error loading sales data'
      salesError.value = msg
      logger.error('Failed to load sales data:', msg)
    } finally {
      salesLoading.value = false
    }
  }

  // ---- Monitor dashboard ----
  const monitorData = ref<MonitorDashboardData | null>(null)
  const monitorLoading = ref(false)
  const monitorError = ref<string | null>(null)

  async function loadMonitorData() {
    monitorLoading.value = true
    monitorError.value = null
    try {
      logger.debug('Loading monitor data...')
      monitorData.value = await adapter.fetchMonitorData()
      logger.info('Monitor data loaded', monitorData.value)
    } catch (e) {
      const msg = e instanceof Error ? e.message : 'Unknown error loading monitor data'
      monitorError.value = msg
      logger.error('Failed to load monitor data:', msg)
    } finally {
      monitorLoading.value = false
    }
  }

  // ---- Computed ----
  const isAnyLoading = computed(() => salesLoading.value || monitorLoading.value)

  return {
    salesData,
    salesLoading,
    salesError,
    loadSalesData,
    monitorData,
    monitorLoading,
    monitorError,
    loadMonitorData,
    isAnyLoading,
  }
})
