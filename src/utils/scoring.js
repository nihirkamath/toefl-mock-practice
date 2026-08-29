// Shared scoring helpers for TOEFL mock practice.

// Score a set of questions (reading or listening).
// Supports multiple-choice ('single', 'multi') and fill-in-the-blank ('fill').
// For 'single'/'multi', `answers` stores selected option index(es) and q.correct
// stores the correct option index(es). For 'fill', `answers` stores the typed
// text and q.correct is an array of accepted spellings (compared case-insensitively).
// Returns { correct, total, percent } for the given answers object.
export function scoreChoiceSet(questions, answers) {
  let correct = 0
  const total = questions.length
  questions.forEach((q) => {
    const ans = answers[q.id]
    let isCorrect = false
    if (q.type === 'fill') {
      const typed = (ans || '').toString().trim().toLowerCase()
      isCorrect = q.correct.some((c) => c.toString().trim().toLowerCase() === typed)
    } else {
      isCorrect =
        Array.isArray(ans) && q.correct.length === ans.length && q.correct.every((c) => ans.includes(c))
    }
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
