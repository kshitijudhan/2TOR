import { Router } from 'express'
import mongoose from 'mongoose'
import Interview from '../models/Interview.js'

const router = Router()
const interviewTypes = ['Technical', 'Behavioral', 'System design', 'Resume review']

router.get('/', async (request, response) => {
  const interviews = await Interview.find({ userId: request.user._id }).sort({ scheduledAt: 1 })
  response.json({ data: interviews })
})

router.post('/', async (request, response) => {
  const { type, role, scheduledAt } = request.body
  const duration = request.body.duration === undefined ? 45 : Number(request.body.duration)

  if (typeof type !== 'string' || typeof role !== 'string' || !scheduledAt) {
    return response.status(400).json({
      message: 'type, role, and scheduledAt are required.',
    })
  }
  const cleanRole = role.trim()
  if (!interviewTypes.includes(type)) {
    return response.status(400).json({ message: 'Choose a supported interview type.' })
  }
  if (cleanRole.length < 2 || cleanRole.length > 80) {
    return response.status(400).json({ message: 'Role or focus area must be between 2 and 80 characters.' })
  }
  if (![30, 45, 60].includes(duration)) {
    return response.status(400).json({ message: 'Session length must be 30, 45, or 60 minutes.' })
  }

  const parsedDate = new Date(scheduledAt)
  if (Number.isNaN(parsedDate.getTime()) || parsedDate <= new Date()) {
    return response.status(400).json({
      message: 'scheduledAt must be a valid future date and time.',
    })
  }

  const interview = await Interview.create({
    userId: request.user._id,
    type,
    role: cleanRole,
    scheduledAt: parsedDate,
    duration,
  })

  response.status(201).json({ data: interview })
})

router.patch('/:id/complete', async (request, response) => {
  const { id } = request.params
  const score = Number(request.body.score)
  const feedback = typeof request.body.feedback === 'string' ? request.body.feedback.trim() : ''

  if (!mongoose.isValidObjectId(id)) {
    return response.status(400).json({ message: 'Interview ID is invalid.' })
  }
  if (!Number.isInteger(score) || score < 1 || score > 5) {
    return response.status(400).json({ message: 'Score must be a whole number from 1 to 5.' })
  }
  if (feedback.length < 3 || feedback.length > 500) {
    return response.status(400).json({ message: 'Feedback must be between 3 and 500 characters.' })
  }

  const interview = await Interview.findOneAndUpdate(
    { _id: id, userId: request.user._id, status: 'Scheduled' },
    { status: 'Completed', score, feedback },
    { new: true, runValidators: true },
  )

  if (!interview) {
    return response.status(404).json({ message: 'Scheduled interview was not found.' })
  }

  response.json({ data: interview })
})
router.patch('/:id/cancel', async (request, response) => {
  const { id } = request.params

  if (!mongoose.isValidObjectId(id)) {
    return response.status(400).json({ message: 'Interview ID is invalid.' })
  }

  const interview = await Interview.findOneAndUpdate(
    { _id: id, userId: request.user._id, status: 'Scheduled' },
    { status: 'Cancelled' },
    { new: true, runValidators: true },
  )

  if (!interview) {
    return response.status(404).json({ message: 'Scheduled interview was not found.' })
  }

  response.json({ data: interview })
})

export default router


