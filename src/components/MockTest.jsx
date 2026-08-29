import { useState } from 'react'
import { Link } from 'react-router-dom'
import ChoiceQuiz from './ChoiceQuiz.jsx'
import ListeningBody from './ListeningBody.jsx'
import SpeakingPractice from './SpeakingPractice.jsx'
import WritingPractice from './WritingPractice.jsx'
import { readingSets, readingInstructions } from '../data/readingData.js'
import { listeningSets, listeningInstructions } from '../data/listeningData.js'
import { speakingTasks } from '../data/speakingData.js'
import { writingTasks } from '../data/writingData.js'
import { useProgress } from '../context/ProgressContext.jsx'

const outlines = [
  { key: 'reading', name: '1. Reading', desc: '3 passages · timed · auto-scored' },
  { key: 'listening', name: '2. Listening', desc: '3 lectures/conversations · timed · auto-scored' },
  { key: 'speaking', name: '3. Speaking', desc: `${speakingTasks.length} prompts · timed · self-rated` },
  { key: 'writing', name: '4. Writing', desc: `${writingTasks.length} tasks · timed · self-reviewed` },
]

const readingContent = (set) => (
  <div className="passage">
    <div style={{ color: 'var(--text-dim)', fontSize: '0.85rem', marginBottom: 6 }}>{set.topic}</div>
    <div style={{ whiteSpace: 'pre-line' }}>{set.passage}</div>
  </div>
)

export default function MockTest() {
  const { addAttempt } = useProgress()
  const [stage, setStage] = useState('intro') // intro | reading | listening | speaking | writing | done
  const [skipTimers, setSkipTimers] = useState(false)

  const goNext = () => {
    if (stage === 'reading') setStage('listening')
    else if (stage === 'listening') setStage('speaking')
    else if (stage === 'speaking') setStage('writing')
    else if (stage === 'writing') setStage('done')
  }

  const handleChoiceComplete = (result, sectionKey, sectionName) => {
    addAttempt({
      sectionKey,
      sectionName,
      type: 'full mock',
      correct: result.correct,
      total: result.total,
      percent: result.percent,
      scaled: result.scaled,
    })
  }

  const handleSubjectiveComplete = (result) => {
    addAttempt({
      sectionKey: result.sectionKey,
      sectionName: result.sectionName,
      type: 'full mock',
      percent: result.percent,
      total: result.total,
      correct: result.correct,
      scaled: result.scaled,
      selfRated: true,
    })
  }

  if (stage === 'intro') {
    return (
      <div className="container">
        <Link to="/" style={{ color: 'var(--text-dim)', fontSize: '0.9rem' }}>← Back to Home</Link>
        <h2 style={{ marginTop: 8 }}>Full Timed Mock Test</h2>
        <p className="lead" style={{ fontSize: '0.98rem' }}>
          Take all four sections in sequence, as in the real TOEFL. Reading and Listening are scored
          automatically; Speaking and Writing prompt you to self-evaluate. Your results are saved to
          your progress log.
        </p>
        <div className="card">
          {outlines.map((o) => (
            <div
              key={o.key}
              style={{ display: 'flex', gap: 12, padding: '10px 0', borderBottom: '1px solid var(--border)' }}
            >
              <span style={{ color: 'var(--primary)', fontWeight: 700, width: 140 }}>{o.name}</span>
              <span style={{ color: 'var(--text-dim)' }}>{o.desc}</span>
            </div>
          ))}
        </div>
        <div className="card">
          <h3>Options</h3>
          <label
            style={{ display: 'flex', gap: 10, alignItems: 'center', cursor: 'pointer', color: 'var(--text-dim)' }}
          >
            <input type="checkbox" checked={skipTimers} onChange={(e) => setSkipTimers(e.target.checked)} />
            Skip automatic timers (untimed full test)
          </label>
        </div>
        <button className="btn btn-primary btn-block" onClick={() => setStage('reading')}>
          Start the Mock Test
        </button>
      </div>
    )
  }

  if (stage === 'reading') {
    return (
      <ChoiceQuiz
        instructions={readingInstructions}
        sets={readingSets}
        sectionKey="reading"
        minutes={10}
        timed={!skipTimers}
        continueTo={goNext}
        continueLabel="Continue to Listening"
        onComplete={(r) => handleChoiceComplete(r, 'reading', 'Reading')}
        renderContent={readingContent}
      />
    )
  }

  if (stage === 'listening') {
    return (
      <ChoiceQuiz
        instructions={listeningInstructions}
        sets={listeningSets}
        sectionKey="listening"
        minutes={8}
        timed={!skipTimers}
        continueTo={goNext}
        continueLabel="Continue to Speaking"
        onComplete={(r) => handleChoiceComplete(r, 'listening', 'Listening')}
        renderContent={(set) => <ListeningBody set={set} />}
      />
    )
  }

  if (stage === 'speaking') {
    return (
      <SpeakingPractice
        onComplete={(r) => {
          handleSubjectiveComplete(r)
          goNext()
        }}
      />
    )
  }

  if (stage === 'writing') {
    return (
      <WritingPractice
        onComplete={(r) => {
          handleSubjectiveComplete(r)
          goNext()
        }}
      />
    )
  }

  // stage === 'done'
  return (
    <div className="container">
      <div className="card result-box">
        <h2>Mock Test Complete 🎉</h2>
        <div className="result-score">Done!</div>
        <p>
          Your full mock test has been recorded. In the real TOEFL the four sections total a maximum
          of 120 points. Reading and Listening are scored automatically; Speaking and Writing are
          rated by humans, so use the self-evaluation criteria to judge them.
        </p>
        <p style={{ color: 'var(--text-dim)' }}>
          Check the Progress page for per-section accuracy, then redo your weakest sections.
        </p>
        <div
          style={{ display: 'flex', gap: 10, justifyContent: 'center', flexWrap: 'wrap', marginTop: 12 }}
        >
          <Link to="/" className="btn btn-primary">Back to Home</Link>
          <Link to="/progress" className="btn btn-outline">View Progress</Link>
          <button className="btn btn-outline" onClick={() => setStage('intro')}>Take another mock</button>
        </div>
      </div>
    </div>
  )
}
