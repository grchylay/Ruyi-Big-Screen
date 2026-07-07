// ---------------------------------------------------------------------------
// useChart — generic ECharts lifecycle composable.
// Handles init, setOption, resize, and dispose automatically.
// Watches option changes so charts react to async data loading.
// ---------------------------------------------------------------------------

import { ref, onMounted, onUnmounted, type Ref } from 'vue'
import { useLogger } from './useLogger'
import type { EChartsOption, ECharts } from 'echarts'

export function useChart(
  chartRef: Ref<HTMLElement | null>,
  buildOption: () => EChartsOption,
) {
  const instance = ref<ECharts | null>(null)
  const logger = useLogger('useChart')
  let resizeHandler: (() => void) | null = null

  async function initChart() {
    if (!chartRef.value) {
      logger.warn('Chart ref is null, skipping init')
      return
    }

    try {
      const { init } = await import('echarts')
      instance.value = init(chartRef.value, 'datacanvas-dark')
      instance.value.setOption(buildOption())
      logger.debug('Chart initialized')

      resizeHandler = () => instance.value?.resize()
      window.addEventListener('resize', resizeHandler)
    } catch (err) {
      logger.error('Failed to initialize chart:', err)
    }
  }

  function updateChart() {
    if (!instance.value) return
    try {
      instance.value.setOption(buildOption(), true)
    } catch (err) {
      logger.error('Failed to update chart:', err)
    }
  }

  function resizeChart() {
    instance.value?.resize()
  }

  function disposeChart() {
    if (resizeHandler) {
      window.removeEventListener('resize', resizeHandler)
    }
    instance.value?.dispose()
    instance.value = null
    logger.debug('Chart disposed')
  }

  onMounted(async () => {
    await initChart()
  })

  onUnmounted(() => {
    disposeChart()
  })

  return { instance, updateChart, resizeChart }
}
