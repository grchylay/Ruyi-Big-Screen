/**
 * E2E tests for RuyiBigScreen (如意数据大屏)
 *
 * Validates that the dashboard renders correctly in a real browser.
 * Uses Playwright with Chromium.
 */
import { test, expect } from '@playwright/test'

test.describe('Sales Dashboard', () => {
  test('should display page title', async ({ page }) => {
    await page.goto('/')

    // Verify the title is rendered
    const title = page.locator('.dashboard-layout__title')
    await expect(title).toBeVisible({ timeout: 10_000 })
    await expect(title).toContainText('如意数据大屏')
  })

  test('should display KPI metric cards', async ({ page }) => {
    await page.goto('/')

    // Wait for data cards to render
    const cards = page.locator('.data-card')
    await expect(cards.first()).toBeVisible({ timeout: 10_000 })

    // Should have 4 KPI cards
    const count = await cards.count()
    expect(count).toBeGreaterThanOrEqual(4)
  })

  test('should display the DataHubChart (如意数据中枢)', async ({ page }) => {
    await page.goto('/')

    // The hub chart container should exist
    const hubChart = page.locator('.data-hub-chart')
    await expect(hubChart).toBeVisible({ timeout: 10_000 })
  })

  test('should display section titles', async ({ page }) => {
    await page.goto('/')

    // Check for section titles
    const sectionTitles = page.locator('.section-title__text')
    await expect(sectionTitles.first()).toBeVisible({ timeout: 10_000 })

    // Check that we have 如意数据中枢 title
    const hubTitle = page.locator('.section-title__text', { hasText: '如意数据中枢' })
    await expect(hubTitle).toBeVisible({ timeout: 10_000 })
  })

  test('should display the ranking list', async ({ page }) => {
    await page.goto('/')

    const rankingItems = page.locator('.ranking-item')
    await expect(rankingItems.first()).toBeVisible({ timeout: 10_000 })
    const count = await rankingItems.count()
    expect(count).toBeGreaterThanOrEqual(5)
  })

  test('should display the pie chart', async ({ page }) => {
    await page.goto('/')

    const pieChart = page.locator('.base-pie-chart')
    await expect(pieChart).toBeVisible({ timeout: 10_000 })
  })

  test('should display the radar chart in bottom row', async ({ page }) => {
    await page.goto('/')

    const radarChart = page.locator('.radar-ability-chart')
    await expect(radarChart).toBeVisible({ timeout: 10_000 })
  })

  test('should have a working navigation', async ({ page }) => {
    await page.goto('/')

    const monitorLink = page.locator('.nav-link', { hasText: '监控大屏' })
    await expect(monitorLink).toBeVisible({ timeout: 10_000 })

    await monitorLink.click()
    await page.waitForURL('**/monitor', { timeout: 10_000 })

    // Monitor dashboard should show metrics
    const metricItems = page.locator('.metric-item')
    await expect(metricItems.first()).toBeVisible({ timeout: 10_000 })
  })
})

test.describe('Monitor Dashboard', () => {
  test('should display metrics grid', async ({ page }) => {
    await page.goto('/#/monitor')

    const metricItems = page.locator('.metric-item')
    await expect(metricItems.first()).toBeVisible({ timeout: 10_000 })
  })

  test('should display alert list', async ({ page }) => {
    await page.goto('/#/monitor')

    const alertItems = page.locator('.alert-item')
    await expect(alertItems.first()).toBeVisible({ timeout: 10_000 })
  })
})
