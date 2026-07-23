const db = require('../models');
const { Op } = db.Sequelize;
const sanitize = require('../middleware/sanitize');

exports.getAll = async (req, res, next) => {
  try {
    const { page = 1, limit = 20, search, account_id, active } = req.query;
    const where = {};
    if (search) where[Op.or] = [
      { site_id: { [Op.iLike]: `%${search}%` } },
      { name: { [Op.iLike]: `%${search}%` } },
      { site_id_alt1: { [Op.iLike]: `%${search}%` } },
    ];
    if (account_id) where.account_id = account_id;
    if (active !== undefined) where.active = active === 'true';

    const { rows, count } = await db.Site.findAndCountAll({
      where,
      include: [{ model: db.Account, attributes: ['id', 'account_number', 'name'] }],
      limit: parseInt(limit),
      offset: (parseInt(page) - 1) * parseInt(limit),
      order: [['site_id', 'ASC']],
    });
    res.json({ data: rows, total: count, page: parseInt(page), totalPages: Math.ceil(count / parseInt(limit)) });
  } catch (err) { next(err); }
};

exports.getById = async (req, res, next) => {
  try {
    const site = await db.Site.findByPk(req.params.id, {
      include: [{ model: db.Account }],
    });
    if (!site) return res.status(404).json({ error: 'Site not found' });
    res.json(site);
  } catch (err) { next(err); }
};

exports.create = async (req, res, next) => {
  try {
    const site = await db.Site.create(sanitize('Site', req.body));
    const result = await db.Site.findByPk(site.id, {
      include: [{ model: db.Account, attributes: ['id', 'account_number', 'name'] }],
    });
    res.status(201).json(result);
  } catch (err) { next(err); }
};

exports.update = async (req, res, next) => {
  try {
    const site = await db.Site.findByPk(req.params.id);
    if (!site) return res.status(404).json({ error: 'Site not found' });
    await site.update(sanitize('Site', req.body));
    const result = await db.Site.findByPk(site.id, {
      include: [{ model: db.Account, attributes: ['id', 'account_number', 'name'] }],
    });
    res.json(result);
  } catch (err) { next(err); }
};

exports.remove = async (req, res, next) => {
  try {
    const site = await db.Site.findByPk(req.params.id);
    if (!site) return res.status(404).json({ error: 'Site not found' });
    await site.destroy();
    res.json({ message: 'Site deleted' });
  } catch (err) { next(err); }
};

exports.list = async (req, res, next) => {
  try {
    const where = { active: true };
    if (req.query.account_id) where.account_id = req.query.account_id;
    const sites = await db.Site.findAll({
      where,
      attributes: ['id', 'site_id', 'site_id_alt1', 'site_id_alt2', 'site_id_alt3', 'name', 'account_id'],
      order: [['site_id', 'ASC']],
    });
    res.json(sites);
  } catch (err) { next(err); }
};
