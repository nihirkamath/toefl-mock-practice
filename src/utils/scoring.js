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

// Compute an estimated scaled TOEFL-like score for a section.
// Reading and Listening each use a raw-to-scaled style conversion.
// This is an approximation for practice purposes only.
export function estimateScaledScore(percent, category) {
  // Rough mapping mimicking TOEFL section ranges:
  // Reading 0-30, Listening 0-30, Speaking 0-30, Writing 0-30
  const rounded = Math.max(0, Math.min(100, Math.round(percent)))
  if (category === 'reading' || category === 'listening') {
    // turn percent into a 0-30 band
    return Math.round((rounded / 100) * 30)
  }
  return Math.round((rounded / 100) * 30)
}
