import { Router } from 'express'
import mongoose from 'mongoose'
import Interview from '../models/Interview.js'

const router = Router()

router.get('/', async (request, response) => {
  const interviews = await Interview.find({ userId: request.user._id }).sort({ scheduledAt: 1 })
  response.json({ data: interviews })
})

router.post('/', async (request, response) => {
  const { type, role, scheduledAt } = request.body

  if (typeof type !== 'string' || typeof role !== 'string' || !scheduledAt) {
    return response.status(400).json({
      message: 'type, role, and scheduledAt are required.',
    })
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
    role: role.trim(),
    scheduledAt: parsedDate,
  })

  response.status(201).json({ data: interview })
})

router.patch('/:id/cancel', async (request, response) => {
  const { id } = request.params

  if (!mongoose.isValidObjectId(id)) {
    return response.status(400).json({ message: 'Interview ID is invalid.' })
  }

  const interview = await Interview.findOneAndUpdate(
    { _id: id, userId: request.user._id },
    { status: 'Cancelled' },
    { new: true, runValidators: true },
  )

  if (!interview) {
    return response.status(404).json({ message: 'Interview was not found.' })
  }

  response.json({ data: interview })
})

export default router

