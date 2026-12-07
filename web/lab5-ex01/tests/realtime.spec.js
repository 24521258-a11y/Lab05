import { expect, test } from '@playwright/test'

test('one active socket handles 20 messages and room cleanup closes it', async ({ page }) => {
  await page.goto('/tests/realtime-fixture.html')
  const sockets = page.getByLabel('Sockets')
  await page.getByRole('button', { name: 'Send twenty' }).click()
  await expect(page.getByLabel('Received')).toHaveText('20')
  await expect(sockets).toHaveText('1:2:20')
  await page.getByRole('button', { name: 'Send twenty' }).click()
  await expect(sockets).toHaveText('1:2:40')
  await page.getByRole('button', { name: 'Switch' }).click()
  await page.getByRole('button', { name: 'Send twenty' }).click()
  await expect(sockets).toHaveText('1:3:60')
  await page.getByRole('button', { name: 'Unmount' }).click()
  await page.getByRole('button', { name: 'Send twenty' }).click()
  await expect(sockets).toHaveText('0:3:60')
})

test('chat is usable without credentials and shows configuration status', async ({ page }) => {
  await page.goto('/')
  await page.getByRole('link', { name: 'Chat trực tiếp' }).click()
  await expect(page.getByRole('heading', { name: 'Chat trực tiếp' })).toBeVisible()
  await expect(page.getByRole('status')).toContainText('Cần cấu hình Firebase và Pusher')
})
