const { DataTypes } = require('sequelize');

module.exports = (sequelize) => {
  const User = sequelize.define('User', {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    username: {
      type: DataTypes.STRING,
      allowNull: false,
      unique: true,
    },
    email: {
      type: DataTypes.STRING,
      allowNull: false,
      unique: true,
    },
    password_hash: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    role: {
      type: DataTypes.ENUM('admin', 'user'),
      defaultValue: 'user',
    },
    account_id: {
      type: DataTypes.INTEGER,
      references: { model: 'accounts', key: 'id' },
    },
    active: {
      type: DataTypes.BOOLEAN,
      defaultValue: true,
    },
    service_name: {
      type: DataTypes.STRING(50),
    },
    site_id: {
      type: DataTypes.STRING(20),
    },
  }, {
    tableName: 'users',
    underscored: true,
    timestamps: true,
  });

  User.associate = (models) => {
    User.belongsTo(models.Account, { foreignKey: 'account_id' });
  };

  return User;
};
