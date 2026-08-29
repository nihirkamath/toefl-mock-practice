import { Link } from 'react-router-dom'

const sections = [
  {
    id: 'reading',
    title: 'Reading',
    icon: '📖',
    color: 'blue',
    desc: 'Academic passages with auto-scored questions and explanations.',
  },
  {
    id: 'listening',
    title: 'Listening',
    icon: '🎧',
    desc: 'Lectures and conversations with transcript-based questions.',
  },
  {
    id: 'speaking',
    title: 'Speaking',
    icon: '🎤',
    desc: 'Timed prompts with preparation time, recording, and self-evaluation.',
  },
  {
    id: 'writing',
    title: 'Writing',
    icon: '✍️',
    desc: 'Integrated and independent essays with word counts and timers.',
  },
]

export default function Home() {
  return (
    <div className="container">
      <div className="hero">
        <div className="badge-pill">Free TOEFL iBT practice · 2026 format</div>
        <h1>Practice TOEFL Mock Tests</h1>
        <p className="lead">
          Prepare for the 2026 TOEFL iBT with timed section practice, full mock tests, instant
          Reading &amp; Listening scoring, and built-in progress tracking.
        </p>
        <div style={{ display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap' }}>
          <Link to="/mock-tests" className="btn btn-primary btn-lg">
            Start Practicing Free
          </Link>
          <Link to="/mock" className="btn btn-outline btn-lg">
            Take a Full Mock Test
          </Link>
        </div>
      </div>

      <h2 style={{ margin: '28px 0 16px' }}>Practice by Section</h2>
      <div className="grid">
        {sections.map((s) => (
          <Link
            key={s.id}
            to={`/practice/${s.id}`}
            className="section-card"
            style={{ textDecoration: 'none', color: 'inherit' }}
          >
            <div className="icon-wrap">{s.icon}</div>
            <div className="section-title">{s.title}</div>
            <div className="section-desc">{s.desc}</div>
          </Link>
        ))}
      </div>

      <div className="card" style={{ marginTop: 28, display: 'flex', gap: 20, flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center' }}>
        <div style={{ flex: '1 1 300px' }}>
          <h3 style={{ margin: '0 0 4px' }}>Aligned with the 2026 TOEFL iBT format</h3>
          <p style={{ color: 'var(--text-dim)', margin: 0 }}>
            New task types, adaptive-style Reading &amp; Listening, the 1–6 CEFR-aligned band scale,
            and the Reading → Listening → Writing → Speaking section order.
          </p>
        </div>
        <Link to="/toefl-2026-format" className="btn btn-outline">
          View the 2026 format
        </Link>
      </div>
    </div>
  )
}
