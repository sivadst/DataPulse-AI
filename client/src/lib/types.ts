export type UserRole = 'admin' | 'editor' | 'viewer'

export interface User {
    id: string
    email: string
    name: string
    role: UserRole
    avatar?: string
    createdAt: string
}

export interface Workspace {
    id: string
    name: string
    slug: string
    ownerId: string
    plan: 'free' | 'pro' | 'enterprise'
    createdAt: string
}

export type ColumnType = 'string' | 'number' | 'date' | 'boolean' | 'category'

export interface Column {
    name: string
    type: ColumnType
}

export interface Dataset {
    id: string
    name: string
    description: string
    columns: Column[]
    rowCount: number
    sizeBytes: number
    workspaceId: string
    createdAt: string
    updatedAt: string
}

export interface Query {
    id: string
    name: string
    sql: string
    datasetId: string
    createdAt: string
    executedAt?: string
    result?: Record<string, unknown>[]
}

export interface Model {
    id: string
    name: string
    type: 'regression' | 'classification' | 'clustering'
    accuracy: number
    status: 'training' | 'ready' | 'failed'
    datasetId: string
    createdAt: string
}

export interface KPIData {
    label: string
    value: string | number
    change: number
    trend: 'up' | 'down' | 'neutral'
    icon: string
}

export interface ChartData {
    name: string
    value: number
    [key: string]: string | number
}

export interface LogEntry {
    id: string
    timestamp: string
    level: 'info' | 'warn' | 'error' | 'success'
    message: string
    source: string
}

export interface ApiResponse<T> {
    success: boolean
    data: T
    error: string | null
}

export interface PaginatedResponse<T> extends ApiResponse<T> {
    pagination: {
        page: number
        limit: number
        total: number
        totalPages: number
    }
}