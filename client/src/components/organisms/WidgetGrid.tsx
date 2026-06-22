import ChartWidget from '../molecules/ChartWidget'
import KPIGrid from '../molecules/KPIGrid'
import TerminalLog from '../molecules/TerminalLog'
import { Card, CardHeader, CardTitle, CardContent } from '../atoms/Card'
import { generateTimeSeriesData } from '../../lib/mockData'
import {
    LineChart,
    Line,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer,
} from 'recharts'

function MiniChart() {
    const data = generateTimeSeriesData(7)
    return (
        <ResponsiveContainer width="100%" height={200}>
            <LineChart data={data}>
                <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                <XAxis dataKey="name" stroke="#64748b" fontSize={10} />
                <YAxis stroke="#64748b" fontSize={10} />
                <Tooltip contentStyle={{ backgroundColor: '#0f172a', border: '1px solid #1e293b' }} />
                <Line type="monotone" dataKey="users" stroke="#34d399" strokeWidth={2} dot={false} />
            </LineChart>
        </ResponsiveContainer>
    )
}

function HeatmapCalendar() {
    const days = Array.from({ length: 35 }, (_, i) => ({
        day: i + 1,
        intensity: Math.random(),
    }))

    return (
        <div className="grid grid-cols-7 gap-1">
            {days.map((d) => (
                <div
                    key={d.day}
                    className="aspect-square rounded-sm"
                    style={{
                        backgroundColor: `rgba(99, 102, 241, ${d.intensity * 0.8 + 0.1})`,
                    }}
                />
            ))}
        </div>
    )
}

export default function WidgetGrid() {
    return (
        <div className="space-y-6">
            <KPIGrid />

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="lg:col-span-2">
                    <ChartWidget />
                </div>
                <Card>
                    <CardHeader>
                        <CardTitle>Active Users</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <MiniChart />
                    </CardContent>
                </Card>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <TerminalLog />
                <Card>
                    <CardHeader>
                        <CardTitle>Contribution Heatmap</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <HeatmapCalendar />
                    </CardContent>
                </Card>
            </div>
        </div>
    )
}