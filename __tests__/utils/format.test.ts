import { describe, it, expect } from 'vitest'
import { formatCurrency, formatLargeNumber, formatPercent, formatDate, padTwo } from '@/utils/format'

describe('formatCurrency', () => {
  it('formats a number as CNY currency', () => {
    expect(formatCurrency(1234567)).toBe('¥1,234,567')
  })
})

describe('formatLargeNumber', () => {
  it('formats numbers under 10k', () => {
    expect(formatLargeNumber(5000)).toBe('5,000')
  })

  it('formats numbers in 万', () => {
    expect(formatLargeNumber(1_234_567)).toBe('123.46万')
  })

  it('formats numbers in 亿', () => {
    expect(formatLargeNumber(123_456_789)).toBe('1.23亿')
  })
})

describe('formatPercent', () => {
  it('formats a decimal as percentage', () => {
    expect(formatPercent(0.1234)).toBe('12.34%')
  })
})

describe('formatDate', () => {
  it('formats ISO date to Chinese', () => {
    expect(formatDate('2025-01-15')).toBe('2025年01月15日')
  })
})

describe('padTwo', () => {
  it('pads single digit numbers', () => {
    expect(padTwo(5)).toBe('05')
    expect(padTwo(12)).toBe('12')
  })
})
