import javaDeveloper from './javaDeveloper.js'
import softwareTesting from './softwareTesting.js'

export const practiceByProgram = {
  'java-developer': javaDeveloper,
  'software-testing': softwareTesting,
}

export function getPracticeTracks(programId) {
  return practiceByProgram[programId] ?? []
}