import { expect, test } from '@playwright/test'

test('legacy WebMCP registers only during Evidence and returns filtered clips', async ({ page }) => {
  await page.addInitScript(() => {
    const tools = new Map()
    Object.defineProperty(navigator, 'modelContext', {
      value: {
        registerTool(tool) {
          if (tools.has(tool.name)) throw new Error('Duplicate tool')
          tools.set(tool.name, tool)
        },
        unregisterTool(name) { tools.delete(name) },
      },
    })
    window.evidenceTools = tools
  })
  await page.goto('/')
  await page.getByRole('button', { name: 'Evidence' }).click()
  await expect(page.getByText('WebMCP đã bật công cụ tìm clip chỉ đọc.')).toBeVisible()
  const output = await page.evaluate(async () => {
    const tool = window.evidenceTools.get('searchEvidenceClips')
    const result = await tool.execute({ player: 'nova' })
    return { hint: tool.annotations.readOnlyHint, ...JSON.parse(result.content[0].text) }
  })
  expect(output.hint).toBe(true)
  expect(output.clips).toHaveLength(5)
  expect(output.clips.every(({ player }) => player === 'Nova')).toBe(true)
  await page.getByRole('button', { name: 'Reels' }).click()
  await expect.poll(() => page.evaluate(() => window.evidenceTools.size)).toBe(0)
})

test('current API abort unregisters, and manual search works in either case', async ({ page }) => {
  await page.addInitScript(() => {
    const tools = new Map()
    Object.defineProperty(document, 'modelContext', {
      value: {
        async registerTool(tool, { signal }) {
          tools.set(tool.name, tool)
          signal.addEventListener('abort', () => tools.delete(tool.name), { once: true })
        },
      },
    })
    window.evidenceTools = tools
  })
  await page.goto('/')
  await page.getByRole('button', { name: 'Evidence' }).click()
  await page.getByLabel('Người chơi').fill('Vega')
  await expect(page.getByRole('status')).toHaveText('5 clip')
  await expect.poll(() => page.evaluate(() => window.evidenceTools.size)).toBe(1)
  await page.getByRole('button', { name: 'Reels' }).click()
  await expect.poll(() => page.evaluate(() => window.evidenceTools.size)).toBe(0)
})
