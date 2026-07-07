<template>
  <div ref="chartEl" class="data-hub-chart"></div>
</template>

<script setup lang="ts">
import { ref, computed, watch, onMounted, onUnmounted } from 'vue'
import type { EChartsOption, ECharts } from 'echarts'
import { useLogger } from '@/composables/useLogger'

/**
 * DataHubChart — 如意数据中枢
 *
 * A non-map hub-topology chart that shows a central "如意数据中枢" node
 * connected to surrounding business nodes via animated stream lines.
 *
 * Uses ECharts cartesian2d coordinate system with hidden axes.
 * No map/geo dependencies.
 */

export interface HubNode {
  id: string
  name: string
  value: number
  coord: [number, number]
  status: 'good' | 'warning' | 'danger'
  description: string
}

const props = defineProps<{
  nodes: HubNode[]
}>()

const logger = useLogger('DataHubChart')
const chartEl = ref<HTMLElement | null>(null)
let instance: ECharts | null = null
let resizeObserver: ResizeObserver | null = null

// ---------------------------------------------------------------------------
// Color scale for status
// ---------------------------------------------------------------------------
const statusColorMap: Record<string, string> = {
  good: '#22d3ee',
  warning: '#fbbf24',
  danger: '#f87171',
}

// ---- Build ECharts option ----
const option = computed<EChartsOption>(() => {
  const centerCoord: [number, number] = [50, 50]

  // Lines: center → each surrounding node
  const linesData = props.nodes.map((n) => ({
    coords: [centerCoord, n.coord],
  }))

  // Scatter nodes (surrounding)
  const scatterData = props.nodes.map((n) => ({
    name: n.name,
    value: [...n.coord, n.value, n.status],
    symbolSize: 12 + (n.value / 100) * 18,
    itemStyle: {
      color: statusColorMap[n.status] ?? '#22d3ee',
      shadowBlur: 12,
      shadowColor: statusColorMap[n.status] ?? '#22d3ee',
    },
    label: {
      show: true,
      position: 'right' as const,
      formatter: n.name,
      color: '#cbd5e1',
      fontSize: 12,
      distance: 12,
    },
    tooltipData: {
      name: n.name,
      value: n.value,
      status: n.status,
      description: n.description,
    },
  }))

  return {
    // ---- Background decorative elements via graphic ----
    graphic: buildGraphicElements(),

    // ---- Hidden grid ----
    xAxis: {
      type: 'value',
      min: 0,
      max: 100,
      show: false,
    },
    yAxis: {
      type: 'value',
      min: 0,
      max: 100,
      show: false,
    },

    // ---- Lines: data links with stream effect ----
    series: [
      // Layer 1: Decorative orbit rings (background)
      {
        type: 'custom',
        coordinateSystem: 'cartesian2d',
        renderItem: () => null, // placeholder for visual layering
        z: 0,
        silent: true,
      },
      // Layer 2: Connection lines with effect
      {
        type: 'lines',
        coordinateSystem: 'cartesian2d',
        polyline: false,
        data: linesData,
        lineStyle: {
          color: 'rgba(34, 211, 238, 0.25)',
          width: 1.5,
          curveness: 0.15,
        },
        effect: {
          show: true,
          period: 4,
          trailLength: 0.35,
          symbol: 'circle',
          symbolSize: 3,
          color: '#22d3ee',
        },
        z: 1,
        silent: true,
      },
      // Layer 3: Surrounding node scatter
      {
        type: 'scatter',
        coordinateSystem: 'cartesian2d',
        data: scatterData,
        symbolSize: (val: number[]) => val[2],
        itemStyle: {
          borderColor: 'rgba(15, 23, 42, 0.9)',
          borderWidth: 2,
        },
        label: {
          show: true,
          position: 'right',
          // eslint-disable-next-line @typescript-eslint/no-explicit-any
          formatter: (p: any) => p.name,
          color: '#cbd5e1',
          fontSize: 12,
          distance: 12,
        },
        emphasis: {
          scale: 1.4,
          itemStyle: {
            shadowBlur: 20,
            shadowColor: '#22d3ee',
          },
        },
        z: 2,
      },
      // Layer 4: Central hub node (pulsing)
      {
        type: 'effectScatter',
        coordinateSystem: 'cartesian2d',
        data: [[50, 50]],
        symbolSize: 40,
        showEffectOn: 'render',
        rippleEffect: {
          brushType: 'stroke',
          scale: 3.5,
          period: 6,
          color: '#38bdf8',
        },
        itemStyle: {
          color: {
            type: 'radial',
            x: 0.5, y: 0.5, r: 0.5,
            colorStops: [
              { offset: 0, color: '#38bdf8' },
              { offset: 0.6, color: '#0ea5e9' },
              { offset: 1, color: '#0284c7' },
            ],
          },
          shadowBlur: 24,
          shadowColor: '#38bdf8',
        },
        label: {
          show: true,
          formatter: '如意数据中枢',
          position: 'bottom',
          distance: 16,
          color: '#38bdf8',
          fontSize: 14,
          fontWeight: 'bold',
          textShadowBlur: 8,
          textShadowColor: 'rgba(56, 189, 248, 0.5)',
        },
        z: 3,
      },
      // Layer 5: Additional halo scatter (decorative ring)
      {
        type: 'scatter',
        coordinateSystem: 'cartesian2d',
        data: [[50, 50]],
        symbolSize: 80,
        itemStyle: {
          color: 'rgba(56, 189, 248, 0.06)',
          borderColor: 'rgba(56, 189, 248, 0.12)',
          borderWidth: 1,
          borderType: 'dashed',
        },
        silent: true,
        z: 0,
      },
      {
        type: 'scatter',
        coordinateSystem: 'cartesian2d',
        data: [[50, 50]],
        symbolSize: 120,
        itemStyle: {
          color: 'rgba(56, 189, 248, 0.03)',
          borderColor: 'rgba(56, 189, 248, 0.06)',
          borderWidth: 0.5,
        },
        silent: true,
        z: 0,
      },
    ],

    // ---- Tooltip ----
    tooltip: {
      trigger: 'item',
      backgroundColor: 'rgba(8, 15, 30, 0.94)',
      borderColor: 'rgba(56, 189, 248, 0.3)',
      borderWidth: 1,
      textStyle: { color: '#e2e8f0', fontSize: 13 },
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      formatter: (params: any) => {
        if (params.seriesType === 'effectScatter') {
          return `
            <div style="font-size:16px;font-weight:700;color:#38bdf8;margin-bottom:8px">
              ✦ 如意数据中枢
            </div>
            <div style="color:#94a3b8">
              全平台数据调度中心<br/>
              状态：<span style="color:#22d3ee">正常运行</span>
            </div>
          `
        }
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        if (params.seriesType === 'scatter' && (params.data as any)?.tooltipData) {
          // eslint-disable-next-line @typescript-eslint/no-explicit-any
          const d = (params.data as any).tooltipData
          const statusLabel =
            d.status === 'good' ? '正常' : d.status === 'warning' ? '注意' : '告警'
          const statusColor =
            d.status === 'good'
              ? '#22d3ee'
              : d.status === 'warning'
                ? '#fbbf24'
                : '#f87171'
          return `
            <div style="font-size:15px;font-weight:700;color:#e2e8f0;margin-bottom:8px">
              ${d.name}
            </div>
            <div style="color:#94a3b8;line-height:1.6">
              活跃度：<span style="color:#22d3ee;font-weight:600">${d.value}</span><br/>
              状态：<span style="color:${statusColor};font-weight:600">${statusLabel}</span><br/>
              ${d.description}
            </div>
          `
        }
        return ''
      },
    },
  } as EChartsOption
})

