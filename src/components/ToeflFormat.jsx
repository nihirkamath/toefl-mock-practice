import { Link } from 'react-router-dom'

const sections = [
  {
    name: 'Reading',
    time: '~35 min',
    icon: '📖',
    points: [
      'Multi-stage adaptive (MST) testing — everyone gets the same first module, then a harder or easier second module based on performance.',
      'New task types: Complete the Words (fill missing parts of words in a paragraph) and Read in Daily Life (practical texts such as emails, notices, and posts).',
      'Shorter academic passages (~200 words) instead of the old 700-word passages.',
    ],
  },
  {
    name: 'Listening',
    time: '~36 min',
    icon: '🎧',
    points: [
      'Also multi-stage adaptive.',
      'Lectures and conversations retained, plus new spoken-response tasks.',
      'Answers reveal the passages / conversations on screen.',
    ],
  },
  {
    name: 'Writing',
    time: '~29 min',
    icon: '✍️',
    points: [
      'Removed all integrated tasks.',
      'New Write an Email task (compose a reply to a real-world message).',
      'Short academic essay retained — scored on the 1–6 band.',
    ],
  },
  {
    name: 'Speaking',
    time: '~8 min',
    icon: '🎤',
    points: [
      'Listen & Repeat (7 items — hear a sentence over an illustration, repeat it in 8–12 seconds).',
      'Take an Interview (4 pre-recorded video questions, up to 45 seconds each).',
      'No prep time and no memorized templates.',
    ],
  },
]

export default function ToeflFormat() {
  return (
    <div className="container">
      <Link to="/" style={{ color: 'var(--text-dim)', fontSize: '0.9rem' }}>
        ← Back to Home
      </Link>
      <div style={{ textAlign: 'center', padding: '16px 0 20px' }}>
        <div className="badge-pill">2026 TOEFL iBT</div>
        <h1 style={{ marginTop: 4 }}>The New 2026 Format</h1>
        <p className="lead" style={{ fontSize: '1.05rem', maxWidth: 640, margin: '0 auto' }}>
          Starting January 21, 2026, the TOEFL iBT is shorter (~1 hr 25 min), uses multi-stage
          adaptive Reading &amp; Listening, adds new task types, and reports scores on a 1–6 band
          scale aligned to the CEFR. Section order: Reading → Listening → Writing → Speaking.
        </p>
      </div>

      <div className="grid">
        {sections.map((s) => (
          <div className="card" key={s.name} style={{ margin: 0 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 8 }}>
              <span style={{ fontSize: '1.4rem' }}>{s.icon}</span>
              <h3 style={{ margin: 0 }}>{s.name}</h3>
              <span className="tag blue" style={{ marginLeft: 'auto' }}>{s.time}</span>
            </div>
            <ul style={{ margin: 0, paddingLeft: 18, color: 'var(--text-dim)', fontSize: '0.9rem' }}>
              {s.points.map((p, i) => (
                <li key={i} style={{ marginBottom: 6 }}>{p}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="card" style={{ marginTop: 24, textAlign: 'center' }}>
        <h3 style={{ marginTop: 0 }}>Ready to practice?</h3>
        <div style={{ display: 'flex', gap: 10, justifyContent: 'center', flexWrap: 'wrap' }}>
          <Link to="/mock-tests" className="btn btn-primary">Browse Mock Tests</Link>
          <Link to="/mock" className="btn btn-outline">Take a Full Mock Test</Link>
        </div>
      </div>
    </div>
  )
}
