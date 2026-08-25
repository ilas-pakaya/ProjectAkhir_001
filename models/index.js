const { Sequelize } = require('sequelize');
const configEnv = require('../config/config.js');

const env = process.env.NODE_ENV || 'development';
const config = configEnv[env];

const sequelize = config.use_env_variable
  ? new Sequelize(process.env[config.use_env_variable], config)
  : new Sequelize(config.database, config.username, config.password, config);

const db = {};
db.Sequelize = Sequelize;
db.sequelize = sequelize;

db.User = require('./user.js')(sequelize);
db.ApiKey = require('./apiKey.js')(sequelize);
db.Category = require('./category.js')(sequelize);
db.Recipe = require('./recipe.js')(sequelize);

// Relasi
db.User.hasMany(db.ApiKey, { foreignKey: 'user_id' });
db.ApiKey.belongsTo(db.User, { foreignKey: 'user_id' });

db.Category.hasMany(db.Recipe, { foreignKey: 'category_id' });
db.Recipe.belongsTo(db.Category, { foreignKey: 'category_id' });

module.exports = db;