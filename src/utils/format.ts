// ---------------------------------------------------------------------------
// Data formatting utilities
// ---------------------------------------------------------------------------

/**
 * Format a number as currency (¥).
 * Example: 1234567 -> "¥1,234,567"
 */
export function formatCurrency(value: number): string {
  return '¥' + value.toLocaleString('zh-CN')
}

/**
 * Shorten a large number with a unit suffix.
 * Example: 1234567 -> "123.46万"
 */
export function formatLargeNumber(value: number): string {
  if (value >= 1_0000_0000) {
    return (value / 1_0000_0000).toFixed(2) + '亿'
  }
  if (value >= 1_0000) {
    return (value / 1_0000).toFixed(2) + '万'
  }
  return value.toLocaleString('zh-CN')
}

/**
 * Format a percentage value.
 * Example: 0.1234 -> "12.34%"
 */
export function formatPercent(value: number, decimals = 2): string {
  return (value * 100).toFixed(decimals) + '%'
}

/**
 * Format a date string to a readable form.
 * Example: "2025-01-15" -> "2025年01月15日"
 */
export function formatDate(dateStr: string): string {
  const d = new Date(dateStr)
  const y = d.getFullYear()
  const m = String(d.getMonth() + 1).padStart(2, '0')
  const day = String(d.getDate()).padStart(2, '0')
  return `${y}年${m}月${day}日`
}

/**
 * Pad a number to 2 digits. Useful for counter displays.
 */
export function padTwo(n: number): string {
  return String(n).padStart(2, '0')
}
