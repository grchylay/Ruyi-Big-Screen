<template>
  <div ref="chartEl" class="base-bar-chart"></div>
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
  color?: string
  horizontal?: boolean
}>()

const chartEl = ref<HTMLElement | null>(null)
const accentColor = computed(() => props.color ?? '#22d3ee')

const option = computed<EChartsOption>(() => {
  const base = baseChartOptions()
  const axisCommon = {
    axisLine: { lineStyle: { color: 'rgba(56, 189, 248, 0.15)' } },
    axisLabel: { color: '#94a3b8' },
    splitLine: { lineStyle: { color: 'rgba(56, 189, 248, 0.06)', type: 'dashed' as const } },
  }

  return {
    ...base,
    xAxis: props.horizontal
      ? { ...axisCommon, type: 'value' as const }
      : { ...axisCommon, type: 'category' as const, data: props.xData },
    yAxis: props.horizontal
      ? { ...axisCommon, type: 'category' as const, data: props.xData }
      : { ...axisCommon, type: 'value' as const },
    series: [
      {
        name: props.name ?? 'value',
        type: 'bar',
        data: props.yData,
        barWidth: '50%',
        itemStyle: {
          color: {
            type: 'linear',
            x: 0, y: 0, x2: 0, y2: 1,
            colorStops: [
              { offset: 0, color: accentColor.value },
              { offset: 1, color: accentColor.value + '60' },
            ],
          },
          borderRadius: props.horizontal ? [0, 4, 4, 0] : [4, 4, 0, 0],
        },
        emphasis: {
          itemStyle: {
            shadowBlur: 10,
            shadowColor: accentColor.value + '50',
          },
        },
      },
    ],
  }
})

const { updateChart } = useChart(chartEl, () => option.value)

watch(() => [props.xData, props.yData], () => {
  updateChart()
})
</script>

<style scoped>
.base-bar-chart {
  width: 100%;
  height: 100%;
  min-height: 200px;
}
</style>
