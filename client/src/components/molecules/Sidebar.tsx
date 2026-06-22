import { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import {
    LayoutDashboard,
    Database,
    FileCode,
    BookOpen,
    Brain,
    Rocket,
    Settings,
    Users,
    CreditCard,
    ChevronLeft,
    ChevronRight,
} from 'lucide-react'
import { cn } from '../../lib/utils'

const navItems = [
    { label: 'Dashboard', href: '/dashboard', icon: LayoutDashboard },
    { label: 'Datasets', href: '/dashboard/datasets', icon: Database },
    { label: 'Queries', href: '/dashboard/queries', icon: FileCode },
    { label: 'Notebooks', href: '/dashboard/notebooks', icon: BookOpen },
    { label: 'Models', href: '/dashboard/models', icon: Brain },
    { label: 'Deployments', href: '/dashboard/deployments', icon: Rocket },
]

const bottomItems = [
    { label: 'Settings', href: '/dashboard/settings', icon: Settings },
    { label: 'Team', href: '/dashboard/team', icon: Users },
    { label: 'Billing', href: '/dashboard/billing', icon: CreditCard },
]

interface SidebarProps {
    onCollapse?: (collapsed: boolean) => void
}

export default function Sidebar({ onCollapse }: SidebarProps) {
    const [collapsed, setCollapsed] = useState(false)
    const location = useLocation()

    const toggleCollapse = () => {
        const newState = !collapsed
        setCollapsed(newState)
        onCollapse?.(newState)
    }

    return (
        <aside
            className={cn(
                'fixed left-0 top-0 h-full bg-slate-900 border-r border-slate-800 flex flex-col transition-all duration-300 z-40',
                collapsed ? 'w-16' : 'w-64'
            )}
        >
            {/* Logo */}
            <div className="flex items-center h-16 px-4 border-b border-slate-800">
                <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-lg bg-primary-600 flex items-center justify-center flex-shrink-0">
                        <span className="text-white font-bold text-sm">DP</span>
                    </div>
                    {!collapsed && (
                        <span className="font-bold text-slate-100 truncate">DataPulse</span>
                    )}
                </div>
            </div>

            {/* Main Nav */}
            <nav className="flex-1 py-4 px-2 space-y-1 overflow-y-auto">
                {navItems.map((item) => {
                    const Icon = item.icon
                    const isActive = location.pathname === item.href

                    return (
                        <Link
                            key={item.label}
                            to={item.href}
                            className={cn(
                                'flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all duration-200',
                                isActive
                                    ? 'bg-primary-600/20 text-primary-300'
                                    : 'text-slate-400 hover:bg-slate-800 hover:text-slate-200'
                            )}
                            title={collapsed ? item.label : undefined}
                        >
                            <Icon className={cn('h-5 w-5 flex-shrink-0', isActive && 'text-primary-400')} />
                            {!collapsed && <span>{item.label}</span>}
                        </Link>
                    )
                })}
            </nav>

            {/* Bottom Nav */}
            <div className="py-4 px-2 space-y-1 border-t border-slate-800">
                {bottomItems.map((item) => {
                    const Icon = item.icon
                    const isActive = location.pathname === item.href

                    return (
                        <Link
                            key={item.label}
                            to={item.href}
                            className={cn(
                                'flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all duration-200',
                                isActive
                                    ? 'bg-primary-600/20 text-primary-300'
                                    : 'text-slate-400 hover:bg-slate-800 hover:text-slate-200'
                            )}
                            title={collapsed ? item.label : undefined}
                        >
                            <Icon className={cn('h-5 w-5 flex-shrink-0', isActive && 'text-primary-400')} />
                            {!collapsed && <span>{item.label}</span>}
                        </Link>
                    )
                })}

                {/* Collapse Toggle */}
                <button
                    onClick={toggleCollapse}
                    className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium text-slate-400 hover:bg-slate-800 hover:text-slate-200 transition-all w-full mt-2"
                >
                    {collapsed ? (
                        <ChevronRight className="h-5 w-5" />
                    ) : (
                        <>
                            <ChevronLeft className="h-5 w-5" />
                            <span>Collapse</span>
                        </>
                    )}
                </button>
            </div>
        </aside>
    )
}