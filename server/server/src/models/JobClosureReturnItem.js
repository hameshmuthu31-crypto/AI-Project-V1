const { DataTypes } = require('sequelize');

module.exports = (sequelize) => {
  const JobClosureReturnItem = sequelize.define('JobClosureReturnItem', {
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
    field_item_nr: {
      type: DataTypes.STRING(20),
    },
    unit_id: {
      type: DataTypes.STRING(12),
    },
    return_ex: {
      type: DataTypes.STRING(12),
    },
    exceptions: {
      type: DataTypes.TEXT,
    },
  }, {
    tableName: 'job_closure_return_items',
    underscored: true,
    timestamps: true,
  });

  JobClosureReturnItem.associate = (models) => {
    JobClosureReturnItem.belongsTo(models.JobClosure, { foreignKey: 'job_closure_id' });
  };

  return JobClosureReturnItem;
};
