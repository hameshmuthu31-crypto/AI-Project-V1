const { DataTypes } = require('sequelize');

module.exports = (sequelize) => {
  const StatusChange = sequelize.define('StatusChange', {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    request_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: { model: 'requests', key: 'id' },
    },
    status: {
      type: DataTypes.STRING(10),
    },
    status_time: {
      type: DataTypes.DATE,
    },
    comment: {
      type: DataTypes.TEXT,
    },
    engineer_id_code1: {
      type: DataTypes.STRING(12),
    },
    engineer_id_code2: {
      type: DataTypes.STRING(12),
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
    cust_site_id: {
      type: DataTypes.STRING(20),
    },
    signatory: {
      type: DataTypes.STRING(100),
    },
    carrier_name: {
      type: DataTypes.STRING(30),
    },
    carrier_reference: {
      type: DataTypes.STRING(50),
    },
  }, {
    tableName: 'status_changes',
    underscored: true,
    timestamps: true,
  });

  StatusChange.associate = (models) => {
    StatusChange.belongsTo(models.Request, { foreignKey: 'request_id' });
  };

  return StatusChange;
};
