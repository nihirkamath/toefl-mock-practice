// Shared scoring helpers for TOEFL mock practice.

// Score a set of multiple-choice questions (reading or listening).
// Returns { correct, total, percent } for the given answers object.
export function scoreChoiceSet(questions, answers) {
  let correct = 0
  const total = questions.length
  questions.forEach((q) => {
    const ans = answers[q.id]
    const isCorrect =
      Array.isArray(ans) && q.correct.length === ans.length && q.correct.every((c) => ans.includes(c))
    if (isCorrect) correct += 1
  })
  const percent = total === 0 ? 0 : Math.round((correct / total) * 100)
  return { correct, total, percent }
}

// Map an accuracy percentage to an estimated 1-6 band, aligned to the 2026
// TOEFL iBT CEFR-based scale. This is an approximation for practice only.
export function estimateBand(percent) {
  const p = Math.max(0, Math.min(100, Math.round(percent || 0)))
  if (p >= 90) return 6 // C2
  if (p >= 78) return 5 // C1
  if (p >= 60) return 4 // B2
  if (p >= 45) return 3 // B1
  if (p >= 30) return 2 // A2
  return 1 // A1
}
