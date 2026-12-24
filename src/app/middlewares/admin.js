const User = require('../models/User')
module.exports = async (request, response, next) => {
  const { admin: isAdmin } = await User.findByPk(request.userId)
  if (!isAdmin) return response.status(401).json({ error: 'Unauthorized' })
  return next()
}