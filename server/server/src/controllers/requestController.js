const db = require('../models');
const { Op } = db.Sequelize;

exports.getAll = async (req, res, next) => {
  try {
    const { page = 1, limit = 20, search, account_id, status, service_type } = req.query;
    const where = {};
    if (search) where[Op.or] = [
      { service_name: { [Op.iLike]: `%${search}%` } },
      { message_id: { [Op.iLike]: `%${search}%` } },
    ];
    if (account_id) where.account_id = account_id;
    if (status) where.status = status;
    if (service_type) where.service_type = service_type;
    const { rows, count } = await db.Request.findAndCountAll({
      where, limit, offset: (page - 1) * limit, order: [['id', 'DESC']],
      include: [
        { model: db.Account, attributes: ['id', 'account_number', 'name'] },
        { model: db.StatusChange, as: 'statusChanges', limit: 5, order: [['id', 'DESC']] },
      ],
    });
    res.json({ data: rows, total: count, page: +page, totalPages: Math.ceil(count / limit) });
  } catch (err) { next(err); }
};

exports.getById = async (req, res, next) => {
  try {
    const request = await db.Request.findByPk(req.params.id, {
      include: [
        { model: db.Account },
        { model: db.StatusChange, as: 'statusChanges', order: [['id', 'DESC']] },
        { model: db.Reference, as: 'references' },
      ],
    });
    if (!request) return res.status(404).json({ error: 'Request not found' });
    res.json(request);
  } catch (err) { next(err); }
};
