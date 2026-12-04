import { expect, test } from '@playwright/test'
import { watchComponent } from './render-probe.js'

test('tab changes leave ThemeToggle and TabButtons alone while theme updates the toggle', async ({ page }) => {
  const themeRenders = await watchComponent(page, 'ThemeToggle')
  const tabRenders = await watchComponent(page, 'TabButtons')
  await page.goto('/')

  await expect(page.getByRole('heading', { name: 'Reels' })).toBeVisible()
  const toggle = page.getByRole('button', { name: 'Dark mode' })
  const initialThemeRenders = await themeRenders()
  const initialTabRenders = await tabRenders()
  expect(initialThemeRenders).toBeGreaterThan(0)
  expect(initialTabRenders).toBeGreaterThan(0)

  await page.getByRole('button', { name: 'Evidence' }).click()
  await expect(page.getByRole('heading', { name: 'Evidence' })).toBeVisible()
  const afterTab = [await themeRenders(), await tabRenders()]
  expect(afterTab).toEqual([initialThemeRenders, initialTabRenders])

  await toggle.press('Space')
  await expect(toggle).toHaveAttribute('aria-pressed', 'false')
  const afterTheme = [await themeRenders(), await tabRenders()]
  expect(afterTheme[0]).toBeGreaterThan(afterTab[0])
  expect(afterTheme[1]).toBe(afterTab[1])

  console.log(
    `Render calls (ThemeToggle, TabButtons): mount ${initialThemeRenders},${initialTabRenders}; `
    + `tab ${afterTab.join(',')}; theme ${afterTheme.join(',')}.`,
  )
})

test('both views are usable on narrow and wide screens without page errors', async ({ page }, testInfo) => {
  const pageErrors = []
  page.on('pageerror', (error) => pageErrors.push(error.message))
  await page.goto('/')

  for (const width of [375, 768, 1440]) {
    await page.setViewportSize({ width, height: 720 })
    await page.getByRole('button', { name: 'Evidence' }).press('Enter')
    await expect(page.getByRole('heading', { name: 'Evidence' })).toBeVisible()
    await expect(page.locator('#active-view')).toContainText('danh sách bằng chứng')
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(width)

    if (width === 768) {
      await page.screenshot({ path: testInfo.outputPath('demo-dark.png') })
    }

    await page.getByRole('button', { name: 'Reels' }).click()
    await expect(page.getByRole('heading', { name: 'Reels' })).toBeVisible()
    await expect(page.locator('#active-view')).toContainText('video ngắn')
  }

  expect(pageErrors).toEqual([])
})
