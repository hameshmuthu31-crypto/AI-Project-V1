const db = require('../models');
const { Op } = db.Sequelize;
const sanitize = require('../middleware/sanitize');

exports.getAll = async (req, res, next) => {
  try {
    const { page = 1, limit = 20, search, account_id, active } = req.query;
    const where = {};
    if (search) where[Op.or] = [
      { name: { [Op.iLike]: `%${search}%` } },
      { id_code1: { [Op.iLike]: `%${search}%` } },
      { email: { [Op.iLike]: `%${search}%` } },
    ];
    if (account_id) where.account_id = account_id;
    if (active) where.active = active;
    const { rows, count } = await db.Engineer.findAndCountAll({
      where, limit, offset: (page - 1) * limit, order: [['id', 'DESC']],
      include: [{ model: db.Account, attributes: ['id', 'account_number', 'name'] }],
    });
    res.json({ data: rows, total: count, page: +page, totalPages: Math.ceil(count / limit) });
  } catch (err) { next(err); }
};

exports.getById = async (req, res, next) => {
  try {
    const eng = await db.Engineer.findByPk(req.params.id, { include: [{ model: db.Account }] });
    if (!eng) return res.status(404).json({ error: 'Engineer not found' });
    res.json(eng);
  } catch (err) { next(err); }
};

exports.create = async (req, res, next) => {
  try {
    const eng = await db.Engineer.create(sanitize('Engineer', req.body));
    res.status(201).json(eng);
  } catch (err) { next(err); }
};

exports.update = async (req, res, next) => {
  try {
    const eng = await db.Engineer.findByPk(req.params.id);
    if (!eng) return res.status(404).json({ error: 'Engineer not found' });
    if (req.body.active === 'D') {
      await eng.update({ name: '********', email: null, tel_no: null, postal_code: null, active: 'N' });
    } else {
      await eng.update(sanitize('Engineer', req.body));
    }
    res.json(eng);
  } catch (err) { next(err); }
};

exports.delete = async (req, res, next) => {
  try {
    const eng = await db.Engineer.findByPk(req.params.id);
    if (!eng) return res.status(404).json({ error: 'Engineer not found' });
    await eng.destroy();
    res.json({ message: 'Engineer deleted' });
  } catch (err) { next(err); }
};
