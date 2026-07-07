// ---------------------------------------------------------------------------
// useCountUp — animated number counter
// ---------------------------------------------------------------------------
import { ref, onMounted, watch, type Ref } from 'vue'

export function useCountUp(target: Ref<number>, duration = 1200) {
  const display = ref(0)

  function animate(from: number, to: number) {
    const start = performance.now()
    function tick(now: number) {
      const elapsed = now - start
      const progress = Math.min(elapsed / duration, 1)
      // easeOutExpo
      const eased = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress)
      display.value = from + (to - from) * eased
      if (progress < 1) requestAnimationFrame(tick)
    }
    requestAnimationFrame(tick)
  }

  onMounted(() => animate(0, target.value))

  watch(target, (n, o) => animate(o ?? 0, n ?? 0))

  return { display }
}
