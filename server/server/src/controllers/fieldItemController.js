const db = require('../models');
const { Op } = db.Sequelize;

exports.getAll = async (req, res, next) => {
  try {
    const { page = 1, limit = 20, search, account_id, location_type, serviceability, part_nr, engineer_id_code } = req.query;
    const where = {};
    if (search) where[Op.or] = [
      { part_nr: { [Op.iLike]: `%${search}%` } },
      { asset_id: { [Op.iLike]: `%${search}%` } },
      { unit_id: { [Op.iLike]: `%${search}%` } },
    ];
    if (account_id) where.account_id = account_id;
    if (location_type) where.location_type = location_type;
    if (serviceability) where.serviceability = serviceability;
    if (part_nr) where.part_nr = part_nr;
    const { rows, count } = await db.FieldItem.findAndCountAll({
      where, limit, offset: (page - 1) * limit, order: [['id', 'DESC']],
      include: [{ model: db.Account, attributes: ['id', 'account_number', 'name'] }],
    });
    res.json({ data: rows, total: count, page: +page, totalPages: Math.ceil(count / limit) });
  } catch (err) { next(err); }
};
