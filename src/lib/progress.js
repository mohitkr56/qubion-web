import moduleContent from '../data/moduleContent.js'

const STORAGE_KEY = 'qubion-progress'
const freeTopicIds = new Set(
  moduleContent.flatMap((module) => module.topics.filter((topic) => topic.free).map((topic) => topic.id)),
)

let memoryProgress = createDefaultProgress()

function createDefaultProgress() {
  return { completed: {}, opened: {}, notes: {}, plan: 'free' }
}

function isIsoDate(value) {
  return typeof value === 'string' && !Number.isNaN(Date.parse(value)) && new Date(value).toISOString() === value
}

function normalizeProgress(value) {
  if (!value || typeof value !== 'object' || Array.isArray(value) || value.plan !== 'free') return createDefaultProgress()

  const maps = ['completed', 'opened', 'notes']
  if (maps.some((mapName) => !value[mapName] || typeof value[mapName] !== 'object' || Array.isArray(value[mapName]))) {
    return createDefaultProgress()
  }

  const progress = createDefaultProgress()
  maps.forEach((mapName) => {
    Object.entries(value[mapName]).forEach(([topicId, date]) => {
      if (freeTopicIds.has(topicId) && isIsoDate(date)) progress[mapName][topicId] = date
    })
  })

  return progress
}

function cloneProgress(progress) {
  return {
    completed: { ...progress.completed },
    opened: { ...progress.opened },
    notes: { ...progress.notes },
    plan: 'free',
  }
}

function dispatchProgressChange() {
  if (typeof window !== 'undefined') window.dispatchEvent(new Event('qubion-progress'))
}

export function getProgress() {
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY)
    if (stored === null) return createDefaultProgress()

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

export function resetProgress() {
  return writeProgress(createDefaultProgress())
}