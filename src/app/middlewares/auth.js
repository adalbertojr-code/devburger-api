const jwt = require('jsonwebtoken')
const authConfig = require('../../config/auth')
module.exports = (request, response, next) => {
  const authToken = request.headers.authorization
  if (!authToken) return response.status(401).json({ error: 'Token not provided' })
  const [, token] = authToken.split(' ')
  try {
    const decoded = jwt.verify(token, authConfig.secret)
    request.userId = decoded.id
    request.userName = decoded.name
    return next()
  } catch { return response.status(401).json({ error: 'Token is invalid' }) }
}