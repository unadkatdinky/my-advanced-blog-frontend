// ─────────────────────────────────────────────
// data/blogs.ts  —  mock blog posts (12 posts)
// ─────────────────────────────────────────────

import type { Blog } from '@/types'
import { USER_PREVIEWS } from './users'
import { MOCK_CATEGORIES } from './categories'
import { MOCK_TAGS } from './tags'

const C = MOCK_CATEGORIES
const T = MOCK_TAGS
const U = USER_PREVIEWS

export const MOCK_BLOGS: Blog[] = [
    // ── POST 1 ────────────────────────────────────────────────────────
    {
        id: 'blog-1',
        title: 'Building a Blazing-Fast Blog with Next.js 14 and Go',
        slug: 'building-blazing-fast-blog-nextjs-14-go',
        excerpt: 'Learn how to combine Next.js App Router on the frontend with a high-performance Go REST API on the backend to build a modern, production-ready blog platform.',
        coverImage: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=1200&q=80',
        author: U['user-1'],
        tags: [T[0], T[1], T[3], T[7]],  // Next.js, React, Go, REST API
        category: C[0],  // Web Development
        readingTime: 12,
        views: 8420,
        likes: 342,
        isFeatured: true,
        publishedAt: '2026-02-20T09:00:00Z',
        updatedAt: '2026-02-21T10:00:00Z',
        status: 'published',
        content: `
<h2>Why This Stack?</h2>
<p>The combination of <strong>Next.js 14</strong> with the App Router and a <strong>Go</strong> backend is quickly becoming the gold standard for developer-focused applications. You get React's component model, server components for near-zero JS on the client, and Go's legendary throughput for the API layer.</p>

<h2>Project Architecture</h2>
<p>Here's the high-level structure we'll be working with:</p>
<ul>
  <li><strong>Frontend:</strong> Next.js 14 (App Router, Server Components, Tailwind CSS)</li>
  <li><strong>Backend:</strong> Go with the standard <code>net/http</code> package + chi router</li>
  <li><strong>Database:</strong> PostgreSQL with <code>pgx</code> driver</li>
  <li><strong>Auth:</strong> JWT stored in httpOnly cookies</li>
</ul>

<h2>Setting Up the Go API</h2>
<p>The key to Go's performance is its native concurrency model. Every request handler in Go is a goroutine, meaning thousands of concurrent requests are handled with minimal overhead.</p>
<pre><code>package main

import (
  "net/http"
  "github.com/go-chi/chi/v5"
)

func main() {
  r := chi.NewRouter()
  r.Get("/api/blogs", listBlogs)
  r.Post("/api/blogs", createBlog)
  r.Get("/api/blogs/{slug}", getBlog)
  http.ListenAndServe(":8080", r)
}</code></pre>

<h2>Next.js Server Components + Data Fetching</h2>
<p>With Server Components, we can fetch data directly in the component — no <code>useEffect</code>, no loading states on the client:</p>

<h2>Performance Results</h2>
<p>After deployment, the results were remarkable: <strong>sub-100ms</strong> API response times, <strong>98/100</strong> Lighthouse score, and a <strong>First Contentful Paint</strong> of under 0.8 seconds.</p>
    `,
    },

    // ── POST 2 ────────────────────────────────────────────────────────
    {
        id: 'blog-2',
        title: 'Designing a Design System That Developers Will Actually Use',
        slug: 'designing-design-system-developers-actually-use',
        excerpt: 'Most design systems die in Figma. Here is how to build one that lives in code, scales with your team, and actually gets adopted across your entire product.',
        coverImage: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=1200&q=80',
        author: U['user-2'],
        tags: [T[4], T[1], T[15], T[16]],  // Tailwind, React, Accessibility, Animation
        category: C[3],  // UI/UX Design
        readingTime: 9,
        views: 5210,
        likes: 298,
        isFeatured: true,
        publishedAt: '2026-02-18T10:00:00Z',
        updatedAt: '2026-02-18T10:00:00Z',
        status: 'published',
        content: `
<h2>The Problem With Most Design Systems</h2>
<p>They start beautifully — a meticulously crafted Figma file with every button state, every color token, every typographic scale. Then the handoff happens. Engineers look at it, nod politely, and go back to writing inline styles.</p>

<h2>Principles for an Adoptable System</h2>
<ul>
  <li><strong>Co-locate code and design:</strong> Use Storybook alongside Figma, not instead of it</li>
  <li><strong>Tokens first:</strong> Design tokens bridge design decisions and code variables</li>
  <li><strong>Composability over completeness:</strong> Primitive components that compose are better than a monolith</li>
  <li><strong>Zero magic:</strong> Engineers should be able to read the component and understand exactly what it does</li>
</ul>

<h2>Tailwind as Your Token Layer</h2>
<p>Tailwind CSS with a custom config is one of the best ways to implement design tokens in code. Your <code>tailwind.config.ts</code> becomes the single source of truth.</p>

<h2>The Button Component Blueprint</h2>
<p>The Button is the hello world of design systems. Get it right and everything else follows:</p>

<h2>Measuring Adoption</h2>
<p>The best signal of a healthy design system isn't how many components it has — it's how many places in your codebase <em>don't</em> have one-off styles. Track component adoption rate as a team metric.</p>
    `,
    },

    // ── POST 3 ────────────────────────────────────────────────────────
    {
        id: 'blog-3',
        title: 'Go Concurrency Patterns You Should Know in 2026',
        slug: 'go-concurrency-patterns-2026',
        excerpt: 'Goroutines and channels are Go superpowers. But concurrency bugs are subtle and devastating. Here are the patterns that keep your code correct and fast.',
        coverImage: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=1200&q=80',
        author: U['user-3'],
        tags: [T[3], T[17]],  // Go, Architecture
        category: C[4],  // Go Language
        readingTime: 14,
        views: 6830,
        likes: 411,
        isFeatured: false,
        publishedAt: '2026-02-15T08:30:00Z',
        updatedAt: '2026-02-16T09:00:00Z',
        status: 'published',
        content: `
<h2>The Foundation: Goroutines Are Cheap, But Not Free</h2>
<p>A goroutine starts at ~8KB of stack space. You can run millions of them. But "millions" doesn't mean "unlimited" — goroutine leaks are real and will silently eat your server's memory over time.</p>

<h2>Pattern 1: Worker Pool</h2>
<p>When you have a bounded amount of work and don't want to spawn unlimited goroutines, the worker pool pattern is your friend.</p>

<h2>Pattern 2: Fan-Out / Fan-In</h2>
<p>Distribute work across multiple goroutines (fan-out), then collect results through a single channel (fan-in). This is the backbone of pipeline architectures.</p>

<h2>Pattern 3: Context for Cancellation</h2>
<p>Always propagate <code>context.Context</code>. When a request is cancelled, every goroutine spawned for that request should also stop — not finish, stop.</p>

<h2>Pattern 4: The errgroup</h2>
<p>The <code>golang.org/x/sync/errgroup</code> package is the most ergonomic way to run parallel work and collect the first error.</p>

<h2>The Golden Rule</h2>
<p>If you start a goroutine, you are responsible for ensuring it terminates. Always ask: "What stops this goroutine from running forever?"</p>
    `,
    },

    // ── POST 4 ────────────────────────────────────────────────────────
    {
        id: 'blog-4',
        title: 'Docker Compose for Local Development: The Setup I Use for Every Project',
        slug: 'docker-compose-local-development-setup',
        excerpt: 'A battle-tested Docker Compose configuration that spins up Postgres, Redis, and your app with one command, with hot reload and volume mounts for a smooth DX.',
        coverImage: 'https://images.unsplash.com/photo-1605745341112-85968b19335b?w=1200&q=80',
        author: U['user-4'],
        tags: [T[5], T[13], T[6]],  // Docker, CI/CD, PostgreSQL
        category: C[2],  // DevOps & Cloud
        readingTime: 8,
        views: 4120,
        likes: 256,
        isFeatured: false,
        publishedAt: '2026-02-12T11:00:00Z',
        updatedAt: '2026-02-12T11:00:00Z',
        status: 'published',
        content: `
<h2>The Eternal Developer Problem</h2>
<p>"Works on my machine" is a phrase that should be retired from the developer lexicon. Docker Compose for local development eliminates this category of problem entirely.</p>

<h2>The Base docker-compose.yml</h2>
<p>Here's the compose file I start every project with. It includes Postgres, Redis, and the application itself with hot reload.</p>

<h2>Key Decisions Explained</h2>
<ul>
  <li><strong>Named volumes for databases:</strong> Data persists across restarts</li>
  <li><strong>Health checks:</strong> Your app doesn't start until Postgres is truly ready</li>
  <li><strong>Environment variables via .env:</strong> Never hardcode credentials, even locally</li>
  <li><strong>Host network mode for the app:</strong> Faster iteration without container networking overhead</li>
</ul>

<h2>Makefile Integration</h2>
<p>Wrap your common Docker commands in a Makefile so the whole team uses the same interface.</p>

<h2>Production Parity</h2>
<p>The goal is to make your local environment as close to production as possible. Use the same Postgres version. Same Redis version. Same environment variable names.</p>
    `,
    },

    // ── POST 5 ────────────────────────────────────────────────────────
    {
        id: 'blog-5',
        title: 'React Performance in 2026: What Still Matters',
        slug: 'react-performance-2026-what-still-matters',
        excerpt: 'React 19, server components, and the compiler changed everything. Here\'s what performance techniques still matter, what\'s now irrelevant, and what\'s new.',
        coverImage: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=1200&q=80',
        author: U['user-2'],
        tags: [T[1], T[0], T[10]],  // React, Next.js, Performance
        category: C[0],  // Web Development
        readingTime: 11,
        views: 9140,
        likes: 523,
        isFeatured: true,
        publishedAt: '2026-02-10T09:00:00Z',
        updatedAt: '2026-02-11T08:00:00Z',
        status: 'published',
        content: `
<h2>What's Changed in React 19</h2>
<p>The React compiler (formerly React Forget) automatically memoizes components and hooks. This means a large category of manual <code>useMemo</code> and <code>useCallback</code> calls are now unnecessary — the compiler handles it for you.</p>

<h2>What Still Matters: Bundle Size</h2>
<p>No compiler optimizes away a 400KB third-party library you imported for one utility function. Bundle analysis remains critical. Use <code>@next/bundle-analyzer</code> regularly.</p>

<h2>What Still Matters: Virtualization</h2>
<p>Rendering 10,000 list items into the DOM is slow regardless of React version. TanStack Virtual is the modern solution.</p>

<h2>What's Now Irrelevant</h2>
<ul>
  <li>Manual <code>React.memo()</code> wrapping on every component</li>
  <li>Excessive <code>useCallback</code> for event handlers</li>
  <li>The <code>useMemo</code>-everything pattern for derived state</li>
</ul>

<h2>What's New: Server Components</h2>
<p>The single biggest performance win available today is moving data-fetching components to the server. Zero client JS, zero waterfall, data lives close to the database.</p>
    `,
    },

    // ── POST 6 ────────────────────────────────────────────────────────
    {
        id: 'blog-6',
        title: 'Designing for Accessibility: Beyond the Checkbox',
        slug: 'designing-accessibility-beyond-checkbox',
        excerpt: 'Accessibility isn\'t a list of rules to follow at the end of a project. It\'s a design lens that, when applied from the start, makes products better for everyone.',
        coverImage: 'https://images.unsplash.com/photo-1531403009284-440f080d1e12?w=1200&q=80',
        author: U['user-2'],
        tags: [T[15], T[3], T[4]],  // Accessibility, Go, Tailwind
        category: C[3],  // UI/UX Design
        readingTime: 7,
        views: 3280,
        likes: 187,
        isFeatured: false,
        publishedAt: '2026-02-08T10:00:00Z',
        updatedAt: '2026-02-08T10:00:00Z',
        status: 'published',
        content: `
<h2>The Wrong Mental Model</h2>
<p>Most teams think of accessibility as a compliance checklist — run axe, fix the red items, ship. This misses the point entirely. Accessibility is about <em>removing barriers</em>, and barriers to access are usually the same barriers that make an interface annoying for everyone.</p>

<h2>The Curb Cut Effect</h2>
<p>Curb cuts — the sloped edges of sidewalks — were mandated for wheelchair users. But who benefits most? People with strollers, cyclists, delivery workers with carts. Better access for one group makes things better for everyone.</p>

<h2>Focus Management is UI Design</h2>
<p>A clear, predictable focus order isn't just an accessibility requirement — it's good keyboard navigation for power users. Design focus states that are visible and beautiful, not hidden.</p>

<h2>Color and Contrast as Information Architecture</h2>
<p>Never rely solely on color to convey information. An error should have a red border AND an error icon AND error text. This helps colorblind users but also helps users in bright sunlight.</p>
    `,
    },

    // ── POST 7 ────────────────────────────────────────────────────────
    {
        id: 'blog-7',
        title: 'System Design: Building a URL Shortener at Scale',
        slug: 'system-design-url-shortener-at-scale',
        excerpt: 'Walk through the complete system design of a URL shortener supporting 100M daily active users — from the hash algorithm to the global CDN strategy.',
        coverImage: 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=1200&q=80',
        author: U['user-3'],
        tags: [T[9], T[17], T[7]],  // System Design, Architecture, REST API
        category: C[1],  // System Design
        readingTime: 18,
        views: 12400,
        likes: 687,
        isFeatured: false,
        publishedAt: '2026-02-05T08:00:00Z',
        updatedAt: '2026-02-06T09:00:00Z',
        status: 'published',
        content: `
<h2>Requirements</h2>
<p><strong>Functional:</strong> Given a long URL, generate a short URL. Given a short URL, redirect to the original URL. Support custom slugs. Track click analytics.</p>
<p><strong>Non-functional:</strong> 100M DAU. 10:1 read/write ratio. Redirect latency < 10ms globally. 99.99% availability.</p>

<h2>Back-of-Envelope Estimation</h2>
<ul>
  <li>Write: ~10M URL creations/day = ~115 writes/second</li>
  <li>Read: ~100M redirects/day = ~1160 reads/second</li>
  <li>Storage: 10M * 365 * 5 years * 500 bytes = ~9TB over 5 years</li>
</ul>

<h2>The Hash Algorithm</h2>
<p>We need 7-character unique strings from a 62-character alphabet (a-z, A-Z, 0-9), giving us 62^7 = 3.5 trillion possible URLs. We use base62 encoding of a distributed counter.</p>

<h2>Database Schema</h2>
<p>The data model is surprisingly simple: a single table mapping short codes to long URLs, with metadata for analytics.</p>

<h2>Caching Strategy</h2>
<p>With a 10:1 read ratio, caching is essential. We use Redis with a TTL-based eviction policy. The 80/20 rule applies: 20% of URLs get 80% of traffic, so caching 20% eliminates 80% of database reads.</p>

<h2>Global Distribution</h2>
<p>Redirect latency is user-facing and needs to be < 10ms globally. We deploy behind a CDN that caches redirects at edge nodes closest to users.</p>
    `,
    },

    // ── POST 8 ────────────────────────────────────────────────────────
    {
        id: 'blog-8',
        title: 'The TypeScript Patterns That Changed How I Write Code',
        slug: 'typescript-patterns-changed-how-i-write-code',
        excerpt: 'After 3 years of TypeScript, these are the patterns that moved from "clever trick" to "I can\'t imagine coding without this." Template literal types, infer, and more.',
        coverImage: 'https://images.unsplash.com/photo-1542831371-29b0f74f9713?w=1200&q=80',
        author: U['user-1'],
        tags: [T[2], T[1]],  // TypeScript, React
        category: C[0],  // Web Development
        readingTime: 10,
        views: 7650,
        likes: 445,
        isFeatured: false,
        publishedAt: '2026-02-01T09:00:00Z',
        updatedAt: '2026-02-01T09:00:00Z',
        status: 'published',
        content: `
<h2>Pattern 1: Discriminated Unions for State Machines</h2>
<p>Instead of <code>isLoading | isError | data</code> booleans that can conflict, use a discriminated union that makes impossible states unrepresentable.</p>

<h2>Pattern 2: Template Literal Types</h2>
<p>Type-safe CSS class names, event names, or any string that follows a pattern. This is one of TypeScript's most underused features.</p>

<h2>Pattern 3: Infer in Conditional Types</h2>
<p>Extract types from complex generic structures without explicitly threading type parameters through every layer.</p>

<h2>Pattern 4: Branded Types</h2>
<p>Prevent accidentally passing a <code>UserId</code> where a <code>BlogId</code> is expected, even though both are strings at runtime.</p>

<h2>Pattern 5: const satisfies</h2>
<p>The <code>satisfies</code> keyword (TypeScript 4.9+) validates that a value matches a type while preserving the most specific type inference.</p>
    `,
    },

    // ── POST 9 ────────────────────────────────────────────────────────
    {
        id: 'blog-9',
        title: 'Kubernetes for Developers: What You Actually Need to Know',
        slug: 'kubernetes-developers-what-you-actually-need-to-know',
        excerpt: 'Skip the 500-page certification prep. Here\'s the Kubernetes knowledge that actually matters for developers who deploy their own services.',
        coverImage: 'https://images.unsplash.com/photo-1667372393119-3d4c48d07fc9?w=1200&q=80',
        author: U['user-4'],
        tags: [T[8], T[5], T[13]],  // Kubernetes, Docker, CI/CD
        category: C[2],  // DevOps & Cloud
        readingTime: 13,
        views: 5490,
        likes: 312,
        isFeatured: false,
        publishedAt: '2026-01-28T08:00:00Z',
        updatedAt: '2026-01-29T09:00:00Z',
        status: 'published',
        content: `
<h2>The Mental Model: Desired State</h2>
<p>Kubernetes doesn't imperatively run commands. You declare the desired state ("I want 3 replicas of this pod"), and Kubernetes continuously works to make reality match that declaration. This is the core insight.</p>

<h2>The Four Objects You'll Use 90% of the Time</h2>
<ul>
  <li><strong>Deployment:</strong> Manages replica sets for stateless apps</li>
  <li><strong>Service:</strong> Stable network endpoint for a set of pods</li>
  <li><strong>ConfigMap:</strong> Non-secret configuration as key-value pairs</li>
  <li><strong>Secret:</strong> Base64-encoded sensitive config (not encryption, just encoding)</li>
</ul>

<h2>Health Checks Are Non-Negotiable</h2>
<p>Liveness probes restart unhealthy containers. Readiness probes prevent traffic from routing to containers that aren't ready. Ship both, every time.</p>

<h2>Resource Requests and Limits</h2>
<p>Setting resource requests is how Kubernetes schedules pods. Without them, your pods get scheduled onto nodes that are already under pressure.</p>
    `,
    },

    // ── POST 10 ────────────────────────────────────────────────────────
    {
        id: 'blog-10',
        title: 'From IC to Tech Lead: The Skills Nobody Tells You About',
        slug: 'from-ic-to-tech-lead-skills-nobody-tells-you',
        excerpt: 'The transition from individual contributor to tech lead is less about code and more about everything else. Communication, influence, ambiguity, and the art of letting go.',
        coverImage: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=1200&q=80',
        author: U['user-1'],
        tags: [T[14]],  // Open Source (repurposed as career)
        category: C[5],  // Career & Growth
        readingTime: 9,
        views: 11200,
        likes: 634,
        isFeatured: false,
        publishedAt: '2026-01-25T10:00:00Z',
        updatedAt: '2026-01-25T10:00:00Z',
        status: 'published',
        content: `
<h2>The Uncomfortable Truth</h2>
<p>The skills that make you a great individual contributor are not the skills that make you a great tech lead. Writing elegant code is now table stakes. What matters now is everything that happens before and after the code.</p>

<h2>Skill 1: Writing That Scales</h2>
<p>As an IC, you communicated with code. As a tech lead, you communicate with written documents — design docs, incident reviews, RFCs. The ability to structure a clear, concise document is now a multiplier on your engineering impact.</p>

<h2>Skill 2: Influence Without Authority</h2>
<p>Tech leads rarely have formal authority over the engineers they lead. You influence through clear thinking, strong relationships, and the trust you've built over time. This takes longer to build and is harder to measure than code quality.</p>

<h2>Skill 3: Sitting With Ambiguity</h2>
<p>ICs love well-specified problems. Tech leads live in the fog of underspecified, contradictory, and shifting requirements. Your job is to find enough clarity to move the team forward, not wait for perfect clarity that will never come.</p>

<h2>Skill 4: Letting Your Team Win</h2>
<p>The most senior engineers I admire have a pattern: they make the people around them look good. Recognize contributions loudly. Protect your team from organizational noise. Give away the best work.</p>
    `,
    },

    // ── POST 11 ────────────────────────────────────────────────────────
    {
        id: 'blog-11',
        title: 'Framer Motion: The Animation Patterns I Use on Every Project',
        slug: 'framer-motion-animation-patterns-every-project',
        excerpt: 'Stop writing animations from scratch. These reusable Framer Motion patterns — stagger, page transitions, layout animations, and micro-interactions — belong in every React project.',
        coverImage: 'https://images.unsplash.com/photo-1550063873-ab792950096b?w=1200&q=80',
        author: U['user-2'],
        tags: [T[1], T[16], T[4]],  // React, Animation, Tailwind
        category: C[0],  // Web Development
        readingTime: 8,
        views: 6120,
        likes: 389,
        isFeatured: false,
        publishedAt: '2026-01-20T09:00:00Z',
        updatedAt: '2026-01-21T08:00:00Z',
        status: 'published',
        content: `
<h2>Why Framer Motion?</h2>
<p>Framer Motion's API is uniquely well-designed for React's mental model. Animations are declarative, state-driven, and composable. It handles the hard parts — interruptions, initial state, exit animations — automatically.</p>

<h2>Pattern 1: The Stagger Container</h2>
<p>The stagger pattern reveals list items one by one with a delay between each. It creates a sense of deliberate, organized motion that feels polished.</p>

<h2>Pattern 2: Page Transitions</h2>
<p>Smooth transitions between routes signal that your app is responsive and intentional. Wrap page content in a shared transition component.</p>

<h2>Pattern 3: Layout Animations</h2>
<p>The <code>layout</code> prop is Framer Motion's most magical feature. Add it to any element and it will automatically animate when its position or size changes.</p>

<h2>Pattern 4: The Hover Card</h2>
<p>Combine <code>whileHover</code> with a spring animation for cards that feel physically present. The spring physics make it feel natural, not robotic.</p>

<h2>Pattern 5: Scroll-Triggered Reveals</h2>
<p>Use <code>whileInView</code> with a threshold to reveal elements as they enter the viewport. This is the scroll animation pattern that doesn't require IntersectionObserver setup.</p>
    `,
    },

    // ── POST 12 ────────────────────────────────────────────────────────
    {
        id: 'blog-12',
        title: 'My First Open Source Contribution: A Honest Retrospective',
        slug: 'first-open-source-contribution-honest-retrospective',
        excerpt: 'Contributing to open source was on my list for two years before I actually did it. Here\'s what I learned, what I got wrong, and why the scariest part was clicking "Open PR".',
        coverImage: 'https://images.unsplash.com/photo-1556075798-4825dfaaf498?w=1200&q=80',
        author: U['user-3'],
        tags: [T[14]],  // Open Source
        category: C[6],  // Open Source
        readingTime: 6,
        views: 2840,
        likes: 198,
        isFeatured: false,
        publishedAt: '2026-01-15T11:00:00Z',
        updatedAt: '2026-01-15T11:00:00Z',
        status: 'published',
        content: `
<h2>The Two-Year Procrastination</h2>
<p>I had "contribute to open source" on my personal development list for two years. I'd clone repos, read code, find something confusing, and close the tab. The barrier wasn't technical. It was the fear of being wrong in public.</p>

<h2>Finding the Right Issue</h2>
<p>The "good first issue" label exists for a reason. I filtered to issues labeled <code>good-first-issue</code> and <code>help-wanted</code> on projects I already used. The key was finding a project where I understood the user perspective.</p>

<h2>The Work Itself</h2>
<p>My first contribution was fixing a documentation error. Not a bug fix, not a feature — a documentation typo. I nearly didn't submit it because it felt too small. I submitted it. It got merged in 20 minutes.</p>

<h2>What I Got Wrong</h2>
<ul>
  <li>I waited for a "worthy" contribution instead of starting small</li>
  <li>I didn't read the contributing guidelines first (there were style requirements I violated)</li>
  <li>I tried to fix the issue AND refactor related code in one PR (classic mistake)</li>
</ul>

<h2>The Feedback Loop</h2>
<p>Code review from experienced maintainers is one of the highest signal learning experiences available to developers. You get direct feedback on real-world code from people who've seen a lot of code. This alone is worth the discomfort.</p>
    `,
    },
]

