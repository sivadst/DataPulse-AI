interface DataPoint {
    timestamp: string
    value: number
    category: string
}

export function generateTimeSeries(days: number = 30): DataPoint[] {
    const data: DataPoint[] = []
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
            timestamp: date.toISOString(),
            value: Math.round(value),
            category: ['sales', 'users', 'revenue'][Math.floor(Math.random() * 3)],
        })
    }

    return data
}

export function generateAnomalies(count: number = 5): DataPoint[] {
    return Array.from({ length: count }, () => ({
        timestamp: new Date().toISOString(),
        value: Math.round(Math.random() * 100000),
        category: 'anomaly',
    }))
}

export function generateUsers(count: number = 100): Record<string, unknown>[] {
    const firstNames = ['Alex', 'Jordan', 'Taylor', 'Morgan', 'Casey', 'Riley', 'Quinn', 'Avery']
    const lastNames = ['Smith', 'Johnson', 'Williams', 'Brown', 'Jones', 'Garcia', 'Miller', 'Davis']

    return Array.from({ length: count }, (_, i) => ({
        id: `user-${i + 1}`,
        name: `${firstNames[Math.floor(Math.random() * firstNames.length)]} ${lastNames[Math.floor(Math.random() * lastNames.length)]}`,
        email: `user${i + 1}@example.com`,
        age: Math.floor(Math.random() * 40) + 20,
        city: ['New York', 'San Francisco', 'London', 'Tokyo', 'Berlin'][Math.floor(Math.random() * 5)],
        signupDate: new Date(Date.now() - Math.random() * 365 * 24 * 60 * 60 * 1000).toISOString(),
    }))
}