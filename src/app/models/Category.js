const { Model, DataTypes } = require('sequelize')
class Category extends Model {
  static init(sequelize) {
    super.init({
      id: { type: DataTypes.UUID, defaultValue: DataTypes.UUIDV4, primaryKey: true },
      name: DataTypes.STRING,
      path: DataTypes.STRING,
      url: { type: DataTypes.VIRTUAL, get() { return `http://localhost:3001/category-file/${this.path}` } },
    }, { sequelize })
    return this
  }
}
module.exports = Category