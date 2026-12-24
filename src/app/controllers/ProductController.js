const Yup = require('yup')
const Product = require('../models/Product')
const Category = require('../models/Category')

class ProductController {
  async store(request, response) {
    const schema = Yup.object({
      name: Yup.string().required(),
      price: Yup.number().required(),
      category_id: Yup.string().required(),
      offer: Yup.boolean(),
    })
    try { await schema.validate(request.body) } catch { return response.status(400).json({ error: 'Validation fails' }) }
    const { name, price, category_id, offer } = request.body
    const { filename: path } = request.file
    const product = await Product.create({ name, price, category_id, path, offer })
    return response.status(201).json(product)
  }
  async index(request, response) {
    const products = await Product.findAll({
      include: [{ model: Category, as: 'category', attributes: ['id', 'name'] }],
    })
    return response.json(products)
  }
  async update(request, response) {
    const schema = Yup.object({
      name: Yup.string(), price: Yup.number(), category_id: Yup.string(), offer: Yup.boolean(),
    })
    try { await schema.validate(request.body) } catch { return response.status(400).json({ error: 'Validation fails' }) }
    const { id } = request.params
    const product = await Product.findByPk(id)
    if (!product) return response.status(400).json({ error: 'Product not found' })
    let path
    if (request.file) path = request.file.filename
    const { name, price, category_id, offer } = request.body
    await Product.update({ name, price, path, category_id, offer }, { where: { id } })
    return response.status(200).json()
  }
}
module.exports = new ProductController()