const db = require('../models');
const sanitize = require('../middleware/sanitize');

exports.getAll = async (req, res, next) => {
  try {
    const { page = 1, limit = 20, search } = req.query;
    const where = {};
    if (search) {
      where[db.Sequelize.Op.or] = [
        { account_number: { [db.Sequelize.Op.iLike]: `%${search}%` } },
        { name: { [db.Sequelize.Op.iLike]: `%${search}%` } },
      ];
    }
    const { rows, count } = await db.Account.findAndCountAll({
      where, limit, offset: (page - 1) * limit, order: [['id', 'DESC']],
    });
    res.json({ data: rows, total: count, page: +page, totalPages: Math.ceil(count / limit) });
  } catch (err) { next(err); }
};

exports.getById = async (req, res, next) => {
  try {
    const account = await db.Account.findByPk(req.params.id);
    if (!account) return res.status(404).json({ error: 'Account not found' });
    res.json(account);
  } catch (err) { next(err); }
};

exports.create = async (req, res, next) => {
  try {
    const account = await db.Account.create(sanitize('Account', req.body));
    res.status(201).json(account);
  } catch (err) { next(err); }
};

exports.update = async (req, res, next) => {
  try {
    const account = await db.Account.findByPk(req.params.id);
    if (!account) return res.status(404).json({ error: 'Account not found' });
    await account.update(sanitize('Account', req.body));
    res.json(account);
  } catch (err) { next(err); }
};

exports.delete = async (req, res, next) => {
  try {
    const account = await db.Account.findByPk(req.params.id);
    if (!account) return res.status(404).json({ error: 'Account not found' });
    await account.destroy();
    res.json({ message: 'Account deleted' });
  } catch (err) { next(err); }
};
