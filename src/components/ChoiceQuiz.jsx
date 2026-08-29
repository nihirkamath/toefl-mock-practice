import { useMemo, useState, useEffect } from 'react'
import { scoreChoiceSet, estimateScaledScore } from '../utils/scoring.js'
import { useCountdown, formatTime } from '../hooks/useCountdown.js'

// Reusable multiple-choice section component.
// props:
//  - instructions: string shown as lead text
//  - sets: array of { id, title, topic, passage/script, questions[] }
//  - renderContent(set): JSX for the passage or script body
//  - minutes: number of minutes allowed (timed mode)
//  - sectionKey: key for progress storage
  // - timed: boolean
  // - onComplete(scoreData): called when finished and submitted
  // - continueTo(): optional callback shown as a "Continue" button in review
  // - continueLabel: text for the continue button
  // - showScriptButton: true for listening reveal
const letters = ['A', 'B', 'C', 'D', 'E', 'F']

export default function ChoiceQuiz({
  instructions,
  sets,
  renderContent,
  minutes,
  sectionKey,
  timed = true,
  onComplete,
  continueTo,
  continueLabel = 'Continue',
}) {
  const allQuestions = useMemo(() => sets.flatMap((s) => s.questions), [sets])
  const [answers, setAnswers] = useState({})
  const [current, setCurrent] = useState(0)
  const [finished, setFinished] = useState(false)

  const totalSeconds = minutes * 60
  const [timedOff, setTimedOff] = useState(false)
  const running = timed && !finished && !timedOff
  const remaining = useCountdown(totalSeconds, running, () => setFinished(true))

  for (const q of allQuestions) {
    if (!(q.id in answers)) {
      break
    }
  }

  // Initialize answers object
  useEffect(() => {
    const init = {}
    allQuestions.forEach((q) => {
      init[q.id] = q.type === 'multi' ? [] : null
    })
    setAnswers(init)
  }, [allQuestions])

  const isAnswered = (q) => (q.type === 'multi' ? answers[q.id]?.length > 0 : answers[q.id] != null)

  const selectOption = (q, optIndex) => {
    if (finished) return
    setAnswers((prev) => {
      const cur = prev[q.id]
      if (q.type === 'multi') {
        const next = cur.includes(optIndex)
          ? cur.filter((i) => i !== optIndex)
          : [...cur, optIndex]
        return { ...prev, [q.id]: next }
      }
      return { ...prev, [q.id]: optIndex }
    })
  }

  const result = useMemo(() => {
    if (!finished) return null
    const scored = scoreChoiceSet(allQuestions, answers)
    return {
      ...scored,
      scaled: estimateScaledScore(scored.percent, sectionKey),
      sectionKey,
    }
  }, [finished, answers, allQuestions, sectionKey])

  const submit = () => {
    if (!finished) setFinished(true)
  }

  useEffect(() => {
    if (finished && result && onComplete) {
      onComplete(result)
    }
  }, [finished, result])

  if (finished && result) {
    return (
      <div className="container">
      <div className="card result-box">
        <h2>Section Complete</h2>
        <div className="result-score">{result.percent}%</div>
        <p>
          Correct: {result.correct} / {result.total} &nbsp;•&nbsp; Estimated scaled: {result.scaled}
          /30
        </p>
        {continueTo && (
          <button className="btn btn-primary" onClick={continueTo}>
            {continueLabel} →
          </button>
        )}
      </div>

        <h2>Review Your Answers</h2>
        {sets.map((set) => (
          <div className="card" key={set.id}>
            <h3>{set.title} — {set.topic}</h3>
            {renderContent(set)}
            {set.questions.map((q) => (
              <div className="q-block" key={q.id}>
                <div className="q-ask">{q.question}</div>
                <div className="options">
                  {q.options.map((opt, i) => {
                    const isCorrect = q.correct.includes(i)
                    const isSelected =
                      q.type === 'multi'
                        ? answers[q.id]?.includes(i)
                        : answers[q.id] === i
                    let cls = 'option'
                    if (isCorrect) cls += ' correct-answer'
                    else if (isSelected) cls += ' wrong-answer'
                    return (
                      <div className={cls} key={i}>
                        <span className="option-letter">{letters[i]}</span>
                        <span>{opt}</span>
                        {isCorrect && (
                          <span style={{ marginLeft: 'auto' }}>✓</span>
                        )}
                        {isSelected && !isCorrect && (
                          <span style={{ marginLeft: 'auto' }}>✗</span>
                        )}
                      </div>
                    )
                  })}
                </div>
                {q.explanation && (
                  <p style={{ color: 'var(--text-dim)', fontSize: '0.9rem', marginTop: 8 }}>
                    <strong style={{ color: 'var(--primary)' }}>Explanation:</strong> {q.explanation}
                  </p>
                )}
              </div>
            ))}
          </div>
        ))}
      </div>
    )
  }

  const currentSetIndex = sets.findIndex((s) =>
    s.questions.some((q) => q.id === allQuestions[current]?.id)
  )
  const set = sets[currentSetIndex]
  const question = allQuestions[current]

  return (
    <div className="container">
      <div className="navbar-spacer" />
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
        <div>
          <h2 style={{ margin: 0 }}>
            {set?.title} <span style={{ color: 'var(--text-dim)', fontWeight: 400 }}>• {set?.topic}</span>
          </h2>
        </div>
        {timed && (
          <div className={'timer' + (remaining <= 60 ? ' danger' : remaining <= 180 ? ' warning' : '')}>
            ⏱ {formatTime(remaining)}
          </div>
        )}
      </div>

      {timed && !timedOff && (
        <>
          <div className="timebar">
            <div style={{ width: `${(remaining / totalSeconds) * 100}%` }} />
          </div>
          <div style={{ marginBottom: 12 }}>
            <button className="btn btn-outline" onClick={() => setTimedOff(true)}>
              Pause timer
            </button>
          </div>
        </>
      )}
      {timedOff && (
        <div style={{ marginBottom: 12 }} className="card card-flat">
          Timer paused. Click to resume.
          <button className="btn btn-primary" style={{ marginLeft: 8 }} onClick={() => setTimedOff(false)}>
            Resume timer
          </button>
        </div>
      )}

      {renderContent(set)}

      <div className="q-block">
        <div className="q-ask">
          Question {current + 1} of {allQuestions.length}: {question.question}
          {question.type === 'multi' && (
            <span className="badge mid" style={{ marginLeft: 8 }}>
              Select all that apply
            </span>
          )}
        </div>
        <div className="options">
          {question.options.map((opt, i) => {
            const selected =
              question.type === 'multi'
                ? answers[question.id]?.includes(i)
                : answers[question.id] === i
            return (
              <div
                className={'option' + (selected ? ' selected' : '')}
                key={i}
                onClick={() => selectOption(question, i)}
              >
                <span className="option-letter">{letters[i]}</span>
                <span>{opt}</span>
              </div>
            )
          })}
        </div>
      </div>

      <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 8 }}>
        <button className="btn btn-outline" disabled={current === 0} onClick={() => setCurrent((c) => c - 1)}>
          ← Previous
        </button>
        {current < allQuestions.length - 1 ? (
          <button className="btn btn-primary" onClick={() => setCurrent((c) => c + 1)}>
            Next →
          </button>
        ) : (
          <button className="btn btn-primary" onClick={submit}>
            Submit Section
          </button>
        )}
      </div>

      {/* Question navigator */}
      <div style={{ marginTop: 20 }}>
        <div style={{ color: 'var(--text-dim)', fontSize: '0.85rem', marginBottom: 8 }}>
          Answered {allQuestions.filter((q) => isAnswered(q)).length} / {allQuestions.length}
        </div>
        <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
          {allQuestions.map((q, i) => (
            <button
              key={q.id}
              onClick={() => setCurrent(i)}
              className="btn btn-outline"
              style={{
                padding: '6px 10px',
                background: isAnswered(q)
                  ? 'var(--primary)'
                  : '',
                color: isAnswered(q) ? '#062a26' : undefined,
                borderColor: current === i ? 'var(--accent)' : undefined,
              }}
            >
              {i + 1}
            </button>
          ))}
        </div>
      </div>

      <button className="btn btn-danger btn-block" style={{ marginTop: 20 }} onClick={submit}>
        Finish Early & See Score
      </button>
    </div>
  )
}
