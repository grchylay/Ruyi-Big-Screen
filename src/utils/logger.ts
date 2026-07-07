// ---------------------------------------------------------------------------
// Tiered Logger System
// Provides DEBUG / INFO / WARN / ERROR levels.
// Development: outputs to console. Production: extensible for remote reporting.
// ---------------------------------------------------------------------------

import type { LoggerConfig, LogLevel } from '@/types'

const LEVEL_PRIORITY: Record<LogLevel, number> = {
  DEBUG: 0,
  INFO: 1,
  WARN: 2,
  ERROR: 3,
}

let globalConfig: LoggerConfig = { level: 'DEBUG' }

/**
 * Initialize (or reconfigure) the logger globally.
 * Call once at app startup.
 */
export function initLogger(config: LoggerConfig): Logger {
  globalConfig = { ...config }
  return createLogger('core')
}

/**
 * Check whether a given level should be emitted under the current config.
 */
function shouldLog(level: LogLevel): boolean {
  return LEVEL_PRIORITY[level] >= LEVEL_PRIORITY[globalConfig.level]
}

export interface Logger {
  debug: (...args: unknown[]) => void
  info: (...args: unknown[]) => void
  warn: (...args: unknown[]) => void
  error: (...args: unknown[]) => void
}

/**
 * Factory: create a logger instance bound to a specific module name.
 *
 * Usage:
 *   const log = createLogger('SalesDashboard')
 *   log.info('Data loaded', data)
 */
export function createLogger(module: string): Logger {
  const prefix = globalConfig.prefix ?? ''
  const tag = `${prefix}[${module}]`

  return {
    debug(...args: unknown[]) {
      if (shouldLog('DEBUG')) console.debug(`%c${tag}`, 'color:#888', ...args)
    },
    info(...args: unknown[]) {
      if (shouldLog('INFO')) console.info(`%c${tag}`, 'color:#29f', ...args)
    },
    warn(...args: unknown[]) {
      if (shouldLog('WARN')) console.warn(`%c${tag}`, 'color:#f90', ...args)
    },
    error(...args: unknown[]) {
      if (shouldLog('ERROR')) console.error(`%c${tag}`, 'color:#f33', ...args)
    },
  }
}
