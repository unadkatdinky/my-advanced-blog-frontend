'use client'
// ─────────────────────────────────────────────
// context/ThemeContext.tsx
// Dark/light mode — persisted in localStorage,
// applied via 'dark' class on <html>
// ─────────────────────────────────────────────

import { createContext, useState, useEffect, useCallback, useContext, type ReactNode } from 'react'
import type { ThemeMode } from '@/types'

interface ThemeContextValue {
    theme: ThemeMode
    toggleTheme: () => void
    isDark: boolean
}

export const ThemeContext = createContext<ThemeContextValue | null>(null)

const STORAGE_KEY = 'blog_theme'

export function ThemeProvider({ children }: { children: ReactNode }) {
    const [theme, setTheme] = useState<ThemeMode>('dark')

    useEffect(() => {
        const stored = localStorage.getItem(STORAGE_KEY) as ThemeMode | null
        const preferred = window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
        const resolved = stored ?? preferred
        setTheme(resolved)
        applyTheme(resolved)
    }, [])

    const applyTheme = (t: ThemeMode) => {
        document.documentElement.classList.toggle('dark', t === 'dark')
    }

    const toggleTheme = useCallback(() => {
        setTheme((prev) => {
            const next = prev === 'dark' ? 'light' : 'dark'
            localStorage.setItem(STORAGE_KEY, next)
            applyTheme(next)
            return next
        })
    }, [])

    return (
        <ThemeContext.Provider value= {{ theme, toggleTheme, isDark: theme === 'dark' }
}>
    { children }
    </ThemeContext.Provider>
  )
}

export function useTheme(): ThemeContextValue {
    const context = useContext(ThemeContext)
    if (!context) throw new Error('useTheme must be used within ThemeProvider')
    return context
}