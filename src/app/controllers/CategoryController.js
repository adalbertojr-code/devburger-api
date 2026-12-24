const Yup = require('yup')
const Category = require('../models/Category')

class CategoryController {
  async store(request, response) {
    const schema = Yup.object({ name: Yup.string().required() })
    try { await schema.validate(request.body) } catch { return response.status(400).json({ error: 'Validation fails' }) }
    const { name } = request.body
    const categoryExists = await Category.findOne({ where: { name } })
    if (categoryExists) return response.status(400).json({ error: 'Category already exists' })
    const { filename: path } = request.file
    const category = await Category.create({ name, path })
    return response.status(201).json(category)
  }
  async index(request, response) {
    const categories = await Category.findAll()
    return response.json(categories)
  }
  async update(request, response) {
    const schema = Yup.object({ name: Yup.string() })
    try { await schema.validate(request.body) } catch { return response.status(400).json({ error: 'Validation fails' }) }
    const { id } = request.params
    const category = await Category.findByPk(id)
    if (!category) return response.status(400).json({ error: 'Category not found' })
    const { name } = request.body
    if (name && name !== category.name) {
      const exists = await Category.findOne({ where: { name } })
      if (exists) return response.status(400).json({ error: 'Category already exists' })
    }
    let path
    if (request.file) path = request.file.filename
    await Category.update({ name, path }, { where: { id } })
    return response.status(200).json()
  }
}
module.exports = new CategoryController()