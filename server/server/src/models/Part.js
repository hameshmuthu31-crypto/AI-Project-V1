const { DataTypes } = require('sequelize');

module.exports = (sequelize) => {
  const Part = sequelize.define('Part', {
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
      allowNull: false,
    },
    description: {
      type: DataTypes.STRING(30),
    },
    active: {
      type: DataTypes.CHAR(1),
      defaultValue: 'Y',
    },
    comment: {
      type: DataTypes.TEXT,
    },
    commercial_currency: {
      type: DataTypes.STRING(3),
    },
    commercial_value: {
      type: DataTypes.DECIMAL(8, 2),
    },
    customs_comm_code: {
      type: DataTypes.STRING(12),
    },
    customs_country: {
      type: DataTypes.STRING(50),
    },
    customs_currency: {
      type: DataTypes.STRING(3),
    },
    customs_value: {
      type: DataTypes.DECIMAL(8, 2),
    },
    dimensions_unit: {
      type: DataTypes.STRING(5),
    },
    max_height: {
      type: DataTypes.INTEGER,
    },
    max_length: {
      type: DataTypes.INTEGER,
    },
    max_width: {
      type: DataTypes.INTEGER,
    },
    oversized: {
      type: DataTypes.CHAR(1),
      defaultValue: 'N',
    },
    haz_un_cat: {
      type: DataTypes.STRING(4),
    },
    haz_un_nr: {
      type: DataTypes.STRING(4),
    },
    label_size: {
      type: DataTypes.STRING(10),
      defaultValue: 'Normal',
    },
    pack_check_count: {
      type: DataTypes.CHAR(1),
      defaultValue: 'N',
    },
    pack_qty: {
      type: DataTypes.INTEGER,
      defaultValue: 1,
    },
    pack_unit_of_measure: {
      type: DataTypes.STRING(10),
    },
    serial_format: {
      type: DataTypes.STRING(60),
    },
    serial_pick: {
      type: DataTypes.STRING(3),
    },
    serial_reqd: {
      type: DataTypes.STRING(10),
      defaultValue: 'No',
    },
    serial_unique: {
      type: DataTypes.CHAR(3),
      defaultValue: 'No',
    },
    weight_unit: {
      type: DataTypes.STRING(5),
      defaultValue: 'KG',
    },
    weight_value: {
      type: DataTypes.DECIMAL(7, 2),
      defaultValue: 1,
    },
    part_identifier: {
      type: DataTypes.INTEGER,
    },
  }, {
    tableName: 'parts',
    underscored: true,
    timestamps: true,
  });

  Part.associate = (models) => {
    Part.belongsTo(models.Account, { foreignKey: 'account_id' });
  };

  return Part;
};
