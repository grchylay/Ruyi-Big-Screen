import { describe, it, expect, beforeEach } from 'vitest'
import { initLogger, createLogger } from '@/utils/logger'

describe('Logger', () => {
  beforeEach(() => {
    initLogger({ level: 'DEBUG', prefix: '[Test]' })
  })

  it('creates a logger without throwing', () => {
    const log = createLogger('TestModule')
    expect(log).toBeDefined()
    expect(log.info).toBeInstanceOf(Function)
    expect(log.warn).toBeInstanceOf(Function)
    expect(log.error).toBeInstanceOf(Function)
    expect(log.debug).toBeInstanceOf(Function)
  })

  it('does not throw when logging at any level', () => {
    const log = createLogger('TestModule')
    expect(() => {
      log.debug('debug msg')
      log.info('info msg')
      log.warn('warn msg')
      log.error('error msg')
    }).not.toThrow()
  })
})
