const { DataTypes } = require('sequelize');

module.exports = (sequelize) => {
  const CustomerTracking = sequelize.define('CustomerTracking', {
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
    engineer_id_code1: {
      type: DataTypes.STRING(12),
    },
    event_type: {
      type: DataTypes.STRING(10),
    },
    event_date_time: {
      type: DataTypes.DATE,
    },
    event_name: {
      type: DataTypes.STRING(32),
    },
    event_cust_site_id: {
      type: DataTypes.STRING(20),
    },
    request_nr: {
      type: DataTypes.INTEGER,
    },
    exception_code: {
      type: DataTypes.STRING(10),
    },
    origin_id: {
      type: DataTypes.INTEGER,
      references: { model: 'addresses', key: 'id' },
    },
    destination_id: {
      type: DataTypes.INTEGER,
      references: { model: 'addresses', key: 'id' },
    },
  }, {
    tableName: 'customer_trackings',
    underscored: true,
    timestamps: true,
  });

  CustomerTracking.associate = (models) => {
    CustomerTracking.belongsTo(models.Account, { foreignKey: 'account_id' });
    CustomerTracking.belongsTo(models.Address, { as: 'origin', foreignKey: 'origin_id' });
    CustomerTracking.belongsTo(models.Address, { as: 'destination', foreignKey: 'destination_id' });
  };

  return CustomerTracking;
};
