// Writing section question bank.
// Task types:
//   'build'      -> Build a Sentence (2026): rearrange shuffled words into a sentence
//   'email'      -> Write an Email (2026): reply to a real-world message
//   'independent'-> essay expressing and supporting an opinion

export const writingTasks = [
  {
    id: 'writing-0',
    title: '2026 · Build a Sentence',
    type: 'build',
    time: 3,
    minutes: 3,
    prompt:
      'Arrange the words below into a grammatically correct sentence. Click a word in the bank to add it to the answer, and click any word in the answer to remove it. Click "Check answer" when you are ready to see whether your word order is correct.',
    wordGroups: ['the', 'library', 'will', 'stay', 'open', 'late', 'during', 'finals week'],
    sentence: 'the library will stay open late during finals week',
    explanation:
      'The correct sentence: "The library will stay open late during finals week."',
  },
  {
    id: 'writing-1',
    title: '2026 · Write an Email',
    type: 'email',
    time: 20,
    minutes: 20,
    prompt:
      'Write an Email. Read the message below, then write a reply. Message: "Hi there — I am planning a group study session for our history final next Friday, and I want to see if you can help. Could you bring your notes on the French Revolution chapter? Also, do you think we should reserve a study room in the library, or meet in the student center instead? Let me know what works for you. — Maya" In your reply, respond to Maya\'s request and answer her question. Use a friendly, natural tone and include at least one specific suggestion of your own about how to make the study session productive.',
    wordTarget: 120,
  },
  {
    id: 'writing-2',
    title: 'Independent Writing Task',
    type: 'independent',
    time: 30,
    minutes: 30,
    prompt:
      'Do you agree or disagree with the following statement? "Students should be required to do volunteer work in their community in order to graduate from high school." Use specific reasons and examples to support your position.',
    wordTarget: 300,
  },
  {
    id: 'writing-3',
    title: '2026 · Build a Sentence 2',
    type: 'build',
    time: 3,
    minutes: 3,
    prompt:
      'Arrange the words below into a grammatically correct sentence. Click a word in the bank to add it to the answer, and click any word in the answer to remove it. Click "Check answer" when you are ready to see whether your word order is correct.',
    wordGroups: ['many', 'students', 'prefer', 'to', 'study', 'in', 'the', 'morning'],
    sentence: 'many students prefer to study in the morning',
    explanation:
      'The correct sentence: "Many students prefer to study in the morning."',
  },
  {
    id: 'writing-4',
    title: '2026 · Write an Email 2',
    type: 'email',
    time: 20,
    minutes: 20,
    prompt:
      'Write an Email. Read the message below, then write a reply. Message: "Hi — I noticed you signed up for the campus bicycle repair workshop this Saturday. I cannot make it anymore because of a family commitment, and they let you transfer a registration to a friend. Would you be interested in taking my spot? It starts at 10 AM in the student center courtyard. Let me know soon! — Priya" In your reply, accept or decline Priya\'s offer, and, if you accept, say which part of the workshop you are most excited about. Use a friendly, natural tone.',
    wordTarget: 100,
  },
  {
    id: 'writing-5',
    title: 'Independent Writing Task 2',
    type: 'independent',
    time: 30,
    minutes: 30,
    prompt:
      'Do you agree or disagree with the following statement? "It is better to work in a team than to work alone." Use specific reasons and examples to support your position.',
    wordTarget: 300,
  },
]

export const writingInstructions = `This section measures your ability to write in English. The Build a Sentence task asks you to arrange shuffled words into a correct sentence. The Write an Email task asks you to compose a short, natural reply to a real-world message (about 20 minutes). The Independent task asks you to write an essay expressing and supporting your opinion (about 30 minutes).`