// ---------------------------------------------------------------------------
// Build decorative graphic elements — subtle orbit rings, mountain lines
// ---------------------------------------------------------------------------
interface GraphicElement {
  type: string
  shape?: Record<string, number>
  style?: Record<string, unknown>
  left?: string
  top?: string
  silent?: boolean
  z?: number
  children?: GraphicElement[]
}

function buildGraphicElements(): GraphicElement[] {
  const elements: GraphicElement[] = []

  // Orbit ring 1 (outer)
  elements.push({
    type: 'circle',
    shape: { cx: 250, cy: 250, r: 180 },
    style: { fill: 'none', stroke: 'rgba(56, 189, 248, 0.04)', lineWidth: 0.5 },
    left: 'center',
    top: 'center',
    silent: true,
    z: 0,
  })
  // Orbit ring 2 (inner)
  elements.push({
    type: 'circle',
    shape: { cx: 250, cy: 250, r: 140 },
    style: { fill: 'none', stroke: 'rgba(56, 189, 248, 0.06)', lineWidth: 0.5, lineDash: [4, 8] },
    left: 'center',
    top: 'center',
    silent: true,
    z: 0,
  })

  // Corner marks — giving subtle window-frame / 窗棂 feel
  const corners = [
    { x: 10, y: 10, dx: 1, dy: 1 },
    { x: 10, y: 90, dx: 1, dy: -1 },
    { x: 90, y: 10, dx: -1, dy: 1 },
    { x: 90, y: 90, dx: -1, dy: -1 },
  ]
  corners.forEach(({ x, y, dx, dy }) => {
    elements.push({
      type: 'group',
      left: 'center',
      top: 'center',
      silent: true,
      z: 0,
      children: [
        {
          type: 'rect',
          shape: { x: (x - 50) * 2.4, y: (y - 50) * 2.4, width: 20 * dx, height: 1 },
          style: { fill: 'rgba(56, 189, 248, 0.1)' },
        },
        {
          type: 'rect',
          shape: { x: (x - 50) * 2.4, y: (y - 50) * 2.4, width: 1, height: 20 * dy },
          style: { fill: 'rgba(56, 189, 248, 0.1)' },
        },
      ],
    })
  })

  return elements
}

// ---------------------------------------------------------------------------
// Chart lifecycle
// ---------------------------------------------------------------------------
async function initChart() {
  if (!chartEl.value) return
  try {
    const { init } = await import('echarts')
    instance = init(chartEl.value, 'datacanvas-dark')
    instance.setOption(option.value, true)
    logger.debug('DataHubChart initialized')

    resizeObserver = new ResizeObserver(() => {
      instance?.resize()
    })
    resizeObserver.observe(chartEl.value)
  } catch (err) {
    logger.error('DataHubChart init failed:', err)
  }
}

function updateChart() {
  if (!instance) return
  instance.setOption(option.value, true)
}

watch(
  () => props.nodes,
  () => updateChart(),
  { deep: true },
)

onMounted(async () => {
  await initChart()
})

onUnmounted(() => {
  resizeObserver?.disconnect()
  instance?.dispose()
  instance = null
})
</script>

<style scoped>
.data-hub-chart {
  width: 100%;
  height: 100%;
  min-height: 320px;
}
</style>
