import { generateId } from './utils'
import type { Dataset, Query, Model, LogEntry, ChartData, KPIData } from './types'

export const mockUser = {
    id: 'user-1',
    email: 'demo@datapulse.ai',
    name: 'Demo User',
    role: 'admin' as const,
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=demo',
    createdAt: new Date().toISOString(),
}

export const mockDatasets: Dataset[] = [
    {
        id: generateId(),
        name: 'Sales Q1 2026',
        description: 'Quarterly sales data for Q1 2026 across all regions',
        columns: [
            { name: 'date', type: 'date' },
            { name: 'region', type: 'category' },
            { name: 'product', type: 'string' },
            { name: 'revenue', type: 'number' },
            { name: 'units_sold', type: 'number' },
        ],
        rowCount: 15420,
        sizeBytes: 2457600,
        workspaceId: 'ws-1',
        createdAt: '2026-01-15T10:00:00Z',
        updatedAt: '2026-01-15T10:00:00Z',
    },
    {
        id: generateId(),
        name: 'User Events',
        description: 'Real-time user interaction events from web and mobile apps',
        columns: [
            { name: 'timestamp', type: 'date' },
            { name: 'event_type', type: 'category' },
            { name: 'user_id', type: 'string' },
            { name: 'page', type: 'string' },
            { name: 'duration_ms', type: 'number' },
        ],
        rowCount: 892341,
        sizeBytes: 45634000,
        workspaceId: 'ws-1',
        createdAt: '2026-02-01T08:30:00Z',
        updatedAt: '2026-02-01T08:30:00Z',
    },
    {
        id: generateId(),
        name: 'Customer Churn',
        description: 'Customer subscription and churn prediction dataset',
        columns: [
            { name: 'customer_id', type: 'string' },
            { name: 'tenure_months', type: 'number' },
            { name: 'monthly_charges', type: 'number' },
            { name: 'contract_type', type: 'category' },
            { name: 'churned', type: 'boolean' },
        ],
        rowCount: 7043,
        sizeBytes: 890000,
        workspaceId: 'ws-1',
        createdAt: '2026-01-20T14:00:00Z',
        updatedAt: '2026-01-20T14:00:00Z',
    },
]

export const mockQueries: Query[] = [
    {
        id: generateId(),
        name: 'Top Products by Revenue',
        sql: 'SELECT product, SUM(revenue) as total_revenue FROM sales GROUP BY product ORDER BY total_revenue DESC LIMIT 10',
        datasetId: mockDatasets[0].id,
        createdAt: '2026-01-16T09:00:00Z',
    },
    {
        id: generateId(),
        name: 'Daily Active Users',
        sql: 'SELECT DATE(timestamp) as date, COUNT(DISTINCT user_id) as dau FROM user_events GROUP BY date ORDER BY date DESC LIMIT 30',
        datasetId: mockDatasets[1].id,
        createdAt: '2026-02-02T11:00:00Z',
    },
]

export const mockModels: Model[] = [
    {
        id: generateId(),
        name: 'Churn Predictor v1',
        type: 'classification',
        accuracy: 0.94,
        status: 'ready',
        datasetId: mockDatasets[2].id,
        createdAt: '2026-01-25T16:00:00Z',
    },
    {
        id: generateId(),
        name: 'Revenue Forecaster',
        type: 'regression',
        accuracy: 0.89,
        status: 'ready',
        datasetId: mockDatasets[0].id,
        createdAt: '2026-02-05T10:30:00Z',
    },
]

export function generateTimeSeriesData(days: number = 30): ChartData[] {
    const data: ChartData[] = []
    const now = new Date()
    let baseValue = 50000

    for (let i = days; i >= 0; i--) {
        const date = new Date(now)
        date.setDate(date.getDate() - i)

        const trend = (days - i) * 800
        const seasonality = Math.sin((i / 7) * Math.PI * 2) * 5000
        const noise = (Math.random() - 0.5) * 3000
        const value = Math.max(0, baseValue + trend + seasonality + noise)

        data.push({
            name: date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
            value: Math.round(value),
            revenue: Math.round(value * 1.2),
            users: Math.round(value / 100),
        })
    }

    return data
}

export function generateCategoryData(): ChartData[] {
    return [
        { name: 'Product A', value: 45000, growth: 12 },
        { name: 'Product B', value: 32000, growth: -5 },
        { name: 'Product C', value: 28000, growth: 8 },
        { name: 'Product D', value: 21000, growth: 15 },
        { name: 'Product E', value: 19000, growth: -2 },
    ]
}

export function generatePieData(): ChartData[] {
    return [
        { name: 'Direct', value: 35 },
        { name: 'Organic Search', value: 28 },
        { name: 'Paid Ads', value: 18 },
        { name: 'Social', value: 12 },
        { name: 'Referral', value: 7 },
    ]
}

export const mockKPIs: KPIData[] = [
    { label: 'Total Revenue', value: '$2.4M', change: 12.5, trend: 'up', icon: 'DollarSign' },
    { label: 'Active Users', value: '48.2K', change: 8.3, trend: 'up', icon: 'Users' },
    { label: 'Conversion Rate', value: '3.24%', change: -1.2, trend: 'down', icon: 'Target' },
    { label: 'Avg. Session', value: '4m 32s', change: 5.7, trend: 'up', icon: 'Clock' },
]

export function generateLogs(count: number = 20): LogEntry[] {
    const levels: LogEntry['level'][] = ['info', 'warn', 'error', 'success']
    const sources = ['api', 'ml-worker', 'websocket', 'auth', 'query-engine']
    const messages = [
        'Query executed successfully',
        'Model training completed',
        'New dataset uploaded',
        'User authenticated',
        'Anomaly detected in stream',
        'Cache invalidated',
        'WebSocket connection established',
        'Background job started',
        'Export completed',
        'Rate limit warning',
    ]

    const logs: LogEntry[] = []
    const now = new Date()

    for (let i = 0; i < count; i++) {
        logs.push({
            id: generateId(),
            timestamp: new Date(now.getTime() - i * 60000).toISOString(),
            level: levels[Math.floor(Math.random() * levels.length)],
            message: messages[Math.floor(Math.random() * messages.length)],
            source: sources[Math.floor(Math.random() * sources.length)],
        })
    }

    return logs
}