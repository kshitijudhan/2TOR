import cors from 'cors'
import express from 'express'

const app = express()
const frontendOrigin = process.env.CLIENT_URL || 'http://localhost:5173'

app.use(cors({ origin: frontendOrigin }))
app.use(express.json())

app.get('/api/health', (_request, response) => {
  response.status(200).json({
    status: 'ok',
    message: '2TOR API is running',
    timestamp: new Date().toISOString(),
  })
})

app.use((_request, response) => {
  response.status(404).json({
    status: 'error',
    message: 'API route not found',
  })
})

export default app
