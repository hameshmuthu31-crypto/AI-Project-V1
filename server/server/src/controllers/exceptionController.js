const db = require('../models');
const { Op } = db.Sequelize;
const sanitize = require('../middleware/sanitize');

exports.getAll = async (req, res, next) => {
  try {
    const { page = 1, limit = 20, search, code } = req.query;
    const where = {};
    if (search) where[Op.or] = [
      { code: { [Op.iLike]: `%${search}%` } },
      { details: { [Op.iLike]: `%${search}%` } },
    ];
    if (code) where.code = code;
    const { rows, count } = await db.Exception.findAndCountAll({
      where, limit, offset: (page - 1) * limit, order: [['id', 'DESC']],
    });
    res.json({ data: rows, total: count, page: +page, totalPages: Math.ceil(count / limit) });
  } catch (err) { next(err); }
};

exports.create = async (req, res, next) => {
  try {
    const exception = await db.Exception.create(sanitize('Exception', req.body));
    res.status(201).json(exception);
  } catch (err) { next(err); }
};
