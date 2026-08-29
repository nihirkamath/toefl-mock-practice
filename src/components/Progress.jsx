import { Link } from 'react-router-dom'
import { useProgress } from '../context/ProgressContext.jsx'

const sectionLabels = {
  reading: 'Reading',
  listening: 'Listening',
  speaking: 'Speaking',
  writing: 'Writing',
}

const sectionIcons = {
  reading: '📖',
  listening: '🎧',
  speaking: '🎤',
  writing: '✍️',
}

export default function Progress() {
  const { attempts, clearAll, removeAttempt } = useProgress()

  const attemptsWithAnswerable = attempts.filter((a) => a.total > 0)

  const bySection = {}
  sectionLabels.forEach((label, key) => {
    const list = attemptsWithAnswerable.filter((a) => a.sectionKey === key)
    if (list.length === 0) return
    const total = list.reduce((s, a) => s + a.total, 0)
    const correct = list.reduce((s, a) => s + a.correct, 0)
    bySection[key] = { attempts: list.length, total, correct, percent: Math.round((correct / total) * 100) }
  })

  const overall =
    attemptsWithAnswerable.length > 0
      ? {
          total: attemptsWithAnswerable.reduce((s, a) => s + a.total, 0),
          correct: attemptsWithAnswerable.reduce((s, a) => s + a.correct, 0),
        }
      : null

  const badgeClass = (p) => (p >= 80 ? 'good' : p >= 60 ? 'mid' : 'low')

  const formatDate = (iso) => {
    try {
      return new Date(iso).toLocaleString(undefined, {
        month: 'short',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
      })
    } catch {
      return iso
    }
  }

  return (
    <div className="container">
      <h2>📊 Your Progress</h2>
      <p className="lead" style={{ fontSize: '0.98rem' }}>
        Your practice and mock test results, saved in this browser. Total attempts:{' '}
        <strong>{attempts.length}</strong>.
      </p>

      {overall && (
        <div className="stat-grid">
          <div className="stat">
            <div className="value">{overall.total ? Math.round((overall.correct / overall.total) * 100) : 0}%</div>
            <div className="label">Overall accuracy (auto-scored)</div>
          </div>
          <div className="stat">
            <div className="value">{overall.correct}</div>
            <div className="label">Correct answers</div>
          </div>
          <div className="stat">
            <div className="value">{attempts.length}</div>
            <div className="label">Total attempts</div>
          </div>
        </div>
      )}

      {Object.keys(bySection).length > 0 && (
        <div className="stat-grid">
          {Object.entries(bySection).map(([key, v]) => (
            <div className="stat" key={key}>
              <div className="value">
                {sectionIcons[key]} {v.percent}%
              </div>
              <div className="label">
                {sectionLabels[key]} · {v.correct}/{v.total} · {v.attempts} attempt{v.attempts > 1 ? 's' : ''}
              </div>
            </div>
          ))}
        </div>
      )}

      <div className="card">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
          <h3 style={{ margin: 0 }}>Attempt History</h3>
          {attempts.length > 0 && (
            <button
              className="btn btn-danger"
              onClick={() => {
                if (window.confirm('Clear all progress history?')) clearAll()
              }}
            >
              Clear all
            </button>
          )}
        </div>

        {attempts.length === 0 ? (
          <p className="empty-note">
            No attempts yet. Take a practice section or a full mock test to start tracking your
            progress. <Link to="/">Start practicing →</Link>
          </p>
        ) : (
          attempts.map((a) => (
            <div className="attempt-row" key={a.id}>
              <div>
                <strong>
                  {sectionIcons[a.sectionKey] || '📝'} {a.sectionName || (sectionLabels[a.sectionKey] || 'Section')}
                </strong>
                <div className="attempt-meta">
                  {a.type} · {formatDate(a.date)}
                </div>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                {a.total > 0 && (
                  <span className={`badge ${badgeClass(a.percent)}`}>
                    {a.correct}/{a.total} · {a.percent}%
                  </span>
                )}
                {a.scaled != null && <span className="attempt-meta">Band {a.scaled}/6</span>}
                <button
                  className="btn btn-outline"
                  style={{ padding: '4px 10px', fontSize: '0.85rem' }}
                  onClick={() => removeAttempt(a.id)}
                >
                  ✕
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  )
}
