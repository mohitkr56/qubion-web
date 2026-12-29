import javaDeveloper from './javaDeveloper.js'
import softwareTesting from './softwareTestingMcqs.js'
import ctetPreparation from './ctetPreparation.js'
import { programs } from '../programs/index.js'

export const practiceByProgram = {
  'java-developer': javaDeveloper,
  'software-testing': softwareTesting,
  'ctet-preparation': ctetPreparation,
}

export function getPracticeTracks(programId) {
  return practiceByProgram[programId] ?? []
}

export function checkPracticeQuestionShapes(logError = console.error) {
  const invalidQuestions = []

  programs.forEach((program) => {
    getPracticeTracks(program.id).forEach((track) => {
      if (!Array.isArray(track.questions)) {
        invalidQuestions.push(`${program.id}/${track.id} has no questions array`)
        return
      }

      track.questions.forEach((question, index) => {
        if (
          typeof question?.topic !== 'string'
          || typeof question?.level !== 'string'
          || typeof question?.prompt !== 'string'
          || typeof question?.explanation !== 'string'
          || !Array.isArray(question?.options)
          || question.options.length !== 4
          || question.options.some((option) => typeof option !== 'string' || !option.trim())
          || !Number.isInteger(question.answer)
          || question.answer < 0
          || question.answer >= 4
        ) {
          invalidQuestions.push(`${program.id}/${track.id} question ${index + 1}`)
        }
      })
    })
  })

  if (invalidQuestions.length > 0) {
    logError(`Invalid practice question shapes: ${invalidQuestions.join(', ')}`)
  }

  return invalidQuestions.length === 0
}

if (typeof import.meta.env !== 'undefined' && import.meta.env.DEV) {
  checkPracticeQuestionShapes()
}