const db = require('../models');
const { Op } = db.Sequelize;
const sanitize = require('../middleware/sanitize');

exports.getAll = async (req, res, next) => {
  try {
    const { page = 1, limit = 20, account_id, event_type } = req.query;
    const where = {};
    if (account_id) where.account_id = account_id;
    if (event_type) where.event_type = event_type;
    const { rows, count } = await db.CustomerTracking.findAndCountAll({
      where, limit, offset: (page - 1) * limit, order: [['id', 'DESC']],
      include: [{ model: db.Account, attributes: ['id', 'account_number', 'name'] }],
    });
    res.json({ data: rows, total: count, page: +page, totalPages: Math.ceil(count / limit) });
  } catch (err) { next(err); }
};

exports.create = async (req, res, next) => {
  const t = await db.sequelize.transaction();
  try {
    const { origin, destination, references, ...raw } = req.body;
    const data = sanitize('CustomerTracking', raw);
    if (origin) {
      const addr = await db.Address.create(sanitize('Address', origin), { transaction: t });
      data.origin_id = addr.id;
    }
    if (destination) {
      const addr = await db.Address.create(sanitize('Address', destination), { transaction: t });
      data.destination_id = addr.id;
    }
    const tracking = await db.CustomerTracking.create(data, { transaction: t });
    if (references?.length) {
      await db.Reference.bulkCreate(references.map((r) => ({ ...sanitize('Reference', r), referenceable_type: 'CustomerTracking', referenceable_id: tracking.id })), { transaction: t });
    }
    await t.commit();
    res.status(201).json(tracking);
  } catch (err) { await t.rollback(); next(err); }
};
