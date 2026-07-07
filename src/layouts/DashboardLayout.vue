<template>
  <div class="dashboard-layout">
    <!-- Layered background -->
    <div class="bg-layer bg-layer--grid"></div>
    <div class="bg-layer bg-layer--radial"></div>

    <!-- Top-left decorative corner lines -->
    <svg class="corner-deco corner-deco--tl" viewBox="0 0 200 120" preserveAspectRatio="none">
      <path d="M0,2 L160,2 L180,22 L180,120" stroke="rgba(56,189,248,0.2)" stroke-width="1.5" fill="none"/>
      <path d="M0,10 L140,10 L160,30 L160,120" stroke="rgba(34,211,238,0.1)" stroke-width="1" fill="none"/>
    </svg>

    <!-- Top-right decorative corner -->
    <svg class="corner-deco corner-deco--tr" viewBox="0 0 200 120" preserveAspectRatio="none">
      <path d="M200,2 L40,2 L20,22 L20,120" stroke="rgba(129,140,248,0.2)" stroke-width="1.5" fill="none"/>
      <path d="M200,10 L60,10 L40,30 L40,120" stroke="rgba(45,212,191,0.1)" stroke-width="1" fill="none"/>
    </svg>

    <!-- Scaled canvas -->
    <div ref="scaleContainer" class="dashboard-layout__canvas">
      <!-- Header -->
      <header class="dashboard-layout__header">
        <div class="header-left">
          <nav v-if="showNav" class="dashboard-layout__nav">
            <router-link to="/" class="nav-link">
              <span class="nav-dot"></span>销售大屏
            </router-link>
            <router-link to="/monitor" class="nav-link">
              <span class="nav-dot"></span>监控大屏
            </router-link>
          </nav>
        </div>

        <div class="header-center">
          <div class="title-deco-line title-deco-line--l">
            <span class="title-deco-diamond"></span>
          </div>
          <h1 class="dashboard-layout__title">{{ title }}</h1>
          <div class="title-deco-line title-deco-line--r">
            <span class="title-deco-diamond"></span>
          </div>
        </div>

        <div class="header-right">
          <div class="dashboard-layout__status">
            <span class="status-dot status-dot--live"></span>
            <span class="status-text">系统运行中</span>
          </div>
          <div class="dashboard-layout__time">{{ currentTime }}</div>
        </div>
      </header>

      <!-- Page slot -->
      <main class="dashboard-layout__main">
        <slot />
      </main>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'
import { useResponsive } from '@/composables/useResponsive'

withDefaults(
  defineProps<{
    title?: string
    showNav?: boolean
  }>(),
  {
    title: '如意数据大屏',
    showNav: true,
  },
)

const scaleContainer = ref<HTMLElement | null>(null)
useResponsive(scaleContainer)

// Live clock
const currentTime = ref('')
let clockTimer: ReturnType<typeof setInterval>

function updateClock() {
  const now = new Date()
  const y = now.getFullYear()
  const mo = String(now.getMonth() + 1).padStart(2, '0')
  const d = String(now.getDate()).padStart(2, '0')
  const h = String(now.getHours()).padStart(2, '0')
  const mi = String(now.getMinutes()).padStart(2, '0')
  const s = String(now.getSeconds()).padStart(2, '0')
  currentTime.value = `${y}-${mo}-${d}  ${h}:${mi}:${s}`
}

onMounted(() => {
  updateClock()
  clockTimer = setInterval(updateClock, 1000)
})

onUnmounted(() => clearInterval(clockTimer))
</script>

<style scoped>
/* ================================================================ */
/* 如意国风科技蓝 — Dashboard Layout                                  */
/* ================================================================ */

/* ---- Root ---- */
.dashboard-layout {
  width: 100vw;
  height: 100vh;
  background: #050a16;
  overflow: hidden;
  position: relative;
}

/* ---- Layered Background ---- */
.bg-layer {
  position: absolute;
  inset: 0;
  pointer-events: none;
  z-index: 0;
}

/* Tech dot grid */
.bg-layer--grid {
  background-image:
    radial-gradient(circle, rgba(56, 189, 248, 0.06) 1px, transparent 1px);
  background-size: 44px 44px;
}

/* Radial atmosphere */
.bg-layer--radial {
  background:
    radial-gradient(ellipse at 50% 0%, rgba(17, 30, 56, 0.9) 0%, transparent 55%),
    radial-gradient(ellipse at 80% 50%, rgba(45, 212, 191, 0.03) 0%, transparent 40%),
    radial-gradient(ellipse at 20% 50%, rgba(56, 189, 248, 0.03) 0%, transparent 40%);
}

