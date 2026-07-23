const { DataTypes } = require('sequelize');

module.exports = (sequelize) => {
  const Account = sequelize.define('Account', {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    account_number: {
      type: DataTypes.STRING(15),
      allowNull: false,
    },
    account_group: {
      type: DataTypes.STRING(30),
    },
    name: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    active: {
      type: DataTypes.BOOLEAN,
      defaultValue: true,
    },
  }, {
    tableName: 'accounts',
    underscored: true,
    timestamps: true,
  });

  Account.associate = (models) => {
    Account.hasMany(models.Engineer, { foreignKey: 'account_id' });
    Account.hasMany(models.Part, { foreignKey: 'account_id' });
    Account.hasMany(models.Consignment, { foreignKey: 'account_id' });
    Account.hasMany(models.Job, { foreignKey: 'account_id' });
    Account.hasMany(models.Pick, { foreignKey: 'account_id' });
    Account.hasMany(models.StockItem, { foreignKey: 'account_id' });
    Account.hasMany(models.Return, { foreignKey: 'account_id' });
    Account.hasMany(models.Repair, { foreignKey: 'account_id' });
    Account.hasMany(models.Request, { foreignKey: 'account_id' });
    Account.hasMany(models.FieldItem, { foreignKey: 'account_id' });
    Account.hasMany(models.User, { foreignKey: 'account_id' });
  };

  return Account;
};
