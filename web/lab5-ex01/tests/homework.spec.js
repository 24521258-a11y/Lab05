import { expect, test } from '@playwright/test'

test('HW1: filters intersect and a second signature is refused', async ({ page }) => {
  await page.goto('/homework')
  await page.getByLabel('Người chơi').selectOption('Nova')
  await page.getByLabel('Vòng đấu').selectOption('Warm-up')
  const cards = page.locator('[data-reel]')
  expect(await cards.count()).toBeGreaterThan(0)
  for (const card of await cards.all()) {
    await expect(card).toContainText('Nova')
    await expect(card).toContainText('Warm-up')
  }
  const vote = cards.first().getByRole('button', { name: /Ủng hộ/ })
  await vote.click()
  await vote.click()
  await expect(cards.first().getByRole('alert')).toContainText('đã ký')
})

test('HW2: read, missing timestamps, cancellation and explicit approval', async ({ page }) => {
  await page.addInitScript(() => {
    window.tools = new Map()
    Object.defineProperty(document, 'modelContext', { value: {
      registerTool(tool, { signal }) {
        window.tools.set(tool.name, tool)
        signal.addEventListener('abort', () => window.tools.delete(tool.name))
      },
    } })
  })
  await page.goto('/homework')
  await expect.poll(() => page.evaluate(() => window.tools.size)).toBe(3)
  await expect(page.evaluate(() => window.tools.get('queryEvidenceTelemetry').execute({ reelId: 'bad' }))).rejects.toThrow()
  await page.getByText('So mốc thời gian').click()
  await expect(page.getByText(/Thiếu mốc/)).toBeVisible()
  page.once('dialog', dialog => dialog.dismiss())
  await page.getByText('Tạo bản nháp').click()
  await expect(page.getByText('Bản nháp cá nhân')).toHaveCount(0)
  page.once('dialog', dialog => dialog.accept())
  await page.getByText('Tạo bản nháp').click()
  await expect(page.getByText('Bản nháp cá nhân')).toBeVisible()
  await page.getByText('Phòng thảo luận →').click()
  await expect.poll(() => page.evaluate(() => window.tools.size)).toBe(0)
})

test('HW3: narrow drawer and isolated messages', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 812 })
  await page.goto('/chat')
  await page.locator('textarea').fill('Kiểm tra Trace 01')
  await page.getByText('Gửi thử').click()
  await page.getByText('Chọn phòng').click()
  await page.getByRole('button', { name: /Hẹn Hò/ }).click()
  await expect(page.getByRole('log')).toBeEmpty()
  await page.getByText('Chọn phòng').click()
  await page.getByRole('button', { name: /Community/ }).click()
  await expect(page.getByRole('log')).toContainText('Kiểm tra Trace 01')
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(375)
})

test('approved draft survives a filter change', async ({ page }) => {
  await page.goto('/homework')
  page.once('dialog', dialog => dialog.accept())
  await page.getByText('Tạo bản nháp').click()
  await page.getByLabel('Người chơi').selectOption('Vega')
  await expect(page.getByText('Bản nháp cá nhân')).toHaveCount(1, { timeout: 500 })
})

test('changing filters cannot reset the read quota', async ({ page }) => {
  await page.goto('/homework')
  await page.getByText('Xem chỉ số').evaluate(button => {
    for (let i = 0; i < 100; i++) button.click()
  })
  await page.getByLabel('Người chơi').selectOption('Nova')
  await page.getByText('Xem chỉ số').click()
  await expect(page.getByText('Read limit reached')).toHaveCount(1, { timeout: 500 })
})

test('focus returns to the drawer after a mobile selection', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 812 })
  await page.goto('/chat')
  await page.getByText('Chọn phòng').click()
  await page.getByRole('button', { name: /Hẹn Hò/ }).press('Enter')
  await expect(page.getByText('Chọn phòng')).toBeFocused({ timeout: 500 })
})
