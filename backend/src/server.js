import 'dotenv/config'
import app from './app.js'
import { connectToDatabase } from './config/db.js'

const port = process.env.PORT || 5000

async function startServer() {
  try {
    if (!process.env.JWT_SECRET) {
      throw new Error('JWT_SECRET is missing. Add a random value to backend/.env.')
    }
    await connectToDatabase()
    app.listen(port, () => {
      console.log(`2TOR API listening at http://localhost:${port}`)
    })
  } catch (error) {
    console.error(`Unable to start 2TOR API: ${error.message}`)
    process.exit(1)
  }
}

startServer()

