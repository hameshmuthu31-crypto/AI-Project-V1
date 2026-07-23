const { DataTypes } = require('sequelize');

module.exports = (sequelize) => {
  const FieldItem = sequelize.define('FieldItem', {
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
    asset_id: {
      type: DataTypes.STRING(20),
    },
    condition: {
      type: DataTypes.STRING(10),
    },
    location_id: {
      type: DataTypes.STRING(20),
    },
    location_status: {
      type: DataTypes.STRING(10),
    },
    location_type: {
      type: DataTypes.STRING(10),
    },
    owner_account: {
      type: DataTypes.STRING(15),
    },
    owner_type: {
      type: DataTypes.STRING(15),
    },
    part_description: {
      type: DataTypes.STRING(50),
    },
    part_oem_part_nr: {
      type: DataTypes.STRING(32),
    },
    part_nr: {
      type: DataTypes.STRING(32),
    },
    part_return_code: {
      type: DataTypes.STRING(20),
    },
    request_nr: {
      type: DataTypes.INTEGER,
    },
    request_status: {
      type: DataTypes.STRING(10),
    },
    request_type: {
      type: DataTypes.STRING(10),
    },
    serial1: {
      type: DataTypes.STRING(64),
    },
    serial2: {
      type: DataTypes.STRING(64),
    },
    serviceability: {
      type: DataTypes.STRING(10),
    },
    stock_item: {
      type: DataTypes.INTEGER,
    },
    stock_status: {
      type: DataTypes.STRING(20),
    },
    unit_id: {
      type: DataTypes.STRING(20),
    },
    call_nr: {
      type: DataTypes.STRING(128),
    },
  }, {
    tableName: 'field_items',
    underscored: true,
    timestamps: true,
  });

  FieldItem.associate = (models) => {
    FieldItem.belongsTo(models.Account, { foreignKey: 'account_id' });
  };

  return FieldItem;
};
