import { useState, useEffect, useRef, useCallback } from 'react'
import { WS_URL } from '../lib/constants'

interface WebSocketMessage {
    type: string
    payload: unknown
}

export function useWebSocket() {
    const [isConnected, setIsConnected] = useState(false)
    const [lastMessage, setLastMessage] = useState<WebSocketMessage | null>(null)
    const wsRef = useRef<WebSocket | null>(null)

    useEffect(() => {
        const ws = new WebSocket(WS_URL)

        ws.onopen = () => {
            setIsConnected(true)
        }

        ws.onmessage = (event) => {
            try {
                const data = JSON.parse(event.data) as WebSocketMessage
                setLastMessage(data)
            } catch {
                console.error('Failed to parse WebSocket message')
            }
        }

        ws.onclose = () => {
            setIsConnected(false)
        }

        ws.onerror = () => {
            setIsConnected(false)
        }

        wsRef.current = ws

        return () => {
            ws.close()
        }
    }, [])

    const sendMessage = useCallback((message: WebSocketMessage) => {
        if (wsRef.current?.readyState === WebSocket.OPEN) {
            wsRef.current.send(JSON.stringify(message))
        }
    }, [])

    return {
        isConnected,
        lastMessage,
        sendMessage,
    }
}