const db = require('../models');
const { Op } = db.Sequelize;
const sanitize = require('../middleware/sanitize');

exports.getAll = async (req, res, next) => {
  try {
    const { page = 1, limit = 20, search, account_id, status } = req.query;
    const where = {};
    if (search) where[Op.or] = [
      { job_nr: { [Op.iLike]: `%${search}%` } },
      { call_nr: { [Op.iLike]: `%${search}%` } },
    ];
    if (account_id) where.account_id = account_id;
    if (status) where.status = status;
    const { rows, count } = await db.Return.findAndCountAll({
      where, limit, offset: (page - 1) * limit, order: [['id', 'DESC']],
      include: [
        { model: db.Account, attributes: ['id', 'account_number', 'name'] },
        { model: db.ReturnItem, as: 'items' },
      ],
    });
    res.json({ data: rows, total: count, page: +page, totalPages: Math.ceil(count / limit) });
  } catch (err) { next(err); }
};

exports.getById = async (req, res, next) => {
  try {
    const ret = await db.Return.findByPk(req.params.id, {
      include: [
        { model: db.Account },
        { model: db.Address, as: 'origin' },
        { model: db.Address, as: 'destination' },
        { model: db.ReturnItem, as: 'items' },
      ],
    });
    if (!ret) return res.status(404).json({ error: 'Return not found' });
    res.json(ret);
  } catch (err) { next(err); }
};

exports.create = async (req, res, next) => {
  const t = await db.sequelize.transaction();
  try {
    const { items, origin, destination, references, ...raw } = req.body;
    const retData = sanitize('Return', raw);
    if (origin) {
      const addr = await db.Address.create(sanitize('Address', origin), { transaction: t });
      retData.origin_id = addr.id;
    }
    if (destination) {
      const addr = await db.Address.create(sanitize('Address', destination), { transaction: t });
      retData.destination_id = addr.id;
    }
    const ret = await db.Return.create(retData, { transaction: t });
    if (items?.length) {
      for (const item of items) {
        const cleaned = sanitize('ReturnItem', item);
        if (item.destination) {
          const dAddr = await db.Address.create(sanitize('Address', item.destination), { transaction: t });
          cleaned.destination_id = dAddr.id;
        }
        cleaned.return_id = ret.id;
        await db.ReturnItem.create(cleaned, { transaction: t });
      }
    }
    if (references?.length) {
      await db.Reference.bulkCreate(references.map((r) => ({ ...sanitize('Reference', r), referenceable_type: 'Return', referenceable_id: ret.id })), { transaction: t });
    }
    const request = await db.Request.create({
      account_id: retData.account_id, service_name: retData.service_name,
      service_type: 'RTRN', status: 'HIDE', message_id: retData.message_id,
      parent_type: 'Return', parent_id: ret.id,
    }, { transaction: t });
    await t.commit();
    const result = await db.Return.findByPk(ret.id, {
      include: [{ model: db.Account }, { model: db.ReturnItem, as: 'items' }],
    });
    res.status(201).json({ return: result, requests: [request] });
  } catch (err) { await t.rollback(); next(err); }
};

exports.update = async (req, res, next) => {
  try {
    const ret = await db.Return.findByPk(req.params.id);
    if (!ret) return res.status(404).json({ error: 'Return not found' });
    await ret.update(sanitize('Return', req.body));
    res.json(ret);
  } catch (err) { next(err); }
};
