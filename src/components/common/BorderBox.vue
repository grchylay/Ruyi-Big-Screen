<template>
  <div ref="boxEl" class="border-box" :style="{ '--border-color': color }">
    <!-- SVG corner decorations -->
    <svg
      class="border-box__svg"
      :viewBox="`0 0 ${svgW} ${svgH}`"
      preserveAspectRatio="none"
    >
      <path :d="`M 2,18 L 2,2 L 18,2`" :stroke="color" stroke-width="2" fill="none" />
      <path :d="`M ${svgW - 18},2 L ${svgW - 2},2 L ${svgW - 2},18`" :stroke="color" stroke-width="2" fill="none" />
      <path :d="`M 2,${svgH - 18} L 2,${svgH - 2} L 18,${svgH - 2}`" :stroke="color" stroke-width="2" fill="none" />
      <path :d="`M ${svgW - 18},${svgH - 2} L ${svgW - 2},${svgH - 2} L ${svgW - 2},${svgH - 18}`" :stroke="color" stroke-width="2" fill="none" />
    </svg>
    <div v-if="title" class="border-box__title">
      <span class="border-box__title-dot"></span>
      <span class="border-box__title-text">{{ title }}</span>
    </div>
    <div class="border-box__content">
      <slot />
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'

withDefaults(
  defineProps<{
    title?: string
    color?: string
  }>(),
  {
    title: undefined,
    color: '#38bdf8',
  },
)

const boxEl = ref<HTMLElement | null>(null)
const svgW = ref(400)
const svgH = ref(300)

onMounted(() => {
  if (boxEl.value) {
    svgW.value = boxEl.value.clientWidth
    svgH.value = boxEl.value.clientHeight
  }
})
</script>

<style scoped>
.border-box {
  position: relative;
  width: 100%;
  height: 100%;
  border: 1px solid rgba(56, 189, 248, 0.15);
  border-radius: 6px;
  background: rgba(8, 15, 30, 0.5);
  overflow: hidden;
}

.border-box__svg {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
  z-index: 1;
}

.border-box__title {
  position: absolute;
  top: 0;
  left: 20px;
  transform: translateY(-50%);
  background: #060b18;
  padding: 0 14px;
  z-index: 2;
  display: flex;
  align-items: center;
  gap: 8px;
}

.border-box__title-dot {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: var(--border-color, #38bdf8);
  box-shadow: 0 0 6px var(--border-color, #38bdf8);
}

.border-box__title-text {
  font-size: 14px;
  font-weight: 600;
  color: var(--border-color, #38bdf8);
  white-space: nowrap;
  letter-spacing: 0.5px;
}

.border-box__content {
  position: relative;
  width: 100%;
  height: 100%;
  padding: 22px 14px 12px;
  z-index: 0;
}
</style>
