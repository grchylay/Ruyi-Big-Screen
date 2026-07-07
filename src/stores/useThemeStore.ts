// ---------------------------------------------------------------------------
// Theme Store — controls dark/light mode.
// ---------------------------------------------------------------------------

import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import type { ThemeMode } from '@/types'

export const useThemeStore = defineStore('theme', () => {
  const mode = ref<ThemeMode>('dark')

  const isDark = computed(() => mode.value === 'dark')

  function toggle() {
    mode.value = mode.value === 'dark' ? 'light' : 'dark'
  }

  function setMode(m: ThemeMode) {
    mode.value = m
  }

  return { mode, isDark, toggle, setMode }
})
