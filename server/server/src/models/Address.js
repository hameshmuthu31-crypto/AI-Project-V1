const { DataTypes } = require('sequelize');

module.exports = (sequelize) => {
  const Address = sequelize.define('Address', {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    address_type: {
      type: DataTypes.STRING(20),
    },
    address_code: {
      type: DataTypes.STRING(20),
    },
    address1: {
      type: DataTypes.STRING(100),
    },
    address2: {
      type: DataTypes.STRING(100),
    },
    address3: {
      type: DataTypes.STRING(100),
    },
    address4: {
      type: DataTypes.STRING(100),
    },
    country: {
      type: DataTypes.STRING(50),
    },
    postal_code: {
      type: DataTypes.STRING(12),
    },
    contact_name: {
      type: DataTypes.STRING(100),
    },
    contact_company: {
      type: DataTypes.STRING(100),
    },
    contact_email: {
      type: DataTypes.STRING(100),
    },
    contact_fax: {
      type: DataTypes.STRING(30),
    },
    contact_phone: {
      type: DataTypes.STRING(30),
    },
    contact_office: {
      type: DataTypes.STRING(50),
    },
    contact_comment: {
      type: DataTypes.TEXT,
    },
  }, {
    tableName: 'addresses',
    underscored: true,
    timestamps: true,
  });

  return Address;
};
