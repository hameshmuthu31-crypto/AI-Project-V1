const db = require('../models');
const { Op } = db.Sequelize;
const sanitize = require('../middleware/sanitize');

exports.getAll = async (req, res, next) => {
  try {
    const { page = 1, limit = 20, search, account_id } = req.query;
    const where = {};
    if (search) where[Op.or] = [
      { carrier_id: { [Op.iLike]: `%${search}%` } },
      { tracking_number: { [Op.iLike]: `%${search}%` } },
      { carrier_reference: { [Op.iLike]: `%${search}%` } },
    ];
    if (account_id) where.account_id = account_id;
    const { rows, count } = await db.CarrierEvent.findAndCountAll({
      where, limit, offset: (page - 1) * limit, order: [['id', 'DESC']],
      include: [{ model: db.Account, attributes: ['id', 'account_number', 'name'] }],
    });
    res.json({ data: rows, total: count, page: +page, totalPages: Math.ceil(count / limit) });
  } catch (err) { next(err); }
};

exports.create = async (req, res, next) => {
  try {
    const event = await db.CarrierEvent.create(sanitize('CarrierEvent', req.body));
    res.status(201).json(event);
  } catch (err) { next(err); }
};
