const { DataTypes } = require('sequelize');

module.exports = (sequelize) => {
  const ReturnItem = sequelize.define('ReturnItem', {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    return_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: { model: 'returns', key: 'id' },
    },
    customer_barcode: {
      type: DataTypes.STRING(64),
    },
    description: {
      type: DataTypes.STRING(32),
    },
    destination_id: {
      type: DataTypes.INTEGER,
      references: { model: 'addresses', key: 'id' },
    },
    part_nr: {
      type: DataTypes.STRING(32),
    },
    return_ex: {
      type: DataTypes.STRING(12),
    },
    return_ex_comment: {
      type: DataTypes.TEXT,
    },
    return_type: {
      type: DataTypes.STRING(12),
    },
    serial1: {
      type: DataTypes.STRING(64),
    },
    serial2: {
      type: DataTypes.STRING(64),
    },
    service_name: {
      type: DataTypes.STRING(25),
    },
    unit_id: {
      type: DataTypes.STRING(12),
    },
  }, {
    tableName: 'return_items',
    underscored: true,
    timestamps: true,
  });

  ReturnItem.associate = (models) => {
    ReturnItem.belongsTo(models.Return, { foreignKey: 'return_id' });
    ReturnItem.belongsTo(models.Address, { as: 'destination', foreignKey: 'destination_id' });
  };

  return ReturnItem;
};
