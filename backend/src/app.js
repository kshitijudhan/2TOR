import cors from 'cors'
import express from 'express'
import mongoose from 'mongoose'
import interviewRoutes from './routes/interviewRoutes.js'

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

app.use('/api/interviews', interviewRoutes)

app.use((_request, response) => {
  response.status(404).json({
    status: 'error',
    message: 'API route not found',
  })
})

app.use((error, _request, response, _next) => {
  console.error(error)
  const statusCode = error.statusCode || (error.name === 'ValidationError' ? 400 : 500)
  response.status(statusCode).json({
    status: 'error',
    message: statusCode >= 500 ? 'An unexpected server error occurred.' : error.message,
  })
})

export default app
