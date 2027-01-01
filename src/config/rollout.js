import { programs as programContent } from '../data/programs/index.js'

export const divisions = {
  trainer: 'live',
  teaching: 'hidden',
  books: 'hidden',
  business: 'hidden',
}

export const programs = {
  'java-developer': 'live',
  'software-testing': 'live',
  'ctet-preparation': 'live',
}

export const features = {
  login: false,
  app: false,
  teams: false,
  comments: false,
  progress: false,
  paidNotes: true,
  tickerOnAllPages: false,
  showRoadmap: true,
}

export function getStatus(id) {
  return divisions[id] ?? 'hidden'
}

export function isLive(id) {
  return getStatus(id) === 'live'
}

export function isVisible(id) {
  return getStatus(id) === 'live' || getStatus(id) === 'teaser'
}

export function visibleDivisions(allDivisions) {
  return allDivisions.reduce((visible, division) => {
    if (isVisible(division.id)) visible.push({ ...division, status: getStatus(division.id) })
    return visible
  }, [])
}

export function isProgramVisible(id) {
  return programs[id] === 'live' || programs[id] === 'coming-soon'
}

export function visiblePrograms() {
  return programContent.filter((program) => isProgramVisible(program.id))
}

export function livePrograms() {
  return programContent.filter((program) => programs[program.id] === 'live')
}