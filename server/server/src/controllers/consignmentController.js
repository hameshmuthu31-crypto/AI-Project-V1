const db = require('../models');
const { Op } = db.Sequelize;
const sanitize = require('../middleware/sanitize');

exports.getAll = async (req, res, next) => {
  try {
    const { page = 1, limit = 20, search, account_id, status } = req.query;
    const where = {};
    if (search) where[Op.or] = [
      { message_id: { [Op.iLike]: `%${search}%` } },
      { service_name: { [Op.iLike]: `%${search}%` } },
    ];
    if (account_id) where.account_id = account_id;
    if (status) where.status = status;
    const { rows, count } = await db.Consignment.findAndCountAll({
      where, limit, offset: (page - 1) * limit, order: [['id', 'DESC']],
      include: [
        { model: db.Account, attributes: ['id', 'account_number', 'name'] },
        { model: db.Address, as: 'origin' },
        { model: db.Address, as: 'destination' },
        { model: db.ConsignmentItem, as: 'items' },
      ],
    });
    res.json({ data: rows, total: count, page: +page, totalPages: Math.ceil(count / limit) });
  } catch (err) { next(err); }
};

exports.getById = async (req, res, next) => {
  try {
    const con = await db.Consignment.findByPk(req.params.id, {
      include: [
        { model: db.Account },
        { model: db.Address, as: 'origin' },
        { model: db.Address, as: 'destination' },
        { model: db.ConsignmentItem, as: 'items' },
      ],
    });
    if (!con) return res.status(404).json({ error: 'Consignment not found' });
    res.json(con);
  } catch (err) { next(err); }
};

exports.create = async (req, res, next) => {
  const t = await db.sequelize.transaction();
  try {
    const { items, origin, destination, references, returns: returnItems, ...raw } = req.body;
    const conData = sanitize('Consignment', raw);
    if (origin) {
      const addr = await db.Address.create(sanitize('Address', origin), { transaction: t });
      conData.origin_id = addr.id;
    }
    if (destination) {
      const addr = await db.Address.create(sanitize('Address', destination), { transaction: t });
      conData.destination_id = addr.id;
    }
    const con = await db.Consignment.create(conData, { transaction: t });
    if (items?.length) {
      await db.ConsignmentItem.bulkCreate(items.map((i) => ({ ...sanitize('ConsignmentItem', i), consignment_id: con.id })), { transaction: t });
    }
    if (references?.length) {
      await db.Reference.bulkCreate(references.map((r) => ({ ...sanitize('Reference', r), referenceable_type: 'Consignment', referenceable_id: con.id })), { transaction: t });
    }
    const request = await db.Request.create({
      account_id: conData.account_id, service_name: conData.service_name,
      service_type: conData.service_type || 'CON', status: 'REQ',
      message_id: conData.message_id, parent_type: 'Consignment', parent_id: con.id,
    }, { transaction: t });
    await t.commit();
    const result = await db.Consignment.findByPk(con.id, {
      include: [
        { model: db.Account },
        { model: db.Address, as: 'origin' },
        { model: db.Address, as: 'destination' },
        { model: db.ConsignmentItem, as: 'items' },
      ],
    });
    res.status(201).json({ consignment: result, requests: [request] });
  } catch (err) { await t.rollback(); next(err); }
};

exports.update = async (req, res, next) => {
  try {
    const con = await db.Consignment.findByPk(req.params.id);
    if (!con) return res.status(404).json({ error: 'Consignment not found' });
    await con.update(sanitize('Consignment', req.body));
    res.json(con);
  } catch (err) { next(err); }
};
