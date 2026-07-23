const { DataTypes } = require('sequelize');

module.exports = (sequelize) => {
  const ConsignmentItem = sequelize.define('ConsignmentItem', {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    consignment_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: { model: 'consignments', key: 'id' },
    },
    item_no: {
      type: DataTypes.INTEGER,
    },
    customer_barcode: {
      type: DataTypes.STRING(30),
    },
    part_nr: {
      type: DataTypes.STRING(32),
    },
    weight_unit: {
      type: DataTypes.STRING(5),
    },
    weight_value: {
      type: DataTypes.DECIMAL(7, 1),
    },
  }, {
    tableName: 'consignment_items',
    underscored: true,
    timestamps: true,
  });

  ConsignmentItem.associate = (models) => {
    ConsignmentItem.belongsTo(models.Consignment, { foreignKey: 'consignment_id' });
  };

  return ConsignmentItem;
};
