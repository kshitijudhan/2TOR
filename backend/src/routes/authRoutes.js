import { Router } from 'express'
import bcrypt from 'bcryptjs'
import User from '../models/User.js'
import { requireAuth } from '../middleware/requireAuth.js'
import { createToken } from '../utils/tokens.js'

const router = Router()

function publicUser(user) {
  return {
    id: user._id,
    name: user.name,
    email: user.email,
  }
}

router.post('/register', async (request, response) => {
  const { name, email, password } = request.body
  const cleanName = typeof name === 'string' ? name.trim() : ''
  const cleanEmail = typeof email === 'string' ? email.trim().toLowerCase() : ''

  if (!cleanName || !cleanEmail || typeof password !== 'string') {
    return response.status(400).json({ message: 'Name, email, and password are required.' })
  }
  if (cleanName.length < 2 || cleanName.length > 60) {
    return response.status(400).json({ message: 'Name must be between 2 and 60 characters.' })
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
    return response.status(400).json({ message: 'Enter a valid email address.' })
  }
  if (password.length < 8 || password.length > 72 || bcrypt.truncates(password)) {
    return response.status(400).json({ message: 'Password must be 8 or more characters and no more than 72 bytes.' })
  }

  const existingUser = await User.findOne({ email: cleanEmail })
  if (existingUser) {
    return response.status(409).json({ message: 'An account with that email already exists.' })
  }

  const hashedPassword = await bcrypt.hash(password, 10)
  const user = await User.create({ name: cleanName, email: cleanEmail, password: hashedPassword })

  response.status(201).json({
    user: publicUser(user),
    token: createToken(user._id),
  })
})

router.post('/login', async (request, response) => {
  const { email, password } = request.body
  const cleanEmail = typeof email === 'string' ? email.trim().toLowerCase() : ''

  if (!cleanEmail || typeof password !== 'string') {
    return response.status(400).json({ message: 'Email and password are required.' })
  }

  const user = await User.findOne({ email: cleanEmail }).select('+password')
  if (!user || !(await bcrypt.compare(password, user.password))) {
    return response.status(401).json({ message: 'Email or password is incorrect.' })
  }

  response.json({
    user: publicUser(user),
    token: createToken(user._id),
  })
})

router.get('/me', requireAuth, (request, response) => {
  response.json({ user: publicUser(request.user) })
})

router.patch('/me', requireAuth, async (request, response) => {
  const cleanName = typeof request.body.name === 'string' ? request.body.name.trim() : ''

  if (cleanName.length < 2 || cleanName.length > 60) {
    return response.status(400).json({ message: 'Name must be between 2 and 60 characters.' })
  }

  request.user.name = cleanName
  await request.user.save()
  response.json({ user: publicUser(request.user) })
})

export default router
