import { MOCK_BLOGS } from '@/data'
import { formatRelativeDate } from '@/utils'

export default function Home() {
  return (
    <main style={{ padding: '2rem', fontFamily: 'monospace', background: '#080b12', minHeight: '100vh', color: '#e8eaf6' }}>
      <h1 style={{ fontSize: '1.5rem', marginBottom: '0.5rem' }}>✅ Phase 1 Complete!</h1>
      <p style={{ color: '#6b7280', marginBottom: '1.5rem' }}>Blogs loaded: {MOCK_BLOGS.length} / 12</p>
      {MOCK_BLOGS.map(b => (
        <div key={b.id} style={{ marginBottom: '0.75rem', padding: '0.75rem', background: '#0d1220', borderRadius: '8px', border: '1px solid rgba(255,255,255,0.07)' }}>
          <span style={{ color: '#6c8cff', fontSize: '0.75rem' }}>[{b.category.name}]</span>
          {'  '}{b.title}
          <span style={{ color: '#6b7280', fontSize: '0.75rem', marginLeft: '1rem' }}>{formatRelativeDate(b.publishedAt)} · {b.readingTime} min read · {b.views} views</span>
        </div>
      ))}
    </main>
  )
}