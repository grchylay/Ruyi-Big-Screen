// ---------------------------------------------------------------------------
// ECharts global theme — 如意国风科技蓝 (Ruyi National-Style Tech Blue)
// ---------------------------------------------------------------------------

import type { EChartsOption } from 'echarts'

/**
 * 如意国风科技蓝色板
 *
 * Ruyi Guo Feng Ke Ji Lan — a unified visual baseline blending
 * Eastern aesthetic sensibilities with modern sci-tech dashboard design.
 *
 * Palette:
 *   Primary cyan blues:  #38bdf8  #22d3ee  #0ea5e9  #06b6d4
 *   Deep background:     #060b18  #0a1020  #0d1b2a
 *   Jade accent:         #2dd4bf  #5eead4
 *   Gold accent (sparing): #f59e0b  #fbbf24
 *   Soft purple:         #818cf8  #a78bfa
 *   Slate for text:      #94a3b8  #cbd5e1  #e2e8f0  #f1f5f9
 */
export const ruyiPalette = {
  // Primary series colors
  series: [
    '#38bdf8', // sky-400
    '#22d3ee', // cyan-400
    '#2dd4bf', // teal-400 (jade)
    '#818cf8', // indigo-400
    '#f59e0b', // amber-500 (gold, sparing)
    '#a78bfa', // violet-400
    '#5eead4', // teal-300
    '#fbbf24', // amber-400
  ],

  // Status colors
  status: {
    good: '#22d3ee',
    normal: '#22d3ee',
    warning: '#fbbf24',
    danger: '#f87171',
    critical: '#f87171',
  },

  // Background
  bg: {
    deep: '#060b18',
    panel: 'rgba(10, 16, 30, 0.7)',
    card: 'rgba(17, 25, 45, 0.55)',
  },

  // Border
  border: {
    subtle: 'rgba(56, 189, 248, 0.12)',
    normal: 'rgba(56, 189, 248, 0.2)',
    glow: 'rgba(56, 189, 248, 0.35)',
  },

  // Text
  text: {
    primary: '#f1f5f9',
    secondary: '#cbd5e1',
    muted: '#94a3b8',
    dim: '#64748b',
  },
}

/**
 * Register this theme once at startup via echarts.registerTheme('datacanvas-dark', ...).
 */
export const darkTheme: Record<string, unknown> = {
  color: ruyiPalette.series,
  backgroundColor: 'transparent',
  textStyle: { color: ruyiPalette.text.secondary },
  title: { textStyle: { color: ruyiPalette.text.primary } },
  legend: { textStyle: { color: ruyiPalette.text.muted } },
  tooltip: {
    backgroundColor: 'rgba(8, 15, 30, 0.94)',
    borderColor: ruyiPalette.border.normal,
    textStyle: { color: ruyiPalette.text.secondary },
  },
  grid: { borderColor: 'rgba(56, 189, 248, 0.08)' },
  categoryAxis: {
    axisLine: { lineStyle: { color: 'rgba(56, 189, 248, 0.18)' } },
    axisTick: { lineStyle: { color: 'rgba(56, 189, 248, 0.18)' } },
    axisLabel: { color: ruyiPalette.text.muted },
    splitLine: { lineStyle: { color: 'rgba(56, 189, 248, 0.06)' } },
  },
  valueAxis: {
    axisLine: { lineStyle: { color: 'rgba(56, 189, 248, 0.18)' } },
    axisLabel: { color: ruyiPalette.text.muted },
    splitLine: { lineStyle: { color: 'rgba(56, 189, 248, 0.06)', type: 'dashed' } },
  },
}

/**
 * Shared grid and axis options for dashboard charts.
 */
export function baseChartOptions(): Partial<EChartsOption> {
  return {
    grid: { top: 40, right: 20, bottom: 30, left: 50 },
    tooltip: { trigger: 'axis' },
    animationDuration: 800,
    animationEasing: 'cubicOut',
  }
}
