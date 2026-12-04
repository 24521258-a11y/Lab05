import { expect, test } from '@playwright/test'
import { watchComponent } from './render-probe.js'

test('separate state and dispatch subscriptions keep dispatch-only renders stable', async ({ page }) => {
  const tabRenders = await watchComponent(page, 'TabButtons')
  await page.goto('/tests/context-fixture.html')

  const identity = page.getByRole('status', { name: 'Dispatch identity' })
  await expect(identity).toHaveText('reels: stable')
  const baseline = await tabRenders()
  expect(baseline).toBeGreaterThan(0)

  await page.getByRole('button', { name: 'Evidence' }).click()
  await expect(identity).toHaveText('evidence: stable')
  expect(await tabRenders()).toBe(baseline)
})
