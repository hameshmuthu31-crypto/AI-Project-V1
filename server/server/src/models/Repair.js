const { DataTypes } = require('sequelize');

module.exports = (sequelize) => {
  const Repair = sequelize.define('Repair', {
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
    call_nr: {
      type: DataTypes.STRING(128),
    },
    job_nr: {
      type: DataTypes.STRING(128),
    },
    item_owner_type: {
      type: DataTypes.STRING(15),
    },
    item_owner_account: {
      type: DataTypes.STRING(15),
    },
    item_part_nr: {
      type: DataTypes.STRING(32),
    },
    item_unit_id: {
      type: DataTypes.STRING(20),
    },
    origin_site_id: {
      type: DataTypes.STRING(20),
    },
    origin_site_id_alt3: {
      type: DataTypes.STRING(20),
    },
    onward_return_site_id: {
      type: DataTypes.STRING(20),
    },
    onward_return_site_id_alt3: {
      type: DataTypes.STRING(20),
    },
    return_site_id: {
      type: DataTypes.STRING(20),
    },
    return_site_id_alt3: {
      type: DataTypes.STRING(20),
    },
    repair_agent_code: {
      type: DataTypes.STRING(20),
    },
    repair_agent_name: {
      type: DataTypes.STRING(50),
    },
    repair_destination: {
      type: DataTypes.STRING(20),
    },
    request_nr: {
      type: DataTypes.INTEGER,
    },
    repair_status: {
      type: DataTypes.STRING(10),
    },
    repair_comment: {
      type: DataTypes.TEXT,
    },
    exception_code: {
      type: DataTypes.STRING(20),
    },
    completion_serial_nr: {
      type: DataTypes.STRING(30),
    },
    completion_invoice_nr: {
      type: DataTypes.STRING(30),
    },
    completion_comment: {
      type: DataTypes.TEXT,
    },
    completion_image_url: {
      type: DataTypes.TEXT,
    },
    completion_condition: {
      type: DataTypes.STRING(20),
    },
    completion_final_status: {
      type: DataTypes.STRING(10),
    },
    serviceability: {
      type: DataTypes.STRING(10),
    },
    engineer_id_code1: {
      type: DataTypes.STRING(12),
    },
    engineer_id_code2: {
      type: DataTypes.STRING(12),
    },
    engineer_name: {
      type: DataTypes.STRING(30),
    },
  }, {
    tableName: 'repairs',
    underscored: true,
    timestamps: true,
  });

  Repair.associate = (models) => {
    Repair.belongsTo(models.Account, { foreignKey: 'account_id' });
    Repair.hasOne(models.RepairQuote, { foreignKey: 'repair_id', as: 'quote' });
  };

  return Repair;
};
