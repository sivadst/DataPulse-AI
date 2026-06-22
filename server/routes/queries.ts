import { Router } from 'express'

const router = Router()

const queryHistory = [
    {
        id: 'q-1',
        name: 'Top Products by Revenue',
        sql: 'SELECT product, SUM(revenue) as total FROM sales GROUP BY product ORDER BY total DESC LIMIT 10',
        executedAt: '2026-01-16T09:00:00Z',
        rowsReturned: 10,
        executionTime: 45,
    },
    {
        id: 'q-2',
        name: 'Daily Active Users',
        sql: 'SELECT DATE(timestamp) as date, COUNT(DISTINCT user_id) as dau FROM events GROUP BY date',
        executedAt: '2026-02-02T11:00:00Z',
        rowsReturned: 30,
        executionTime: 120,
    },
]

router.post('/execute', (req, res) => {
    const { sql } = req.body

    // Simulate query execution
    const mockResult = Array.from({ length: 10 }, (_, i) => ({
        id: i + 1,
        value: Math.round(Math.random() * 10000),
        label: `Item ${i + 1}`,
    }))

    res.json({
        success: true,
        data: {
            sql,
            result: mockResult,
            rowsReturned: mockResult.length,
            executionTime: Math.round(Math.random() * 200 + 50),
        },
        error: null,
    })
})

router.get('/history', (_req, res) => {
    res.json({
        success: true,
        data: queryHistory,
        error: null,
    })
})

export default router