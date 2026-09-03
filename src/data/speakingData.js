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
  {
    id: 'speaking-7',
    title: 'Independent Task 5',
    type: 'independent',
    prepTime: 15,
    speakTime: 45,
    prompt:
      'Some people prefer to celebrate large festivals and holidays in a public group setting. Others prefer to spend such occasions quietly with family or by themselves. Which approach do you prefer and why? Use reasons and examples to support your opinion.',
  },
  {
    id: 'speaking-8',
    title: 'Integrated Task 6',
    type: 'integrated',
    prepTime: 30,
    speakTime: 60,
    prompt:
      'Listen to a short biology lecture: the professor explains that many birds migrate long distances each year to find food and suitable conditions for breeding. As days grow shorter in autumn, changing light levels trigger hormones that make birds restless — called migratory restlessness — and they begin to store fat to fuel the journey. Summarize the professor\'s explanation of why birds migrate and how they prepare for the journey.',
  },
  {
    id: 'speaking-9',
    title: '2026 · Listen & Repeat 2',
    type: 'listen-repeat',
    prepTime: 0,
    speakTime: 12,
    prompt:
      'Listen & Repeat: "The professor asked the entire class to submit their drafts before the weekend." Repeat the sentence aloud as clearly as you can within the time allowed, matching the natural rhythm and pronunciation.',
  },
  {
    id: 'speaking-10',
    title: '2026 · Take an Interview 2',
    type: 'interview',
    prepTime: 0,
    speakTime: 45,
    prompt:
      'Interview question: "Describe a skill or activity that you worked hard to improve over time. What steps did you take, and what did you learn from the experience?" Respond naturally, as if speaking to an interviewer. The 2026 Speaking section has no preparation time — just listen and respond.',
  },
]

export const selfEvalCriteria = [
  'Delivery: Were you fluent and clear? Did you speak at a natural, steady pace?',
  'Language use: Did you use a range of vocabulary and correct grammar?',
  'Topic development: Did you fully address the prompt with reasons and examples?',
]

export const speakingInstructions = `This section measures your ability to speak on academic and everyday topics. Prepare briefly, then speak for the time allowed. After you finish, rate your own response on delivery, language use, and topic development. Ideally, record your answers for the most accurate score.`
