import { getAllTopics, getProgram } from '../data/programs/index.js'
import { practiceByProgram, getPracticeTracks } from '../data/practice/index.js'

const STORAGE_KEY = 'qubion-progress'
const freeTopicIds = new Set(
  getAllTopics().filter((topic) => topic.free).map((topic) => topic.id),
)

let memoryProgress = createDefaultProgress()

function createDefaultProgress() {
  return { completed: {}, opened: {}, notes: {}, practice: {}, plan: 'free' }
}

function isIsoDate(value) {
  return typeof value === 'string' && !Number.isNaN(Date.parse(value)) && new Date(value).toISOString() === value
}

function normalizeProgress(value) {
  if (!value || typeof value !== 'object' || Array.isArray(value)) return createDefaultProgress()

  const mapNames = ['completed', 'opened', 'notes']
  if (mapNames.some((mapName) => !value[mapName] || typeof value[mapName] !== 'object' || Array.isArray(value[mapName]))) {
    return createDefaultProgress()
  }

  const progress = createDefaultProgress()
  mapNames.forEach((mapName) => {
    Object.entries(value[mapName]).forEach(([topicId, date]) => {
      if (typeof topicId === 'string' && isIsoDate(date)) {
        Object.defineProperty(progress[mapName], topicId, { value: date, enumerable: true, configurable: true, writable: true })
      }
    })
  })

  if (value.practice && typeof value.practice === 'object' && !Array.isArray(value.practice)) {
    progress.practice = Object.fromEntries(Object.entries(value.practice).flatMap(([questionKey, result]) => (
      typeof questionKey === 'string'
      && result
      && typeof result === 'object'
      && !Array.isArray(result)
      && typeof result.correct === 'boolean'
      && typeof result.topic === 'string'
      && (result.program === undefined || getProgram(result.program))
      && isIsoDate(result.date)
        ? [[questionKey, {
          correct: result.correct,
          topic: result.topic,
          program: result.program ?? 'java-developer',
          date: result.date,
        }]]
        : []
    )))
  }

  return progress
}

function cloneProgress(progress) {
  return {
    completed: { ...progress.completed },
    opened: { ...progress.opened },
    notes: { ...progress.notes },
    practice: { ...progress.practice },
    plan: 'free',
  }
}

function dispatchProgressChange() {
  if (typeof window !== 'undefined') window.dispatchEvent(new Event('qubion-progress'))
}

export function getProgress() {
  try {
    if (typeof window === 'undefined') return cloneProgress(memoryProgress)
    const stored = window.localStorage.getItem(STORAGE_KEY)
    if (stored === null) return cloneProgress(memoryProgress)

    const progress = normalizeProgress(JSON.parse(stored))
    memoryProgress = cloneProgress(progress)
    return progress
  } catch {
    return cloneProgress(memoryProgress)
  }
}

function writeProgress(progress) {
  const normalized = normalizeProgress(progress)
  memoryProgress = cloneProgress(normalized)

  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(normalized))
  } catch {}

  dispatchProgressChange()
  return cloneProgress(normalized)
}

function updateTopicMap(mapName, topicId, date = new Date().toISOString()) {
  if (!freeTopicIds.has(topicId)) return getProgress()

  const progress = getProgress()
  progress[mapName][topicId] = date
  return writeProgress(progress)
}

export function markOpened(topicId) {
  return updateTopicMap('opened', topicId)
}

export function markCompleted(topicId) {
  return updateTopicMap('completed', topicId)
}

export function unmarkCompleted(topicId) {
  if (!freeTopicIds.has(topicId)) return getProgress()

  const progress = getProgress()
  delete progress.completed[topicId]
  return writeProgress(progress)
}

export function markNotesDownloaded(topicId) {
  return updateTopicMap('notes', topicId)
}

function hashString(value, seed) {
  let hash = seed
  for (let index = 0; index < value.length; index += 1) {
    hash ^= value.charCodeAt(index)
    hash = Math.imul(hash, 16777619)
  }
  return (hash >>> 0).toString(36)
}

function getQuestionKey(question, programId) {
  const value = `${programId}\u0000${question.topic}\u0000${question.prompt}`
  return `q-${hashString(value, 2166136261)}-${hashString(value, 2246822519)}`
}

function getLegacyQuestionKey(question) {
  const value = `${question.topicId ?? question.topic}\u0000${question.prompt}`
  return `q-${hashString(value, 2166136261)}-${hashString(value, 2246822519)}`
}

function getKnownPracticeQuestionKeys() {
  const keys = new Map()

  Object.entries(practiceByProgram).forEach(([programId, tracks]) => {
    tracks.forEach((track) => track.questions.forEach((question) => {
      const currentKey = getQuestionKey(question, programId)
      keys.set(currentKey, {
        type: 'current',
        program: programId,
        topics: [question.topic, question.topicId].filter(Boolean),
      })

      const legacyKey = getLegacyQuestionKey(question)
      if (!keys.has(legacyKey)) {
        keys.set(legacyKey, {
          type: 'legacy',
          topics: [question.topic, question.topicId].filter(Boolean),
        })
      }
    }))
  })

  return keys
}

