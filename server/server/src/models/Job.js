const { DataTypes } = require('sequelize');

module.exports = (sequelize) => {
  const Job = sequelize.define('Job', {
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
    message_id: {
      type: DataTypes.STRING(50),
    },
    creation_time: {
      type: DataTypes.DATE,
    },
    call_nr: {
      type: DataTypes.STRING(128),
    },
    job_nr: {
      type: DataTypes.STRING(128),
    },
    job_instructions: {
      type: DataTypes.TEXT,
    },
    delivery_instructions: {
      type: DataTypes.TEXT,
    },
    collection_priority: {
      type: DataTypes.STRING(8),
    },
    delivery_priority: {
      type: DataTypes.STRING(8),
    },
    delivery_day: {
      type: DataTypes.STRING(12),
    },
    description: {
      type: DataTypes.TEXT,
    },
    engineer_id: {
      type: DataTypes.INTEGER,
      references: { model: 'engineers', key: 'id' },
    },
    origin_id: {
      type: DataTypes.INTEGER,
      references: { model: 'addresses', key: 'id' },
    },
    destination_id: {
      type: DataTypes.INTEGER,
      references: { model: 'addresses', key: 'id' },
    },
    owner_type: {
      type: DataTypes.STRING(15),
    },
    owner_account: {
      type: DataTypes.STRING(15),
    },
    pick_priority: {
      type: DataTypes.STRING(20),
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
    sla_delivery: {
      type: DataTypes.DATE,
    },
    sla_job: {
      type: DataTypes.DATE,
    },
    status: {
      type: DataTypes.STRING(10),
      defaultValue: 'REQ',
    },
  }, {
    tableName: 'jobs',
    underscored: true,
    timestamps: true,
  });

  Job.associate = (models) => {
    Job.belongsTo(models.Account, { foreignKey: 'account_id' });
    Job.belongsTo(models.Address, { as: 'origin', foreignKey: 'origin_id' });
    Job.belongsTo(models.Address, { as: 'destination', foreignKey: 'destination_id' });
    Job.belongsTo(models.Engineer, { foreignKey: 'engineer_id' });
    Job.hasMany(models.JobPickItem, { foreignKey: 'job_id', as: 'pickItems' });
    Job.hasMany(models.JobClosure, { foreignKey: 'job_id', as: 'closures' });
  };

  return Job;
};
