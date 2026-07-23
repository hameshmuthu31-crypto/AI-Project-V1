const { DataTypes } = require('sequelize');

module.exports = (sequelize) => {
  const Request = sequelize.define('Request', {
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
    request_nr: {
      type: DataTypes.INTEGER,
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
    status: {
      type: DataTypes.STRING(10),
      defaultValue: 'REQ',
    },
    message_id: {
      type: DataTypes.STRING(50),
    },
    parent_type: {
      type: DataTypes.STRING(20),
    },
    parent_id: {
      type: DataTypes.INTEGER,
    },
    label_url: {
      type: DataTypes.TEXT,
    },
    label_embedded_pdf: {
      type: DataTypes.TEXT,
    },
    job_request_nr: {
      type: DataTypes.INTEGER,
    },
    tracking_number: {
      type: DataTypes.STRING(20),
    },
  }, {
    tableName: 'requests',
    underscored: true,
    timestamps: true,
  });

  Request.associate = (models) => {
    Request.belongsTo(models.Account, { foreignKey: 'account_id' });
    Request.hasMany(models.StatusChange, { foreignKey: 'request_id', as: 'statusChanges' });
    Request.hasMany(models.Reference, {
      foreignKey: 'referenceable_id',
      constraints: false,
      scope: { referenceable_type: 'Request' },
      as: 'references',
    });
  };

  return Request;
};