const knownPracticeQuestionKeys = getKnownPracticeQuestionKeys()

export function recordAnswer(question, programId, correct) {
  if (
    !question
    || !getProgram(programId)
    || typeof question.topic !== 'string'
    || typeof question.prompt !== 'string'
    || typeof correct !== 'boolean'
    || !getPracticeTracks(programId).some((track) => track.questions.some((candidate) => (
      candidate.topic === question.topic && candidate.prompt === question.prompt
    )))
  ) {
    return getProgress()
  }

  const progress = getProgress()
  if (programId === 'java-developer') delete progress.practice[getLegacyQuestionKey(question)]
  progress.practice[getQuestionKey(question, programId)] = {
    correct,
    topic: question.topic,
    program: programId,
    date: new Date().toISOString(),
  }
  return writeProgress(progress)
}

export function getPracticeStats(programId, practice = getProgress().practice) {
  const selectedProgramId = getProgram(programId) ? programId : 'java-developer'
  const answers = Object.values(practice).filter((answer) => (
    (answer.program ?? 'java-developer') === selectedProgramId
  ))
  const topicStats = new Map()
  const topicTitles = new Map(getAllTopics().map((topic) => [topic.id, topic.title]))

  answers.forEach(({ correct, topic }) => {
    const stats = topicStats.get(topic) ?? { topic: topicTitles.get(topic) ?? topic, topicId: topic, attempted: 0, correct: 0 }
    stats.attempted += 1
    if (correct) stats.correct += 1
    topicStats.set(topic, stats)
  })

  const topics = Array.from(topicStats.values())
    .map((stats) => ({
      ...stats,
      accuracy: Math.round((stats.correct / stats.attempted) * 100),
    }))
    .sort((first, second) => first.topic.localeCompare(second.topic))
  const correctCount = answers.filter(({ correct }) => correct).length

  return {
    attempted: answers.length,
    correct: correctCount,
    accuracy: answers.length ? Math.round((correctCount / answers.length) * 100) : 0,
    topics,
  }
}

const BACKUP_VERSION = 1
const BACKUP_MAX_ENTRIES = 5000

function isRecord(value) {
  return Boolean(value) && typeof value === 'object' && !Array.isArray(value)
}

export function validateProgressBackup(value) {
  if (!isRecord(value) || value.version !== BACKUP_VERSION) return { valid: false, error: 'This backup file is not supported.' }

  const mapNames = ['completed', 'opened', 'notes']
  if (mapNames.some((name) => !isRecord(value[name])) || !isRecord(value.practice)) {
    return { valid: false, error: 'The backup is missing valid progress data.' }
  }

  let entryCount = 0
  for (const mapName of mapNames) {
    const entries = Object.entries(value[mapName])
    entryCount += entries.length
    if (entries.some(([key, date]) => !freeTopicIds.has(key) || !isIsoDate(date))) {
      return { valid: false, error: 'The backup contains an invalid progress date.' }
    }
  }

  const practiceEntries = Object.entries(value.practice)
  entryCount += practiceEntries.length
  if (practiceEntries.some(([key, result]) => (
    !knownPracticeQuestionKeys.has(key)
    || !isRecord(result)
    || typeof result.correct !== 'boolean'
    || typeof result.topic !== 'string'
    || (result.program !== undefined && (typeof result.program !== 'string' || !getProgram(result.program)))
    || !isIsoDate(result.date)
    || Object.keys(result).some((field) => !['correct', 'topic', 'program', 'date'].includes(field))
    || !knownPracticeQuestionKeys.get(key).topics.includes(result.topic)
    || (knownPracticeQuestionKeys.get(key).type === 'current'
      && knownPracticeQuestionKeys.get(key).program !== (result.program ?? 'java-developer'))
    || (knownPracticeQuestionKeys.get(key).type === 'legacy'
      && (result.program ?? 'java-developer') !== 'java-developer')
  ))) {
    return { valid: false, error: 'The backup contains an invalid practice result.' }
  }

  if (entryCount > BACKUP_MAX_ENTRIES) return { valid: false, error: 'The backup has too many progress entries.' }

  return {
    valid: true,
    progress: normalizeProgress({
      ...Object.fromEntries(mapNames.map((name) => [name, value[name]])),
      practice: value.practice,
    }),
  }
}

export function createProgressBackup() {
  const { completed, opened, notes, practice } = getProgress()
  return { version: BACKUP_VERSION, completed, opened, notes, practice }
}

export function restoreProgressBackup(value) {
  const result = validateProgressBackup(value)
  if (!result.valid) return result
  writeProgress(result.progress)
  return { valid: true }
}

export function resetProgress() {
  return writeProgress(createDefaultProgress())
}