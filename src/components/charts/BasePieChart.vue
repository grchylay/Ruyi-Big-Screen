<template>
  <div ref="chartEl" class="base-pie-chart"></div>
</template>

<script setup lang="ts">
import { ref, computed, watch } from 'vue'
import { useChart } from '@/composables/useChart'
import type { EChartsOption } from 'echarts'

const props = defineProps<{
  data: { name: string; value: number }[]
  colors?: string[]
  radius?: [string, string]
}>()

const chartEl = ref<HTMLElement | null>(null)

const defaultColors = ['#38bdf8', '#22d3ee', '#2dd4bf', '#818cf8', '#f59e0b', '#a78bfa']

const option = computed<EChartsOption>(() => ({
  color: props.colors ?? defaultColors,
  tooltip: {
    trigger: 'item',
    backgroundColor: 'rgba(8, 15, 30, 0.94)',
    borderColor: 'rgba(56, 189, 248, 0.25)',
    textStyle: { color: '#e2e8f0' },
    formatter: '{b}: {c} ({d}%)',
  },
  legend: {
    bottom: 0,
    textStyle: { color: '#94a3b8', fontSize: 11 },
    itemWidth: 8,
    itemHeight: 8,
    itemGap: 16,
  },
  series: [
    {
      type: 'pie',
      radius: props.radius ?? ['45%', '70%'],
      center: ['50%', '45%'],
      avoidLabelOverlap: false,
      itemStyle: {
        borderRadius: 4,
        borderColor: '#0a1020',
        borderWidth: 3,
      },
      label: { show: false },
      emphasis: {
        label: { show: true, fontSize: 14, fontWeight: 'bold' },
        scaleSize: 8,
        itemStyle: {
          shadowBlur: 20,
          shadowColor: 'rgba(0,0,0,0.4)',
        },
      },
      animationType: 'scale',
      animationEasing: 'elasticOut',
      data: props.data,
    },
  ],
}))

const { updateChart } = useChart(chartEl, () => option.value)

watch(() => props.data, () => {
  updateChart()
}, { deep: true })
</script>

<style scoped>
.base-pie-chart {
  width: 100%;
  height: 100%;
  min-height: 200px;
}
</style>
