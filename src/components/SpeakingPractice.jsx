import { useState, useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { speakingTasks, selfEvalCriteria } from '../data/speakingData.js'
import { useCountdown, formatTime } from '../hooks/useCountdown.js'

const phases = {
  idle: 'idle',
  prep: 'prep',
  speaking: 'speaking',
  evaluating: 'evaluating',
}

export default function SpeakingPractice({ onComplete, mode }) {
  const [taskIndex, setTaskIndex] = useState(0)
  const [phase, setPhase] = useState(phases.idle)
  const [ratings, setRatings] = useState({})
  const [finished, setFinished] = useState(false)
  const [elapsed, setElapsed] = useState(0)

  const task = speakingTasks[taskIndex]

  const prepRemaining = useCountdown(task.prepTime, phase === phases.prep, () =>
    setPhase(phases.speaking)
  )
  const speakRemaining = useCountdown(task.speakTime, phase === phases.speaking, () =>
    setPhase(phases.evaluating)
  )

  // Recording
  const [recording, setRecording] = useState(false)
  const [recUrl, setRecUrl] = useState(null)
  const mediaRecorderRef = useRef(null)
  const chunksRef = useRef([])

  // track elapsed speaking time roughly
  useEffect(() => {
    if (phase === phases.speaking) {
      const t = setInterval(() => setElapsed((e) => e + 1), 1000)
      return () => clearInterval(t)
    }
  }, [phase])

  const startRecording = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true })
      const mr = new MediaRecorder(stream)
      mediaRecorderRef.current = mr
      chunksRef.current = []
      mr.ondataavailable = (e) => {
        if (e.data.size > 0) chunksRef.current.push(e.data)
      }
      mr.onstop = () => {
        const blob = new Blob(chunksRef.current, { type: 'audio/webm' })
        setRecUrl(URL.createObjectURL(blob))
        stream.getTracks().forEach((t) => t.stop())
      }
      mr.start()
      setRecording(true)
    } catch (e) {
      alert('Microphone access was denied or unavailable. You can still practice by speaking aloud and self-rating.')
    }
  }

  const stopRecording = () => {
    if (mediaRecorderRef.current && mediaRecorderRef.current.state !== 'inactive') {
      mediaRecorderRef.current.stop()
    }
    setRecording(false)
  }

  const toggleRecording = () => {
    if (recording) stopRecording()
    else startRecording()
  }

  const nextPrompt = () => {
    setPhase(phases.idle)
    setElapsed(0)
    setRecUrl(null)
    setRatings({})
    if (taskIndex < speakingTasks.length - 1) {
      setTaskIndex((i) => i + 1)
    } else {
      setFinished(true)
      if (onComplete) {
        onComplete({
          sectionKey: 'speaking',
          sectionName: 'Speaking',
          type: mode === 'full' ? 'timed section' : 'practice',
          tasksDone: speakingTasks.length,
          scaled: 30, // placeholder; real speaking needs scoring
          percent: 100,
          total: speakingTasks.length,
          correct: speakingTasks.length,
          selfRated: true,
        })
      }
    }
  }

  if (finished) {
    return (
      <div className="container">
        <div className="card result-box">
          <h2>Speaking Complete</h2>
          <div className="result-score">Completed</div>
          <p>You practiced all {speakingTasks.length} speaking tasks.</p>
          <p style={{ color: 'var(--text-dim)' }}>
            TOEFL speaking is scored on delivery, language use, and topic development. Compare your
            responses to the criteria and practice again to improve fluency.
          </p>
          <Link to="/" className="btn btn-primary">Back to Home</Link>
        </div>
      </div>
    )
  }

  return (
    <div className="container">
      <Link to="/" style={{ color: 'var(--text-dim)', fontSize: '0.9rem' }}>
        ← Back to Home
      </Link>
      <h2 style={{ marginTop: 8 }}>🎤 Speaking Practice</h2>

      <div className="card">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <h3 style={{ margin: 0 }}>{task.title}</h3>
          <span className="badge mid">Task {taskIndex + 1} / {speakingTasks.length}</span>
        </div>
        <p style={{ marginTop: 12 }}>{task.prompt}</p>
      </div>

      {phase === phases.idle && (
        <div className="card">
          <p style={{ color: 'var(--text-dim)' }}>
            You'll have {task.prepTime} seconds to prepare and {task.speakTime} seconds to speak.
          </p>
          <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
            <button className="btn btn-primary" onClick={() => setPhase(phases.prep)}>
              Start preparation ({task.prepTime}s)
            </button>
            <button className="btn btn-outline" onClick={() => setPhase(phases.speaking)}>
              Skip prep, start speaking
            </button>
          </div>
        </div>
      )}

      {phase === phases.prep && (
        <div className="card">
          <div className={'timer' + (prepRemaining <= 5 ? ' danger' : '')}>⏱ Prepare: {formatTime(prepRemaining)}</div>
          <p style={{ color: 'var(--text-dim)', marginTop: 10 }}>
            Plan your main points and examples. Speaking will begin automatically.
          </p>
        </div>
      )}

      {phase === phases.speaking && (
        <div className="card">
          <div className={'timer' + (speakRemaining <= 10 ? ' danger' : speakRemaining <= 20 ? ' warning' : '')}>
            🎤 Speaking: {formatTime(speakRemaining)}
          </div>
          <div className="control-row" style={{ marginTop: 14 }}>
            <button className="btn btn-primary" onClick={toggleRecording}>
              {recording ? '⏹ Stop recording' : '⏺ Record my answer'}
            </button>
            {recUrl && (
              <audio controls src={recUrl} style={{ maxWidth: '100%' }} />
            )}
          </div>
          {!recording && !recUrl && (
            <button className="btn btn-outline" onClick={() => setPhase(phases.evaluating)}>
              I've finished speaking (skip remaining time)
            </button>
          )}
        </div>
      )}

      {phase === phases.evaluating && (
        <div className="card">
          <h3>Self-Evaluation</h3>
          <p style={{ color: 'var(--text-dim)' }}>Rate your response on a scale of 1-4 for each.</p>
          {selfEvalCriteria.map((c, idx) => (
            <div key={idx} style={{ marginBottom: 16 }}>
              <div style={{ fontWeight: 600, marginBottom: 6 }}>{c}</div>
              <div style={{ display: 'flex', gap: 8 }}>
                {[1, 2, 3, 4].map((n) => (
                  <button
                    key={n}
                    className="btn btn-outline"
                    style={{
                      padding: '6px 12px',
                      background: ratings[idx] === n ? 'var(--primary)' : '',
                      color: ratings[idx] === n ? '#062a26' : undefined,
                    }}
                    onClick={() => setRatings((r) => ({ ...r, [idx]: n }))}
                  >
                    {n}
                  </button>
                ))}
              </div>
            </div>
          ))}
          <div style={{ display: 'flex', gap: 10, marginTop: 8 }}>
            <button className="btn btn-primary" onClick={nextPrompt} disabled={Object.keys(ratings).length < selfEvalCriteria.length}>
              {taskIndex < speakingTasks.length - 1 ? 'Next Task →' : 'Finish Section'}
            </button>
            <button className="btn btn-outline" onClick={() => setPhase(phases.idle)}>
              Retry this task
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
