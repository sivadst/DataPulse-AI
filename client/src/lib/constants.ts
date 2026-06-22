export const APP_NAME = 'DataPulse AI'
export const APP_TAGLINE = 'Turn Raw Data Into Revenue'

export const PRICING_TIERS = [
    {
        name: 'Starter',
        priceMonthly: 0,
        priceYearly: 0,
        description: 'Perfect for individuals and small projects',
        features: [
            '3 datasets',
            '1 user',
            'Basic charts (Line, Bar, Pie)',
            'Community support',
            '7-day data retention',
        ],
        cta: 'Get Started Free',
        popular: false,
    },
    {
        name: 'Pro',
        priceMonthly: 49,
        priceYearly: 39,
        description: 'For growing teams that need more power',
        features: [
            'Unlimited datasets',
            'Up to 10 users',
            'Advanced charts (15+ types)',
            'AI Assistant',
            'Real-time collaboration',
            'Priority support',
            '90-day data retention',
        ],
        cta: 'Start Pro Trial',
        popular: true,
    },
    {
        name: 'Enterprise',
        priceMonthly: 199,
        priceYearly: 159,
        description: 'For organizations with advanced needs',
        features: [
            'Unlimited everything',
            'SSO & SAML',
            'Custom ML models',
            'Dedicated support',
            'SLA guarantee',
            'On-premise option',
            'Unlimited retention',
        ],
        cta: 'Contact Sales',
        popular: false,
    },
]

export const FEATURES = [
    {
        title: 'AutoML Pipeline Builder',
        description: 'Build, train, and deploy machine learning models without writing a single line of code. Drag, drop, done.',
        icon: 'Workflow',
    },
    {
        title: 'Real-time Anomaly Detection',
        description: 'Our AI continuously monitors your data streams and alerts you to outliers before they become problems.',
        icon: 'ShieldAlert',
    },
    {
        title: 'Predictive Revenue Forecasting',
        description: 'Forecast revenue with 94% accuracy using our proprietary time-series models trained on your historical data.',
        icon: 'TrendingUp',
    },
]

export const NAV_LINKS = [
    { label: 'Features', href: '#features' },
    { label: 'Pricing', href: '#pricing' },
    { label: 'Docs', href: '#docs' },
]

export const DASHBOARD_NAV = [
    { label: 'Dashboard', href: '/dashboard', icon: 'LayoutDashboard' },
    { label: 'Datasets', href: '/dashboard/datasets', icon: 'Database' },
    { label: 'Queries', href: '/dashboard/queries', icon: 'FileCode' },
    { label: 'Notebooks', href: '/dashboard/notebooks', icon: 'BookOpen' },
    { label: 'Models', href: '/dashboard/models', icon: 'Brain' },
    { label: 'Deployments', href: '/dashboard/deployments', icon: 'Rocket' },
]

// Use type assertion to fix import.meta.env error
export const WS_URL = (import.meta as unknown as { env: Record<string, string> }).env?.VITE_WS_URL || 'ws://localhost:4000'
export const API_URL = (import.meta as unknown as { env: Record<string, string> }).env?.VITE_API_URL || 'http://localhost:4000'