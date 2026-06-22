import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Zap, Mail, Lock, ArrowRight } from 'lucide-react'
import { useAuth } from '../hooks/useAuth'
import Button from '../components/atoms/Button'
import Input from '../components/atoms/Input'

export default function LoginPage() {
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [isLoading, setIsLoading] = useState(false)
    const { login } = useAuth()
    const navigate = useNavigate()

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        setIsLoading(true)
        try {
            await login(email, password)
            navigate('/dashboard')
        } catch {
            // Error handled in hook
        } finally {
            setIsLoading(false)
        }
    }

    const handleDemo = async () => {
        setEmail('demo@datapulse.ai')
        setPassword('password')
        setIsLoading(true)
        try {
            await login('demo@datapulse.ai', 'password')
            navigate('/dashboard')
        } catch {
            // Error handled in hook
        } finally {
            setIsLoading(false)
        }
    }

    return (
        <div className="min-h-screen flex items-center justify-center bg-slate-950 relative overflow-hidden">
            {/* Background gradient */}
            <div className="absolute inset-0 bg-gradient-to-br from-primary-950/50 via-slate-950 to-slate-950" />

            {/* Floating orbs */}
            <div className="absolute top-20 left-20 w-72 h-72 bg-primary-600/20 rounded-full blur-3xl animate-float" />
            <div className="absolute bottom-20 right-20 w-96 h-96 bg-primary-500/10 rounded-full blur-3xl animate-float" style={{ animationDelay: '2s' }} />

            <div className="relative z-10 w-full max-w-md px-4">
                {/* Logo */}
                <div className="flex items-center justify-center gap-2 mb-8">
                    <Zap className="h-8 w-8 text-primary-500" />
                    <span className="text-2xl font-bold gradient-text">DataPulse AI</span>
                </div>

                <div className="bg-slate-900/80 backdrop-blur-xl border border-slate-800 rounded-2xl p-8 shadow-2xl">
                    <h1 className="text-2xl font-bold text-slate-100 text-center mb-2">Welcome back</h1>
                    <p className="text-slate-400 text-center mb-6">Sign in to your workspace</p>

                    <form onSubmit={handleSubmit} className="space-y-4">
                        <Input
                            label="Email"
                            type="email"
                            placeholder="you@company.com"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            iconLeft={<Mail className="h-4 w-4" />}
                            required
                        />
                        <Input
                            label="Password"
                            type="password"
                            placeholder="••••••••"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            iconLeft={<Lock className="h-4 w-4" />}
                            required
                        />

                        <Button
                            type="submit"
                            className="w-full"
                            isLoading={isLoading}
                        >
                            Sign In
                            <ArrowRight className="ml-2 h-4 w-4" />
                        </Button>
                    </form>

                    <div className="relative my-6">
                        <div className="absolute inset-0 flex items-center">
                            <div className="w-full border-t border-slate-800" />
                        </div>
                        <div className="relative flex justify-center text-sm">
                            <span className="px-2 bg-slate-900 text-slate-500">or</span>
                        </div>
                    </div>

                    <Button
                        variant="secondary"
                        className="w-full"
                        onClick={handleDemo}
                        isLoading={isLoading}
                    >
                        Try Demo Mode
                    </Button>

                    <p className="text-center text-sm text-slate-500 mt-6">
                        Don't have an account?{' '}
                        <a href="mailto:sales@datapulse.ai" className="text-primary-400 hover:text-primary-300">
                            Contact Sales
                        </a>
                    </p>
                </div>
            </div>
        </div>
    )
}