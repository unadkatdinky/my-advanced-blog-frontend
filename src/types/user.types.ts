// ─────────────────────────────────────────────
// user.types.ts
// ─────────────────────────────────────────────

import type { ID, ISODateString, SocialLinks, UserRole } from './common.types'

export interface User {
    id: ID
    name: string
    username: string
    email: string
    avatar: string
    bio: string
    role: UserRole
    joinedAt: ISODateString
    postsCount: number
    followersCount: number
    followingCount: number
    social: SocialLinks
}

// Minimal version used inside Blog / Comment objects
export interface UserPreview {
    id: ID
    name: string
    username: string
    avatar: string
    role: UserRole
}

// ── Auth ──────────────────────────────────────

export interface LoginFormValues {
    email: string
    password: string
}

export interface SignupFormValues {
    name: string
    username: string
    email: string
    password: string
    confirmPassword: string
}

export interface AuthState {
    user: User | null
    isLoggedIn: boolean
    isLoading: boolean
}