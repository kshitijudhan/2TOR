import { Router } from 'express'
import mongoose from 'mongoose'
import Interview from '../models/Interview.js'
import { validateCompletion, validateNewInterview } from '../utils/interviewValidation.js'

const router = Router()

// The API mounts this router behind requireAuth; every read or change stays scoped to request.user.
router.get('/', async (request, response) => {
  const interviews = await Interview.find({ userId: request.user._id }).sort({ scheduledAt: 1 })
  response.json({ data: interviews })
})

router.post('/', async (request, response) => {
  const validation = validateNewInterview(request.body)
  if (validation.error) return response.status(400).json({ message: validation.error })

  const interview = await Interview.create({
    userId: request.user._id,
    ...validation.value,
  })

  response.status(201).json({ data: interview })
})

router.patch('/:id/complete', async (request, response) => {
  const { id } = request.params

  if (!mongoose.isValidObjectId(id)) {
    return response.status(400).json({ message: 'Interview ID is invalid.' })
  }
  const validation = validateCompletion(request.body)
  if (validation.error) return response.status(400).json({ message: validation.error })

  const interview = await Interview.findOneAndUpdate(
    { _id: id, userId: request.user._id, status: 'Scheduled' },
    { status: 'Completed', ...validation.value },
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


