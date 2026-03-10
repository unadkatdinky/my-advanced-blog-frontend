'use client'
// ─────────────────────────────────────────────
// hooks/useSearch.ts  —  debounced search state
// ─────────────────────────────────────────────

import { useState, useEffect } from 'react'

export function useDebounce<T>(value: T, delayMs = 300): T {
    const [debouncedValue, setDebouncedValue] = useState<T>(value)

    useEffect(() => {
        const timer = setTimeout(() => setDebouncedValue(value), delayMs)
        return () => clearTimeout(timer)
    }, [value, delayMs])

    return debouncedValue
}

export function useSearch(initialQuery = '') {
    const [query, setQuery] = useState(initialQuery)
    const debouncedQuery = useDebounce(query, 300)
    const [isFocused, setIsFocused] = useState(false)

    const clear = () => setQuery('')

    return {
        query,
        debouncedQuery,
        setQuery,
        clear,
        isFocused,
        setIsFocused,
        isEmpty: query.trim().length === 0,
    }
}