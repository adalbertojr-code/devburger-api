const Stripe = require('stripe')
const stripe = new Stripe('sk_test_51...')

class CreatePaymentIntentController {
  async store(request, response) {
    const { products } = request.body
    const amount = products.reduce((acc, product) => acc + product.price * product.quantity, 0)
    const paymentIntent = await stripe.paymentIntents.create({
      amount, currency: 'brl', automatic_payment_methods: { enabled: true },
    })
    return response.json({ clientSecret: paymentIntent.client_secret })
  }
}
module.exports = new CreatePaymentIntentController()