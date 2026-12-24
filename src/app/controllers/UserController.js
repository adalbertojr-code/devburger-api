const Yup = require('yup')
const User = require('../models/User')

class UserController {
  async store(request, response) {
    const schema = Yup.object({
      name: Yup.string().required(),
      email: Yup.string().email().required(),
      password: Yup.string().min(6).required(),
      admin: Yup.boolean(),
    })
    try { await schema.validate(request.body, { abortEarly: false }) }
    catch (err) { return response.status(400).json({ error: err.errors }) }

    const { name, email, password, admin } = request.body
    const userExists = await User.findOne({ where: { email } })
    if (userExists) return response.status(400).json({ error: 'User already exists' })

    const user = await User.create({ name, email, password, admin })
    return response.status(201).json({ id: user.id, name, email, admin })
  }
}
module.exports = new UserController()