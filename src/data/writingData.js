// Writing section question bank.
// Two task types: independent (speculation/opinion essay) and integrated
// (reading + lecture + summarization).

export const writingTasks = [
  {
    id: 'writing-1',
    title: 'Integrated Writing Task',
    type: 'integrated',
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
]

export const writingInstructions = `This section measures your ability to write in English. The Write an Email task asks you to compose a short, natural reply to a real-world message (about 20 minutes). The Independent task asks you to write an essay expressing and supporting your opinion (about 30 minutes). Aim for a complete, well-organized reply of around 120 words on the email task and 300+ words on the essay.`
