const Yup = require('yup')
const Order = require('../schemas/Order')
const Product = require('../models/Product')
const Category = require('../models/Category')

class OrderController {
  async store(request, response) {
    const schema = Yup.object({
      products: Yup.array().required().of(
        Yup.object({ id: Yup.string().required(), quantity: Yup.number().required() }),
      ),
    })
    try { await schema.validate(request.body) } catch { return response.status(400).json({ error: 'Validation fails' }) }
    const productsId = request.body.products.map((p) => p.id)
    const updatedProducts = await Product.findAll({
      where: { id: productsId },
      include: [{ model: Category, as: 'category', attributes: ['name'] }],
    })
    const formattedProducts = updatedProducts.map((product) => {
      const productIndex = request.body.products.findIndex((p) => p.id === product.id)
      return {
        id: product.id, name: product.name, price: product.price,
        category: product.category.name, url: product.url,
        quantity: request.body.products[productIndex].quantity,
      }
    })
    const order = {
      user: { id: request.userId, name: request.userName },
      products: formattedProducts,
      status: 'Pedido realizado',
    }
    const orderResponse = await Order.create(order)
    return response.status(201).json(orderResponse)
  }
  async index(request, response) {
    const orders = await Order.find()
    return response.json(orders)
  }
  async update(request, response) {
    const schema = Yup.object({ status: Yup.string().required() })
    try { await schema.validate(request.body) } catch { return response.status(400).json({ error: 'Validation fails' }) }
    const { id } = request.params
    const { status } = request.body
    try { await Order.updateOne({ _id: id }, { status }) }
    catch { return response.status(400).json({ error: 'Order not found' }) }
    return response.json({ message: 'Status updated' })
  }
}
module.exports = new OrderController()