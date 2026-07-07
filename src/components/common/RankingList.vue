<template>
  <div class="ranking-list">
    <div
      v-for="(item, i) in items"
      :key="item.name"
      class="ranking-item"
    >
      <span class="ranking-item__rank" :class="rankClass(i)">{{ i + 1 }}</span>
      <span class="ranking-item__name">{{ item.name }}</span>
      <span class="ranking-item__value">{{ item.value }}</span>
      <div class="ranking-item__bar">
        <div
          class="ranking-item__fill"
          :style="{ width: barWidth(item.value), background: barColor(i) }"
        ></div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'

const props = defineProps<{
  items: { name: string; value: string | number }[]
  maxValue?: number
}>()

function parseVal(v: string | number): number {
  if (typeof v === 'number') return v
  // Strip ¥ and 万/亿/千 for bar width calculation
  const cleaned = v.replace(/[¥,万亿千百]/g, '')
  return parseFloat(cleaned) || 0
}

const max = computed(() => {
  if (props.maxValue) return props.maxValue
  return Math.max(...props.items.map((i) => parseVal(i.value)), 1)
})

function barWidth(v: string | number): string {
  return ((parseVal(v) / max.value) * 100).toFixed(0) + '%'
}

function rankClass(i: number): string {
  if (i === 0) return 'rank--gold'
  if (i === 1) return 'rank--silver'
  if (i === 2) return 'rank--bronze'
  return ''
}

function barColor(i: number): string {
  const colors = ['#38bdf8', '#22d3ee', '#2dd4bf', '#818cf8', '#f59e0b', '#a78bfa']
  return colors[i] ?? '#64748b'
}
</script>

<style scoped>
.ranking-list {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.ranking-item {
  display: grid;
  grid-template-columns: 24px 1fr auto;
  grid-template-rows: auto auto;
  align-items: center;
  gap: 4px 10px;
  font-size: 14px;
}

.ranking-item__rank {
  width: 22px;
  height: 22px;
  border-radius: 4px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 12px;
  font-weight: 700;
  background: rgba(100, 116, 139, 0.2);
  color: #94a3b8;
}

.ranking-item__rank.rank--gold {
  background: rgba(251, 191, 36, 0.2);
  color: #fbbf24;
}

.ranking-item__rank.rank--silver {
  background: rgba(148, 163, 184, 0.25);
  color: #cbd5e1;
}

.ranking-item__rank.rank--bronze {
  background: rgba(251, 113, 133, 0.2);
  color: #fb7185;
}

.ranking-item__name {
  color: #cbd5e1;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.ranking-item__value {
  color: #94a3b8;
  font-size: 13px;
  font-variant-numeric: tabular-nums;
}

.ranking-item__bar {
  grid-column: 1 / -1;
  height: 4px;
  background: rgba(30, 41, 59, 0.6);
  border-radius: 2px;
  overflow: hidden;
}

.ranking-item__fill {
  height: 100%;
  border-radius: 2px;
  transition: width 0.6s cubic-bezier(0.4, 0, 0.2, 1);
}
</style>
