import { Router } from 'express'

const router = Router()

const mockDatasets = [
    {
        id: 'ds-1',
        name: 'Sales Q1 2026',
        description: 'Quarterly sales data',
        rowCount: 15420,
        sizeBytes: 2457600,
        createdAt: '2026-01-15T10:00:00Z',
    },
    {
        id: 'ds-2',
        name: 'User Events',
        description: 'Real-time user interactions',
        rowCount: 892341,
        sizeBytes: 45634000,
        createdAt: '2026-02-01T08:30:00Z',
    },
    {
        id: 'ds-3',
        name: 'Customer Churn',
        description: 'Churn prediction dataset',
        rowCount: 7043,
        sizeBytes: 890000,
        createdAt: '2026-01-20T14:00:00Z',
    },
]

router.get('/', (_req, res) => {
    res.json({
        success: true,
        data: mockDatasets,
        error: null,
    })
})

router.get('/:id', (req, res) => {
    const dataset = mockDatasets.find(d => d.id === req.params.id)

    if (!dataset) {
        return res.status(404).json({
            success: false,
            data: null,
            error: 'Dataset not found',
        })
    }

    res.json({
        success: true,
        data: dataset,
        error: null,
    })
})

router.post('/', (req, res) => {
    const { name, description } = req.body

    const newDataset = {
        id: `ds-${Date.now()}`,
        name,
        description,
        rowCount: 0,
        sizeBytes: 0,
        createdAt: new Date().toISOString(),
    }

    res.json({
        success: true,
        data: newDataset,
        error: null,
    })
})

export default router