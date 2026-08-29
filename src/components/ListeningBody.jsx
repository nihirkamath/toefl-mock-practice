import { useState } from 'react'

// Shared listening body: shows the simulated-audio label and a revealable transcript.
export default function ListeningBody({ set }) {
  const [reveal, setReveal] = useState(false)
  return (
    <div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 10 }}>
        <span className="badge mid">Simulated audio · no actual sound</span>
        <button className="btn btn-outline" onClick={() => setReveal((r) => !r)}>
          {reveal ? 'Hide transcript' : 'View transcript'}
        </button>
      </div>
      {reveal && (
        <div className="script">
          <div style={{ color: 'var(--text-dim)', fontSize: '0.85rem', marginBottom: 8 }}>
            {set.topic}
          </div>
          <div style={{ whiteSpace: 'pre-line' }}>{set.script}</div>
        </div>
      )}
    </div>
  )
}
