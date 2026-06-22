import { useState } from 'react'
import { Outlet } from 'react-router-dom'
import Sidebar from '../molecules/Sidebar'
import { useTheme } from '../../hooks/useTheme'
import { Sun, Moon, Bell, Search } from 'lucide-react'
import { mockUser } from '../../lib/mockData'

interface DashboardLayoutProps {
    children?: React.ReactNode
}

export default function DashboardLayout({ children }: DashboardLayoutProps) {
    const [sidebarCollapsed, setSidebarCollapsed] = useState(false)
    const [theme, toggleTheme] = useTheme()

    return (
        <div className="min-h-screen bg-slate-950">
            <Sidebar onCollapse={setSidebarCollapsed} />

            {/* Main content area */}
            <div className={`transition-all duration-300 ${sidebarCollapsed ? 'ml-16' : 'ml-64'}`}>
                {/* Top nav */}
                <header className="h-16 border-b border-slate-800 bg-slate-900/80 backdrop-blur-xl flex items-center justify-between px-6 sticky top-0 z-30">
                    {/* Search */}
                    <div className="flex items-center gap-3 flex-1 max-w-md">
                        <Search className="h-4 w-4 text-slate-500" />
                        <input
                            type="text"
                            placeholder="Search datasets, queries, or press Cmd+K"
                            className="bg-transparent text-sm text-slate-300 placeholder-slate-500 focus:outline-none w-full"
                        />
                    </div>

                    {/* Right side */}
                    <div className="flex items-center gap-4">
                        <button
                            onClick={toggleTheme}
                            className="p-2 rounded-lg text-slate-400 hover:bg-slate-800 hover:text-slate-200 transition-colors"
                        >
                            {theme === 'dark' ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
                        </button>

                        <button className="p-2 rounded-lg text-slate-400 hover:bg-slate-800 hover:text-slate-200 transition-colors relative">
                            <Bell className="h-5 w-5" />
                            <span className="absolute top-1 right-1 w-2 h-2 bg-danger rounded-full" />
                        </button>

                        <div className="flex items-center gap-3 pl-4 border-l border-slate-800">
                            <img
                                src={mockUser.avatar}
                                alt={mockUser.name}
                                className="w-8 h-8 rounded-full bg-slate-800"
                            />
                            <div className="hidden sm:block">
                                <p className="text-sm font-medium text-slate-200">{mockUser.name}</p>
                                <p className="text-xs text-slate-500">{mockUser.email}</p>
                            </div>
                        </div>
                    </div>
                </header>

                {/* Page content */}
                <main className="p-6">
                    {children || <Outlet />}
                </main>
            </div>
        </div>
    )
}