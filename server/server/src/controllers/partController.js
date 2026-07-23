const db = require('../models');
const { Op } = db.Sequelize;
const sanitize = require('../middleware/sanitize');

exports.getAll = async (req, res, next) => {
  try {
    const { page = 1, limit = 20, search, account_id, active } = req.query;
    const where = {};
    if (search) where[Op.or] = [
      { part_nr: { [Op.iLike]: `%${search}%` } },
      { description: { [Op.iLike]: `%${search}%` } },
    ];
    if (account_id) where.account_id = account_id;
    if (active) where.active = active;
    const { rows, count } = await db.Part.findAndCountAll({
      where, limit, offset: (page - 1) * limit, order: [['id', 'DESC']],
      include: [{ model: db.Account, attributes: ['id', 'account_number', 'name'] }],
    });
    res.json({ data: rows, total: count, page: +page, totalPages: Math.ceil(count / limit) });
  } catch (err) { next(err); }
};

exports.getById = async (req, res, next) => {
  try {
    const part = await db.Part.findByPk(req.params.id, { include: [{ model: db.Account }] });
    if (!part) return res.status(404).json({ error: 'Part not found' });
    res.json(part);
  } catch (err) { next(err); }
};

exports.create = async (req, res, next) => {
  try {
    const part = await db.Part.create(sanitize('Part', req.body));
    res.status(201).json(part);
  } catch (err) { next(err); }
};

exports.update = async (req, res, next) => {
  try {
    const part = await db.Part.findByPk(req.params.id);
    if (!part) return res.status(404).json({ error: 'Part not found' });
    await part.update(sanitize('Part', req.body));
    res.json(part);
  } catch (err) { next(err); }
};

exports.delete = async (req, res, next) => {
  try {
    const part = await db.Part.findByPk(req.params.id);
    if (!part) return res.status(404).json({ error: 'Part not found' });
    await part.destroy();
    res.json({ message: 'Part deleted' });
  } catch (err) { next(err); }
};
