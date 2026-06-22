import { useState, useEffect, useCallback } from 'react'

export function useLocalStorage<T>(key: string, initialValue: T): [T, (value: T | ((prev: T) => T)) => void, () => void] {
    const getStoredValue = useCallback((): T => {
        try {
            const item = window.localStorage.getItem(key)
            return item ? (JSON.parse(item) as T) : initialValue
        } catch {
            return initialValue
        }
    }, [key, initialValue])

    const [storedValue, setStoredValue] = useState<T>(getStoredValue)

    useEffect(() => {
        setStoredValue(getStoredValue())
    }, [getStoredValue])

    const setValue = useCallback((value: T | ((prev: T) => T)) => {
        try {
            const valueToStore = value instanceof Function ? value(storedValue) : value
            setStoredValue(valueToStore)
            window.localStorage.setItem(key, JSON.stringify(valueToStore))
            window.dispatchEvent(new StorageEvent('storage', { key }))
        } catch (error) {
            console.error('Error saving to localStorage:', error)
        }
    }, [key, storedValue])

    const removeValue = useCallback(() => {
        try {
            window.localStorage.removeItem(key)
            setStoredValue(initialValue)
        } catch (error) {
            console.error('Error removing from localStorage:', error)
        }
    }, [key, initialValue])

    return [storedValue, setValue, removeValue]
}