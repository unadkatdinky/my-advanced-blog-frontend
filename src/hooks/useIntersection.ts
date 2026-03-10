'use client'
// ─────────────────────────────────────────────
// hooks/useIntersection.ts
// Tracks which section heading is currently in view
// Used by the Table of Contents component
// ─────────────────────────────────────────────

import { useState, useEffect, useRef } from 'react'

export function useActiveHeading(headingIds: string[]): string {
    const [activeId, setActiveId] = useState<string>('')
    const observerRef = useRef<IntersectionObserver | null>(null)

    useEffect(() => {
        observerRef.current?.disconnect()

        observerRef.current = new IntersectionObserver(
            (entries) => {
                // Find the topmost visible heading
                const visible = entries
                    .filter((e) => e.isIntersecting)
                    .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)

                if (visible.length > 0) {
                    setActiveId(visible[0].target.id)
                }
            },
            { rootMargin: '-80px 0px -60% 0px', threshold: 0 }
        )

        headingIds.forEach((id) => {
            const el = document.getElementById(id)
            if (el) observerRef.current?.observe(el)
        })

        return () => observerRef.current?.disconnect()
    }, [headingIds])

    return activeId
}

/**
 * Generic intersection observer for scroll-triggered animations.
 */
export function useInView(options?: IntersectionObserverInit) {
    const ref = useRef<HTMLElement>(null)
    const [inView, setInView] = useState(false)

    useEffect(() => {
        const el = ref.current
        if (!el) return

        const observer = new IntersectionObserver(([entry]) => {
            if (entry.isIntersecting) {
                setInView(true)
                observer.disconnect()  // trigger once
            }
        }, options)

        observer.observe(el)
        return () => observer.disconnect()
    }, [options])

    return { ref, inView }
}