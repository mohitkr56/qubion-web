const moduleDefinitions = [
  {
    slug: 'ctet-child-development',
    title: 'Child Development and Pedagogy',
    topics: [
      'Principles of Child Development',
      'Influences on Development',
      'Learning and Pedagogy',
    ],
  },
  {
    slug: 'ctet-language-i-hindi',
    title: 'Language I (Hindi)',
    topics: [
      'Hindi Language Comprehension',
      'Language Acquisition and Development',
      'Teaching Hindi Language Skills',
    ],
  },
  {
    slug: 'ctet-language-ii-english',
    title: 'Language II (English)',
    topics: [
      'English Language Comprehension',
      'Language Learning and Acquisition',
      'Teaching English Language Skills',
    ],
  },
  {
    slug: 'ctet-mathematics',
    title: 'Mathematics',
    topics: [
      'Number Systems and Operations',
      'Geometry and Measurement',
      'Mathematics Pedagogy',
    ],
  },
  {
    slug: 'ctet-environmental-studies',
    title: 'Environmental Studies',
    topics: [
      'Family, Food and Shelter',
      'Water, Travel and Environment',
      'Environmental Studies Pedagogy',
    ],
  },
  {
    slug: 'ctet-science-social-studies-pedagogy',
    title: 'Science and Social Studies Pedagogy',
    topics: [
      'Science Learning and Pedagogy',
      'Social Studies Learning and Pedagogy',
      'Teaching Approaches and Classroom Assessment',
    ],
  },
]

const modules = moduleDefinitions.map((definition) => ({
  slug: definition.slug,
  title: definition.title,
  topics: definition.topics.map((title, index) => ({
    id: `${definition.slug}-${index + 1}`,
    title,
  })),
}))

const ctetPreparationProgram = {
  id: 'ctet-preparation',
  slug: 'ctet-preparation',
  category: 'education',
  accent: '#7c3aed',
  title: 'CTET Preparation Program',
  name: 'CTET Preparation Program',
  shortName: 'CTET Preparation',
  tagline: 'Prepare for the Central Teacher Eligibility Test, topic by topic.',
  description: 'Prepare for the Central Teacher Eligibility Test, topic by topic.',
  audience: ['Aspiring teachers', 'CTET Paper 1 and Paper 2', 'B.Ed and D.El.Ed students'],
  trainer: { name: 'Ms. Priti', role: 'Trainer', bio: '', photo: '' },
  modules,
}

export default ctetPreparationProgram