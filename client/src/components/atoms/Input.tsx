import { type InputHTMLAttributes, forwardRef } from 'react'
import { cn } from '../../lib/utils'

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
    label?: string
    error?: string
    iconLeft?: React.ReactNode
    iconRight?: React.ReactNode
}

const Input = forwardRef<HTMLInputElement, InputProps>(
    ({ className, label, error, iconLeft, iconRight, ...props }, ref) => {
        return (
            <div className="w-full">
                {label && (
                    <label className="block text-sm font-medium text-slate-300 mb-1.5">
                        {label}
                    </label>
                )}
                <div className="relative">
                    {iconLeft && (
                        <div className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500">
                            {iconLeft}
                        </div>
                    )}
                    <input
                        ref={ref}
                        className={cn(
                            'w-full px-4 py-3 bg-slate-900 border rounded-lg text-slate-100 placeholder-slate-500',
                            'focus:outline-none focus:border-primary-500 focus:ring-2 focus:ring-primary-500/20',
                            'transition-all duration-200',
                            iconLeft && 'pl-10',
                            iconRight && 'pr-10',
                            error ? 'border-danger focus:border-danger focus:ring-danger/20' : 'border-slate-700',
                            className
                        )}
                        {...props}
                    />
                    {iconRight && (
                        <div className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500">
                            {iconRight}
                        </div>
                    )}
                </div>
                {error && (
                    <p className="mt-1 text-sm text-danger">{error}</p>
                )}
            </div>
        )
    }
)

Input.displayName = 'Input'

export default Input