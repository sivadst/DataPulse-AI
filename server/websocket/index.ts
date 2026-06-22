import type { Server } from 'http'
import { WebSocketServer, WebSocket } from 'ws'

interface ClientMessage {
    type: string
    payload: unknown
}

export function setupWebSocket(server: Server) {
    const wss = new WebSocketServer({ server, path: '/ws' })

    const clients = new Set<WebSocket>()

    wss.on('connection', (ws) => {
        clients.add(ws)
        console.log('🔌 New WebSocket connection')

        // Send welcome message
        ws.send(JSON.stringify({
            type: 'connected',
            payload: { message: 'Welcome to DataPulse AI realtime' },
        }))

        // Broadcast mock metrics every 2 seconds
        const interval = setInterval(() => {
            if (ws.readyState === WebSocket.OPEN) {
                ws.send(JSON.stringify({
                    type: 'metrics',
                    payload: {
                        timestamp: new Date().toISOString(),
                        activeUsers: Math.floor(Math.random() * 5000) + 1000,
                        queriesPerSecond: Math.floor(Math.random() * 100) + 50,
                        cpuUsage: Math.random() * 30 + 10,
                        memoryUsage: Math.random() * 40 + 20,
                    },
                }))
            }
        }, 2000)

        ws.on('message', (data) => {
            try {
                const message = JSON.parse(data.toString()) as ClientMessage
                console.log('📨 Received:', message.type)

                // Echo back with acknowledgment
                ws.send(JSON.stringify({
                    type: 'ack',
                    payload: { received: message.type },
                }))
            } catch {
                ws.send(JSON.stringify({
                    type: 'error',
                    payload: { message: 'Invalid message format' },
                }))
            }
        })

        ws.on('close', () => {
            clients.delete(ws)
            clearInterval(interval)
            console.log('🔌 WebSocket disconnected')
        })

        ws.on('error', (error) => {
            console.error('WebSocket error:', error)
        })
    })

    // Broadcast to all clients
    const broadcast = (message: ClientMessage) => {
        const data = JSON.stringify(message)
        clients.forEach((client) => {
            if (client.readyState === WebSocket.OPEN) {
                client.send(data)
            }
        })
    }

    // Simulate collaborative events
    setInterval(() => {
        broadcast({
            type: 'presence',
            payload: {
                usersOnline: clients.size,
                lastActivity: new Date().toISOString(),
            },
        })
    }, 5000)

    console.log('🔌 WebSocket server initialized')
}