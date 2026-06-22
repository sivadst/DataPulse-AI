import { useState, useEffect, useCallback } from 'react'
import { useLocalStorage } from './useLocalStorage'
import { mockUser } from '../lib/mockData'
import type { User } from '../lib/types'

interface AuthState {
    user: User | null
    isAuthenticated: boolean
    isLoading: boolean
}

export function useAuth() {
    const [token, setToken, removeToken] = useLocalStorage<string | null>('datapulse_auth_token', null)
    const [state, setState] = useState<AuthState>({
        user: null,
        isAuthenticated: false,
        isLoading: true,
    })

    useEffect(() => {
        if (token) {
            setState({
                user: mockUser,
                isAuthenticated: true,
                isLoading: false,
            })
        } else {
            setState({
                user: null,
                isAuthenticated: false,
                isLoading: false,
            })
        }
    }, [token])

    const login = useCallback(async (email: string, _password: string): Promise<void> => {
        await new Promise(resolve => setTimeout(resolve, 800))
        const mockToken = btoa(JSON.stringify({ email, exp: Date.now() + 7 * 24 * 60 * 60 * 1000 }))
        setToken(mockToken)
    }, [setToken])

    const logout = useCallback(() => {
        removeToken()
        window.location.href = '/login'
    }, [removeToken])

    return {
        ...state,
        login,
        logout,
    }
}