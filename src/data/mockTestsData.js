// Mock test directory data.
// Each mock describes a practice test; `type` routes to the corresponding flow:
//   'full'    -> full mock test (/mock)
//   'section' -> section practice (/practice/:section)
export const mockTests = [
  {
    id: 'mock-1',
    name: 'Mock Test 1',
    desc: 'General proficiency full-length test covering all four sections in the 2026 format.',
    type: 'full',
    tags: ['Reading', 'Listening', 'Writing', 'Speaking'],
    level: 'Mixed',
    estTime: '~90 min',
  },
  {
    id: 'mock-2',
    name: 'Mock Test 2',
    desc: 'Balanced difficulty full test. Good for benchmarking your current band score.',
    type: 'full',
    tags: ['Reading', 'Listening', 'Writing', 'Speaking'],
    level: 'Mixed',
    estTime: '~90 min',
  },
  {
    id: 'mock-3',
    name: 'Mock Test 3',
    desc: 'Challenging full test to push toward the C1–C2 band.',
    type: 'full',
    tags: ['Reading', 'Listening', 'Writing', 'Speaking'],
    level: 'Hard',
    estTime: '~90 min',
  },
  {
    id: 'reading-1',
    name: 'Reading Focus',
    desc: 'Academic passages, daily-life texts, and complete-the-words tasks.',
    type: 'section',
    section: 'reading',
    tags: ['Reading'],
    level: 'Mixed',
    estTime: '~10 min',
  },
  {
    id: 'listening-1',
    name: 'Listening Focus',
    desc: 'Lectures, conversations, and listen-and-repeat style practice.',
    type: 'section',
    section: 'listening',
    tags: ['Listening'],
    level: 'Mixed',
    estTime: '~8 min',
  },
  {
    id: 'writing-1',
    name: 'Writing Focus',
    desc: 'Integrated and independent essays, including the new email-writing task.',
    type: 'section',
    section: 'writing',
    tags: ['Writing'],
    level: 'Mixed',
    estTime: '~50 min',
  },
  {
    id: 'speaking-1',
    name: 'Speaking Focus',
    desc: 'Interview-style prompts and listen-and-repeat speaking practice.',
    type: 'section',
    section: 'speaking',
    tags: ['Speaking'],
    level: 'Mixed',
    estTime: '~10 min',
  },
]

export const bandGuide = [
  { band: '6', label: 'C2 · Mastery', color: 'good' },
  { band: '5', label: 'C1 · Advanced', color: 'good' },
  { band: '4', label: 'B2 · Upper Intermediate', color: 'mid' },
  { band: '3', label: 'B1 · Intermediate', color: 'mid' },
  { band: '2', label: 'A2 · Elementary', color: 'low' },
  { band: '1', label: 'A1 · Beginner', color: 'low' },
]
