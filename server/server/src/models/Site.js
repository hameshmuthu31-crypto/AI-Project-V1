const { DataTypes } = require('sequelize');

module.exports = (sequelize) => {
  const Site = sequelize.define('Site', {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    account_id: {
      type: DataTypes.INTEGER,
      references: { model: 'accounts', key: 'id' },
    },
    site_id: {
      type: DataTypes.STRING(10),
      allowNull: false,
      unique: true,
    },
    site_id_alt1: {
      type: DataTypes.STRING(10),
    },
    site_id_alt2: {
      type: DataTypes.STRING(10),
    },
    site_id_alt3: {
      type: DataTypes.STRING(10),
    },
    name: {
      type: DataTypes.STRING(50),
      allowNull: false,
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
    postal_code: {
      type: DataTypes.STRING(12),
    },
    country: {
      type: DataTypes.STRING(50),
    },
    contact_name: {
      type: DataTypes.STRING(100),
    },
    contact_phone: {
      type: DataTypes.STRING(30),
    },
    contact_email: {
      type: DataTypes.STRING(100),
    },
    contact_fax: {
      type: DataTypes.STRING(30),
    },
    site_vendor: {
      type: DataTypes.STRING(30),
    },
    site_vendor_id: {
      type: DataTypes.STRING(30),
    },
    active: {
      type: DataTypes.BOOLEAN,
      defaultValue: true,
    },
    notes: {
      type: DataTypes.TEXT,
    },
  }, {
    tableName: 'sites',
    underscored: true,
    timestamps: true,
  });

  Site.associate = (models) => {
    Site.belongsTo(models.Account, { foreignKey: 'account_id' });
  };

  return Site;
};
