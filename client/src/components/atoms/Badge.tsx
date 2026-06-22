import { cn } from '../../lib/utils'

interface BadgeProps {
    children: React.ReactNode
    variant?: 'default' | 'success' | 'warning' | 'danger' | 'info'
    size?: 'sm' | 'md'
    className?: string
}

export default function Badge({ children, variant = 'default', size = 'md', className }: BadgeProps) {
    const variants = {
        default: 'bg-primary-500/20 text-primary-300 border-primary-500/30',
        success: 'bg-emerald-500/20 text-emerald-300 border-emerald-500/30',
        warning: 'bg-amber-500/20 text-amber-300 border-amber-500/30',
        danger: 'bg-danger/20 text-red-300 border-danger/30',
        info: 'bg-info/20 text-blue-300 border-info/30',
    }

    const sizes = {
        sm: 'px-2 py-0.5 text-xs',
        md: 'px-2.5 py-1 text-sm',
    }

    return (
        <span
            className={cn(
                'inline-flex items-center rounded-full border font-medium',
                variants[variant],
                sizes[size],
                className
            )}
        >
            {children}
        </span>
    )
}