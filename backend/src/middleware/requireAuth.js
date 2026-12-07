import User from '../models/User.js'
import { verifyToken } from '../utils/tokens.js'

export async function requireAuth(request, response, next) {
  const authorization = request.headers.authorization
  const token = authorization?.startsWith('Bearer ')
    ? authorization.slice('Bearer '.length)
    : null

  if (!token) {
    return response.status(401).json({ message: 'Please sign in to continue.' })
  }

  let payload
  try {
    payload = verifyToken(token)
  } catch {
    return response.status(401).json({ message: 'Your sign-in token is invalid or expired.' })
  }

  const user = await User.findById(payload.sub).select('name email')
  if (!user) {
    return response.status(401).json({ message: 'This account could not be found.' })
  }

  request.user = user
  next()
}
