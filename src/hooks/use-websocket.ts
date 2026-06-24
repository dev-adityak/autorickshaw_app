import { useEffect } from 'react'
import { wsService } from '@/services/websocket'

export function useWebSocket(url: string) {
  useEffect(() => {
    wsService.connect(url)
    return () => {
      wsService.disconnect()
    }
  }, [url])

  return wsService
}
