import javaInterview from './javaInterview.js'

const listenPrograms = [javaInterview]

export function getListen(programSlug) {
  return listenPrograms.find((listenProgram) => listenProgram.programSlug === programSlug) ?? null
}