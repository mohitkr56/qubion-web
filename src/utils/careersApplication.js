export function isValidResumeLink(value) {
  try {
    const url = new URL(value.trim())
    return (url.protocol === 'http:' || url.protocol === 'https:') && Boolean(url.hostname)
  } catch {
    return false
  }
}

export function validateCareerApplication({ name, roleId, background, resumeLink, agreed }, roles = []) {
  const errors = {}

  if (!roles.some((role) => role.id === roleId)) errors.roleId = 'Please select a role.'
  if (!background) errors.background = 'Please select your background.'
  if (!name.trim()) errors.name = 'Please enter your name.'
  if (!isValidResumeLink(resumeLink)) errors.resumeLink = 'Enter a valid link starting with https://'
  if (!agreed) errors.agreed = 'Please agree before submitting.'

  return errors
}

export function buildCareerWhatsAppMessage({ name, resumeLink, roleTitle, background, yearsOfJavaExperience }) {
  return [
    `Application: ${roleTitle}`,
    `Name: ${name.trim()}`,
    `Background: ${background}`,
    ...(yearsOfJavaExperience ? [`Years of Java experience: ${yearsOfJavaExperience}`] : []),
    `Resume: ${resumeLink.trim()}`,
  ].join('\n')
}