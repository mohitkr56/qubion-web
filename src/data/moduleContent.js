import courseCatalog from './courseCatalog.js'

export const FREE_TOPIC_COUNT = 2

const moduleDefinitions = [
  {
    slug: 'java-foundations',
    summary: 'Begin with Java syntax and the core building blocks used to write clear programs.',
  },
  {
    slug: 'object-oriented-programming',
    summary: 'Learn how Java models programs with classes, objects, and object-oriented principles.',
  },
  {
    slug: 'core-java',
    summary: 'Explore essential Java APIs and language features for everyday development.',
  },
  {
    slug: 'databases',
    summary: 'Cover relational database fundamentals and connecting Java applications with JDBC.',
  },
  {
    slug: 'developer-tools',
    summary: 'Get familiar with version control, builds, an IDE, and unit testing tools.',
  },
  {
    slug: 'spring-boot-and-rest',
    summary: 'Explore Spring Boot, REST APIs, persistence, and foundational security concepts.',
  },
  {
    slug: 'frontend-for-java-developers',
    summary: 'Review browser fundamentals and React basics alongside Java backend development.',
  },
  {
    slug: 'capstone-project-and-interview-preparation',
    summary: 'Bring the program topics together with a project, resume preparation, and interview practice.',
  },
]

const freeTopicMedia = {
  'java-foundations-1': {
    videoId: '',
    notesFile: '',
    duration: '12 min',
    summary: 'Learn what Java is and how Java source code is compiled into bytecode. See how the JVM runs bytecode, and understand the difference between the JDK, JRE, and JVM.',
    points: [
      'Write once, run anywhere',
      'Compile source code to bytecode with javac',
      'The JVM runs bytecode',
      'JDK vs JRE vs JVM',
      'Why Java is used in backend and enterprise',
    ],
    nextTopicId: 'java-foundations-2',
  },
  'java-foundations-2': {
    videoId: '',
    notesFile: '',
    duration: '12 min',
    summary: 'Install the Java Development Kit and set JAVA_HOME so tools can find it. Check your setup with java -version, then create and run your first project in IntelliJ IDEA.',
    points: [
      'Install JDK 21 or later',
      'Verify the setup with java -version',
      'Set JAVA_HOME',
      'Install IntelliJ Community Edition',
      'Run Hello World',
    ],
  },
  'object-oriented-programming-1': { videoId: '', notesFile: '' },
  'object-oriented-programming-2': { videoId: '', notesFile: '' },
  'core-java-1': { videoId: '', notesFile: '' },
  'core-java-2': { videoId: '', notesFile: '' },
  'databases-1': { videoId: '', notesFile: '' },
  'databases-2': { videoId: '', notesFile: '' },
  'developer-tools-1': { videoId: '', notesFile: '' },
  'developer-tools-2': { videoId: '', notesFile: '' },
  'spring-boot-and-rest-1': { videoId: '', notesFile: '' },
  'spring-boot-and-rest-2': { videoId: '', notesFile: '' },
  'frontend-for-java-developers-1': { videoId: '', notesFile: '' },
  'frontend-for-java-developers-2': { videoId: '', notesFile: '' },
  'capstone-project-and-interview-preparation-1': { videoId: '', notesFile: '' },
  'capstone-project-and-interview-preparation-2': { videoId: '', notesFile: '' },
}

const moduleContent = moduleDefinitions.map((definition, moduleIndex) => {
  const course = courseCatalog[0].courses[moduleIndex]

  return {
    ...definition,
    title: course.title,
    topics: course.topics.map((title, topicIndex) => {
      const topic = {
        id: `${definition.slug}-${topicIndex + 1}`,
        title: definition.slug === 'java-foundations' && topicIndex === 0
          ? 'What is Java and the JVM'
          : definition.slug === 'java-foundations' && topicIndex === 1
            ? 'Installing JDK and IntelliJ'
            : title,
        duration: '',
        free: topicIndex < FREE_TOPIC_COUNT,
      }

      if (topic.free) {
        const media = freeTopicMedia[topic.id] ?? { videoId: '', notesFile: '' }
        Object.assign(topic, media)
      }

      return topic
    }),
    metadata: {
      title: `${course.title} | Java Developer Program | QUBION Edu`,
      description: `${definition.summary} This planned module is part of the Java Developer Program.`,
    },
  }
})

export const modulePageCopy = {
  programIndex: {
    backLink: 'QUBION Edu home',
    eyebrow: 'QUBION Edu · Java Developer Program',
    heading: 'Modules in the program',
    description: 'A planned progression from Java foundations through a full-stack capstone and interview preparation.',
    moduleFileLabel: 'Module{number}.java',
    plannedLabel: 'Planned pathway',
    openModule: 'Open module',
    openModuleAria: 'Open module: {title}',
  },
  detail: {
    breadcrumbLabel: 'Breadcrumb',
    programBreadcrumb: 'Program',
    factsTopics: '{count} topics',
    factsFreeTopics: '{count} free topics',
    topicsHeading: 'Topics in this module',
    accessNote: 'Free lectures and notes are being added. Locked topics unlock with a subscription.',
    freeBadge: 'FREE',
    subscriptionBadge: 'Subscription',
    lockedNotice: 'Locked topic. Available with a subscription.',
    watch: 'Watch',
    notes: 'Notes',
    videoComingSoon: 'Video coming soon',
    notesComingSoon: 'Notes coming soon',
    descriptionComingSoon: 'Description coming soon',
    aboutLecture: 'About this lecture',
    whatYouWillLearn: 'What you will learn',
    beforeYouStart: 'Before you start',
    moduleLabel: 'Module',
    freeLabel: 'Free',
    downloadNotes: 'Download notes',
    downloadNotesAria: 'Download notes: {title}',
    nextTopic: 'Next topic',
    nextTopicAria: 'Next topic: {title}',
    subscribersOnly: 'Subscribers only',
    closeVideo: 'Close video',
    actionStatusSeparator: ' — ',
    watchAria: 'Watch: {title}',
    notesAria: 'Notes PDF: {title}',
    lockedActionAria: 'Subscribers only: {title}. Open the WhatsApp waiting list.',
    lockedWaitingListMessage: 'Hi, I want to join the QUBION Edu waiting list for the Java Developer course.',
    priceLabel: 'Price',
    waitingListButton: 'Join the waiting list',
    waitingListAria: 'Join the subscription waiting list on WhatsApp',
    waitingListMessage: 'Hello QUBION Edu, please add me to the subscription waiting list for the Java Developer Program.',
    subscriptionStatus: 'Coming soon',
    previousModule: 'Previous module',
    nextModule: 'Next module',
    moduleNavigationLabel: 'Module navigation',
    previousModuleAria: 'Previous module: {title}',
    nextModuleAria: 'Next module: {title}',
  },
}

export default moduleContent