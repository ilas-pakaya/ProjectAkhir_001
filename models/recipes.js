const { DataTypes } = require('sequelize');

module.exports = (sequelize) => {
  const Recipe = sequelize.define('Recipe', {
    name: {
      type: DataTypes.STRING(150),
      allowNull: false
    },
    origin_region: {
      type: DataTypes.STRING(100),
      allowNull: false
    },
    cooking_time_minutes: {
      type: DataTypes.INTEGER,
      allowNull: false
    },
    servings: {
      type: DataTypes.INTEGER,
      allowNull: false
    },
    difficulty: {
      type: DataTypes.STRING(50),
      allowNull: false
    },
    description: DataTypes.TEXT,
    ingredients: {
      type: DataTypes.JSONB,
      allowNull: false
    },
    instructions: {
      type: DataTypes.JSONB,
      allowNull: false
    }
  }, {
    tableName: 'recipes',
    timestamps: false
  });

  return Recipe;
};