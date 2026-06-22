import { useState } from 'react'
import { Check } from 'lucide-react'
import { Card, CardContent, CardHeader } from '../atoms/Card'
import Button from '../atoms/Button'
import { PRICING_TIERS } from '../../lib/constants'

export default function PricingSection() {
    const [isYearly, setIsYearly] = useState(false)

    return (
        <section id="pricing" className="py-24 px-4 bg-slate-900/50">
            <div className="max-w-7xl mx-auto">
                <div className="text-center mb-16">
                    <h2 className="text-3xl sm:text-4xl font-bold text-slate-100 mb-4">
                        Simple, transparent <span className="gradient-text">pricing</span>
                    </h2>
                    <p className="text-slate-400 text-lg max-w-2xl mx-auto mb-8">
                        Start free, scale as you grow. No hidden fees, no surprises.
                    </p>

                    {/* Toggle */}
                    <div className="inline-flex items-center gap-3 p-1 rounded-lg bg-slate-800 border border-slate-700">
                        <button
                            className={`px-4 py-2 rounded-md text-sm font-medium transition-all ${!isYearly ? 'bg-primary-600 text-white' : 'text-slate-400 hover:text-slate-200'}`}
                            onClick={() => setIsYearly(false)}
                        >
                            Monthly
                        </button>
                        <button
                            className={`px-4 py-2 rounded-md text-sm font-medium transition-all ${isYearly ? 'bg-primary-600 text-white' : 'text-slate-400 hover:text-slate-200'}`}
                            onClick={() => setIsYearly(true)}
                        >
                            Yearly
                            <span className="ml-1 text-xs text-success">Save 20%</span>
                        </button>
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
                    {PRICING_TIERS.map((tier) => (
                        <Card
                            key={tier.name}
                            className={tier.popular ? 'border-primary-500/50 relative' : ''}
                            hover
                        >
                            {tier.popular && (
                                <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                                    <span className="px-3 py-1 bg-primary-600 text-white text-xs font-medium rounded-full">
                                        Most Popular
                                    </span>
                                </div>
                            )}
                            <CardHeader>
                                <h3 className="text-lg font-semibold text-slate-100">{tier.name}</h3>
                                <p className="text-slate-400 text-sm mt-1">{tier.description}</p>
                                <div className="mt-4">
                                    <span className="text-4xl font-bold text-slate-100">
                                        ${isYearly ? tier.priceYearly : tier.priceMonthly}
                                    </span>
                                    <span className="text-slate-500">/month</span>
                                </div>
                            </CardHeader>
                            <CardContent>
                                <ul className="space-y-3 mb-6">
                                    {tier.features.map((feature) => (
                                        <li key={feature} className="flex items-start gap-2 text-sm text-slate-300">
                                            <Check className="h-4 w-4 text-success flex-shrink-0 mt-0.5" />
                                            {feature}
                                        </li>
                                    ))}
                                </ul>
                                <Button
                                    variant={tier.popular ? 'primary' : 'secondary'}
                                    className="w-full"
                                >
                                    {tier.cta}
                                </Button>
                            </CardContent>
                        </Card>
                    ))}
                </div>
            </div>
        </section>
    )
}