/**
 * Unit tests for the data store and adapter layer.
 * Validates that mock data flows correctly through the services layer.
 */
import { describe, it, expect, beforeEach } from 'vitest'
import { setActivePinia, createPinia } from 'pinia'
import { useDataStore } from '@/stores/useDataStore'

describe('DataStore', () => {
  beforeEach(() => {
    // Create a fresh Pinia instance for each test
    setActivePinia(createPinia())
  })

  it('should load sales data successfully', async () => {
    const store = useDataStore()
    expect(store.salesData).toBeNull()
    expect(store.salesLoading).toBe(false)

    await store.loadSalesData()

    expect(store.salesData).not.toBeNull()
    expect(store.salesData!.overview).toBeDefined()
    expect(store.salesData!.overview.totalRevenue).toBeGreaterThan(0)
    expect(store.salesData!.byCategory.length).toBeGreaterThan(0)
    expect(store.salesData!.byRegion.length).toBeGreaterThan(0)
    expect(store.salesLoading).toBe(false)
    expect(store.salesError).toBeNull()
  })

  it('should load monitor data successfully', async () => {
    const store = useDataStore()

    await store.loadMonitorData()

    expect(store.monitorData).not.toBeNull()
    expect(store.monitorData!.metrics).toBeDefined()
    expect(store.monitorData!.metrics.length).toBeGreaterThan(0)
    expect(store.monitorData!.alerts.length).toBeGreaterThan(0)
    expect(store.monitorLoading).toBe(false)
    expect(store.monitorError).toBeNull()
  })

  it('should have valid metric values', async () => {
    const store = useDataStore()
    await store.loadMonitorData()

    for (const metric of store.monitorData!.metrics) {
      expect(metric.name).toBeTruthy()
      expect(typeof metric.value).toBe('number')
      expect(metric.history.length).toBeGreaterThan(0)
      expect(['normal', 'warning', 'critical']).toContain(metric.status)
    }
  })

  it('should have valid sales overview values', async () => {
    const store = useDataStore()
    await store.loadSalesData()

    const overview = store.salesData!.overview
    expect(overview.revenueTrend).toHaveLength(12)
    expect(overview.orderTrend).toHaveLength(12)
    expect(overview.growthRate).toBeGreaterThan(0)
  })

  it('should track loading state correctly', async () => {
    const store = useDataStore()

    // Loading should start as false
    expect(store.salesLoading).toBe(false)

    // Start loading
    const loadPromise = store.loadSalesData()
    expect(store.salesLoading).toBe(true)

    // After loading completes, should be false again
    await loadPromise
    expect(store.salesLoading).toBe(false)
  })
})
