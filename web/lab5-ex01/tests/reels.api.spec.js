import { expect, test } from '@playwright/test'

test('reads reels from MongoDB and replaces the count after a single PATCH', async ({ page }) => {
  await page.goto('/')
  await expect(page.getByRole('article')).toHaveCount(15)

  const id = '000000000000000000000001'
  const endpoint = `/api/v2/reels/${id}`
  const read = async () => (await (await page.request.get(endpoint)).json()).endorsements
  const before = await read()
  const card = page.getByRole('article', { name: 'Trace 01' })
  await card.getByRole('button', { name: `Ủng hộ (${before})`, exact: true }).click()
  await expect(card.getByRole('button', { name: `Ủng hộ (${before + 1})`, exact: true })).toBeVisible()
  expect(await read()).toBe(before + 1)

  await page.route(`**${endpoint}/endorse`, async (route) => route.fulfill({ status: 503 }))
  await card.getByRole('button', { name: `Ủng hộ (${before + 1})`, exact: true }).click()
  await expect(card.getByRole('alert')).toContainText('503')
  expect(await read()).toBe(before + 1)
})
