import { useState } from 'react'
import { useParams, Link, useNavigate } from 'react-router-dom'
import ChoiceQuiz from './ChoiceQuiz.jsx'
import SpeakingPractice from './SpeakingPractice.jsx'
import WritingPractice from './WritingPractice.jsx'
import ListeningBody from './ListeningBody.jsx'
import { readingSets, readingInstructions } from '../data/readingData.js'
import { listeningSets, listeningInstructions } from '../data/listeningData.js'
import { speakingTasks, speakingInstructions } from '../data/speakingData.js'
import { writingTasks, writingInstructions } from '../data/writingData.js'
import { useProgress } from '../context/ProgressContext.jsx'

const meta = {
  reading: {
    title: 'Reading',
    icon: '📖',
    minutes: 10,
    desc: readingInstructions,
    timedLabel: 'Timed reading section',
  },
  listening: {
    title: 'Listening',
    icon: '🎧',
    minutes: 8,
    desc: listeningInstructions,
    timedLabel: 'Timed listening section',
  },
  speaking: {
    title: 'Speaking',
    icon: '🎤',
    minutes: null,
    desc: speakingInstructions,
    timedLabel: 'Timed speaking prompts',
  },
  writing: {
    title: 'Writing',
    icon: '✍️',
    minutes: null,
    desc: writingInstructions,
    timedLabel: 'Timed writing tasks',
  },
}

export default function SectionPractice() {
  const { section } = useParams()
  const navigate = useNavigate()
  const { addAttempt } = useProgress()
  const [mode, setMode] = useState('full') // 'full' | 'untimed'
  const [started, setStarted] = useState(false)

  const m = meta[section]
  if (!m) {
    return <div className="container"><p>Unknown section.</p></div>
  }

  const handleChoiceComplete = (result) => {
    addAttempt({
      sectionKey: section,
      sectionName: m.title,
      type: mode === 'full' ? 'timed section' : 'practice',
      correct: result.correct,
      total: result.total,
      percent: result.percent,
      scaled: result.scaled,
    })
  }

  const renderChoice = (sectionKey, sets, instructions) => (
    <ChoiceQuiz
      instructions={instructions}
      sets={sets}
      sectionKey={sectionKey}
      minutes={m.minutes}
      timed={mode === 'full'}
      onComplete={handleChoiceComplete}
      renderContent={
        sectionKey === 'listening'
          ? (set) => <ListeningBody set={set} />
          : (set) => (
              <div className="passage">
                <div style={{ color: 'var(--text-dim)', fontSize: '0.85rem', marginBottom: 6 }}>
                  {set.topic}
                </div>
                <div style={{ whiteSpace: 'pre-line' }}>{set.passage}</div>
              </div>
            )
      }
    />
  )

  if (started) {
    if (section === 'speaking') {
      return <SpeakingPractice onComplete={handleChoiceComplete} mode={mode} />
    }
    if (section === 'writing') {
      return <WritingPractice onComplete={handleChoiceComplete} mode={mode} />
    }
    if (section === 'reading') {
      return renderChoice('reading', readingSets, readingInstructions)
    }
    if (section === 'listening') {
      return renderChoice('listening', listeningSets, listeningInstructions)
    }
  }

  return (
    <div className="container">
      <Link to="/" style={{ color: 'var(--text-dim)', fontSize: '0.9rem' }}>
        ← Back to Home
      </Link>
      <h2 style={{ marginTop: 8 }}>
        {m.icon} {m.title} Practice
      </h2>

      {m.desc && <p className="lead" style={{ fontSize: '0.98rem' }}>{m.desc}</p>}

      <div className="card">
        <h3>Choose a mode</h3>
        <div className="mode-select">
          <button
            className={'mode-btn' + (mode === 'full' ? ' active' : '')}
            onClick={() => setMode('full')}
          >
            ⏱ Timed ({m.timedLabel})
          </button>
          <button
            className={'mode-btn' + (mode === 'untimed' ? ' active' : '')}
            onClick={() => setMode('untimed')}
          >
            📝 Untimed practice
          </button>
        </div>
        {mode === 'full' && m.minutes && (
          <p style={{ color: 'var(--text-dim)' }}>
            You'll have about {m.minutes} minutes. The timer auto-submits when it reaches zero.
          </p>
        )}
        {mode === 'untimed' && (
          <p style={{ color: 'var(--text-dim)' }}>
            No timer. Take your time to read and answer, then submit to see your score and review.
          </p>
        )}
        <button className="btn btn-primary btn-block" onClick={() => setStarted(true)}>
          Start {m.title}
        </button>
      </div>
    </div>
  )
}
