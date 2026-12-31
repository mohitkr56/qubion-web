const javaCourseCatalog = [
  {
    id: 'java-developer-program',
    path: '/program',
    number: '01',
    eyebrow: 'Java Developer Program',
    title: 'Java Developer Program',
    description: 'The planned program covers Java foundations, Core Java, databases, developer tools, Spring Boot and REST, frontend basics, and project and interview-preparation topics.',
    courses: [
      {
        title: 'Java Foundations',
        topics: ['syntax', 'variables', 'control flow', 'methods', 'arrays', 'strings'],
      },
      {
        title: 'Object-Oriented Programming',
        topics: ['classes', 'objects', 'inheritance', 'polymorphism', 'abstraction', 'encapsulation', 'interfaces'],
      },
      {
        title: 'Core Java',
        topics: ['exceptions', 'collections', 'generics', 'lambdas and streams', 'file I/O', 'multithreading basics'],
      },
      {
        title: 'Databases',
        topics: ['SQL basics', 'joins', 'JDBC'],
      },
      {
        title: 'Developer Tools',
        topics: ['Git', 'Maven', 'IntelliJ IDEA', 'JUnit'],
      },
      {
        title: 'Spring Boot and REST',
        topics: ['dependency injection', 'Spring Boot', 'REST APIs', 'Spring Data JPA', 'Spring Security basics'],
      },
      {
        title: 'Frontend for Java Developers',
        topics: ['HTML', 'CSS', 'JavaScript', 'React basics'],
      },
      {
        title: 'Capstone Project and Interview Preparation',
        topics: ['Java project', 'resume', 'interview practice'],
      },
    ],
  },
]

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
    videos: [
      { id: 'KKLyhfsgbRE', title: 'Part 1', seconds: 389 },
      { id: 'f_pUjFvhSKk', title: 'Part 2', seconds: 1537 },
    ],
    notesFile: 'QUBION-Java-Fundamentals.pptx',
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
    durationSeconds: 720,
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

const modules = moduleDefinitions.map((definition, moduleIndex) => {
  const course = javaCourseCatalog[0].courses[moduleIndex]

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
        durationSeconds: null,
        free: true,
      }

      if (topic.free) {
        const media = freeTopicMedia[topic.id] ?? { videoId: '', notesFile: '' }
        Object.assign(topic, media)
        if (Array.isArray(media.videos)) delete topic.durationSeconds
      }

      return topic
    }),
    metadata: {
      title: `QUBION Trainer | ${course.title} | Java Developer Program`,
      description: `${definition.summary} This planned module is part of the Java Developer Program.`,
    },
  }
})

const javaDeveloperProgram = {
  id: 'java-developer',
  slug: 'java-developer',
  category: 'it',
  accent: '#d97706',
  name: 'Java Developer Program',
  shortName: 'Java Developer',
  tagline: 'Java foundations, databases, developer tools and more.',
  description: javaCourseCatalog[0].description,
  audience: ['Freshers and students', 'Beginners learning Java', 'Career switchers'],
  trainer: { name: 'Mr. Mohit', role: 'Trainer', bio: '', photo: '' },
  modules,
}

export default javaDeveloperProgram
export { javaCourseCatalog }