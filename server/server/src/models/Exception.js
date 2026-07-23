const { DataTypes } = require('sequelize');

module.exports = (sequelize) => {
  const Exception = sequelize.define('Exception', {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    code: {
      type: DataTypes.STRING(12),
    },
    cust_id: {
      type: DataTypes.STRING(20),
    },
    details: {
      type: DataTypes.TEXT,
    },
    exception_nr: {
      type: DataTypes.STRING(20),
    },
    short_description: {
      type: DataTypes.TEXT,
    },
    time: {
      type: DataTypes.DATE,
    },
    site_id: {
      type: DataTypes.STRING(20),
    },
    site_id_alt1: {
      type: DataTypes.STRING(20),
    },
    site_id_alt2: {
      type: DataTypes.STRING(20),
    },
    site_id_alt3: {
      type: DataTypes.STRING(20),
    },
    stock_item_no: {
      type: DataTypes.INTEGER,
    },
    request_nr: {
      type: DataTypes.INTEGER,
    },
    job_request_nr: {
      type: DataTypes.INTEGER,
    },
    service_name: {
      type: DataTypes.STRING(25),
    },
    service_type: {
      type: DataTypes.STRING(10),
    },
    carrier_name: {
      type: DataTypes.STRING(30),
    },
    carrier_reference: {
      type: DataTypes.STRING(50),
    },
    message_id: {
      type: DataTypes.STRING(50),
    },
  }, {
    tableName: 'exceptions',
    underscored: true,
    timestamps: true,
  });

  return Exception;
};
