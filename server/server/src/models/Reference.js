const { DataTypes } = require('sequelize');

module.exports = (sequelize) => {
  const Reference = sequelize.define('Reference', {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    ref_id: {
      type: DataTypes.STRING(10),
    },
    ref_value: {
      type: DataTypes.STRING(30),
    },
    referenceable_type: {
      type: DataTypes.STRING(30),
    },
    referenceable_id: {
      type: DataTypes.INTEGER,
    },
  }, {
    tableName: 'references',
    underscored: true,
    timestamps: true,
  });

  return Reference;
};
