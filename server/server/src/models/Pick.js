const { DataTypes } = require('sequelize');

module.exports = (sequelize) => {
  const Pick = sequelize.define('Pick', {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    account_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: { model: 'accounts', key: 'id' },
    },
    message_id: {
      type: DataTypes.STRING(50),
    },
    creation_time: {
      type: DataTypes.DATE,
    },
    origin_id: {
      type: DataTypes.INTEGER,
      references: { model: 'addresses', key: 'id' },
    },
    destination_id: {
      type: DataTypes.INTEGER,
      references: { model: 'addresses', key: 'id' },
    },
    engineer_id: {
      type: DataTypes.INTEGER,
      references: { model: 'engineers', key: 'id' },
    },
    service_name: {
      type: DataTypes.STRING(25),
    },
    service_type: {
      type: DataTypes.STRING(10),
    },
    service_sub_type: {
      type: DataTypes.STRING(20),
    },
    service_priority: {
      type: DataTypes.STRING(10),
    },
    carrier_name: {
      type: DataTypes.STRING(30),
    },
    carrier_reference: {
      type: DataTypes.STRING(50),
    },
    owner_type: {
      type: DataTypes.STRING(15),
    },
    owner_account: {
      type: DataTypes.STRING(15),
    },
    stock_status: {
      type: DataTypes.STRING(10),
      defaultValue: 'STOCK',
    },
    status: {
      type: DataTypes.STRING(10),
      defaultValue: 'REQ',
    },
  }, {
    tableName: 'picks',
    underscored: true,
    timestamps: true,
  });

  Pick.associate = (models) => {
    Pick.belongsTo(models.Account, { foreignKey: 'account_id' });
    Pick.belongsTo(models.Address, { as: 'origin', foreignKey: 'origin_id' });
    Pick.belongsTo(models.Address, { as: 'destination', foreignKey: 'destination_id' });
    Pick.belongsTo(models.Engineer, { foreignKey: 'engineer_id' });
    Pick.hasMany(models.PickItem, { foreignKey: 'pick_id', as: 'items' });
  };

  return Pick;
};