// ── Helpers ──────────────────────────────────────────────────────────

export const getFeaturedBlogs = (): Blog[] =>
    MOCK_BLOGS.filter((b) => b.isFeatured && b.status === 'published')

export const getPublishedBlogs = (): Blog[] =>
    MOCK_BLOGS.filter((b) => b.status === 'published')

export const getBlogBySlug = (slug: string): Blog | undefined =>
    MOCK_BLOGS.find((b) => b.slug === slug)

export const getBlogsByCategory = (categorySlug: string): Blog[] =>
    MOCK_BLOGS.filter((b) => b.category.slug === categorySlug && b.status === 'published')

export const getBlogsByTag = (tagSlug: string): Blog[] =>
    MOCK_BLOGS.filter((b) => b.tags.some((t) => t.slug === tagSlug) && b.status === 'published')

export const getRelatedBlogs = (blog: Blog, limit = 3): Blog[] =>
    MOCK_BLOGS.filter(
        (b) =>
            b.id !== blog.id &&
            b.status === 'published' &&
            (b.category.id === blog.category.id || b.tags.some((t) => blog.tags.some((bt) => bt.id === t.id)))
    ).slice(0, limit)

export const getTrendingBlogs = (limit = 5): Blog[] =>
    [...MOCK_BLOGS]
        .filter((b) => b.status === 'published')
        .sort((a, b) => b.views - a.views)
        .slice(0, limit)