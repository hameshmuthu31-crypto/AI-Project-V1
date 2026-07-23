const bcrypt = require('bcryptjs');
const db = require('../models');
const { Op } = db.Sequelize;

exports.getAll = async (req, res, next) => {
  try {
    const { page = 1, limit = 20, search } = req.query;
    const where = {};
    if (search) where[Op.or] = [
      { username: { [Op.iLike]: `%${search}%` } },
      { email: { [Op.iLike]: `%${search}%` } },
    ];
    const { rows, count } = await db.User.findAndCountAll({
      where,
      attributes: { exclude: ['password_hash'] },
      include: [{ model: db.Account, attributes: ['id', 'account_number', 'name'] }],
      limit: parseInt(limit),
      offset: (parseInt(page) - 1) * parseInt(limit),
      order: [['id', 'DESC']],
    });
    res.json({ data: rows, total: count, page: parseInt(page), totalPages: Math.ceil(count / parseInt(limit)) });
  } catch (err) { next(err); }
};

exports.getById = async (req, res, next) => {
  try {
    const user = await db.User.findByPk(req.params.id, {
      attributes: { exclude: ['password_hash'] },
      include: [{ model: db.Account }],
    });
    if (!user) return res.status(404).json({ error: 'User not found' });
    res.json(user);
  } catch (err) { next(err); }
};

exports.create = async (req, res, next) => {
  try {
    const { username, email, password, role, account_id, active, service_name, site_id } = req.body;
    if (!password) return res.status(400).json({ error: 'Password is required' });
    const password_hash = await bcrypt.hash(password, 10);
    const user = await db.User.create({
      username, email, password_hash, role, account_id: account_id || null,
      active: active !== undefined ? active : true,
      service_name: service_name || null,
      site_id: site_id || null,
    });
    const result = await db.User.findByPk(user.id, {
      attributes: { exclude: ['password_hash'] },
      include: [{ model: db.Account, attributes: ['id', 'account_number', 'name'] }],
    });
    res.status(201).json(result);
  } catch (err) { next(err); }
};

exports.update = async (req, res, next) => {
  try {
    const user = await db.User.findByPk(req.params.id);
    if (!user) return res.status(404).json({ error: 'User not found' });
    const { password, ...fields } = req.body;
    if (password) fields.password_hash = await bcrypt.hash(password, 10);
    await user.update(fields);
    const result = await db.User.findByPk(user.id, {
      attributes: { exclude: ['password_hash'] },
      include: [{ model: db.Account, attributes: ['id', 'account_number', 'name'] }],
    });
    res.json(result);
  } catch (err) { next(err); }
};

exports.remove = async (req, res, next) => {
  try {
    const user = await db.User.findByPk(req.params.id);
    if (!user) return res.status(404).json({ error: 'User not found' });
    await user.destroy();
    res.json({ message: 'User deleted' });
  } catch (err) { next(err); }
};

exports.getLookups = async (req, res, next) => {
  try {
    const [accounts, serviceNames, siteIds] = await Promise.all([
      db.Account.findAll({ attributes: ['id', 'account_number', 'name'], order: [['name', 'ASC']] }),
      db.Request.findAll({
        attributes: [[db.Sequelize.fn('DISTINCT', db.Sequelize.col('service_name')), 'service_name']],
        where: { service_name: { [Op.ne]: null, [Op.ne]: '' } },
        raw: true,
        order: [['service_name', 'ASC']],
      }),
      db.Engineer.findAll({
        attributes: [[db.Sequelize.fn('DISTINCT', db.Sequelize.col('cust_site_id')), 'cust_site_id']],
        where: { cust_site_id: { [Op.ne]: null, [Op.ne]: '' } },
        raw: true,
        order: [['cust_site_id', 'ASC']],
      }),
    ]);
    res.json({
      accounts,
      serviceNames: serviceNames.map((r) => r.service_name).filter(Boolean),
      siteIds: siteIds.map((r) => r.cust_site_id).filter(Boolean),
    });
  } catch (err) { next(err); }
};
