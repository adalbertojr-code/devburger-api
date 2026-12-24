module.exports = {
  up: (queryInterface, Sequelize) => queryInterface.createTable('products', {
    id: { type: Sequelize.UUID, defaultValue: Sequelize.UUIDV4, primaryKey: true },
    name: { type: Sequelize.STRING, allowNull: false },
    price: { type: Sequelize.INTEGER, allowNull: false },
    path: { type: Sequelize.STRING, allowNull: false },
    offer: { type: Sequelize.BOOLEAN, defaultValue: false },
    category_id: {
      type: Sequelize.UUID, allowNull: false,
      references: { model: 'categories', key: 'id' },
      onUpdate: 'CASCADE', onDelete: 'SET NULL',
    },
    created_at: { type: Sequelize.DATE, allowNull: false },
    updated_at: { type: Sequelize.DATE, allowNull: false },
  }),
  down: (queryInterface) => queryInterface.dropTable('products'),
}