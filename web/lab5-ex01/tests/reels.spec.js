import { expect, test } from '@playwright/test'

test('scrolling plays one eligible clip at a time', async ({ page }) => {
  await page.goto('/')
  const reels = page.getByRole('article')
  await expect(reels).toHaveCount(15)
  const first = reels.nth(0).locator('video')
  const second = reels.nth(1).locator('video')
  await expect.poll(() => first.evaluate((video) => video.paused)).toBe(false)
  await page.getByRole('region', { name: 'Luồng video' }).evaluate((feed) => {
    feed.scrollTop = feed.clientHeight
  })
  await expect.poll(() => second.evaluate((video) => video.paused)).toBe(false)
  await expect.poll(() => first.evaluate((video) => video.paused)).toBe(true)
  expect(await page.locator('video').evaluateAll((videos) => videos.filter((video) => !video.paused).length)).toBe(1)
})

test('reduced motion keeps playback manual and endorsements local', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.goto('/')
  const card = page.getByRole('article', { name: 'Trace 01' })
  const video = card.locator('video')
  await expect.poll(() => video.evaluate((element) => element.readyState)).toBeGreaterThan(0)
  expect(await video.evaluate((element) => element.paused)).toBe(true)
  await card.getByRole('button', { name: 'Phát', exact: true }).press('Enter')
  await expect.poll(() => video.evaluate((element) => element.paused)).toBe(false)
  await card.getByRole('button', { name: 'Tắt tiếng' }).click()
  await expect(card.getByRole('button', { name: 'Tắt tiếng' })).toHaveAttribute('aria-pressed', 'false')
  await card.getByRole('button', { name: 'Tạm dừng' }).click()
  await expect.poll(() => video.evaluate((element) => element.paused)).toBe(true)
  await card.getByRole('button', { name: 'Ủng hộ (0)' }).click()
  await expect(card.getByRole('button', { name: 'Ủng hộ (1)' })).toBeVisible()
})
