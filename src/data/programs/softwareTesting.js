const moduleDefinitions = [
  {
    slug: 'testing-fundamentals',
    title: 'Testing Fundamentals',
    summary: 'Understand what testing is and how it fits into software projects.',
    topics: [
      'What is software testing',
      'SDLC and STLC',
      'Types and levels of testing',
      'Test design techniques',
      'Bug life cycle',
      'Test plan and strategy',
    ],
  },
  {
    slug: 'manual-testing-in-practice',
    title: 'Manual Testing in Practice',
    summary: 'Write test cases and report bugs the way real teams do.',
    topics: [
      'Writing test cases',
      'Reporting bugs clearly',
      'Exploratory and regression testing',
      'Using Jira for bugs and tasks',
      'Testing a real web application',
    ],
  },
  {
    slug: 'mysql-for-testers',
    title: 'MySQL for Testers',
    summary: 'Use SQL to check data behind the screen.',
    topics: [
      'SQL basics with SELECT and WHERE',
      'Filtering, sorting and grouping',
      'Joins',
      'Checking data after a test',
      'Writing test data queries',
    ],
  },
  {
    slug: 'typescript-basics',
    title: 'TypeScript Basics',
    summary: 'Learn the TypeScript you need to write test code.',
    topics: [
      'Why TypeScript for test automation',
      'Variables, types and functions',
      'Objects, arrays and interfaces',
      'Async code and promises',
      'Modules and project setup',
    ],
  },
  {
    slug: 'selenium-webdriver',
    title: 'Selenium WebDriver',
    summary: 'Automate the browser with code.',
    topics: [
      'How browser automation works',
      'Setting up Selenium',
      'Locators with CSS and XPath',
      'Actions, waits and assertions',
      'Forms, alerts and frames',
    ],
  },
  {
    slug: 'automation-framework',
    title: 'Automation Framework and Reporting',
    summary: 'Organise tests so they are easy to run and maintain.',
    topics: [
      'Structuring a test project',
      'Page Object Model',
      'Test data and configuration',
      'Reports and logs',
      'Running tests from the command line',
      'Git and CI basics',
    ],
  },
  {
    slug: 'testing-project-and-interview',
    title: 'Project and Interview Preparation',
    summary: 'Bring everything together with a project and interview practice.',
    topics: [
      'Planning a test project',
      'Writing a test report',
      'Resume for testers',
      'Interview questions',
      'Practice test',
    ],
  },
]

const modules = moduleDefinitions.map((definition, moduleIndex) => ({
  slug: definition.slug,
  title: definition.title,
  summary: definition.summary,
  topics: definition.topics.map((title, topicIndex) => {
    const topic = {
      id: `st-m${moduleIndex + 1}-t${topicIndex + 1}`,
      title,
      free: true,
      duration: '',
    }

    if (topic.free) {
      Object.assign(topic, {
        videoId: '',
        notesFile: '',
        summary: '',
        points: [],
        prerequisites: '',
      })
    }

    return topic
  }),
  metadata: {
    title: `QUBION Trainer | ${definition.title} | Software Testing Program`,
    description: definition.summary,
  },
}))

const softwareTestingProgram = {
  id: 'software-testing',
  slug: 'software-testing',
  category: 'it',
  accent: '#0f766e',
  name: 'Software Testing Program',
  shortName: 'Software Testing',
  tagline: 'Manual testing, Selenium, MySQL and TypeScript.',
  description: 'Learn how software is tested by hand and by code: test design, bug reporting, SQL for testers, TypeScript basics and browser automation with Selenium.',
  audience: ['Freshers and students', 'Non-IT to IT career switchers', 'Manual testers who want to learn automation'],
  trainer: { name: 'Mr. Raza', role: 'Trainer', bio: '', photo: '' },
  modules,
}

export default softwareTestingProgram