import { Workflow, ShieldAlert, TrendingUp, Zap, BarChart3, Lock } from 'lucide-react'
import { Card, CardContent } from '../atoms/Card'

const features = [
    {
        icon: Workflow,
        title: 'AutoML Pipeline Builder',
        description: 'Build, train, and deploy machine learning models without writing a single line of code. Drag, drop, done.',
        color: 'text-primary-400',
        bg: 'bg-primary-500/10',
    },
    {
        icon: ShieldAlert,
        title: 'Real-time Anomaly Detection',
        description: 'Our AI continuously monitors your data streams and alerts you to outliers before they become problems.',
        color: 'text-danger',
        bg: 'bg-danger/10',
    },
    {
        icon: TrendingUp,
        title: 'Predictive Revenue Forecasting',
        description: 'Forecast revenue with 94% accuracy using our proprietary time-series models trained on your historical data.',
        color: 'text-success',
        bg: 'bg-success/10',
    },
    {
        icon: Zap,
        title: 'Sub-Second Query Engine',
        description: 'Execute complex SQL queries across billions of rows in under a second. No indexing required.',
        color: 'text-warning',
        bg: 'bg-warning/10',
    },
    {
        icon: BarChart3,
        title: '15+ Chart Types',
        description: 'From basic line charts to advanced Sankey diagrams and 3D surface plots. Every visualization you need.',
        color: 'text-info',
        bg: 'bg-info/10',
    },
    {
        icon: Lock,
        title: 'Enterprise Security',
        description: 'SOC 2 Type II certified with end-to-end encryption, SSO, and granular role-based access control.',
        color: 'text-primary-400',
        bg: 'bg-primary-500/10',
    },
]

export default function FeaturesGrid() {
    return (
        <section id="features" className="py-24 px-4">
            <div className="max-w-7xl mx-auto">
                <div className="text-center mb-16">
                    <h2 className="text-3xl sm:text-4xl font-bold text-slate-100 mb-4">
                        Everything you need to <span className="gradient-text">win with data</span>
                    </h2>
                    <p className="text-slate-400 text-lg max-w-2xl mx-auto">
                        From ingestion to insight, DataPulse AI provides the complete toolkit for modern data teams.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {features.map((feature) => {
                        const Icon = feature.icon
                        return (
                            <Card key={feature.title} hover className="group">
                                <CardContent>
                                    <div className={`w-12 h-12 rounded-xl ${feature.bg} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                                        <Icon className={`h-6 w-6 ${feature.color}`} />
                                    </div>
                                    <h3 className="text-lg font-semibold text-slate-100 mb-2">{feature.title}</h3>
                                    <p className="text-slate-400 text-sm leading-relaxed">{feature.description}</p>
                                </CardContent>
                            </Card>
                        )
                    })}
                </div>
            </div>
        </section>
    )
}