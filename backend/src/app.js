import cors from 'cors'
import express from 'express'
import mongoose from 'mongoose'
import interviewRoutes from './routes/interviewRoutes.js'
import authRoutes from './routes/authRoutes.js'
import { requireAuth } from './middleware/requireAuth.js'

const app = express()
const frontendOrigin = process.env.CLIENT_URL || 'http://localhost:5173'

app.use(cors({ origin: frontendOrigin }))
app.use(express.json())

app.get('/api/health', (_request, response) => {
  const isDatabaseConnected = mongoose.connection.readyState === 1

  response.status(isDatabaseConnected ? 200 : 503).json({
    status: isDatabaseConnected ? 'ok' : 'unavailable',
    database: isDatabaseConnected ? 'connected' : 'disconnected',
    message: isDatabaseConnected ? '2TOR API is ready' : 'Database connection is unavailable',
    timestamp: new Date().toISOString(),
  })
})

app.use('/api/auth', authRoutes)
app.use('/api/interviews', requireAuth, interviewRoutes)

app.use((_request, response) => {
  response.status(404).json({
    status: 'error',
    message: 'API route not found',
  })
})

app.use((error, _request, response, _next) => {
  console.error(error)
  const statusCode = error.code === 11000 ? 409 : error.statusCode || (error.name === 'ValidationError' ? 400 : 500)
  response.status(statusCode).json({
    status: 'error',
    message: error.code === 11000 ? 'An account with that email already exists.' : statusCode >= 500 ? 'An unexpected server error occurred.' : error.message,
  })
})

export default app


