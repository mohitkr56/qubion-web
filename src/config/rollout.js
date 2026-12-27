export const divisions = {
  trainer: 'live',
  teaching: 'hidden',
  books: 'hidden',
  business: 'hidden',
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