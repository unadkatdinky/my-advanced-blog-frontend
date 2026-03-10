// ─────────────────────────────────────────────
// data/users.ts  —  mock user data
// ─────────────────────────────────────────────

import type { User, UserPreview } from '@/types'

export const MOCK_USERS: User[] = [
    {
        id: 'user-1',
        name: 'Aryan Mehta',
        username: 'aryanmehta',
        email: 'aryan@devblog.io',
        avatar: 'https://api.dicebear.com/9.x/notionists/svg?seed=aryan&backgroundColor=6c8cff',
        bio: 'Full-stack developer passionate about Go, Next.js, and building things that matter. Writing about clean code and system design.',
        role: 'admin',
        joinedAt: '2024-01-15T08:00:00Z',
        postsCount: 24,
        followersCount: 1840,
        followingCount: 312,
        social: {
            twitter: 'https://twitter.com/aryanmehta',
            github: 'https://github.com/aryanmehta',
            linkedin: 'https://linkedin.com/in/aryanmehta',
            website: 'https://aryan.dev',
        },
    },
    {
        id: 'user-2',
        name: 'Priya Sharma',
        username: 'priyasharma',
        email: 'priya@devblog.io',
        avatar: 'https://api.dicebear.com/9.x/notionists/svg?seed=priya&backgroundColor=ff6584',
        bio: 'UI/UX designer turned frontend engineer. I write about design systems, accessibility, and the intersection of beauty and function.',
        role: 'author',
        joinedAt: '2024-03-10T09:00:00Z',
        postsCount: 18,
        followersCount: 2310,
        followingCount: 428,
        social: {
            twitter: 'https://twitter.com/priyasharma',
            github: 'https://github.com/priyasharma',
            website: 'https://priya.design',
        },
    },
    {
        id: 'user-3',
        name: 'Rahul Verma',
        username: 'rahulverma',
        email: 'rahul@devblog.io',
        avatar: 'https://api.dicebear.com/9.x/notionists/svg?seed=rahul&backgroundColor=00e5a0',
        bio: 'Backend engineer obsessed with distributed systems, Kubernetes, and Go. If it scales, I want to write about it.',
        role: 'author',
        joinedAt: '2024-05-22T11:00:00Z',
        postsCount: 15,
        followersCount: 987,
        followingCount: 200,
        social: {
            github: 'https://github.com/rahulverma',
            linkedin: 'https://linkedin.com/in/rahulverma',
        },
    },
    {
        id: 'user-4',
        name: 'Sneha Kapoor',
        username: 'snehakapoor',
        email: 'sneha@devblog.io',
        avatar: 'https://api.dicebear.com/9.x/notionists/svg?seed=sneha&backgroundColor=ffb547',
        bio: 'DevOps engineer and open source contributor. Writing about CI/CD, Docker, and developer productivity.',
        role: 'author',
        joinedAt: '2024-07-01T07:00:00Z',
        postsCount: 11,
        followersCount: 760,
        followingCount: 145,
        social: {
            github: 'https://github.com/snehakapoor',
            twitter: 'https://twitter.com/snehakapoor',
        },
    },
    {
        id: 'user-5',
        name: 'Dev Reader',
        username: 'devreader',
        email: 'reader@devblog.io',
        avatar: 'https://api.dicebear.com/9.x/notionists/svg?seed=devreader&backgroundColor=c792ea',
        bio: 'Just here to read great content.',
        role: 'reader',
        joinedAt: '2025-01-10T12:00:00Z',
        postsCount: 0,
        followersCount: 12,
        followingCount: 89,
        social: {},
    },
]

// ── UserPreview helpers (used inside blogs/comments) ──────────────

export const USER_PREVIEWS: Record<string, UserPreview> = {
    'user-1': { id: 'user-1', name: 'Aryan Mehta', username: 'aryanmehta', avatar: 'https://api.dicebear.com/9.x/notionists/svg?seed=aryan&backgroundColor=6c8cff', role: 'admin' },
    'user-2': { id: 'user-2', name: 'Priya Sharma', username: 'priyasharma', avatar: 'https://api.dicebear.com/9.x/notionists/svg?seed=priya&backgroundColor=ff6584', role: 'author' },
    'user-3': { id: 'user-3', name: 'Rahul Verma', username: 'rahulverma', avatar: 'https://api.dicebear.com/9.x/notionists/svg?seed=rahul&backgroundColor=00e5a0', role: 'author' },
    'user-4': { id: 'user-4', name: 'Sneha Kapoor', username: 'snehakapoor', avatar: 'https://api.dicebear.com/9.x/notionists/svg?seed=sneha&backgroundColor=ffb547', role: 'author' },
    'user-5': { id: 'user-5', name: 'Dev Reader', username: 'devreader', avatar: 'https://api.dicebear.com/9.x/notionists/svg?seed=devreader&backgroundColor=c792ea', role: 'reader' },
}

// The "current logged in" mock user (used in auth context)
export const MOCK_CURRENT_USER: User = MOCK_USERS[0]