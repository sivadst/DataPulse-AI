import express from 'express'
import cors from 'cors'
import { createServer } from 'http'
import authRoutes from './routes/auth'
import datasetRoutes from './routes/datasets'
import queryRoutes from './routes/queries'
import { setupWebSocket } from './websocket'

const app = express()
const server = createServer(app)

app.use(cors())
app.use(express.json())

// Routes
app.use('/api/auth', authRoutes)
app.use('/api/datasets', datasetRoutes)
app.use('/api/queries', queryRoutes)

// Health check
app.get('/health', (_req, res) => {
    res.json({ status: 'ok', timestamp: new Date().toISOString() })
})

// Setup WebSocket
setupWebSocket(server)

const PORT = process.env.PORT || 4000

server.listen(PORT, () => {
    console.log(`🚀 Server running on port ${PORT}`)
    console.log(`📊 API: http://localhost:${PORT}/api`)
    console.log(`🔌 WebSocket: ws://localhost:${PORT}`)
})