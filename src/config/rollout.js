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
}

export const features = {
  payments: false,
  login: false,
  subscription: false,
  app: false,
  teams: false,
  comments: false,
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
  return programs[id] === 'live'
}

export function visiblePrograms() {
  return programContent.filter((program) => isProgramVisible(program.id))
}