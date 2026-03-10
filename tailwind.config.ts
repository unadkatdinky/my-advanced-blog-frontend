import type { Config } from 'tailwindcss'

const config: Config = {
    darkMode: 'class',
    content: [
        './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
        './src/components/**/*.{js,ts,jsx,tsx,mdx}',
        './src/app/**/*.{js,ts,jsx,tsx,mdx}',
    ],
    theme: {
        extend: {
            // ── Color tokens ──────────────────────────────────────────────
            colors: {
                // Backgrounds
                bg: {
                    DEFAULT: '#080b12',
                    surface: '#0d1220',
                    surface2: '#111827',
                    hover: '#141e30',
                },
                // Border
                border: {
                    DEFAULT: 'rgba(255,255,255,0.07)',
                    hover: 'rgba(255,255,255,0.15)',
                    focus: 'rgba(108,140,255,0.5)',
                },
                // Text
                text: {
                    DEFAULT: '#e8eaf6',
                    muted: '#6b7280',
                    subtle: '#374151',
                },
                // Accent system
                accent: {
                    DEFAULT: '#6c8cff',
                    hover: '#8aa3ff',
                    dim: 'rgba(108,140,255,0.15)',
                },
                coral: {
                    DEFAULT: '#ff6584',
                    hover: '#ff85a0',
                    dim: 'rgba(255,101,132,0.15)',
                },
                emerald: {
                    DEFAULT: '#00e5a0',
                    hover: '#00f7ad',
                    dim: 'rgba(0,229,160,0.15)',
                },
                amber: {
                    DEFAULT: '#ffb547',
                    hover: '#ffc467',
                    dim: 'rgba(255,181,71,0.15)',
                },
            },

            // ── Typography ────────────────────────────────────────────────
            fontFamily: {
                display: ['Syne', 'sans-serif'],
                body: ['DM Sans', 'sans-serif'],
                mono: ['JetBrains Mono', 'monospace'],
            },

            // ── Spacing extras ────────────────────────────────────────────
            spacing: {
                '18': '4.5rem',
                '22': '5.5rem',
            },

            // ── Border radius ─────────────────────────────────────────────
            borderRadius: {
                '2xl': '1rem',
                '3xl': '1.5rem',
                '4xl': '2rem',
            },

            // ── Box shadows ───────────────────────────────────────────────
            boxShadow: {
                glow: '0 0 40px rgba(108,140,255,0.15)',
                'glow-lg': '0 0 80px rgba(108,140,255,0.2)',
                card: '0 4px 24px rgba(0,0,0,0.4)',
                'card-hover': '0 20px 60px rgba(0,0,0,0.5)',
                coral: '0 0 40px rgba(255,101,132,0.15)',
                emerald: '0 0 40px rgba(0,229,160,0.15)',
            },

            // ── Background images ─────────────────────────────────────────
            backgroundImage: {
                'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
                'gradient-mesh': 'radial-gradient(at 40% 20%, rgba(108,140,255,0.1) 0px, transparent 50%), radial-gradient(at 80% 0%, rgba(255,101,132,0.08) 0px, transparent 50%), radial-gradient(at 0% 50%, rgba(0,229,160,0.06) 0px, transparent 50%)',
                'noise': "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='0.04'/%3E%3C/svg%3E\")",
            },

            // ── Keyframe animations ───────────────────────────────────────
            keyframes: {
                'fade-in': {
                    '0%': { opacity: '0', transform: 'translateY(16px)' },
                    '100%': { opacity: '1', transform: 'translateY(0)' },
                },
                'fade-in-down': {
                    '0%': { opacity: '0', transform: 'translateY(-16px)' },
                    '100%': { opacity: '1', transform: 'translateY(0)' },
                },
                'scale-in': {
                    '0%': { opacity: '0', transform: 'scale(0.95)' },
                    '100%': { opacity: '1', transform: 'scale(1)' },
                },
                'slide-in-left': {
                    '0%': { opacity: '0', transform: 'translateX(-24px)' },
                    '100%': { opacity: '1', transform: 'translateX(0)' },
                },
                'shimmer': {
                    '0%': { backgroundPosition: '-200% 0' },
                    '100%': { backgroundPosition: '200% 0' },
                },
                'pulse-glow': {
                    '0%, 100%': { boxShadow: '0 0 20px rgba(108,140,255,0.2)' },
                    '50%': { boxShadow: '0 0 40px rgba(108,140,255,0.4)' },
                },
                'blob': {
                    '0%, 100%': { transform: 'translate(0, 0) scale(1)' },
                    '33%': { transform: 'translate(30px, -50px) scale(1.1)' },
                    '66%': { transform: 'translate(-20px, 20px) scale(0.9)' },
                },
            },

            animation: {
                'fade-in': 'fade-in 0.5s ease forwards',
                'fade-in-down': 'fade-in-down 0.5s ease forwards',
                'scale-in': 'scale-in 0.3s ease forwards',
                'slide-in-left': 'slide-in-left 0.4s ease forwards',
                'shimmer': 'shimmer 2s linear infinite',
                'pulse-glow': 'pulse-glow 2s ease-in-out infinite',
                'blob': 'blob 8s ease-in-out infinite',
            },

            // ── Transitions ───────────────────────────────────────────────
            transitionTimingFunction: {
                'spring': 'cubic-bezier(0.34, 1.56, 0.64, 1)',
            },
        },
    },
    plugins: [],
}

export default config