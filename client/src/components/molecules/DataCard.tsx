import { TrendingUp, TrendingDown, Minus } from 'lucide-react'
import { Card, CardContent } from '../atoms/Card'
import { cn } from '../../lib/utils'
import type { KPIData } from '../../lib/types'

interface DataCardProps {
    data: KPIData
}

export default function DataCard({ data }: DataCardProps) {
    const trendIcons = {
        up: TrendingUp,
        down: TrendingDown,
        neutral: Minus,
    }

    const trendColors = {
        up: 'text-success',
        down: 'text-danger',
        neutral: 'text-slate-400',
    }

    const TrendIcon = trendIcons[data.trend]

    return (
        <Card hover>
            <CardContent>
                <div className="flex items-start justify-between">
                    <div>
                        <p className="text-sm font-medium text-slate-400">{data.label}</p>
                        <p className="text-2xl font-bold text-slate-100 mt-1">{data.value}</p>
                    </div>
                    <div className={cn('flex items-center gap-1 text-sm font-medium', trendColors[data.trend])}>
                        <TrendIcon className="h-4 w-4" />
                        <span>{Math.abs(data.change)}%</span>
                    </div>
                </div>
            </CardContent>
        </Card>
    )
}