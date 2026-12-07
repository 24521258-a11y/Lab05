import { expect, test } from '@playwright/test'

test('Pusher uses one subscribed WebSocket throughout 20 protocol messages', async ({ page }) => {
  const sockets = new Set()
  let subscribed = 0
  await page.routeWebSocket(/^wss:\/\/ws-mt1\.pusher\.com\/app\/lab05-test/, (socket) => {
    sockets.add(socket)
    socket.onClose(() => sockets.delete(socket))
    socket.send(JSON.stringify({
      event: 'pusher:connection_established',
      data: JSON.stringify({ socket_id: '1.1', activity_timeout: 120 }),
    }))
    socket.onMessage((raw) => {
      const frame = JSON.parse(raw)
      if (frame.event !== 'pusher:subscribe') return
      subscribed++
      socket.send(JSON.stringify({
        event: 'pusher_internal:subscription_succeeded', channel: frame.data.channel, data: '{}',
      }))
    })
  })
  await page.route('**/api/chat/pusher/auth', (route) => {
    expect(route.request().headers().authorization).toBe('Bearer test-user-token')
    expect(route.request().postDataJSON().channel_name).toBe('private-room-lobby')
    return route.fulfill({ json: { auth: 'lab05-test:local-signature' } })
  })
  await page.route('**/api/chat/rooms/lobby/messages', (route) => route.fulfill({ json: [] }))
  await page.goto('/tests/consent-fixture.html?protocol=1')
  await expect(page.getByText('Đã kết nối', { exact: true })).toBeVisible()
  await expect.poll(() => sockets.size).toBe(1)
  const [socket] = sockets
  const messages = page.getByRole('log').getByRole('listitem')
  const time = '2026-01-01T00:00:00.000Z'

  for (let id = 1; id <= 20; id++) {
    socket.send(JSON.stringify({
      event: 'chat-message',
      channel: 'private-room-lobby',
      data: JSON.stringify({ _id: String(id), roomId: 'lobby', createdAt: time, senderName: 'QA', text: `Message ${id}` }),
    }))
    await expect(messages).toHaveCount(id)
    expect(sockets.size).toBe(1)
  }
  expect(subscribed).toBe(1)
  await page.goto('/')
  await expect.poll(() => sockets.size).toBe(0)
})
