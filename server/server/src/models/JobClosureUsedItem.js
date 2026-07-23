const { DataTypes } = require('sequelize');

module.exports = (sequelize) => {
  const JobClosureUsedItem = sequelize.define('JobClosureUsedItem', {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    job_closure_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: { model: 'job_closures', key: 'id' },
    },
    tracking_nr: {
      type: DataTypes.STRING(20),
    },
    condition: {
      type: DataTypes.STRING(20),
    },
    owner_type: {
      type: DataTypes.STRING(15),
    },
    owner_account: {
      type: DataTypes.STRING(15),
    },
    serviceability: {
      type: DataTypes.STRING(10),
    },
    part_nr: {
      type: DataTypes.STRING(32),
    },
    oem_part_nr: {
      type: DataTypes.STRING(32),
    },
    unit_id: {
      type: DataTypes.STRING(12),
    },
    qty: {
      type: DataTypes.INTEGER,
    },
    fin2: {
      type: DataTypes.STRING(32),
    },
  }, {
    tableName: 'job_closure_used_items',
    underscored: true,
    timestamps: true,
  });

  JobClosureUsedItem.associate = (models) => {
    JobClosureUsedItem.belongsTo(models.JobClosure, { foreignKey: 'job_closure_id' });
  };

  return JobClosureUsedItem;
};
