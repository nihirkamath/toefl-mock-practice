import { useMemo, useState, useEffect, useCallback } from 'react'

// "Build a Sentence" (TOEFL 2026) word-shuffle task.
// Words in the bank are shuffled; the user builds a sentence by tapping words
// in order. Tapping a placed word removes it back to the bank.
export default function WordShuffle({ task, onSolved }) {
  const [pool, setPool] = useState([])
  const [selected, setSelected] = useState([])
  const [result, setResult] = useState(null) // null | 'needsMore' | 'correct' | 'wrong'
  const [checkCount, setCheckCount] = useState(0)

  const shuffled = useCallback(() => {
    const indices = task.wordGroups.map((_, i) => i)
    for (let i = indices.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1))
      ;[indices[i], indices[j]] = [indices[j], indices[i]]
    }
    return indices
  }, [task.wordGroups])

  useEffect(() => {
    setPool(shuffled())
    setSelected([])
    setResult(null)
    setCheckCount(0)
  }, [task.wordGroups, shuffled])

  const buildSentence = useMemo(
    () => selected.map((idx) => task.wordGroups[idx]).join(' '),
    [selected, task.wordGroups]
  )

  // Place a word into the sentence (appended in tap order).
  const addWord = (idx) => {
    if (result === 'correct') return
    setSelected((s) => [...s, idx])
    setPool((p) => p.filter((i) => i !== idx))
    setResult(null)
  }

  const removeWord = (idx) => {
    if (result === 'correct') return
    setResult(null)
    setSelected((s) => s.filter((i) => i !== idx))
    setPool((p) => [...p, idx])
  }

  const check = () => {
    if (result === 'correct') return
    if (selected.length !== task.wordGroups.length) {
      setResult('needsMore')
      return
    }
    const isCorrect = selected.every(
      (idx, pos) => task.wordGroups[pos] === task.wordGroups[idx]
    )
    setResult(isCorrect ? 'correct' : 'wrong')
    setCheckCount((c) => c + 1)
    if (isCorrect && onSolved) onSolved()
  }

  const resetAll = () => {
    setPool(shuffled())
    setSelected([])
    setResult(null)
    setCheckCount(0)
  }

  return (
    <div>
      <div
        className="sentence-tray"
        onClick={() => {
          /* container click no-op; chips handle their own clicks */
        }}
      >
        {selected.length === 0 ? (
          <span style={{ color: 'var(--text-dim)' }}>
            Tap the words below, in order, to build a correct sentence.
          </span>
        ) : (
          selected.map((idx) => (
            <button key={`s-${idx}`} className="chip" onClick={() => removeWord(idx)} title="Remove from sentence">
              {task.wordGroups[idx]}
            </button>
          ))
        )}
      </div>

      <div className="word-bank">
        {pool.length === 0 ? (
          <span style={{ color: 'var(--text-dim)' }}>All words placed. Check your answer.</span>
        ) : (
          pool.map((idx) => (
            <button
              key={`p-${idx}`}
              className="chip chip-bank"
              onClick={() => addWord(idx)}
              disabled={result === 'correct'}
            >
              {task.wordGroups[idx]}
            </button>
          ))
        )}
      </div>

      {result === 'needsMore' && (
        <p style={{ color: 'var(--warning)', fontWeight: 600 }}>
          You haven't placed every word yet. Add the remaining words, then check again.
        </p>
      )}

      {result === 'wrong' && (
        <div className="card feedback wrong" style={{ borderLeft: '4px solid var(--danger)' }}>
          <p style={{ margin: 0, color: 'var(--danger)', fontWeight: 700 }}>
            ✗ Not correct. The word order is wrong.
          </p>
          <p style={{ color: 'var(--text-dim)', margin: '6px 0 0' }}>
            Correct sentence: <em>{task.sentence}</em>
          </p>
        </div>
      )}

      {result === 'correct' && (
        <div className="card feedback correct" style={{ borderLeft: '4px solid var(--success)' }}>
          <p style={{ margin: 0, color: 'var(--success)', fontWeight: 700 }}>
            ✓ Correct! Well done.
          </p>
          <p style={{ color: 'var(--text-dim)', margin: '6px 0 0' }}>{task.explanation}</p>
        </div>
      )}

      <div className="control-row">
        <button className="btn btn-primary" onClick={check}>
          Check answer
        </button>
        <button className="btn btn-outline" onClick={resetAll}>
          Shuffle again
        </button>
        <span style={{ color: 'var(--text-dim)', alignSelf: 'center' }}>
          Placed: {selected.length} / {task.wordGroups.length} · Sentence: “{buildSentence}”
        </span>
      </div>
    </div>
  )
}
