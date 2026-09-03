// Reading section question bank.
// Each set has a passage and an array of questions.
// Question types: single-choice (single), multiple-selection (multi), and
// an insert-sentence type (insert). `correct` stores correct option indexes.

export const readingSets = [
  {
    id: 'reading-1',
    title: 'Passage 1',
    topic: 'The Role of Honeybees in Pollination',
    passage: `Honeybees are among the most important pollinators on the planet, and their role extends far beyond the honey they produce. When a bee visits a flower to collect nectar, pollen grains stick to the fine hairs on its body. As the bee moves from one bloom to the next, some of this pollen is transferred to the female parts of other flowers, a process known as cross-pollination. This exchange is essential for many crops, including almonds, apples, and blueberries, which depend almost entirely on insect pollination to produce fruit.

The relationship between bees and flowering plants is mutually beneficial and has evolved over millions of years. Plants provide bees with food in the form of nectar and pollen, while bees ensure the plants can reproduce. Yet this delicate balance is under threat. In recent decades, beekeepers worldwide have reported severe losses of colonies, a phenomenon often attributed to a combination of factors including pesticides, habitat loss, parasites, and climate change. Researchers emphasize that declines in pollinator populations could have serious consequences for global food security, since a large share of the world's food supply depends, directly or indirectly, on pollinators.`,
    questions: [
      {
        id: 'r1q1',
        type: 'single',
        question: 'According to paragraph 1, which of the following best describes how cross-pollination occurs?',
        options: [
          'Bees consume pollen directly as their main food source.',
          'Pollen on a bee is transferred to the female parts of other flowers as the bee moves between blooms.',
          'Flowers release pollen into the air, which is carried by wind to distant plants.',
          'Bees carry seeds from one tree to another and plant them in new soil.',
        ],
        correct: [1],
        explanation:
          'The passage states that pollen on the bee is transferred to the female parts of other flowers as the bee moves from one bloom to the next.',
      },
      {
        id: 'r1q2',
        type: 'single',
        question: 'The phrase "mutually beneficial" in paragraph 2 is closest in meaning to:',
        options: [
          'profitable for both sides',
          'harmless to both sides',
          'dependent on a third species',
          'competitive between the two',
        ],
        correct: [0],
        explanation:
          '"Mutually beneficial" describes a relationship that helps both participants, which here is the bees and the plants.',
      },
      {
        id: 'r1q3',
        type: 'single',
        question: 'Which of the following is NOT mentioned as a factor threatening bee colonies?',
        options: ['Pesticides', 'Habitat loss', 'Export of honey to other countries', 'Climate change'],
        correct: [2],
        explanation:
          'The passage lists pesticides, habitat loss, parasites, and climate change. Export of honey is not mentioned as a threat.',
      },
      {
        id: 'r1q4',
        type: 'single',
        question: 'Why do researchers consider declines in pollinator populations particularly serious?',
        options: [
          'Because bees are the only insects that produce honey.',
          'Because a large share of the world food supply depends on pollinators.',
          'Because beekeepers would lose their industry entirely.',
          'Because cross-pollination only occurs in almond orchards.',
        ],
        correct: [1],
        explanation:
          'The final sentence notes that declines could harm global food security, since much of the food supply depends on pollinators.',
      },
    ],
  },
  {
    id: 'reading-2',
    title: 'Passage 2',
    topic: 'The Development of the Printing Press',
    passage: `Before the printing press, books were copied by hand, making them rare, expensive, and available only to the wealthy or to religious institutions. The arrival of movable type printing in the fifteenth century transformed this situation dramatically. The printing press allowed texts to be produced quickly and in much larger quantities, which greatly reduced their cost. As a result, literacy began to spread beyond the clergy and the nobility, and new ideas could reach a far wider audience than ever before.

The consequences were not limited to the spread of literacy. The ability to reproduce texts cheaply encouraged the standardization of language, since printers needed consistent spelling and grammar to produce uniform editions. It also fueled religious and scientific change; the rapid circulation of books challenged traditional sources of authority and made it easier for scholars across Europe to share findings and build upon one another's work. Some historians argue that without the printing press, the pace of scientific and cultural progress in Europe would have been far slower.`,
    questions: [
      {
        id: 'r2q1',
        type: 'single',
        question: 'According to paragraph 1, what was one immediate effect of the printing press on books?',
        options: [
          'They became more expensive and rare.',
          'They could be produced more quickly and in larger quantities at lower cost.',
          'They were printed exclusively in Latin.',
          'They were no longer read by anyone except the clergy.',
        ],
        correct: [1],
        explanation:
          'The passage states printing allowed texts to be produced quickly and in larger quantities, which greatly reduced their cost.',
      },
      {
        id: 'r2q2',
        type: 'single',
        question: 'The word "uniform" in paragraph 2 is closest in meaning to:',
        options: ['standardized and consistent', 'complex and elaborate', 'old-fashioned and rare', 'illegal and secret'],
        correct: [0],
        explanation: '"Uniform" here means consistent and standardized, which printers needed for their editions.',
      },
      {
        id: 'r2q3',
        type: 'single',
        question: 'Which of the following is cited in paragraph 2 as a consequence of cheap reproduction of texts?',
        options: [
          'The abandonment of religious institutions entirely.',
          'The standardization of language and faster sharing of scholarly work.',
          'A decline in literacy rates across Europe.',
          'The elimination of all forms of censorship.',
        ],
        correct: [1],
        explanation:
          'The passage mentions standardization of language and easier sharing of scholarly findings and research.',
      },
      {
        id: 'r2q4',
        type: 'single',
        question: 'Why do some historians believe scientific progress would have been slower without the printing press?',
        options: [
          'Because scientists depend on handwritten notes to work.',
          'Because faster circulation of books allowed scholars to build on each other\'s work.',
          'Because printed books are more accurate than handwritten ones.',
          'Because the printing press was invented by prominent scientists.',
        ],
        correct: [1],
        explanation:
          'Scholars could share findings and build on one another\'s work thanks to the rapid circulation of printed books.',
      },
    ],
  },
  {
    id: 'reading-3',
    title: 'Passage 3',
    topic: 'Urban Green Spaces and Public Health',
    passage: `Cities are often described as concrete jungles, yet the parks, gardens, and tree-lined streets that break up the built environment play a surprisingly large role in human well-being. Studies have linked access to green space with lower levels of stress, improved mood, and greater opportunities for physical activity. Simply viewing nature from a window has been shown to shorten recovery times for hospital patients, suggesting that the benefits are not only physical but also psychological.

Urban planners have begun to treat green spaces not as an afterthought but as critical infrastructure. Trees absorb rainwater and reduce flooding, moderate city temperatures, and improve air quality by filtering pollutants. Well-designed green areas also provide gathering places that strengthen community ties. However, researchers caution that the location of these spaces matters; parks that are far from where people live or difficult to reach are far less effective, and unequal access can widen health disparities between neighborhoods.`,
    questions: [
      {
        id: 'r3q1',
        type: 'single',
        question: 'Which of the following is describes as a benefit of green space in paragraph 1?',
        options: [
          'Increasing the cost of housing in city centers.',
          'Lowering stress levels and encouraging physical activity.',
          'Requiring fewer roads and highways.',
          'Eliminating the need for hospitals.',
        ],
        correct: [1],
        explanation:
          'Paragraph 1 links green space to lower stress, improved mood, and greater opportunities for physical activity.',
      },
      {
        id: 'r3q2',
        type: 'single',
        question: 'The example of hospital patients recovering faster when viewing nature supports the claim that benefits of green space are:',
        options: [
          'limited to wealthy neighborhoods',
          'purely economic',
          'not only physical but also psychological',
          'the result of modern medicine alone',
        ],
        correct: [2],
        explanation:
          'The example is given to show that benefits are psychological as well as physical.',
      },
      {
        id: 'r3q3',
        type: 'single',
        question: 'According to paragraph 2, one environmental benefit of trees in cities is:',
        options: [
          'They increase the temperature of city streets.',
          'They absorb rainwater and filter pollutants from the air.',
          'They block all sunlight, saving energy.',
          'They produce most of the city\'s fresh water.',
        ],
        correct: [1],
        explanation:
          'Trees absorb rainwater, moderate temperatures, and improve air quality by filtering pollutants.',
      },
      {
        id: 'r3q4',
        type: 'single',
        question: 'What caution do researchers offer about green spaces?',
        options: [
          'They are useless if they contain too many trees.',
          'Location and ease of access determine how effective they are.',
          'They should be built only in rural areas.',
          'They reduce property values in all neighborhoods.',
        ],
        correct: [1],
        explanation:
          'Researchers note that parks must be close to where people live; unequal access can widen health disparities.',
      },
    ],
  },
  {
    id: 'reading-4',
    title: 'Passage 4 · Daily Life',
    topic: 'Campus Email: Library Hours Update',
    passage: `Dear Students,

We are writing to let you know about a change to the library's opening hours during the final examination period, which runs from May 1 to May 15.

Starting Monday, May 1, the main library will remain open until 2:00 AM on weekdays, and until midnight on weekends. The 24-hour study lounge on the ground floor will be open around the clock throughout this period, and extra study desks will be added in reading rooms A and B.

Please note that the printers and scanning stations will be taken offline for maintenance between 11:00 PM and 12:30 AM nightly. We recommend that you save your work to the cloud before printing if you plan to visit late in the evening.

The library will return to its regular hours on May 16. If you have questions or need assistance, please stop by the information desk or email us at library@example.edu.

Best regards,
The University Library Team`,
    questions: [
      {
        id: 'r4q1',
        type: 'single',
        question: 'According to the email, how late will the library stay open on weekdays during finals?',
        options: ['Until midnight', 'Until 2:00 AM', 'Until 1:00 AM', 'Until the 24-hour lounge closes'],
        correct: [1],
        explanation: 'The email says the main library will remain open until 2:00 AM on weekdays.',
      },
      {
        id: 'r4q2',
        type: 'single',
        question: 'What is one reason a late-night visitor should save work to the cloud before printing?',
        options: [
          'Print stations close permanently on May 1.',
          'Printers are offline for maintenance between 11:00 PM and 12:30 AM.',
          'The library charges more to print after midnight.',
          'The 24-hour lounge has no printers at all.',
        ],
        correct: [1],
        explanation:
          'The email warns that printers are taken offline for maintenance between 11:00 PM and 12:30 AM nightly.',
      },
      {
        id: 'r4q3',
        type: 'single',
        question: 'Which of the following is true about the 24-hour study lounge?',
        options: [
          'It closes at 2:00 AM like the main library.',
          'It will be open around the clock during finals.',
          'It is only available to graduate students.',
          'It will close entirely during the exam period.',
        ],
        correct: [1],
        explanation:
          'The email states the 24-hour study lounge will be open around the clock throughout the exam period.',
      },
      {
        id: 'r4q4',
        type: 'single',
        question: 'According to the email, what will be added in reading rooms A and B during finals?',
        options: [
          'New printers and scanners',
          'Extra study desks',
          'Snack vending machines',
          'Additional staff offices',
        ],
        correct: [1],
        explanation:
          'The email says extra study desks will be added in reading rooms A and B during the exam period.',
      },
      {
        id: 'r4q5',
        type: 'single',
        question: 'When will the library return to its regular hours?',
        options: ['May 2', 'May 15', 'May 16', 'June 1'],
        correct: [2],
        explanation:
          'The email states the library will return to its regular hours on May 16.',
      },
    ],
  },
  {
    id: 'reading-5',
    title: 'Complete the Words · Daily Life',
    topic: 'Library Notice',
    passage: `Dear Students,

The library will be closed for its annual ⟦r5q1|mainten|⟧ on the first Monday of next month so that staff can update the catalog and perform routine repairs. During this time, online access to journals and databases will not be affected, so you can continue to research from home.

Please note that all items due on that day will have their due dates ⟦r5q2||ended⟧ by two weeks, and no fines will be applied. If you have any questions about this change, please contact the front desk. We ⟦r5q3|apo|ze⟧ for any inconvenience this may cause and thank you for your understanding.

Those who have reserved study rooms or booked ⟦r5q4|eq|ment⟧ for the day will receive a ⟦r5q5|conf|tion⟧ by email, and their bookings will be moved to the following week automatically. If you need to borrow books, we ⟦r5q6|enc|ge⟧ you to do so before the closing date, since returns will not be expected until the library reopens.

The University Library`,
    questions: [
      {
        id: 'r5q1',
        type: 'fill',
        question:
          'Type the missing letters to complete the word in the passage: "The library will be closed for its annual [?]"',
        correct: ['maintenance'],
        explanation: 'The blank forms the word "maintenance".',
      },
      {
        id: 'r5q2',
        type: 'fill',
        question:
          'Type the missing letters to complete the word in the passage: "their due dates [?] by two weeks"',
        correct: ['extended'],
        explanation: 'The blank forms the word "extended".',
      },
      {
        id: 'r5q3',
        type: 'fill',
        question:
          'Type the missing letters to complete the word in the passage: "We apo[?]ze for any inconvenience"',
        correct: ['apologize', 'apologise'],
        explanation: 'Both "apologize" and "apologise" are correct spellings.',
      },
      {
        id: 'r5q4',
        type: 'fill',
        question:
          'Type the missing letters to complete the word in the passage: "booked eq[?]ment for the day"',
        correct: ['equipment'],
        explanation: 'The blank forms the word "equipment".',
      },
      {
        id: 'r5q5',
        type: 'fill',
        question:
          'Type the missing letters to complete the word in the passage: "receive a conf[?]tion by email"',
        correct: ['confirmation'],
        explanation: 'The blank forms the word "confirmation".',
      },
      {
        id: 'r5q6',
        type: 'fill',
        question:
          'Type the missing letters to complete the word in the passage: "we enc[?]ge you to do so"',
        correct: ['encourage'],
        explanation: 'The blank forms the word "encourage".',
      },
    ],
  },
  {
    id: 'reading-6',
    title: 'Passage 4',
    topic: 'The Physics of Rainbows',
    passage: `A rainbow appears when sunlight is refracted and reflected by raindrops suspended in the air. When a ray of white light enters a raindrop, it slows down and bends, a process called refraction. Because different colors of light travel at slightly different speeds, they are bent by different amounts, and the light becomes separated into its component colors. The separated light then reflects off the inside surface of the drop before leaving it, again bending as it exits.

The position of a rainbow in the sky is not random. It is always centered on the point directly opposite the sun from the observer — in other words, if the sun is behind you, the center of the bow will be in front of you. The primary bow forms an arc about 42 degrees above the point opposite the sun, while a fainter secondary bow, in which the colors appear reversed, sits about 51 degrees away.

A common misconception is that a rainbow is a flat or two-dimensional object. In reality, each observer sees a slightly different rainbow because the raindrops that create the effect are different for each person. For this reason, no two people ever see exactly the same rainbow, and the arc we observe is really only part of a full circle whose lower half is blocked by the ground.`,
    questions: [
      {
        id: 'r6q1',
        type: 'single',
        question: 'According to paragraph 1, why do the colors of light become separated inside a raindrop?',
        options: [
          'Because different colors are reflected at different angles by the drop\'s surface.',
          'Because different colors travel at slightly different speeds and bend by different amounts.',
          'Because raindrops absorb certain colors of the spectrum.',
          'Because the raindrop acts as a mirror that reverses all the colors.',
        ],
        correct: [1],
        explanation:
          'The passage states colors are bent by different amounts because they travel at slightly different speeds, separating white light into its components.',
      },
      {
        id: 'r6q2',
        type: 'single',
        question: 'What is the process called when light slows down and bends as it enters a raindrop?',
        options: ['Reflection', 'Refraction', 'Dispersion', 'Absorption'],
        correct: [1],
        explanation:
          'The passage describes the slowing and bending of light entering the drop as refraction.',
      },
      {
        id: 'r6q3',
        type: 'single',
        question: 'According to paragraph 2, where is the center of a rainbow located?',
        options: [
          'Directly above the observer\'s head',
          'At the point directly opposite the sun from the observer',
          'Directly between the observer and the sun',
          'At the horizon in front of the clouds',
        ],
        correct: [1],
        explanation:
          'The passage states the rainbow is centered on the point directly opposite the sun from the observer.',
      },
      {
        id: 'r6q4',
        type: 'single',
        question: 'Why does the author say no two people ever see exactly the same rainbow?',
        options: [
          'Because the colors of the secondary bow are always reversed.',
          'Because each observer sees the effect created by different raindrops.',
          'Because rainbows only appear for a fraction of a second.',
          'Because people\'s eyes perceive colors differently.',
        ],
        correct: [1],
        explanation:
          'Since different raindrops create the effect for each observer, no two people see exactly the same rainbow.',
      },
      {
        id: 'r6q5',
        type: 'single',
        question: 'Which statement best describes the secondary rainbow according to paragraph 2?',
        options: [
          'It is brighter and larger than the primary bow.',
          'It appears about 51 degrees away from the point opposite the sun and has reversed colors.',
          'It is exactly the same as the primary bow in every way.',
          'It appears only at night when the moon is full.',
        ],
        correct: [1],
        explanation:
          'The passage notes the secondary bow is fainter, about 51 degrees away, with the colors reversed.',
      },
    ],
  },
]

export const readingInstructions = `This section measures your ability to understand academic passages. Each passage is followed by a set of questions. Read the passage and answer the questions based on what is stated or implied. You can move between questions within a passage before submitting.`
