const { DataTypes } = require('sequelize');

module.exports = (sequelize) => {
  const RepairQuote = sequelize.define('RepairQuote', {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    repair_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: { model: 'repairs', key: 'id' },
    },
    quote_ref: {
      type: DataTypes.STRING(30),
    },
    labour_currency: {
      type: DataTypes.STRING(3),
    },
    labour_value: {
      type: DataTypes.DECIMAL(8, 2),
    },
    labour_notes: {
      type: DataTypes.TEXT,
    },
    material_currency: {
      type: DataTypes.STRING(3),
    },
    material_value: {
      type: DataTypes.DECIMAL(8, 2),
    },
    material_notes: {
      type: DataTypes.TEXT,
    },
    quote_currency: {
      type: DataTypes.STRING(3),
    },
    quote_value: {
      type: DataTypes.DECIMAL(8, 2),
    },
    uplift_labour_currency: {
      type: DataTypes.STRING(3),
    },
    uplift_labour_value: {
      type: DataTypes.DECIMAL(8, 2),
    },
    uplift_labour_notes: {
      type: DataTypes.TEXT,
    },
    uplift_material_currency: {
      type: DataTypes.STRING(3),
    },
    uplift_material_value: {
      type: DataTypes.DECIMAL(8, 2),
    },
    uplift_po: {
      type: DataTypes.STRING(30),
    },
    uplift_revised_currency: {
      type: DataTypes.STRING(3),
    },
    uplift_revised_value: {
      type: DataTypes.DECIMAL(8, 2),
    },
  }, {
    tableName: 'repair_quotes',
    underscored: true,
    timestamps: true,
  });

  RepairQuote.associate = (models) => {
    RepairQuote.belongsTo(models.Repair, { foreignKey: 'repair_id' });
  };

  return RepairQuote;
};
