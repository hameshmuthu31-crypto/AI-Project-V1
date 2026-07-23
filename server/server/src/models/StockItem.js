const { DataTypes } = require('sequelize');

module.exports = (sequelize) => {
  const StockItem = sequelize.define('StockItem', {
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
    part_nr: {
      type: DataTypes.STRING(32),
    },
    description: {
      type: DataTypes.STRING(30),
    },
    pack_qty: {
      type: DataTypes.INTEGER,
    },
    qty: {
      type: DataTypes.INTEGER,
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
    service_type: {
      type: DataTypes.STRING(20),
    },
    service_sub_type: {
      type: DataTypes.STRING(20),
    },
    destination_site_id: {
      type: DataTypes.STRING(20),
    },
    stock_status: {
      type: DataTypes.STRING(10),
      defaultValue: 'STOCK',
    },
    return_exception: {
      type: DataTypes.STRING(10),
    },
    bay_code: {
      type: DataTypes.STRING(20),
    },
    site_id: {
      type: DataTypes.STRING(20),
    },
    stock_item_no: {
      type: DataTypes.INTEGER,
    },
    action_repack: {
      type: DataTypes.BOOLEAN,
      defaultValue: false,
    },
    owner: {
      type: DataTypes.STRING(30),
    },
    message_id: {
      type: DataTypes.STRING(50),
    },
  }, {
    tableName: 'stock_items',
    underscored: true,
    timestamps: true,
  });

  StockItem.associate = (models) => {
    StockItem.belongsTo(models.Account, { foreignKey: 'account_id' });
  };

  return StockItem;
};
