export function getSelectedProgram(requestedId, availablePrograms) {
  return availablePrograms.find((program) => program.id === requestedId)
    ?? availablePrograms.find((program) => program.id === 'java-developer')
    ?? availablePrograms[0]
    ?? null
}