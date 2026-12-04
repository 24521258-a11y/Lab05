import { expect, test } from '@playwright/test'

test('archive resets pages, combines filters and handles empty results', async ({ page }) => {
  await page.goto('/')
  await page.getByRole('button', { name: 'Evidence' }).click()
  const status = page.getByRole('status')
  await expect(status).toHaveText('15 mục · Trang 1/3')
  await expect(page.getByRole('button', { name: 'Đầu', exact: true })).toBeDisabled()
  await page.getByRole('button', { name: 'Cuối', exact: true }).click()
  await expect(status).toHaveText('15 mục · Trang 3/3')
  await expect(page.getByRole('article')).toHaveCount(3)
  await page.getByRole('button', { name: 'Trước', exact: true }).click()
  await expect(status).toHaveText('15 mục · Trang 2/3')
  await page.getByLabel('Mục mỗi trang').selectOption('3')
  await expect(status).toHaveText('15 mục · Trang 1/5')
  await page.getByRole('button', { name: 'Tiếp', exact: true }).click()
  await page.getByLabel('Người chơi').selectOption('Nova')
  await expect(status).toHaveText('5 mục · Trang 1/2')
  await page.getByLabel('Nhãn').selectOption('Calibration')
  await expect(status).toHaveText('2 mục · Trang 1/1')
  await page.getByLabel('Nhãn').selectOption('Tracking')
  await expect(status).toHaveText('1 mục · Trang 1/1')
  await page.getByLabel('Người chơi').selectOption('Vega')
  await page.getByLabel('Nhãn').selectOption('Review')
  await expect(status).toHaveText('Không có bằng chứng phù hợp.')
  await expect(page.getByRole('article')).toHaveCount(0)
})

test('grid responds to its container width', async ({ page }) => {
  await page.goto('/')
  await page.getByRole('button', { name: 'Evidence' }).click()
  for (const [width, columns] of [[375, 1], [560, 2], [900, 3]]) {
    await page.setViewportSize({ width, height: 720 })
    const count = await page.locator('.archive-grid').evaluate((grid) =>
      getComputedStyle(grid).gridTemplateColumns.split(' ').length,
    )
    expect(count).toBe(columns)
  }
})
