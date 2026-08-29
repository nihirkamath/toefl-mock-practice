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
      'Read the passage about a proposed policy, then write a response. Passage: "A city council is considering a plan to replace a large downtown parking lot with a public park. Supporters argue the park would improve air quality and provide much-needed green space for residents. They also note that fewer parking spots would encourage the use of public transit, reducing traffic congestion." Now listen to the lecture: The professor challenges the plan, arguing that the park would actually increase congestion, because people who currently drive would still need parking and would be forced to circle the block. She also questions the air-quality benefit, since construction itself would release pollutants, and she points out that the funds could instead be used to upgrade the city\'s aging bus system. Summarize the points made in the lecture and explain how they cast doubt on specific points made in the reading.',
    wordTarget: 150,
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

export const writingInstructions = `This section measures your ability to write in an academic setting. The Integrated task asks you to summarize a lecture and explain how it relates to a reading passage (about 20 minutes). The Independent task asks you to write an essay expressing and supporting your opinion (about 30 minutes). Aim for 150-225 words on the integrated task and 300+ words on the independent essay.`
