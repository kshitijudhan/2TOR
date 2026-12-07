import jwt from 'jsonwebtoken'

function getSecret() {
  const secret = process.env.JWT_SECRET
  if (!secret) throw new Error('JWT_SECRET is missing from backend/.env.')
  return secret
}

export function createToken(userId) {
  return jwt.sign(
    { sub: userId.toString() },
    getSecret(),
    { algorithm: 'HS256', expiresIn: '7d' },
  )
}

export function verifyToken(token) {
  return jwt.verify(token, getSecret(), { algorithms: ['HS256'] })
}
