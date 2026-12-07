import { expect, test } from '@playwright/test'

async function installLegacyToolContext(page) {
  await page.addInitScript(() => {
    const tools = new Map()
    Object.defineProperty(navigator, 'modelContext', {
      value: {
        registerTool(tool) { tools.set(tool.name, tool) },
        unregisterTool(name) { tools.delete(name) },
      },
    })
    window.supportTools = tools
    window.interactions = 0
  })
}

test('legacy WebMCP invokes user interaction, denies cancellation and sends approved text only once', async ({ page }) => {
  await installLegacyToolContext(page)
  const posted = []
  await page.route('**/api/chat/rooms/*/messages', async (route) => {
    const request = route.request()
    if (request.method() === 'GET') return route.fulfill({ json: [] })
    posted.push(request.postDataJSON())
    return route.fulfill({
      status: 201, json: {
        _id: 'record-1', roomId: 'lobby', createdAt: '2026-01-01T00:00:00.000Z',
        senderName: 'QA', text: posted.at(-1).text,
      },
    })
  })
  await page.goto('/tests/consent-fixture.html')
  await expect.poll(() => page.evaluate(() => window.supportTools.size)).toBe(1)

  const invoke = () => page.evaluate(() => {
    const tool = window.supportTools.get('sendSupportMessage')
    window.result = tool.execute({ roomId: 'lobby', message: ' <b>Nội dung duyệt</b> ' }, {
      requestUserInteraction(callback) {
        window.interactions++
        return callback()
      },
    }).then(() => 'sent', (error) => error.message)
  })
  const dialog = page.getByRole('dialog', { name: 'Xác nhận gửi tin nhắn' })
  await invoke()
  await expect(dialog).toContainText('<b>Nội dung duyệt</b>')
  await expect(dialog.locator('b')).toHaveCount(0)
  expect(posted).toHaveLength(0)
  await page.keyboard.press('Escape')
  expect(await page.evaluate(() => window.result)).toMatch(/canceled/)
  expect(posted).toHaveLength(0)

  await invoke()
  await expect(dialog).toBeVisible()
  await dialog.getByRole('button', { name: 'Xác nhận gửi' }).evaluate((button) => button.click())
  expect(posted).toHaveLength(0)
  await dialog.getByRole('button', { name: 'Xác nhận gửi' }).click()
  expect(await page.evaluate(() => window.result)).toBe('sent')
  expect(posted).toEqual([{ text: '<b>Nội dung duyệt</b>' }])
  await expect(page.getByRole('log')).toContainText('<b>Nội dung duyệt</b>')
  expect(await page.evaluate(() => window.interactions)).toBe(2)

  await invoke()
  await expect(dialog).toBeVisible()
  await page.evaluate(() => window.switchRoom())
  expect(await page.evaluate(() => window.result)).toMatch(/canceled|aborted/i)
  expect(posted).toHaveLength(1)
  await expect.poll(() => page.evaluate(() =>
    window.supportTools.get('sendSupportMessage').inputSchema.properties.roomId.enum[0],
  )).toBe('next')
})

test('current WebMCP signal cancels confirmation and a browser result cannot bypass the dialog', async ({ page }) => {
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
    window.supportTools = tools
  })
  let writes = 0
  await page.route('**/api/chat/rooms/*/messages', (route) => {
    if (route.request().method() !== 'GET') writes++
    return route.fulfill({ json: [] })
  })
  await page.goto('/tests/consent-fixture.html')
  await expect.poll(() => page.evaluate(() => window.supportTools.size)).toBe(1)
  await page.evaluate(() => {
    window.controller = new AbortController()
    window.result = window.supportTools.get('sendSupportMessage')
      .execute({ roomId: 'lobby', message: 'Hủy tác vụ' }, { signal: window.controller.signal })
      .catch((error) => error.message)
  })
  await expect(page.getByRole('dialog')).toBeVisible()
  await page.evaluate(() => window.controller.abort())
  expect(await page.evaluate(() => window.result)).toMatch(/canceled|aborted/i)
  await expect(page.getByRole('dialog')).toBeHidden()
  const reason = await page.evaluate(() => window.supportTools.get('sendSupportMessage')
    .execute({ roomId: 'lobby', message: 'Không được ghi' }, { requestUserInteraction: async () => true })
    .catch((error) => error.message))
  expect(reason).toMatch(/canceled/i)
  expect(writes).toBe(0)
  const discovery = await page.request.get('/llms.txt')
  expect(discovery.ok()).toBe(true)
  expect(await discovery.text()).toContain('10 POST')
})
