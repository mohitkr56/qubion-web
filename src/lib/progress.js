import { getAllTopics } from '../data/programs/index.js'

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
      && isIsoDate(result.date)
        ? [[questionKey, { correct: result.correct, topic: result.topic, date: result.date }]]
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

function getQuestionKey(question) {
  const value = `${question.topicId ?? question.topic}\u0000${question.prompt}`
  return `q-${hashString(value, 2166136261)}-${hashString(value, 2246822519)}`
}

export function recordAnswer(question, correct) {
  if (!question || typeof question.topic !== 'string' || typeof question.prompt !== 'string' || typeof correct !== 'boolean') {
    return getProgress()
  }

  const progress = getProgress()
  progress.practice[getQuestionKey(question)] = {
    correct,
    topic: question.topicId ?? question.topic,
    date: new Date().toISOString(),
  }
  return writeProgress(progress)
}

export function getPracticeStats(practice = getProgress().practice) {
  const answers = Object.values(practice)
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
    if (entries.some(([key, date]) => typeof key !== 'string' || !isIsoDate(date))) {
      return { valid: false, error: 'The backup contains an invalid progress date.' }
    }
  }

  const practiceEntries = Object.entries(value.practice)
  entryCount += practiceEntries.length
  if (practiceEntries.some(([key, result]) => (
    typeof key !== 'string'
    || !isRecord(result)
    || typeof result.correct !== 'boolean'
    || typeof result.topic !== 'string'
    || !isIsoDate(result.date)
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