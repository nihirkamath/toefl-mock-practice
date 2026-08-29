// Speaking section question bank.
// Tasks have a preparation time and a speaking/response time in seconds.
// Self-evaluation criteria help the user score their recorded response.

export const speakingTasks = [
  {
    id: 'speaking-1',
    title: 'Independent Task 1',
    type: 'independent',
    prepTime: 15,
    speakTime: 45,
    prompt:
      'Some universities require students to take classes in many different subjects before they specialize in one field. Other universities allow students to focus on a single subject from the beginning. Which approach do you think is better for students? Use reasons and examples to support your opinion.',
  },
  {
    id: 'speaking-2',
    title: 'Independent Task 2',
    type: 'independent',
    prepTime: 15,
    speakTime: 45,
    prompt:
      'Do you agree or disagree with the following statement? "People today have more free time than people did in the past." Use specific reasons and examples to support your answer.',
  },
  {
    id: 'speaking-3',
    title: 'Integrated Task 3',
    type: 'integrated',
    prepTime: 30,
    speakTime: 60,
    prompt:
      'Read the announcement your campus is considering: "Beginning next semester, the library will remain open until 2:00 AM during finals week." Then listen to two students discussing it: one supports the change, saying students need quiet late-night study space before exams; the other opposes it, arguing the extra hours would require hiring more staff and raising student fees. Summarize the announcement and state the man\'s opinion about it, and explain the reasons he gives for that opinion.',
  },
  {
    id: 'speaking-4',
    title: 'Independent Task 4',
    type: 'independent',
    prepTime: 15,
    speakTime: 45,
    prompt:
      'Describe a skill you have learned that was difficult to master. Explain why it was challenging and what you did to learn it. Include details and examples.',
  },
  {
    id: 'speaking-5',
    title: '2026 · Take an Interview',
    type: 'interview',
    prepTime: 0,
    speakTime: 45,
    prompt:
      'Interview question: "Tell us about a time you had to work with someone you disagreed with. What happened, and how did you handle it?" Respond naturally, as if speaking to an interviewer. The 2026 Speaking section has no preparation time — just listen and respond.',
  },
  {
    id: 'speaking-6',
    title: '2026 · Listen & Repeat',
    type: 'listen-repeat',
    prepTime: 0,
    speakTime: 12,
    prompt:
      'Listen & Repeat: "The results of the experiment were more complicated than the researchers originally expected." Repeat the sentence aloud as clearly as you can within the time allowed, matching the natural rhythm and pronunciation.',
  },
]

export const selfEvalCriteria = [
  'Delivery: Were you fluent and clear? Did you speak at a natural, steady pace?',
  'Language use: Did you use a range of vocabulary and correct grammar?',
  'Topic development: Did you fully address the prompt with reasons and examples?',
]

export const speakingInstructions = `This section measures your ability to speak on academic and everyday topics. Prepare briefly, then speak for the time allowed. After you finish, rate your own response on delivery, language use, and topic development. Ideally, record your answers for the most accurate score.`
