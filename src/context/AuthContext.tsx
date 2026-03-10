'use client'
// ─────────────────────────────────────────────
// context/AuthContext.tsx
// Mock auth — simulates logged-in state via localStorage.
// When Go API is ready, replace login/logout with real API calls.
// ─────────────────────────────────────────────

import { createContext, useState, useEffect, useCallback, type ReactNode } from 'react'
import type { User, AuthState, LoginFormValues, SignupFormValues } from '@/types'
import { MOCK_USERS, MOCK_CURRENT_USER } from '@/data/users'

interface AuthContextValue extends AuthState {
    login: (values: LoginFormValues) => Promise<{ success: boolean; error?: string }>
    signup: (values: SignupFormValues) => Promise<{ success: boolean; error?: string }>
    logout: () => void
}

export const AuthContext = createContext<AuthContextValue | null>(null)

const STORAGE_KEY = 'blog_auth_user'

export function AuthProvider({ children }: { children: ReactNode }) {
    const [user, setUser] = useState<User | null>(null)
    const [isLoading, setIsLoading] = useState(true)

    // Rehydrate from localStorage on mount
    useEffect(() => {
        try {
            const stored = localStorage.getItem(STORAGE_KEY)
            if (stored) {
                setUser(JSON.parse(stored))
            }
        } catch {
            localStorage.removeItem(STORAGE_KEY)
        } finally {
            setIsLoading(false)
        }
    }, [])

    const login = useCallback(async (values: LoginFormValues) => {
        // Simulate API call delay
        await new Promise((r) => setTimeout(r, 800))

        // Mock validation: any email matching a user + password "password123"
        const found = MOCK_USERS.find(
            (u) => u.email.toLowerCase() === values.email.toLowerCase()
        )

        if (!found || values.password !== 'password123') {
            return { success: false, error: 'Invalid email or password.' }
        }

        setUser(found)
        localStorage.setItem(STORAGE_KEY, JSON.stringify(found))
        return { success: true }
    }, [])

    const signup = useCallback(async (values: SignupFormValues) => {
        await new Promise((r) => setTimeout(r, 1000))

        // Mock: create a new user that looks like the current mock user
        const newUser: User = {
            ...MOCK_CURRENT_USER,
            id: `user-${Date.now()}`,
            name: values.name,
            username: values.username,
            email: values.email,
            avatar: `https://api.dicebear.com/9.x/notionists/svg?seed=${values.username}&backgroundColor=6c8cff`,
            role: 'reader',
            joinedAt: new Date().toISOString(),
            postsCount: 0,
            followersCount: 0,
            followingCount: 0,
            bio: '',
            social: {},
        }

        setUser(newUser)
        localStorage.setItem(STORAGE_KEY, JSON.stringify(newUser))
        return { success: true }
    }, [])

    const logout = useCallback(() => {
        setUser(null)
        localStorage.removeItem(STORAGE_KEY)
    }, [])

    return (
        <AuthContext.Provider value= {{ user, isLoggedIn: !!user, isLoading, login, signup, logout }
}>
    { children }
    </AuthContext.Provider>
  )
}