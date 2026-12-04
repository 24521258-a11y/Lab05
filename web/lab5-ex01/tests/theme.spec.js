import { expect, test } from '@playwright/test'

test('mount and two clicks keep the document theme and toggle state in sync', async ({ page }) => {
  await page.goto('/')
  const root = page.locator('html')
  const toggle = page.getByRole('button', { name: 'Dark mode', exact: true })

  await expect(root).toHaveAttribute('data-theme', 'dark')
  await expect(toggle).toHaveAttribute('aria-pressed', 'true')
  await toggle.click()
  await expect(root).toHaveAttribute('data-theme', 'light')
  await expect(toggle).toHaveAttribute('aria-pressed', 'false')
  await toggle.click()
  await expect(root).toHaveAttribute('data-theme', 'dark')
  await expect(toggle).toHaveAttribute('aria-pressed', 'true')
})

test('keyboard can change theme and switching tabs does not write the theme attribute', async ({ page }) => {
  await page.goto('/')
  const root = page.locator('html')
  const toggle = page.getByRole('button', { name: 'Dark mode', exact: true })

  await expect(root).toHaveAttribute('data-theme', 'dark')
  await page.keyboard.press('Tab')
  await page.keyboard.press('Tab')
  await page.keyboard.press('Tab')
  await expect(toggle).toBeFocused()
  expect(await toggle.evaluate((button) => getComputedStyle(button).outlineStyle)).toBe('solid')
  await page.keyboard.press('Space')
  await expect(root).toHaveAttribute('data-theme', 'light')

  await page.evaluate(() => {
    window.themeWrites = 0
    const observer = new MutationObserver((records) => { window.themeWrites += records.length })
    observer.observe(document.documentElement, { attributeFilter: ['data-theme'] })
  })

  await page.getByRole('button', { name: 'Evidence' }).press('Enter')
  await expect(page.getByRole('heading', { name: 'Evidence' })).toBeVisible()
  await expect(root).toHaveAttribute('data-theme', 'light')
  expect(await page.evaluate(() => window.themeWrites)).toBe(0)

  await toggle.press('Enter')
  await expect(root).toHaveAttribute('data-theme', 'dark')
  await expect.poll(() => page.evaluate(() => window.themeWrites)).toBe(1)
})
