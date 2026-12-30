import javaDeveloperProgram from './javaDeveloper.js'
import softwareTestingProgram from './softwareTesting.js'
import ctetPreparationProgram from './ctetPreparation.js'

export const programs = [javaDeveloperProgram, softwareTestingProgram, ctetPreparationProgram]

export const programCategories = [
  { id: 'it', label: 'IT', cardLabel: 'IT', accent: 'var(--brand)' },
  { id: 'education', label: 'Teaching', cardLabel: 'TEACHING', accent: '#7C3AED' },
]

export function getProgramCategory(categoryId) {
  return programCategories.find((category) => category.id === categoryId)
}

export function getProgram(id) {
  return programs.find((program) => program.id === id)
}

export function getModuleBySlug(slug) {
  for (const program of programs) {
    const module = program.modules.find((item) => item.slug === slug)
    if (module) return { program, module }
  }
  return null
}

export function getAllTopics() {
  return programs.flatMap((program) => program.modules.flatMap((module) => module.topics))
}

export function checkUniqueTopicIds(logError = console.error) {
  const ids = new Set()
  const duplicateIds = new Set()

  getAllTopics().forEach((topic) => {
    if (ids.has(topic.id)) duplicateIds.add(topic.id)
    ids.add(topic.id)
  })

  if (duplicateIds.size > 0) {
    logError(`Duplicate Trainer topic ids: ${Array.from(duplicateIds).join(', ')}`)
  }

  return duplicateIds.size === 0
}

if (typeof import.meta.env !== 'undefined' && import.meta.env.DEV) {
  checkUniqueTopicIds()
}

export const FREE_TOPIC_COUNT = programs[0].modules.reduce(
  (count, module) => count + module.topics.filter((topic) => topic.free).length,
  0,
)

export const modulePageCopy = {
  programIndex: {
    backLink: 'QUBION home',
    eyebrow: 'QUBION Trainer · Java Developer Program',
    heading: 'Modules in the program',
    description: 'A planned progression from Java foundations to Spring Boot and REST, followed by project and interview-preparation topics.',
    moduleFileLabel: 'Module{number}.java',
    plannedLabel: 'Planned pathway',
    openModule: 'Open module',
    openModuleAria: 'Open module: {title}',
  },
  detail: {
    breadcrumbLabel: 'Breadcrumb',
    programBreadcrumb: 'Program',
    factsTopics: '{count} topics',
    topicsHeading: 'Topics in this module',
    accessNote: 'Available topics can be watched without signing up.',
    watch: 'Watch',
    notes: 'Notes',
    videoComingSoon: 'Video coming soon',
    notesComingSoon: 'Notes coming soon',
    descriptionComingSoon: 'Description coming soon',
    aboutLecture: 'About this lecture',
    whatYouWillLearn: 'What you will learn',
    beforeYouStart: 'Before you start',
    moduleLabel: 'Module',
    downloadNotes: 'Download notes',
    downloadNotesAria: 'Download notes: {title}',
    nextTopic: 'Next topic',
    nextTopicAria: 'Next topic: {title}',
    closeVideo: 'Close video',
    actionStatusSeparator: ' — ',
    watchAria: 'Watch: {title}',
    notesAria: 'Notes PDF: {title}',
    previousModule: 'Previous module',
    nextModule: 'Next module',
    moduleNavigationLabel: 'Module navigation',
    previousModuleAria: 'Previous module: {title}',
    nextModuleAria: 'Next module: {title}',
  },
}