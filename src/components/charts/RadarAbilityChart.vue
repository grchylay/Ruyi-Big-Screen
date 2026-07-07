<template>
  <div ref="chartEl" class="radar-ability-chart"></div>
</template>

<script setup lang="ts">
import { ref, computed, watch, onMounted, onUnmounted } from 'vue'
import type { EChartsOption, ECharts } from 'echarts'
import { useLogger } from '@/composables/useLogger'

export interface RadarDataItem {
  name: string
  value: number
  max?: number
}

const props = defineProps<{
  data: RadarDataItem[]
  color?: string
}>()

const logger = useLogger('RadarAbilityChart')
const chartEl = ref<HTMLElement | null>(null)
let instance: ECharts | null = null
let resizeObserver: ResizeObserver | null = null

const option = computed<EChartsOption>(() => {
  const indicator = props.data.map((d) => ({
    name: d.name,
    max: d.max ?? 100,
  }))

  const values = props.data.map((d) => d.value)
  const accent = props.color ?? '#38bdf8'

  return {
    tooltip: {
      trigger: 'item',
      backgroundColor: 'rgba(8, 15, 30, 0.94)',
      borderColor: 'rgba(56, 189, 248, 0.3)',
      textStyle: { color: '#e2e8f0', fontSize: 13 },
    },
    legend: { show: false },
    radar: {
      center: ['50%', '52%'],
      radius: '62%',
      indicator,
      axisName: {
        color: '#94a3b8',
        fontSize: 11,
        borderRadius: 3,
        padding: [2, 5],
      },
      axisLine: {
        lineStyle: { color: 'rgba(56, 189, 248, 0.15)' },
      },
      splitLine: {
        lineStyle: { color: 'rgba(56, 189, 248, 0.1)', type: 'dashed' },
      },
      splitArea: {
        areaStyle: {
          color: ['rgba(56, 189, 248, 0.02)', 'rgba(56, 189, 248, 0.04)'],
        },
      },
    },
    series: [
      {
        type: 'radar',
        data: [
          {
            value: values,
            name: '能力值',
            areaStyle: {
              color: {
                type: 'radial',
                x: 0.5, y: 0.5, r: 0.5,
                colorStops: [
                  { offset: 0, color: accent + '40' },
                  { offset: 1, color: accent + '08' },
                ],
              },
            },
            lineStyle: {
              color: accent,
              width: 2,
            },
            itemStyle: {
              color: accent,
              borderColor: 'rgba(15, 23, 42, 0.8)',
              borderWidth: 2,
            },
            symbol: 'circle',
            symbolSize: 6,
          },
        ],
      },
    ],
  }
})

async function initChart() {
  if (!chartEl.value) return
  try {
    const { init } = await import('echarts')
    instance = init(chartEl.value, 'datacanvas-dark')
    instance.setOption(option.value, true)
    logger.debug('RadarAbilityChart initialized')

    resizeObserver = new ResizeObserver(() => {
      instance?.resize()
    })
    resizeObserver.observe(chartEl.value)
  } catch (err) {
    logger.error('RadarAbilityChart init failed:', err)
  }
}

function updateChart() {
  if (!instance) return
  instance.setOption(option.value, true)
}

watch(() => props.data, () => updateChart(), { deep: true })

onMounted(async () => { await initChart() })
onUnmounted(() => {
  resizeObserver?.disconnect()
  instance?.dispose()
  instance = null
})
</script>

<style scoped>
.radar-ability-chart {
  width: 100%;
  height: 100%;
  min-height: 220px;
}
</style>