/* ---- Corner decorations ---- */
.corner-deco {
  position: absolute;
  z-index: 0;
  pointer-events: none;
}
.corner-deco--tl { top: 0; left: 0; width: 200px; height: 120px; }
.corner-deco--tr { top: 0; right: 0; width: 200px; height: 120px; transform: scaleX(-1); }

/* ---- Canvas ---- */
.dashboard-layout__canvas {
  position: absolute;
  top: 50%;
  left: 50%;
  width: 1920px;
  height: 1080px;
  background:
    radial-gradient(ellipse at 50% 20%, #0d1b3e 0%, #060b18 60%);
  color: #e2e8f0;
  overflow: hidden;
  z-index: 1;
}

/* ---- Header ---- */
.dashboard-layout__header {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 80px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 40px;
  background: linear-gradient(180deg, rgba(5, 11, 24, 0.98) 40%, rgba(5, 11, 24, 0) 100%);
  z-index: 10;
}

.header-left,
.header-right {
  width: 300px;
  flex-shrink: 0;
}

.header-right {
  display: flex;
  align-items: center;
  justify-content: flex-end;
  gap: 16px;
}

.header-center {
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 24px;
}

/* ---- Title ---- */
.dashboard-layout__title {
  font-size: 34px;
  font-weight: 800;
  letter-spacing: 6px;
  background: linear-gradient(90deg, #38bdf8 0%, #22d3ee 25%, #818cf8 55%, #2dd4bf 80%, #38bdf8 100%);
  background-size: 200% 100%;
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  white-space: nowrap;
  animation: titleShimmer 4s ease-in-out infinite;
}

@keyframes titleShimmer {
  0%, 100% { background-position: 0% 50%; }
  50% { background-position: 100% 50%; }
}

/* Title decorative lines */
.title-deco-line {
  width: 120px;
  height: 1px;
  display: flex;
  align-items: center;
}

.title-deco-line--l {
  background: linear-gradient(90deg, transparent, rgba(56, 189, 248, 0.5));
  justify-content: flex-end;
}

.title-deco-line--r {
  background: linear-gradient(90deg, rgba(129, 140, 248, 0.5), transparent);
  justify-content: flex-start;
}

.title-deco-diamond {
  width: 6px;
  height: 6px;
  background: #38bdf8;
  transform: rotate(45deg);
  opacity: 0.8;
  box-shadow: 0 0 6px rgba(56, 189, 248, 0.6);
}

/* ---- Status & Clock ---- */
.dashboard-layout__status {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 12px;
  color: #94a3b8;
}

.status-dot {
  width: 7px;
  height: 7px;
  border-radius: 50%;
}

.status-dot--live {
  background: #22d3ee;
  box-shadow: 0 0 6px #22d3ee;
  animation: statusPulse 2s ease-in-out infinite;
}

@keyframes statusPulse {
  0%, 100% { opacity: 1; }
  50% { opacity: 0.4; }
}

.status-text {
  letter-spacing: 0.5px;
}

.dashboard-layout__time {
  font-size: 15px;
  color: #94a3b8;
  font-family: 'SF Mono', 'JetBrains Mono', 'Courier New', monospace;
  font-variant-numeric: tabular-nums;
  letter-spacing: 1px;
  padding: 6px 16px;
  background: rgba(10, 18, 30, 0.5);
  border: 1px solid rgba(56, 189, 248, 0.12);
  border-radius: 6px;
}

/* ---- Nav ---- */
.dashboard-layout__nav {
  display: flex;
  gap: 12px;
}

.nav-link {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 13px;
  color: #94a3b8;
  text-decoration: none;
  padding: 6px 18px;
  border: 1px solid rgba(56, 189, 248, 0.1);
  border-radius: 6px;
  transition: all 0.25s ease;
  background: rgba(10, 18, 30, 0.5);
}

.nav-link:hover {
  color: #38bdf8;
  border-color: rgba(56, 189, 248, 0.3);
  background: rgba(56, 189, 248, 0.06);
}

.nav-link.router-link-active {
  color: #38bdf8;
  border-color: rgba(56, 189, 248, 0.45);
  background: rgba(56, 189, 248, 0.1);
  box-shadow: 0 0 14px rgba(56, 189, 248, 0.08);
}

.nav-dot {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: currentColor;
  opacity: 0.5;
}

.nav-link.router-link-active .nav-dot {
  opacity: 1;
  box-shadow: 0 0 6px currentColor;
}

/* ---- Main ---- */
.dashboard-layout__main {
  padding-top: 80px;
  width: 100%;
  height: 100%;
}
</style>
