const { DataTypes } = require('sequelize');

module.exports = (sequelize) => {
  const JobClosure = sequelize.define('JobClosure', {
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
    job_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: { model: 'jobs', key: 'id' },
    },
    message_id: {
      type: DataTypes.STRING(50),
    },
    call_nr: {
      type: DataTypes.STRING(128),
    },
    job_nr: {
      type: DataTypes.STRING(128),
    },
    closure_name: {
      type: DataTypes.STRING(100),
    },
    engineer_id_code1: {
      type: DataTypes.STRING(12),
    },
    engineer_id_code2: {
      type: DataTypes.STRING(12),
    },
    customer_site_id: {
      type: DataTypes.STRING(13),
    },
    request_nr: {
      type: DataTypes.INTEGER,
    },
    arrival_actual: {
      type: DataTypes.DATE,
    },
    work_start: {
      type: DataTypes.DATE,
    },
    work_finish: {
      type: DataTypes.DATE,
    },
    departure: {
      type: DataTypes.DATE,
    },
    service_name: {
      type: DataTypes.STRING(25),
    },
    service_type: {
      type: DataTypes.STRING(10),
    },
    service_sub_type: {
      type: DataTypes.STRING(20),
    },
    service_sub_type2: {
      type: DataTypes.STRING(20),
    },
  }, {
    tableName: 'job_closures',
    underscored: true,
    timestamps: true,
  });

  JobClosure.associate = (models) => {
    JobClosure.belongsTo(models.Job, { foreignKey: 'job_id' });
    JobClosure.belongsTo(models.Account, { foreignKey: 'account_id' });
    JobClosure.hasMany(models.JobClosureReturnItem, { foreignKey: 'job_closure_id', as: 'returnItems' });
    JobClosure.hasMany(models.JobClosureUsedItem, { foreignKey: 'job_closure_id', as: 'usedItems' });
  };

  return JobClosure;
};
