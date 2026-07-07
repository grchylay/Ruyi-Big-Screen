// ---------------------------------------------------------------------------
// usePolling — periodic data refresh with cleanup.
// Usage: const { start, stop } = usePolling(refreshData, 5000)
// ---------------------------------------------------------------------------

import { onUnmounted, ref, type Ref } from 'vue'

export function usePolling(fn: () => Promise<void>, intervalMs: Ref<number> | number) {
  const timer = ref<ReturnType<typeof setInterval> | null>(null)
  const isRunning = ref(false)

  function start() {
    if (isRunning.value) return
    isRunning.value = true

    const interval = typeof intervalMs === 'number' ? intervalMs : intervalMs.value
    timer.value = setInterval(fn, interval)
    fn() // run immediately on start
  }

  function stop() {
    if (timer.value !== null) {
      clearInterval(timer.value)
      timer.value = null
    }
    isRunning.value = false
  }

  onUnmounted(() => stop())

  return { start, stop, isRunning }
}
