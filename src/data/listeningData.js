// Listening section question bank.
// Real TOEFL listening uses audio. This practice bank includes a "script"
// that simulates the audio content so the answer can be determined. The
// player UI shows the script as a simulated transcript that can be revealed.

export const listeningSets = [
  {
    id: 'listening-1',
    title: 'Lecture 1',
    topic: 'Biology Lecture: The Language of Bees',
    script: `Professor: Today we're going to talk about how honeybees communicate. Contrary to what many people assume, bees do not rely on sound. Instead, they use something called the waggle dance. When a foraging bee returns to the hive, it performs a series of movements, and the direction and duration of those movements tell the other bees where to find food.

    Let me explain. The bee moves in a figure-eight pattern. The straight run in the middle of the dance is the key. The angle of that straight run relative to the vertical is the same as the angle of the food source relative to the sun. And the duration of the dance, the number of waggles, indicates the distance to the food — the longer the dance, the farther away the food is.

    Now here's an interesting point. This dance is remarkably precise, but it's not infallible. Environmental factors, like the wind, can distort the information. What's more, young bees that have never been outside the hive can misinterpret the dance. But researchers have found that experienced foragers are remarkably accurate, and they seem to be able to correct for distortion.

    So although the waggle dance is a fairly simple form of communication compared to human language, it demonstrates that animal communication can be quite complex and highly adapted to survival needs.`,
    questions: [
      {
        id: 'l1q1',
        type: 'single',
        question: 'What is the main topic of the lecture?',
        options: [
          'The roles of different bees in a hive',
          'How honeybees communicate through the waggle dance',
          'The effects of wind on bee migration',
          'The differences between bees and wasps',
        ],
        correct: [1],
        explanation: 'The entire lecture focuses on how bees use the waggle dance to communicate about food.',
      },
      {
        id: 'l1q2',
        type: 'single',
        question: 'According to the professor, what does the angle of the straight run in the dance indicate?',
        options: [
          'The distance to the food source',
          'The type of flower where food was found',
          'The direction of the food relative to the sun',
          'The age of the foraging bee',
        ],
        correct: [2],
        explanation:
          'The professor says the angle of the straight run is the same as the angle of the food source relative to the sun.',
      },
      {
        id: 'l1q3',
        type: 'single',
        question: 'Why does the professor mention young bees that have never been outside the hive?',
        options: [
          'To point out that the dance is not always perfectly accurate',
          'To show that young bees produce more honey',
          'To explain why the dance is performed in a figure-eight pattern',
          'To argue that bees cannot communicate at all',
        ],
        correct: [0],
        explanation:
          'The professor mentions young bees to illustrate that the waggle dance is not infallible and can be misinterpreted.',
      },
      {
        id: 'l1q4',
        type: 'single',
        question: 'What can be inferred about experienced foraging bees?',
        options: [
          'They communicate only through sounds.',
          'They are able to correct for distortions in the information.',
          'They never perform the waggle dance.',
          'They rely on the wind to guide them back to the hive.',
        ],
        correct: [1],
        explanation:
          'The professor states that experienced foragers are accurate and seem able to correct for distortion.',
      },
      {
        id: 'l1q5',
        type: 'single',
        question: 'According to the professor, what does the duration of the dance indicate?',
        options: [
          'The type of flower the food came from',
          'The number of bees in the hive',
          'The distance to the food source',
          'The temperature outside the hive',
        ],
        correct: [2],
        explanation:
          'The professor says the duration of the dance indicates the distance — the longer the dance, the farther away the food is.',
      },
    ],
  },
  {
    id: 'listening-2',
    title: 'Lecture 2',
    topic: 'History Lecture: The Silk Road',
    script: `Speaker: Good morning. Today we'll be considering the Silk Road, the network of trade routes that linked China with the Mediterranean world. I want to correct a common misconception first. The Silk Road was not a single road, and it was not used only for silk. In fact, it was a vast web of routes connecting many cultures, and it carried spices, glass, horses, gold, and ideas alongside textiles.

    One thing I want to emphasize is the exchange of ideas. Along with goods, the routes carried religions, technologies, and artistic styles. Buddhism, for example, traveled from India to China and beyond largely through these networks. Paper-making technology, invented in China, eventually reached the West along these same paths.

    Now, the Silk Road flourished at different times. Its most famous period was when the Mongols established a vast empire in the thirteenth century, which made travel across the continent much safer — and safe travel meant more trade. However, the routes began to decline in importance when maritime trade became cheaper and more efficient, shifting global commerce toward the oceans.`,
    questions: [
      {
        id: 'l2q1',
        type: 'single',
        question: 'What misconception about the Silk Road does the speaker correct?',
        options: [
          'That it was used only for silk and was a single road',
          'That it was located entirely in China',
          'That it operated only during the twentieth century',
          'That it was discovered by the Mongols',
        ],
        correct: [0],
        explanation:
          'The speaker clarifies it was not a single road and was not used only for silk.',
      },
      {
        id: 'l2q2',
        type: 'single',
        question: 'Which of the following is mentioned as being carried along the routes besides silk?',
        options: ['Spices, glass, and ideas', 'Books and paper only', 'Gold and silk only', 'Horses and weapons'],
        correct: [0],
        explanation:
          'The speaker lists spices, glass, horses, gold, and ideas as carried goods beyond silk.',
      },
      {
        id: 'l2q3',
        type: 'single',
        question: 'Why did the Silk Road flourish most during the thirteenth century?',
        options: [
          'Because paper had just been invented.',
          'Because the Mongol Empire made travel across the continent safer.',
          'Because maritime trade had collapsed.',
          'Because Buddhism was introduced to China.',
        ],
        correct: [1],
        explanation:
          'The speaker says the Mongol Empire made travel safer, and safer travel meant more trade.',
      },
      {
        id: 'l2q4',
        type: 'single',
        question: 'What caused the decline in importance of the Silk Road routes?',
        options: [
          'The invention of the printing press.',
          'The rise of cheaper and more efficient maritime trade.',
          'The fall of the Mongol Empire only.',
          'A ban on the exchange of ideas.',
        ],
        correct: [1],
        explanation:
          'The speaker states the routes declined when maritime trade became cheaper and more efficient.',
      },
      {
        id: 'l2q5',
        type: 'single',
        question: 'Which of the following traveled along the routes as an example of the exchange of ideas?',
        options: [
          'The printing press',
          'Buddhism and paper-making technology',
          'The Latin language',
          'Maritime navigation charts',
        ],
        correct: [1],
        explanation:
          'The speaker mentions Buddhism traveling from India to China and paper-making technology reaching the West along the routes.',
      },
    ],
  },
  {
    id: 'listening-3',
    title: 'Conversation 1',
    topic: 'Campus Conversation: Library Research Help',
    script: `Student: Hi, I'm a bit overwhelmed about a research paper for my environmental science class. I have to write about renewable energy, but I'm not sure where to begin finding sources.

    Librarian: No problem, that's what I'm here for. First, let me suggest the library's subject guides. They organize the best databases by topic, so you can skip a lot of the guesswork. For environmental science, I'd start with the GreenFile database.

    Student: GreenFile? I haven't heard of that one.

    Librarian: It's focused specifically on environmental topics, so you'll get more relevant results than a general search engine. Also, when you find a good article, check its reference list — you can work backward to find older, foundational studies.

    Student: That makes sense. What about the deadline? I have about three weeks, is there a schedule you'd recommend?

    Librarian: Absolutely. I'd spend the first week gathering and skimming sources, the second week outlining and writing the first draft, and the final week revising and citing. And if you hit a wall, come back — I'd be happy to help you refine your search terms anytime before closing.`,
    questions: [
      {
        id: 'l3q1',
        type: 'single',
        question: 'What problem does the student have?',
        options: [
          'She has missed the class deadline.',
          'She does not know how to begin finding sources for a research paper.',
          'She is trying to change her major.',
          'She cannot log in to the university website.',
        ],
        correct: [1],
        explanation: 'The student says she is overwhelmed and unsure where to begin finding sources.',
      },
      {
        id: 'l3q2',
        type: 'single',
        question: 'What does the librarian suggest the student use first?',
        options: [
          'A general web search engine',
          'The library\'s subject guides and the GreenFile database',
          'A list of printed encyclopedias',
          'The student\'s lecture notes',
        ],
        correct: [1],
        explanation:
          'The librarian recommends the subject guides and starting with the GreenFile database.',
      },
      {
        id: 'l3q3',
        type: 'single',
        question: 'What technique does the librarian suggest to find foundational studies?',
        options: [
          'Reading only the most recent articles',
          'Checking an article\'s reference list to work backward',
          'Interviewing professors in the department',
          'Searching by author name only',
        ],
        correct: [1],
        explanation:
          'The librarian says to check the reference list of a good article to find older foundational studies.',
      },
      {
        id: 'l3q4',
        type: 'single',
        question: 'According to the librarian, what should the student do during the first week?',
        options: [
          'Write the entire paper',
          'Gather and skim sources',
          'Edit the final bibliography',
          'Present the paper to the class',
        ],
        correct: [1],
        explanation:
          'The librarian recommends spending the first week gathering and skimming sources.',
      },
      {
        id: 'l3q5',
        type: 'single',
        question: 'What does the librarian offer to help the student with before closing?',
        options: [
          'Choosing a new research topic',
          'Refining her search terms',
          'Writing the conclusion for her',
          'Ordering a printed copy of the paper',
        ],
        correct: [1],
        explanation:
          'The librarian says she would be happy to help the student refine her search terms anytime before closing.',
      },
    ],
  },
  {
    id: 'listening-4',
    title: 'Lecture 3',
    topic: 'Economics Lecture: Opportunity Cost',
    script: `Professor: Today I'd like to introduce a concept central to economics: opportunity cost. Put simply, the opportunity cost of a choice is the value of the best alternative you gave up when you made that choice. Every time we decide to do one thing, we are quietly deciding not to do something else, and the value of that something else is the cost of our decision.

    Let's use a familiar example. Imagine you have a free Saturday afternoon and exactly two appealing options: you can either go to a concert with friends, or you can study for an important exam. If you go to the concert, the opportunity cost is not the price of the ticket — it's the value of the studying you decided not to do, such as the higher grade you might have earned. Notice that opportunity cost is about the next best alternative, not about all the alternatives combined.

    This way of thinking matters for real decisions. When a city decides to spend its budget on a new stadium, the opportunity cost is the other public services, like schools or hospitals, that the money could have funded instead. Economists stress that every choice, whether personal or public, carries an opportunity cost, so the real judgment in decision-making is comparing what you gain versus what you give up.`,
    questions: [
      {
        id: 'l4q1',
        type: 'single',
        question: 'What is the main topic of the lecture?',
        options: [
          'How cities build new stadiums',
          'The concept of opportunity cost in decision-making',
          'How to budget for a concert',
          'The difference between wants and needs',
        ],
        correct: [1],
        explanation:
          'The lecture defines opportunity cost and applies it to personal and public decisions.',
      },
      {
        id: 'l4q2',
        type: 'single',
        question: 'According to the professor, what is the opportunity cost of going to the concert?',
        options: [
          'The price of the concert ticket',
          'The value of the studying you gave up',
          'The combined value of every other activity',
          'The cost of the exam fee',
        ],
        correct: [1],
        explanation:
          'The professor says opportunity cost is the value of the best (next best) alternative given up — here, the studying — not the ticket price.',
      },
      {
        id: 'l4q3',
        type: 'single',
        question: 'When a city spends its budget on a new stadium, what is an example of its opportunity cost?',
        options: [
          'The public services, such as schools, that the money could have funded',
          'The number of seats in the stadium',
          'The taxes paid by stadium staff',
          'The maintenance of the existing stadium',
        ],
        correct: [0],
        explanation:
          'The professor uses schools and hospitals as public services the stadium money could have funded instead.',
      },
      {
        id: 'l4q4',
        type: 'single',
        question: 'Which statement best reflects the professor\'s main point about decision-making?',
        options: [
          'Every decision carries an opportunity cost that involves comparing gains and what is given up.',
          'Opportunity cost only applies to large organizational decisions.',
          'The best decision is always the one with the lowest ticket price.',
          'Opportunity cost is irrelevant when choices are inexpensive.',
        ],
        correct: [0],
        explanation:
          'The professor concludes that every choice carries an opportunity cost, so real judgment involves comparing what you gain against what you give up.',
      },
    ],
  },
]

export const listeningInstructions = `This section measures your ability to understand spoken English. You will hear lectures and conversations. After each one, answer the questions. In this practice version, listen to or read the simulated transcript, then answer the questions. You can play or reveal the transcript once before answering.`
