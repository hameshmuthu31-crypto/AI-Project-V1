const { DataTypes } = require('sequelize');

module.exports = (sequelize) => {
  const Return = sequelize.define('Return', {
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
    origin_id: {
      type: DataTypes.INTEGER,
      references: { model: 'addresses', key: 'id' },
    },
    destination_id: {
      type: DataTypes.INTEGER,
      references: { model: 'addresses', key: 'id' },
    },
    engineer_id: {
      type: DataTypes.INTEGER,
      references: { model: 'engineers', key: 'id' },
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
    sla_target_time: {
      type: DataTypes.DATE,
    },
    job_service: {
      type: DataTypes.STRING(25),
    },
    service_name: {
      type: DataTypes.STRING(25),
    },
    status: {
      type: DataTypes.STRING(10),
      defaultValue: 'HIDE',
    },
  }, {
    tableName: 'returns',
    underscored: true,
    timestamps: true,
  });

  Return.associate = (models) => {
    Return.belongsTo(models.Account, { foreignKey: 'account_id' });
    Return.belongsTo(models.Address, { as: 'origin', foreignKey: 'origin_id' });
    Return.belongsTo(models.Address, { as: 'destination', foreignKey: 'destination_id' });
    Return.belongsTo(models.Engineer, { foreignKey: 'engineer_id' });
    Return.hasMany(models.ReturnItem, { foreignKey: 'return_id', as: 'items' });
  };

  return Return;
};
