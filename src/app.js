const express = require('express')
const cors = require('cors')
const { resolve } = require('node:path')
const routes = require('./routes')
require('./database')
class App {
  constructor() {
    this.app = express()
    this.middlewares()
    this.routes()
  }
  middlewares() {
    this.app.use(cors())
    this.app.use(express.json())
    this.app.use('/category-file', express.static(resolve(__dirname, '..', 'uploads')))
    this.app.use('/product-file', express.static(resolve(__dirname, '..', 'uploads')))
  }
  routes() { this.app.use(routes) }
}
module.exports = new App().app