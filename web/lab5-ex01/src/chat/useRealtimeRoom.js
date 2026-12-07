import { useEffect, useEffectEvent } from 'react'

export function subscribeRoom(client, roomId, onMessage, onStatus) {
  const name = `private-room-${roomId}`
  const channel = client.subscribe(name)
  const ready = () => onStatus('ready')
  const failed = () => onStatus('error')
  const connecting = () => onStatus('connecting')
  channel.bind('chat-message', onMessage)
  channel.bind('pusher:subscription_succeeded', ready)
  channel.bind('pusher:subscription_error', failed)
  client.connection.bind('state_change', connecting)
  client.connection.bind('error', failed)

  return () => {
    channel.unbind('chat-message', onMessage)
    channel.unbind('pusher:subscription_succeeded', ready)
    channel.unbind('pusher:subscription_error', failed)
    client.connection.unbind('state_change', connecting)
    client.connection.unbind('error', failed)
    client.unsubscribe(name)
    client.disconnect()
  }
}

export function useRealtimeRoom(roomId, connect, onMessage, onStatus) {
  const receive = useEffectEvent(onMessage)
  const report = useEffectEvent(onStatus)

  useEffect(() => {
    if (!roomId) return
    const controller = new AbortController()
    const cleanup = subscribeRoom(connect(controller.signal), roomId, receive, report)
    return () => {
      controller.abort()
      cleanup()
    }
  }, [roomId, connect])
}
