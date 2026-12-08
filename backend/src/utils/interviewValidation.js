const interviewTypes = ['Technical', 'Behavioral', 'System design', 'Resume review']
const sessionDurations = [30, 45, 60]

export function validateNewInterview(input = {}, now = new Date()) {
  const { type, role, scheduledAt } = input
  const duration = input.duration === undefined ? 45 : Number(input.duration)

  if (typeof type !== 'string' || typeof role !== 'string' || !scheduledAt) {
    return { error: 'type, role, and scheduledAt are required.' }
  }

  const cleanRole = role.trim()
  if (!interviewTypes.includes(type)) {
    return { error: 'Choose a supported interview type.' }
  }
  if (cleanRole.length < 2 || cleanRole.length > 80) {
    return { error: 'Role or focus area must be between 2 and 80 characters.' }
  }
  if (!sessionDurations.includes(duration)) {
    return { error: 'Session length must be 30, 45, or 60 minutes.' }
  }

  const parsedDate = new Date(scheduledAt)
  if (Number.isNaN(parsedDate.getTime()) || parsedDate <= now) {
    return { error: 'scheduledAt must be a valid future date and time.' }
  }

  return {
    value: {
      type,
      role: cleanRole,
      scheduledAt: parsedDate,
      duration,
    },
  }
}

export function validateCompletion(input = {}) {
  const score = Number(input.score)
  const feedback = typeof input.feedback === 'string' ? input.feedback.trim() : ''

  if (!Number.isInteger(score) || score < 1 || score > 5) {
    return { error: 'Score must be a whole number from 1 to 5.' }
  }
  if (feedback.length < 3 || feedback.length > 500) {
    return { error: 'Feedback must be between 3 and 500 characters.' }
  }

  return { value: { score, feedback } }
}
