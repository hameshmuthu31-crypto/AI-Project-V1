const db = require('../models');
const { Op } = db.Sequelize;
const sanitize = require('../middleware/sanitize');

exports.getAll = async (req, res, next) => {
  try {
    const { page = 1, limit = 20, search, account_id, site_id, stock_status } = req.query;
    const where = {};
    if (search) where[Op.or] = [
      { part_nr: { [Op.iLike]: `%${search}%` } },
      { description: { [Op.iLike]: `%${search}%` } },
    ];
    if (account_id) where.account_id = account_id;
    if (site_id) where.site_id = site_id;
    if (stock_status) where.stock_status = stock_status;
    const { rows, count } = await db.StockItem.findAndCountAll({
      where, limit, offset: (page - 1) * limit, order: [['id', 'DESC']],
      include: [{ model: db.Account, attributes: ['id', 'account_number', 'name'] }],
    });
    res.json({ data: rows, total: count, page: +page, totalPages: Math.ceil(count / limit) });
  } catch (err) { next(err); }
};

exports.getById = async (req, res, next) => {
  try {
    const item = await db.StockItem.findByPk(req.params.id, { include: [{ model: db.Account }] });
    if (!item) return res.status(404).json({ error: 'Stock item not found' });
    res.json(item);
  } catch (err) { next(err); }
};

exports.create = async (req, res, next) => {
  const t = await db.sequelize.transaction();
  try {
    const { references, ...raw } = req.body;
    const stockData = sanitize('StockItem', raw);
    const item = await db.StockItem.create(stockData, { transaction: t });
    if (references?.length) {
      await db.Reference.bulkCreate(references.map((r) => ({ ...sanitize('Reference', r), referenceable_type: 'StockItem', referenceable_id: item.id })), { transaction: t });
    }
    const request = await db.Request.create({
      account_id: stockData.account_id, service_name: stockData.service_name,
      service_type: 'REPL', status: 'REQ', message_id: stockData.message_id,
      parent_type: 'StockItem', parent_id: item.id,
    }, { transaction: t });
    await t.commit();
    res.status(201).json({ stockItem: item, requests: [request] });
  } catch (err) { await t.rollback(); next(err); }
};

exports.update = async (req, res, next) => {
  try {
    const item = await db.StockItem.findByPk(req.params.id);
    if (!item) return res.status(404).json({ error: 'Stock item not found' });
    await item.update(sanitize('StockItem', req.body));
    res.json(item);
  } catch (err) { next(err); }
};

exports.remove = async (req, res, next) => {
  const t = await db.sequelize.transaction();
  try {
    const item = await db.StockItem.findByPk(req.params.id);
    if (!item) return res.status(404).json({ error: 'Stock item not found' });
    await db.Reference.destroy({ where: { referenceable_type: 'StockItem', referenceable_id: item.id }, transaction: t });
    await db.Request.destroy({ where: { parent_type: 'StockItem', parent_id: item.id }, transaction: t });
    await item.destroy({ transaction: t });
    await t.commit();
    res.json({ message: 'Stock item deleted successfully' });
  } catch (err) { await t.rollback(); next(err); }
};

exports.getAlternatives = async (req, res, next) => {
  try {
    const { partNr } = req.params;
    const items = await db.Part.findAll({
      where: { part_nr: { [Op.iLike]: `%${partNr}%` }, active: 'Y' },
      attributes: ['id', 'part_nr', 'description'],
    });
    res.json(items);
  } catch (err) { next(err); }
};
