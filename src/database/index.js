const Sequelize = require('sequelize')
const mongoose = require('mongoose')
const configDatabase = require('../config/database.cjs')
const User = require('../app/models/User')
const Category = require('../app/models/Category')
const Product = require('../app/models/Product')

const models = [User, Category, Product]

class Database {
  constructor() {
    this.init()
    this.mongo()
  }
  init() {
    this.connection = new Sequelize(configDatabase)
    models.map((model) => model.init(this.connection))
      .map((model) => model.associate && model.associate(this.connection.models))
  }
  mongo() {
    this.mongoConnection = mongoose.connect('mongodb://localhost:27017/devburger')
  }
}
module.exports = new Database()