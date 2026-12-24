const jwt = require('jsonwebtoken')
const Yup = require('yup')
const User = require('../models/User')
const authConfig = require('../../config/auth')

class SessionController {
  async store(request, response) {
    const schema = Yup.object({ email: Yup.string().email().required(), password: Yup.string().required() })
    try { await schema.validate(request.body) } catch { return response.status(400).json({ error: 'Validation fails' }) }
    const { email, password } = request.body
    const user = await User.findOne({ where: { email } })
    if (!user || !(await user.checkPassword(password))) return response.status(401).json({ error: 'Email or password incorrect' })
    return response.json({
      id: user.id, name: user.name, email, admin: user.admin,
      token: jwt.sign({ id: user.id, name: user.name }, authConfig.secret, { expiresIn: authConfig.expiresIn }),
    })
  }
}
module.exports = new SessionController()