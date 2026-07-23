const db = require('../models');
const { Op } = db.Sequelize;
const sanitize = require('../middleware/sanitize');

exports.getAll = async (req, res, next) => {
  try {
    const { page = 1, limit = 20, request_id, status } = req.query;
    const where = {};
    if (request_id) where.request_id = request_id;
    if (status) where.status = status;
    const { rows, count } = await db.StatusChange.findAndCountAll({
      where, limit, offset: (page - 1) * limit, order: [['id', 'DESC']],
      include: [{ model: db.Request, attributes: ['id', 'request_nr', 'service_name', 'service_type'] }],
    });
    res.json({ data: rows, total: count, page: +page, totalPages: Math.ceil(count / limit) });
  } catch (err) { next(err); }
};

exports.create = async (req, res, next) => {
  const t = await db.sequelize.transaction();
  try {
    const statusChange = await db.StatusChange.create(sanitize('StatusChange', req.body), { transaction: t });
    if (req.body.request_id) {
      await db.Request.update(
        { status: req.body.status },
        { where: { id: req.body.request_id }, transaction: t }
      );
    }
    await t.commit();
    res.status(201).json(statusChange);
  } catch (err) { await t.rollback(); next(err); }
};
