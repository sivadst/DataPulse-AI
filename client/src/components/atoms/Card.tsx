import { cn } from '../../lib/utils'

interface CardProps {
    children: React.ReactNode
    className?: string
    hover?: boolean
    glow?: boolean
}

export function Card({ children, className, hover = false, glow = false }: CardProps) {
    return (
        <div
            className={cn(
                'bg-slate-900 border border-slate-800 rounded-xl overflow-hidden',
                hover && 'card-hover',
                glow && 'glow-primary',
                className
            )}
        >
            {children}
        </div>
    )
}

interface CardHeaderProps {
    children: React.ReactNode
    className?: string
}

export function CardHeader({ children, className }: CardHeaderProps) {
    return (
        <div className={cn('px-6 py-4 border-b border-slate-800', className)}>
            {children}
        </div>
    )
}

interface CardTitleProps {
    children: React.ReactNode
    className?: string
}

export function CardTitle({ children, className }: CardTitleProps) {
    return (
        <h3 className={cn('text-lg font-semibold text-slate-100', className)}>
            {children}
        </h3>
    )
}

interface CardDescriptionProps {
    children: React.ReactNode
    className?: string
}

export function CardDescription({ children, className }: CardDescriptionProps) {
    return (
        <p className={cn('text-sm text-slate-400 mt-1', className)}>
            {children}
        </p>
    )
}

interface CardContentProps {
    children: React.ReactNode
    className?: string
}

export function CardContent({ children, className }: CardContentProps) {
    return (
        <div className={cn('px-6 py-4', className)}>
            {children}
        </div>
    )
}

interface CardFooterProps {
    children: React.ReactNode
    className?: string
}

export function CardFooter({ children, className }: CardFooterProps) {
    return (
        <div className={cn('px-6 py-4 border-t border-slate-800 bg-slate-900/50', className)}>
            {children}
        </div>
    )
}