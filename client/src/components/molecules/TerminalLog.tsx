import { useState, useEffect, useRef } from 'react'
import { Card, CardHeader, CardTitle, CardContent } from '../atoms/Card'
import { generateLogs } from '../../lib/mockData'
import type { LogEntry } from '../../lib/types'
import { cn } from '../../lib/utils'

const levelColors = {
    info: 'text-info',
    warn: 'text-warning',
    error: 'text-danger',
    success: 'text-success',
}

const levelBgColors = {
    info: 'bg-info/10',
    warn: 'bg-warning/10',
    error: 'bg-danger/10',
    success: 'bg-success/10',
}

export default function TerminalLog() {
    const [logs, setLogs] = useState<LogEntry[]>(generateLogs(15))
    const scrollRef = useRef<HTMLDivElement>(null)

    useEffect(() => {
        const interval = setInterval(() => {
            setLogs((prev) => {
                const newLog = generateLogs(1)[0]
                return [newLog, ...prev].slice(0, 50)
            })
        }, 3000)
        return () => clearInterval(interval)
    }, [])

    useEffect(() => {
        if (scrollRef.current) {
            scrollRef.current.scrollTop = 0
        }
    }, [logs])

    return (
        <Card className="h-[400px] flex flex-col">
            <CardHeader>
                <CardTitle>System Logs</CardTitle>
            </CardHeader>
            <CardContent className="flex-1 overflow-hidden p-0">
                <div
                    ref={scrollRef}
                    className="h-full overflow-y-auto px-6 py-4 font-mono text-sm space-y-2"
                >
                    {logs.map((log) => (
                        <div key={log.id} className="flex items-start gap-3">
                            <span className="text-slate-500 text-xs whitespace-nowrap">
                                {new Date(log.timestamp).toLocaleTimeString()}
                            </span>
                            <span
                                className={cn(
                                    'px-1.5 py-0.5 rounded text-xs font-medium uppercase',
                                    levelBgColors[log.level],
                                    levelColors[log.level]
                                )}
                            >
                                {log.level}
                            </span>
                            <span className="text-slate-300">{log.message}</span>
                            <span className="text-slate-600 text-xs ml-auto">[{log.source}]</span>
                        </div>
                    ))}
                </div>
            </CardContent>
        </Card>
    )
}