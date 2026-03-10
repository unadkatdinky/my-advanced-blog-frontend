'use client'
// ─────────────────────────────────────────────
// hooks/useAuth.ts
// Wraps AuthContext — only import from here, not context directly
// ─────────────────────────────────────────────

import { useContext } from 'react'
import { AuthContext } from '@/context/AuthContext'

export function useAuth() {
    const context = useContext(AuthContext)
    if (!context) {
        throw new Error('useAuth must be used within an AuthProvider')
    }
    return context
}