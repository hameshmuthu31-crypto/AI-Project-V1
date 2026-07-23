const { DataTypes } = require('sequelize');

module.exports = (sequelize) => {
  const Engineer = sequelize.define('Engineer', {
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
    active: {
      type: DataTypes.CHAR(1),
      defaultValue: 'Y',
    },
    comment: {
      type: DataTypes.TEXT,
    },
    country: {
      type: DataTypes.STRING(50),
    },
    cust_site_id: {
      type: DataTypes.STRING(10),
    },
    email: {
      type: DataTypes.STRING(80),
    },
    id_code1: {
      type: DataTypes.STRING(12),
      unique: true,
    },
    id_code2: {
      type: DataTypes.STRING(12),
    },
    name: {
      type: DataTypes.STRING(30),
    },
    tel_no: {
      type: DataTypes.STRING(15),
    },
    postal_code: {
      type: DataTypes.STRING(10),
    },
    area: {
      type: DataTypes.STRING,
    },
    region: {
      type: DataTypes.STRING,
    },
    notification_mobile: {
      type: DataTypes.STRING(15),
    },
    notification_email: {
      type: DataTypes.STRING(80),
    },
    notification_returns_how: {
      type: DataTypes.STRING(10),
    },
    notification_returns_when: {
      type: DataTypes.STRING(10),
    },
    notification_collection_how: {
      type: DataTypes.STRING(10),
    },
    notification_collection_when: {
      type: DataTypes.STRING(10),
    },
    notification_delivery_how: {
      type: DataTypes.STRING(10),
    },
    notification_delivery_when: {
      type: DataTypes.STRING(10),
    },
    site_pref_1_type: {
      type: DataTypes.STRING(20),
    },
    site_pref_1_code: {
      type: DataTypes.STRING(8),
    },
    site_pref_2_type: {
      type: DataTypes.STRING(20),
    },
    site_pref_2_code: {
      type: DataTypes.STRING(8),
    },
    site_pref_3_type: {
      type: DataTypes.STRING(20),
    },
    site_pref_3_code: {
      type: DataTypes.STRING(8),
    },
    fsl_type: {
      type: DataTypes.STRING(20),
    },
    fsl_code: {
      type: DataTypes.STRING(8),
    },
    eng_id_card_code: {
      type: DataTypes.STRING,
    },
  }, {
    tableName: 'engineers',
    underscored: true,
    timestamps: true,
  });

  Engineer.associate = (models) => {
    Engineer.belongsTo(models.Account, { foreignKey: 'account_id' });
  };

  return Engineer;
};
