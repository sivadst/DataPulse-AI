import { ArrowRight, Play } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import ParticleCanvas from './ParticleCanvas'
import Button from '../atoms/Button'

export default function HeroSection() {
    const navigate = useNavigate()

    return (
        <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
            <ParticleCanvas />

            {/* Gradient overlay */}
            <div className="absolute inset-0 bg-gradient-to-b from-slate-950/50 via-slate-950/80 to-slate-950 z-10" />

            {/* Content */}
            <div className="relative z-20 text-center px-4 max-w-5xl mx-auto">
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary-500/10 border border-primary-500/20 text-primary-300 text-sm font-medium mb-8 animate-fade-in">
                    <span className="w-2 h-2 rounded-full bg-primary-500 animate-pulse" />
                    Now with real-time collaboration
                </div>

                <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold leading-tight mb-6">
                    <span className="gradient-text">Turn Raw Data</span>
                    <br />
                    <span className="text-slate-100">Into Revenue</span>
                </h1>

                <p className="text-lg sm:text-xl text-slate-400 max-w-2xl mx-auto mb-10 leading-relaxed">
                    DataPulse AI is the real-time data science platform that transforms how teams
                    analyze, visualize, and act on their data. No SQL required.
                </p>

                <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                    <Button size="lg" onClick={() => navigate('/login')} className="w-full sm:w-auto">
                        Start Free Trial
                        <ArrowRight className="ml-2 h-5 w-5" />
                    </Button>
                    <Button size="lg" variant="secondary" className="w-full sm:w-auto">
                        <Play className="mr-2 h-5 w-5" />
                        Watch Demo
                    </Button>
                </div>

                {/* Stats */}
                <div className="grid grid-cols-3 gap-8 mt-20 max-w-lg mx-auto">
                    {[
                        { value: '2.4M+', label: 'Rows Processed' },
                        { value: '99.97%', label: 'Uptime SLA' },
                        { value: '14ms', label: 'Avg Latency' },
                    ].map((stat) => (
                        <div key={stat.label} className="text-center">
                            <div className="text-2xl sm:text-3xl font-bold text-slate-100">{stat.value}</div>
                            <div className="text-sm text-slate-500 mt-1">{stat.label}</div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}