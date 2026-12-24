module.exports = {
  up: (queryInterface, Sequelize) => queryInterface.createTable('categories', {
    id: { type: Sequelize.UUID, defaultValue: Sequelize.UUIDV4, primaryKey: true },
    name: { type: Sequelize.STRING, allowNull: false, unique: true },
    path: { type: Sequelize.STRING, allowNull: false },
    created_at: { type: Sequelize.DATE, allowNull: false },
    updated_at: { type: Sequelize.DATE, allowNull: false },
  }),
  down: (queryInterface) => queryInterface.dropTable('categories'),
}