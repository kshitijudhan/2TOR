import assert from 'node:assert/strict'
import test from 'node:test'
import { validateCompletion, validateNewInterview } from './interviewValidation.js'

const now = new Date('2026-01-01T00:00:00.000Z')

test('accepts a valid future interview and trims the role', () => {
  const result = validateNewInterview({
    type: 'Technical',
    role: '  Frontend Developer  ',
    scheduledAt: '2026-01-02T12:00:00.000Z',
    duration: '60',
  }, now)

  assert.equal(result.error, undefined)
  assert.equal(result.value.role, 'Frontend Developer')
  assert.equal(result.value.duration, 60)
  assert.equal(result.value.scheduledAt.toISOString(), '2026-01-02T12:00:00.000Z')
})

test('uses 45 minutes when no duration is provided', () => {
  const result = validateNewInterview({
    type: 'Behavioral',
    role: 'Engineer',
    scheduledAt: '2026-01-02T12:00:00.000Z',
  }, now)

  assert.equal(result.value.duration, 45)
})

test('rejects missing fields, unsupported types, and invalid role lengths', () => {
  assert.match(validateNewInterview({}, now).error, /required/)
  assert.match(validateNewInterview({ type: 'Other', role: 'Engineer', scheduledAt: '2026-01-02', duration: 45 }, now).error, /supported/)
  assert.match(validateNewInterview({ type: 'Technical', role: ' ', scheduledAt: '2026-01-02', duration: 45 }, now).error, /2 and 80/)
  assert.match(validateNewInterview({ type: 'Technical', role: 'x'.repeat(81), scheduledAt: '2026-01-02', duration: 45 }, now).error, /2 and 80/)
})

test('rejects unsupported durations and dates that are invalid or not in the future', () => {
  const base = { type: 'Technical', role: 'Engineer', scheduledAt: '2026-01-02T00:00:00.000Z', duration: 45 }
  assert.match(validateNewInterview({ ...base, duration: 20 }, now).error, /30, 45, or 60/)
  assert.match(validateNewInterview({ ...base, scheduledAt: 'not-a-date' }, now).error, /future/)
  assert.match(validateNewInterview({ ...base, scheduledAt: '2025-12-31T23:59:00.000Z' }, now).error, /future/)
})

test('accepts completion scores from 1 to 5 and trims feedback', () => {
  const result = validateCompletion({ score: '4', feedback: '  Clear explanation.  ' })

  assert.deepEqual(result.value, { score: 4, feedback: 'Clear explanation.' })
})

test('rejects out-of-range scores and feedback that is too short or long', () => {
  assert.match(validateCompletion({ score: 0, feedback: 'Good work' }).error, /1 to 5/)
  assert.match(validateCompletion({ score: 6, feedback: 'Good work' }).error, /1 to 5/)
  assert.match(validateCompletion({ score: 3, feedback: 'ok' }).error, /3 and 500/)
  assert.match(validateCompletion({ score: 3, feedback: 'x'.repeat(501) }).error, /3 and 500/)
})
