const db = require('../models');
const { Op } = db.Sequelize;
const sanitize = require('../middleware/sanitize');

exports.getAll = async (req, res, next) => {
  try {
    const { page = 1, limit = 20, search, account_id, status } = req.query;
    const where = {};
    if (search) where.message_id = { [Op.iLike]: `%${search}%` };
    if (account_id) where.account_id = account_id;
    if (status) where.status = status;
    const { rows, count } = await db.Pick.findAndCountAll({
      where, limit, offset: (page - 1) * limit, order: [['id', 'DESC']],
      include: [
        { model: db.Account, attributes: ['id', 'account_number', 'name'] },
        { model: db.PickItem, as: 'items' },
      ],
    });
    res.json({ data: rows, total: count, page: +page, totalPages: Math.ceil(count / limit) });
  } catch (err) { next(err); }
};

exports.getById = async (req, res, next) => {
  try {
    const pick = await db.Pick.findByPk(req.params.id, {
      include: [
        { model: db.Account },
        { model: db.Address, as: 'origin' },
        { model: db.Address, as: 'destination' },
        { model: db.PickItem, as: 'items' },
      ],
    });
    if (!pick) return res.status(404).json({ error: 'Pick not found' });
    res.json(pick);
  } catch (err) { next(err); }
};

exports.create = async (req, res, next) => {
  const t = await db.sequelize.transaction();
  try {
    const { items, origin, destination, references, ...raw } = req.body;
    const pickData = sanitize('Pick', raw);
    if (origin) {
      const addr = await db.Address.create(sanitize('Address', origin), { transaction: t });
      pickData.origin_id = addr.id;
    }
    if (destination) {
      const addr = await db.Address.create(sanitize('Address', destination), { transaction: t });
      pickData.destination_id = addr.id;
    }
    const pick = await db.Pick.create(pickData, { transaction: t });
    if (items?.length) {
      await db.PickItem.bulkCreate(items.map((i) => ({ ...sanitize('PickItem', i), pick_id: pick.id })), { transaction: t });
    }
    if (references?.length) {
      await db.Reference.bulkCreate(references.map((r) => ({ ...sanitize('Reference', r), referenceable_type: 'Pick', referenceable_id: pick.id })), { transaction: t });
    }
    const request = await db.Request.create({
      account_id: pickData.account_id, service_name: pickData.service_name,
      service_type: 'PICK', status: 'REQ', message_id: pickData.message_id,
      parent_type: 'Pick', parent_id: pick.id,
    }, { transaction: t });
    await t.commit();
    const result = await db.Pick.findByPk(pick.id, {
      include: [{ model: db.Account }, { model: db.PickItem, as: 'items' }],
    });
    res.status(201).json({ pick: result, requests: [request] });
  } catch (err) { await t.rollback(); next(err); }
};

exports.update = async (req, res, next) => {
  try {
    const pick = await db.Pick.findByPk(req.params.id);
    if (!pick) return res.status(404).json({ error: 'Pick not found' });
    await pick.update(sanitize('Pick', req.body));
    res.json(pick);
  } catch (err) { next(err); }
};

exports.remove = async (req, res, next) => {
  const t = await db.sequelize.transaction();
  try {
    const pick = await db.Pick.findByPk(req.params.id);
    if (!pick) return res.status(404).json({ error: 'Pick not found' });
    await db.PickItem.destroy({ where: { pick_id: pick.id }, transaction: t });
    await db.Reference.destroy({ where: { referenceable_type: 'Pick', referenceable_id: pick.id }, transaction: t });
    await db.Request.destroy({ where: { parent_type: 'Pick', parent_id: pick.id }, transaction: t });
    await pick.destroy({ transaction: t });
    await t.commit();
    res.json({ message: 'Pick deleted successfully' });
  } catch (err) { await t.rollback(); next(err); }
};
