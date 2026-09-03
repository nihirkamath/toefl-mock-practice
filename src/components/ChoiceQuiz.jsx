import { useMemo, useState, useEffect } from 'react'
import { scoreChoiceSet, estimateBand } from '../utils/scoring.js'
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

  const setTextAnswer = (q, text) => {
    if (finished) return
    setAnswers((prev) => ({ ...prev, [q.id]: text }))
  }

  const isQuestionCorrect = (q) => {
    const ans = answers[q.id]
    if (q.type === 'fill') {
      return q.correct
        .map((c) => c.toString().trim().toLowerCase())
        .includes((ans || '').toString().trim().toLowerCase())
    }
    return (
      Array.isArray(ans) && q.correct.length === ans.length && q.correct.every((c) => ans.includes(c))
    )
  }

  const renderQuestionAnswer = (q) => {
    if (q.type === 'fill') {
      // If the blank is rendered inline in the passage, show a hint instead.
      if (set && set.passage && set.passage.includes('⟦')) {
        return (
          <div className="card-soft" style={{ padding: 12, borderRadius: 10, color: 'var(--text-dim)' }}>
            Type the missing letters directly into the highlighted blank in the passage on the left.
          </div>
        )
      }
      return (
        <input
          type="text"
          className="fill-input"
          value={answers[q.id] || ''}
          onChange={(e) => setTextAnswer(q, e.target.value)}
          placeholder="Type the missing word"
          autoComplete="off"
          autoCapitalize="off"
          spellCheck="false"
        />
      )
    }
    const multi = q.type === 'multi'
    return (
      <div className="options">
        {q.options.map((opt, i) => {
          const selected = multi ? answers[q.id]?.includes(i) : answers[q.id] === i
          return (
            <div
              className={'option' + (selected ? ' selected' : '')}
              key={i}
              onClick={() => selectOption(q, i)}
            >
              <span className="option-letter">{letters[i]}</span>
              <span>{opt}</span>
            </div>
          )
        })}
      </div>
    )
  }

  const questionById = (id) => allQuestions.find((q) => q.id === id)

  const parseInlineBlanks = (text) => {
    const parts = []
    const re = /⟦([^⟧]+)⟧/g
    let last = 0
    let m
    while ((m = re.exec(text)) !== null) {
      if (m.index > last) parts.push({ type: 'text', value: text.slice(last, m.index) })
      const [id, before = '', after = ''] = m[1].split('|')
      parts.push({ type: 'blank', id, before, after })
      last = m.index + m[0].length
    }
    if (last < text.length) parts.push({ type: 'text', value: text.slice(last) })
    return parts
  }

  // Render a passage; if it contains inline blank markers (⟦id|before|after⟧),
  // render them as editable inputs with the visible context letters around them.
  const renderPassage = (set) => {
    if (!set.passage || !set.passage.includes('⟦')) {
      return renderContent(set)
    }
    const parts = parseInlineBlanks(set.passage)
    return (
      <div className="passage">
        {parts.map((p, i) => {
          if (p.type === 'text') return <span key={i}>{p.value}</span>
          const full = (questionById(p.id)?.correct[0] || '').length
          const missing = Math.max(2, full - p.before.length - p.after.length)
          return (
            <span key={i} className="inline-blank-wrap">
              {p.before && <span className="blank-context">{p.before}</span>}
              <input
                className="inline-blank"
                value={answers[p.id] || ''}
                onChange={(e) => setTextAnswer({ id: p.id }, e.target.value)}
                placeholder="…"
                size={Math.max(3, Math.min(10, missing))}
                maxLength={20}
                autoComplete="off"
                autoCapitalize="off"
                spellCheck="false"
                aria-label={`Fill in the blank for ${p.id}`}
              />
              {p.after && <span className="blank-context">{p.after}</span>}
            </span>
          )
        })}
      </div>
    )
  }

  const result = useMemo(() => {
    if (!finished) return null
    const scored = scoreChoiceSet(allQuestions, answers)
    return {
      ...scored,
      scaled: estimateBand(scored.percent),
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
          Correct: {result.correct} / {result.total} &nbsp;•&nbsp; Estimated band: {result.scaled}
          /6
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
            {renderPassage(set)}
            {set.questions.map((q) => (
              <div className="q-block" key={q.id}>
                <div className="q-ask">{q.question}</div>
                {q.type === 'fill' ? (
                  <div>
                    <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap', marginBottom: 6 }}>
                      <div style={{ flex: '1 1 200px' }}>
                        <div style={{ color: 'var(--text-dim)', fontSize: '0.85rem' }}>Your answer</div>
                        <div style={{ fontWeight: 600, padding: '2px 0' }}>
                          {answers[q.id] ? <strong>{answers[q.id]}</strong> : <em>— (blank)</em>}
                        </div>
                      </div>
                      <div style={{ flex: '1 1 200px' }}>
                        <div style={{ color: 'var(--text-dim)', fontSize: '0.85rem' }}>Correct answer</div>
                        <div style={{ fontWeight: 600, color: 'var(--success)', padding: '2px 0' }}>
                          {q.correct.join(' / ')}
                        </div>
                      </div>
                    </div>
                    <span className={'badge ' + (isQuestionCorrect(q) ? 'good' : 'low')}>
                      {isQuestionCorrect(q) ? '✓ Correct' : '✗ Incorrect'}
                    </span>
                  </div>
                ) : (
                  <div className="options">
                    {q.options.map((opt, i) => {
                      const isOptCorrect = q.correct.includes(i)
                      const isSelected =
                        q.type === 'multi'
                          ? answers[q.id]?.includes(i)
                          : answers[q.id] === i
                      let cls = 'option'
                      if (isOptCorrect) cls += ' correct-answer'
                      else if (isSelected) cls += ' wrong-answer'
                      return (
                        <div className={cls} key={i}>
                          <span className="option-letter">{letters[i]}</span>
                          <span>{opt}</span>
                          {isOptCorrect && <span style={{ marginLeft: 'auto' }}>✓</span>}
                          {isSelected && !isOptCorrect && (
                            <span style={{ marginLeft: 'auto' }}>✗</span>
                          )}
                        </div>
                      )
                    })}
                  </div>
                )}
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

  const answeredCount = allQuestions.filter((q) => isAnswered(q)).length
  const hasPassage = Boolean(set?.passage || set?.script)

  return (
    <div className="container">
      {/* Sticky exam toolbar */}
      <div className="test-toolbar">
        <div className="tb-info">
          {set?.title} <span style={{ color: 'var(--text-dim)', fontWeight: 500 }}>• {set?.topic}</span>
        </div>
        <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
          {timed && (
            <div className={'timer' + (remaining <= 60 ? ' danger' : remaining <= 180 ? ' warning' : '')}>
              ⏱ {formatTime(remaining)}
            </div>
          )}
          <button className="btn btn-outline" onClick={() => setTimedOff(true)} style={{ padding: '7px 12px' }}>
            {timedOff ? 'Paused' : 'Pause'}
          </button>
        </div>
      </div>

      {timed && !timedOff && (
        <div className="timebar">
          <div style={{ width: `${(remaining / totalSeconds) * 100}%` }} />
        </div>
      )}
      {timedOff && (
        <div className="card" style={{ marginBottom: 16 }}>
          Timer paused.
          <button className="btn btn-primary" style={{ marginLeft: 8 }} onClick={() => setTimedOff(false)}>
            Resume timer
          </button>
        </div>
      )}

      {hasPassage ? (
        <div className="split-pane">
          <div className="pane pane-passage">
            <div className="passage-title">{set.topic}</div>
            {renderPassage(set)}
          </div>
          <div className="pane">
            <div className="q-block">
              <div className="q-ask">
                Question {current + 1} of {allQuestions.length}: {question.question}
                {question.type === 'multi' && (
                  <span className="badge mid" style={{ marginLeft: 8 }}>
                    Select all that apply
                  </span>
                )}
                {question.type === 'fill' && (
                  <span className="badge mid" style={{ marginLeft: 8 }}>
                    Complete the word
                  </span>
                )}
              </div>
              {renderQuestionAnswer(question)}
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
          </div>
        </div>
      ) : (
        <div className="pane">
          {renderContent(set)}
          <div className="q-block">
            <div className="q-ask">
              Question {current + 1} of {allQuestions.length}: {question.question}
            </div>
            {renderQuestionAnswer(question)}
          </div>
        </div>
      )}

      {/* Question navigator */}
      <div style={{ marginTop: 20 }}>
        <div style={{ color: 'var(--text-dim)', fontSize: '0.85rem', marginBottom: 8 }}>
          Answered {answeredCount} / {allQuestions.length}
        </div>
        <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
          {allQuestions.map((q, i) => (
            <button
              key={q.id}
              onClick={() => setCurrent(i)}
              className="btn btn-outline"
              style={{
                padding: '7px 12px',
                background: isAnswered(q) ? 'var(--primary)' : 'var(--card)',
                color: isAnswered(q) ? '#fff' : undefined,
                borderColor: current === i ? 'var(--primary-strong)' : undefined,
                fontWeight: 700,
              }}
            >
              {i + 1}
            </button>
          ))}
        </div>
      </div>

      <button
        className="btn btn-danger btn-block"
        style={{ marginTop: 20, background: '#fff', border: '1px solid var(--danger)', color: 'var(--danger)' }}
        onClick={submit}
      >
        Finish Early & See Score
      </button>
    </div>
  )
}
