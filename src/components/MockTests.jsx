import { useNavigate } from 'react-router-dom'
import { mockTests, bandGuide } from '../data/mockTestsData.js'

export default function MockTests() {
  const navigate = useNavigate()

  const open = (mock) => {
    if (mock.type === 'full') navigate('/mock')
    else if (mock.type === 'section') navigate(`/practice/${mock.section}`)
  }

  return (
    <div className="container">
      <div style={{ textAlign: 'center', padding: '20px 0 24px' }}>
        <div className="badge-pill">2026 TOEFL iBT · 1–6 band scale</div>
        <h1 style={{ marginTop: 4 }}>Mock Tests</h1>
        <p className="lead" style={{ fontSize: '1.05rem', maxWidth: 600, margin: '0 auto' }}>
          Choose a full-length mock test or focus on a single section. Results are recorded to your
          progress log automatically.
        </p>
      </div>

      <h2>All Mock Tests</h2>
      <div className="mock-grid">
        {mockTests.map((m) => (
          <div key={m.id} className="mock-card" onClick={() => open(m)} role="button" tabIndex={0}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div className="mock-name">{m.name}</div>
              <span className="tag">{m.type === 'full' ? 'Full test' : 'Section'}</span>
            </div>
            <div className="section-desc">{m.desc}</div>
            <div className="mock-meta">
              <span className="tag blue">{m.level}</span>
              <span className="tag amber">{m.estTime}</span>
            </div>
            <div className="mock-meta">
              {m.tags.map((t) => (
                <span key={t}>{t}</span>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div className="card" style={{ marginTop: 28 }}>
        <h3>Understanding the 2026 band scale</h3>
        <p style={{ color: 'var(--text-dim)', marginTop: 0 }}>
          In the 2026 TOEFL iBT, each of the four sections is reported on a 1–6 band aligned to the
          CEFR, replacing the old 0–30 scale.
        </p>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(120px,1fr))', gap: 10 }}>
          {bandGuide.map((b) => (
            <div
              key={b.band}
              style={{
                background: 'var(--card-soft)',
                border: '1px solid var(--border)',
                borderRadius: 12,
                padding: '12px 14px',
              }}
            >
              <div style={{ fontSize: '1.4rem', fontWeight: 800, color: 'var(--primary-strong)' }}>
                {b.band}
              </div>
              <div style={{ fontSize: '0.82rem', color: 'var(--text-dim)' }}>{b.label}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
