type MessageHandler = (data: unknown) => void

class WebSocketService {
  private ws: WebSocket | null = null
  private listeners = new Map<string, MessageHandler[]>()
  private reconnectAttempts = 0
  private maxReconnectAttempts = 5
  private url: string = ''

  connect(url: string) {
    this.url = url
    this.ws = new WebSocket(url)

    this.ws.onopen = () => {
      this.reconnectAttempts = 0
    }

    this.ws.onmessage = (event) => {
      try {
        const message = JSON.parse(event.data)
        const handlers = this.listeners.get(message.type)
        handlers?.forEach((handler) => handler(message.payload))
      } catch {
        // ignore parse errors
      }
    }

    this.ws.onclose = () => {
      if (this.reconnectAttempts < this.maxReconnectAttempts) {
        this.reconnectAttempts++
        setTimeout(() => this.connect(this.url), 2000 * this.reconnectAttempts)
      }
    }

    this.ws.onerror = () => {
      this.ws?.close()
    }
  }

  on(type: string, handler: MessageHandler) {
    const existing = this.listeners.get(type) || []
    existing.push(handler)
    this.listeners.set(type, existing)
  }

  off(type: string, handler: MessageHandler) {
    const existing = this.listeners.get(type) || []
    this.listeners.set(
      type,
      existing.filter((h) => h !== handler),
    )
  }

  send(type: string, payload: unknown) {
    if (this.ws?.readyState === WebSocket.OPEN) {
      this.ws.send(JSON.stringify({ type, payload }))
    }
  }

  disconnect() {
    this.ws?.close()
    this.ws = null
    this.listeners.clear()
  }
}

export const wsService = new WebSocketService()
