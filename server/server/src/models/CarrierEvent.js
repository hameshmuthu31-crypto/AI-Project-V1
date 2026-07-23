const { DataTypes } = require('sequelize');

module.exports = (sequelize) => {
  const CarrierEvent = sequelize.define('CarrierEvent', {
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
    carrier_id: {
      type: DataTypes.STRING(30),
    },
    carrier_reference: {
      type: DataTypes.STRING(50),
    },
    customer_barcode: {
      type: DataTypes.STRING(64),
    },
    tracking_number: {
      type: DataTypes.STRING(50),
    },
    event: {
      type: DataTypes.STRING(24),
    },
    site_id: {
      type: DataTypes.STRING(12),
    },
    recipient_name: {
      type: DataTypes.STRING(100),
    },
    event_date_time: {
      type: DataTypes.DATE,
    },
    engineer_id_code1: {
      type: DataTypes.STRING(12),
    },
    exception_code: {
      type: DataTypes.INTEGER,
    },
    event_text: {
      type: DataTypes.TEXT,
    },
  }, {
    tableName: 'carrier_events',
    underscored: true,
    timestamps: true,
  });

  CarrierEvent.associate = (models) => {
    CarrierEvent.belongsTo(models.Account, { foreignKey: 'account_id' });
  };

  return CarrierEvent;
};
