const { DataTypes } = require('sequelize');

module.exports = (sequelize) => {
  const PickItem = sequelize.define('PickItem', {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    pick_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: { model: 'picks', key: 'id' },
    },
    part_nr: {
      type: DataTypes.STRING(32),
    },
    qty: {
      type: DataTypes.INTEGER,
      defaultValue: 1,
    },
    return_exception: {
      type: DataTypes.STRING(10),
    },
    serial1: {
      type: DataTypes.STRING(30),
    },
    serial2: {
      type: DataTypes.STRING(30),
    },
    item_no: {
      type: DataTypes.INTEGER,
    },
  }, {
    tableName: 'pick_items',
    underscored: true,
    timestamps: true,
  });

  PickItem.associate = (models) => {
    PickItem.belongsTo(models.Pick, { foreignKey: 'pick_id' });
  };

  return PickItem;
};
