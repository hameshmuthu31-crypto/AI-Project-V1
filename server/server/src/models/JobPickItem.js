const { DataTypes } = require('sequelize');

module.exports = (sequelize) => {
  const JobPickItem = sequelize.define('JobPickItem', {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    job_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: { model: 'jobs', key: 'id' },
    },
    part_nr: {
      type: DataTypes.STRING(32),
    },
    oem_part_nr: {
      type: DataTypes.STRING(32),
    },
    qty: {
      type: DataTypes.INTEGER,
      defaultValue: 1,
    },
    serial1: {
      type: DataTypes.STRING(30),
    },
    serial2: {
      type: DataTypes.STRING(30),
    },
    stock_type: {
      type: DataTypes.STRING(10),
    },
    owner_type: {
      type: DataTypes.STRING(15),
    },
    owner_account: {
      type: DataTypes.STRING(15),
    },
    project: {
      type: DataTypes.STRING(50),
    },
    lot: {
      type: DataTypes.STRING(50),
    },
    non_serviceable: {
      type: DataTypes.STRING(20),
    },
    condition: {
      type: DataTypes.STRING(20),
    },
    warranty_period: {
      type: DataTypes.INTEGER,
    },
    sales_type: {
      type: DataTypes.STRING(10),
    },
  }, {
    tableName: 'job_pick_items',
    underscored: true,
    timestamps: true,
  });

  JobPickItem.associate = (models) => {
    JobPickItem.belongsTo(models.Job, { foreignKey: 'job_id' });
  };

  return JobPickItem;
};
