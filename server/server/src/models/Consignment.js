const { DataTypes } = require('sequelize');

module.exports = (sequelize) => {
  const Consignment = sequelize.define('Consignment', {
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
    description: {
      type: DataTypes.TEXT,
    },
    qty: {
      type: DataTypes.INTEGER,
    },
    weight_unit: {
      type: DataTypes.STRING(5),
    },
    weight_value: {
      type: DataTypes.DECIMAL(7, 1),
    },
    status: {
      type: DataTypes.STRING(10),
      defaultValue: 'REQ',
    },
    label_url: {
      type: DataTypes.TEXT,
    },
    label_pdf: {
      type: DataTypes.TEXT,
    },
  }, {
    tableName: 'consignments',
    underscored: true,
    timestamps: true,
  });

  Consignment.associate = (models) => {
    Consignment.belongsTo(models.Account, { foreignKey: 'account_id' });
    Consignment.belongsTo(models.Address, { as: 'origin', foreignKey: 'origin_id' });
    Consignment.belongsTo(models.Address, { as: 'destination', foreignKey: 'destination_id' });
    Consignment.belongsTo(models.Engineer, { foreignKey: 'engineer_id' });
    Consignment.hasMany(models.ConsignmentItem, { foreignKey: 'consignment_id', as: 'items' });
  };

  return Consignment;
};
