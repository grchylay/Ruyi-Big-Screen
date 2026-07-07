<template>
  <div ref="chartEl" class="base-line-chart"></div>
</template>

<script setup lang="ts">
import { ref, computed, watch } from 'vue'
import { useChart } from '@/composables/useChart'
import { baseChartOptions } from '@/utils/echartsTheme'
import type { EChartsOption } from 'echarts'

const props = defineProps<{
  xData: string[]
  yData: number[]
  name?: string
  smooth?: boolean
  color?: string
}>()

const chartEl = ref<HTMLElement | null>(null)
const accentColor = computed(() => props.color ?? '#38bdf8')

const option = computed<EChartsOption>(() => ({
  ...baseChartOptions(),
  xAxis: {
    type: 'category',
    data: props.xData,
    boundaryGap: false,
    axisLine: { lineStyle: { color: 'rgba(56, 189, 248, 0.15)' } },
    axisLabel: { color: '#94a3b8' },
  },
  yAxis: {
    type: 'value',
    axisLabel: {
      color: '#94a3b8',
      formatter: (v: number) => (v >= 10_000 ? (v / 10_000).toFixed(0) + '万' : String(v)),
    },
    splitLine: { lineStyle: { color: 'rgba(56, 189, 248, 0.06)', type: 'dashed' } },
  },
  series: [
    {
      name: props.name ?? 'value',
      type: 'line',
      data: props.yData,
      smooth: props.smooth ?? true,
      lineStyle: { color: accentColor.value, width: 2, shadowBlur: 8, shadowColor: accentColor.value + '40' },
      areaStyle: {
        color: {
          type: 'linear',
          x: 0, y: 0, x2: 0, y2: 1,
          colorStops: [
            { offset: 0, color: accentColor.value + '35' },
            { offset: 1, color: accentColor.value + '04' },
          ],
        },
      },
      itemStyle: { color: accentColor.value },
      symbol: 'none',
    },
  ],
}))

const { updateChart } = useChart(chartEl, () => option.value)

watch(() => [props.xData, props.yData], () => {
  updateChart()
})
</script>

<style scoped>
.base-line-chart {
  width: 100%;
  height: 100%;
  min-height: 200px;
}
</style>
