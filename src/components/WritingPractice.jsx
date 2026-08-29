import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { writingTasks } from '../data/writingData.js'
import { useCountdown, formatTime } from '../hooks/useCountdown.js'

export default function WritingPractice({ onComplete, mode }) {
  const [taskIndex, setTaskIndex] = useState(0)
  const [drafts, setDrafts] = useState({})
  const [phase, setPhase] = useState('start')
  const [finished, setFinished] = useState(false)

  const task = writingTasks[taskIndex]
  const timed = phase === 'writing' && mode !== 'untimed'
  const remaining = useCountdown(task.time * 60, timed, () => setPhase('done'))

  const wordCount = (drafts[task.id] || '').trim().split(/\s+/).filter(Boolean).length

  useEffect(() => {
    setDrafts((d) => ({ ...d, [task.id]: d[task.id] || '' }))
  }, [task.id])

  const nextTask = () => {
    if (taskIndex < writingTasks.length - 1) {
      setTaskIndex((i) => i + 1)
      setPhase('start')
    } else {
      setFinished(true)
      if (onComplete) {
        onComplete({
          sectionKey: 'writing',
          sectionName: 'Writing',
          type: mode === 'full' ? 'timed section' : 'practice',
          tasksDone: writingTasks.length,
          percent: 100,
          total: writingTasks.length,
          correct: writingTasks.length,
          scaled: 30,
        })
      }
    }
  }

  if (finished) {
    return (
      <div className="container">
        <div className="card result-box">
          <h2>Writing Complete</h2>
          <div className="result-score">Completed</div>
          <p>You practiced {writingTasks.length} writing tasks.</p>
          <p style={{ color: 'var(--text-dim)', maxWidth: 560, margin: '0 auto' }}>
            TOEFL writing is scored on development, organization, language use, and accuracy. Review
            your drafts, check word counts, and aim for clear topic sentences and supporting details.
          </p>
          <Link to="/" className="btn btn-primary" style={{ marginTop: 12 }}>Back to Home</Link>
        </div>
      </div>
    )
  }

  return (
    <div className="container">
      <Link to="/" style={{ color: 'var(--text-dim)', fontSize: '0.9rem' }}>
        ← Back to Home
      </Link>
      <h2 style={{ marginTop: 8 }}>✍️ Writing Practice</h2>

      <div className="card">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <h3 style={{ margin: 0 }}>{task.title}</h3>
          <span className="badge mid">Task {taskIndex + 1} / {writingTasks.length}</span>
        </div>
        <p
          style={{
            marginTop: 12,
            background: 'var(--bg-soft)',
            border: '1px solid var(--border)',
            borderLeft: '4px solid var(--primary)',
            borderRadius: 10,
            padding: 14,
            whiteSpace: 'pre-line',
          }}
        >
          {task.prompt}
        </p>
        {phase !== 'done' && (
          <p style={{ color: 'var(--text-dim)' }}>
            Target: ~{task.wordTarget} words • {task.minutes} minutes
          </p>
        )}
      </div>

      {phase === 'start' && (
        <div className="card">
          <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
            <button className="btn btn-primary" onClick={() => setPhase('writing')}>
              Start writing ({task.minutes} min)
            </button>
            <button className="btn btn-outline" onClick={() => setPhase('writing')} disabled>
              {mode === 'full' ? 'Timed' : 'Untimed (no countdown in untimed mode)'}
            </button>
          </div>
        </div>
      )}

      {phase === 'writing' && (
        <div className="card">
          {mode === 'full' && (
            <div className={'timer' + (remaining <= 120 ? ' danger' : remaining <= 300 ? ' warning' : '')} style={{ marginBottom: 12 }}>
              ⏱ Time remaining: {formatTime(remaining)}
            </div>
          )}
          {mode === 'full' && (
            <div className="timebar">
              <div style={{ width: `${(remaining / (task.time * 60)) * 100}%` }} />
            </div>
          )}
          <textarea
            className="textarea"
            value={drafts[task.id]}
            onChange={(e) => setDrafts((d) => ({ ...d, [task.id]: e.target.value }))}
            placeholder="Write your response here..."
          />
          <div className="word-count">
            Words: {wordCount} / ~{task.wordTarget}
          </div>
          <div style={{ display: 'flex', gap: 10, marginTop: 12 }}>
            <button className="btn btn-primary" onClick={() => setPhase('done')}>
              I've finished writing
            </button>
          </div>
        </div>
      )}

      {phase === 'done' && (
        <div className="card">
          <h3>Review Your Response</h3>
          <div className="control-row" style={{ marginTop: 10 }}>
            <button className="btn btn-primary" onClick={nextTask}>
              {taskIndex < writingTasks.length - 1 ? 'Next Task →' : 'Finish Section'}
            </button>
            <button className="btn btn-outline" onClick={() => setPhase('writing')}>
              Keep editing
            </button>
          </div>
          <p style={{ color: 'var(--text-dim)', fontSize: '0.9rem' }}>
            Check your word count ({wordCount}) against the target (~{task.wordTarget}). Make sure each
            paragraph has a clear topic sentence and supporting details, and that your conclusion
            reinforces your main idea.
          </p>
        </div>
      )}
    </div>
  )
}
