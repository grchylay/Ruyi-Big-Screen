<template>
  <div class="data-card" :style="{ '--accent': accentColor }">
    <!-- Top accent bar -->
    <div class="data-card__accent"></div>

    <!-- Icon + Label -->
    <div class="data-card__header">
      <span class="data-card__icon">{{ icon }}</span>
      <span class="data-card__label">{{ label }}</span>
    </div>

    <!-- Value -->
    <div class="data-card__value">
      <span class="data-card__number">{{ animatedValue }}</span>
      <span v-if="unit" class="data-card__unit">{{ unit }}</span>
    </div>

    <!-- Trend -->
    <div v-if="trend !== undefined" class="data-card__trend" :class="trendClass">
      <svg v-if="trend >= 0" class="data-card__trend-icon" viewBox="0 0 12 12" width="12" height="12">
        <path d="M2 9l4-5 4 5" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round"/>
      </svg>
      <svg v-else class="data-card__trend-icon" viewBox="0 0 12 12" width="12" height="12">
        <path d="M2 3l4 5 4-5" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round"/>
      </svg>
      <span>{{ Math.abs(trend * 100).toFixed(1) }}%</span>
      <span class="data-card__trend-label">vs 上月</span>
    </div>

    <!-- Corner glow accent -->
    <div class="data-card__glow"></div>
    <!-- Corner wing decoration -->
    <div class="data-card__corner-wing"></div>
  </div>
</template>

<script setup lang="ts">
import { computed, toRef } from 'vue'
import { formatLargeNumber } from '@/utils/format'
import { useCountUp } from '@/composables/useCountUp'

const props = defineProps<{
  label: string
  value: number
  unit?: string
  trend?: number
  format?: 'currency' | 'number' | 'percent'
  icon?: string
  accent?: string
}>()

const { display } = useCountUp(toRef(props, 'value'), 1500)

const animatedValue = computed(() => {
  const v = display.value
  switch (props.format) {
    case 'currency': return '¥' + formatLargeNumber(v)
    case 'percent': return v.toFixed(2)
    default: return formatLargeNumber(v)
  }
})

const trendClass = computed(() =>
  props.trend === undefined ? '' : props.trend >= 0 ? 'is-up' : 'is-down',
)

const accentColor = computed(() => props.accent ?? '#38bdf8')
</script>

<style scoped>
.data-card {
  position: relative;
  background: linear-gradient(145deg, rgba(13, 21, 42, 0.75) 0%, rgba(8, 14, 26, 0.9) 100%);
  border: 1px solid rgba(56, 189, 248, 0.1);
  border-radius: 10px;
  padding: 22px 24px 18px;
  overflow: hidden;
  transition: all 0.3s ease;
}

.data-card:hover {
  border-color: rgba(56, 189, 248, 0.25);
  transform: translateY(-2px);
  box-shadow:
    0 8px 32px rgba(0, 0, 0, 0.35),
    0 0 1px rgba(56, 189, 248, 0.15);
}

/* Top accent line */
.data-card__accent {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 3px;
  background: linear-gradient(90deg, var(--accent), transparent);
  opacity: 0.75;
}

/* Corner wing — 窗棂角标感 */
.data-card__corner-wing {
  position: absolute;
  top: 0;
  right: 0;
  width: 30px;
  height: 30px;
  background:
    linear-gradient(135deg, transparent 70%, rgba(56, 189, 248, 0.06) 70%);
  pointer-events: none;
}

/* Header */
.data-card__header {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 10px;
}

.data-card__icon {
  font-size: 18px;
  line-height: 1;
}

.data-card__label {
  font-size: 13px;
  color: #94a3b8;
  letter-spacing: 0.3px;
}

/* Value */
.data-card__value {
  display: flex;
  align-items: baseline;
  gap: 6px;
  margin-bottom: 10px;
}

.data-card__number {
  font-size: 34px;
  font-weight: 800;
  color: #f8fafc;
  letter-spacing: -1px;
  font-variant-numeric: tabular-nums;
  font-family: 'SF Mono', 'JetBrains Mono', 'Courier New', monospace;
  text-shadow: 0 0 20px rgba(56, 189, 248, 0.15);
}

.data-card__unit {
  font-size: 13px;
  color: #64748b;
  font-weight: 500;
}

/* Trend */
.data-card__trend {
  display: flex;
  align-items: center;
  gap: 4px;
  font-size: 13px;
  font-weight: 600;
}

.data-card__trend.is-up { color: #2dd4bf; }
.data-card__trend.is-down { color: #f87171; }

.data-card__trend-icon {
  flex-shrink: 0;
}

.data-card__trend-label {
  color: #64748b;
  font-weight: 400;
  margin-left: 2px;
}

/* Bottom-right glow */
.data-card__glow {
  position: absolute;
  bottom: -8px;
  right: -8px;
  width: 50px;
  height: 50px;
  border-radius: 50%;
  background: radial-gradient(circle, rgba(56, 189, 248, 0.06), transparent 70%);
  pointer-events: none;
}
</style>
