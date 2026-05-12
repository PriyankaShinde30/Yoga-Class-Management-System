const { sequelize } = require("../config/db");
const { DataTypes } = require("sequelize");

const db = {};

db.sequelize = sequelize;

db.User = require("./User")(sequelize, DataTypes);
db.Role = require("./Role")(sequelize, DataTypes);
db.UserRole = require("./UserRole")(sequelize, DataTypes);

db.User.belongsToMany(db.Role, {
  through: db.UserRole,
  foreignKey: "user_id",
});

db.Role.belongsToMany(db.User, {
  through: db.UserRole,
  foreignKey: "role_id",
});

module.exports = db;
