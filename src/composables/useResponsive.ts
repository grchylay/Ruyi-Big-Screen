// ---------------------------------------------------------------------------
// useResponsive — scale the dashboard to fit any screen (16:9 design).
// Centers the 1920×1080 canvas in the viewport and scales proportionally.
// ---------------------------------------------------------------------------

import { ref, onMounted, onUnmounted } from 'vue'

const DESIGN_WIDTH = 1920
const DESIGN_HEIGHT = 1080

export function useResponsive(containerRef: { value: HTMLElement | null }) {
  const scale = ref(1)

  function calcScale() {
    if (!containerRef.value) return
    const wRatio = window.innerWidth / DESIGN_WIDTH
    const hRatio = window.innerHeight / DESIGN_HEIGHT
    scale.value = Math.min(wRatio, hRatio)

    // Center + scale: the CSS sets position:absolute; top:50%; left:50%;
    // We use transform to center and scale together.
    containerRef.value.style.transform = `translate(-50%, -50%) scale(${scale.value})`
    containerRef.value.style.transformOrigin = 'center center'
    containerRef.value.style.width = DESIGN_WIDTH + 'px'
    containerRef.value.style.height = DESIGN_HEIGHT + 'px'
  }

  onMounted(() => {
    calcScale()
    window.addEventListener('resize', calcScale)
  })

  onUnmounted(() => {
    window.removeEventListener('resize', calcScale)
  })

  return { scale }
}
