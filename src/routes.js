const { Router } = require('express')
const multer = require('multer')
const multerConfig = require('./config/multer')
const UserController = require('./app/controllers/UserController')
const SessionController = require('./app/controllers/SessionController')
const CategoryController = require('./app/controllers/CategoryController')
const ProductController = require('./app/controllers/ProductController')
const OrderController = require('./app/controllers/OrderController')
const CreatePaymentIntentController = require('./app/controllers/CreatePaymentIntentController')
const authMiddleware = require('./app/middlewares/auth')
const adminMiddleware = require('./app/middlewares/admin')

const routes = new Router()
const upload = multer(multerConfig)

routes.post('/users', UserController.store)
routes.post('/session', SessionController.store)

routes.use(authMiddleware)
routes.get('/categories', CategoryController.index)
routes.get('/products', ProductController.index)
routes.post('/orders', OrderController.store)
routes.get('/orders', OrderController.index)
routes.post('/create-payment-intent', CreatePaymentIntentController.store)

routes.use(adminMiddleware)
routes.post('/categories', upload.single('file'), CategoryController.store)
routes.put('/categories/:id', upload.single('file'), CategoryController.update)
routes.post('/products', upload.single('file'), ProductController.store)
routes.put('/products/:id', upload.single('file'), ProductController.update)
routes.put('/orders/:id', OrderController.update)

module.exports = routes