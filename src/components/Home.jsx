import { useNavigate } from 'react-router-dom'

const sections = [
  {
    id: 'reading',
    title: 'Reading',
    icon: '📖',
    desc: 'Timed academic passages with multiple-choice questions and explanations. 3 sets, 12 questions.',
  },
  {
    id: 'listening',
    title: 'Listening',
    icon: '🎧',
    desc: 'Lectures and conversations with transcript-based questions. 3 sets, 12 questions.',
  },
  {
    id: 'speaking',
    title: 'Speaking',
    icon: '🎤',
    desc: 'Timed independent and integrated prompts with preparation time, self-evaluation, and recording.',
  },
  {
    id: 'writing',
    title: 'Writing',
    icon: '✍️',
    desc: 'Integrated and independent essays with word counts, timers, and self-review checklists.',
  },
]

export default function Home() {
  const navigate = useNavigate()

  return (
    <div className="container">
      <h1>TOEFL Mock Practice</h1>
      <p className="lead">
        Practice all four TOEFL sections: Reading, Listening, Speaking, and Writing. Drill each
        section on its own, or take a full timed mock test. Track your scores over time.
      </p>

      <div className="mode-select">
        <button className="mode-btn" onClick={() => navigate('/mock')}>
          ▶ Start Full Timed Mock Test
        </button>
      </div>

      <h2 style={{ marginTop: 8 }}>Practice by Section</h2>
      <div className="grid">
        {sections.map((s) => (
          <div
            key={s.id}
            className="section-card"
            onClick={() => navigate(`/practice/${s.id}`)}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === 'Enter') navigate(`/practice/${s.id}`)
            }}
          >
            <div className="section-icon">{s.icon}</div>
            <div className="section-title">{s.title}</div>
            <div className="section-desc">{s.desc}</div>
          </div>
        ))}
      </div>
    </div>
  )
}
