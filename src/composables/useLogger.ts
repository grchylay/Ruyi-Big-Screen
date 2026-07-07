// ---------------------------------------------------------------------------
// useLogger — composable wrapper around the logger system.
// Usage: const log = useLogger('MyComponent')
// ---------------------------------------------------------------------------

import { createLogger, type Logger } from '@/utils/logger'

const cache = new Map<string, Logger>()

export function useLogger(module: string): Logger {
  if (!cache.has(module)) {
    cache.set(module, createLogger(module))
  }
  return cache.get(module)!
}
