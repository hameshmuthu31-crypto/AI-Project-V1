const db = require('../models');
const { Op } = db.Sequelize;
const sanitize = require('../middleware/sanitize');

exports.getAll = async (req, res, next) => {
  try {
    const { page = 1, limit = 20, search, account_id, repair_status } = req.query;
    const where = {};
    if (search) where[Op.or] = [
      { job_nr: { [Op.iLike]: `%${search}%` } },
      { item_part_nr: { [Op.iLike]: `%${search}%` } },
    ];
    if (account_id) where.account_id = account_id;
    if (repair_status) where.repair_status = repair_status;
    const { rows, count } = await db.Repair.findAndCountAll({
      where, limit, offset: (page - 1) * limit, order: [['id', 'DESC']],
      include: [
        { model: db.Account, attributes: ['id', 'account_number', 'name'] },
        { model: db.RepairQuote, as: 'quote' },
      ],
    });
    res.json({ data: rows, total: count, page: +page, totalPages: Math.ceil(count / limit) });
  } catch (err) { next(err); }
};

exports.getById = async (req, res, next) => {
  try {
    const repair = await db.Repair.findByPk(req.params.id, {
      include: [{ model: db.Account }, { model: db.RepairQuote, as: 'quote' }],
    });
    if (!repair) return res.status(404).json({ error: 'Repair not found' });
    res.json(repair);
  } catch (err) { next(err); }
};

exports.create = async (req, res, next) => {
  const t = await db.sequelize.transaction();
  try {
    const { quote, references, ...raw } = req.body;
    const repairData = sanitize('Repair', raw);
    const repair = await db.Repair.create(repairData, { transaction: t });
    if (quote) {
      await db.RepairQuote.create({ ...sanitize('RepairQuote', quote), repair_id: repair.id }, { transaction: t });
    }
    if (references?.length) {
      await db.Reference.bulkCreate(references.map((r) => ({ ...sanitize('Reference', r), referenceable_type: 'Repair', referenceable_id: repair.id })), { transaction: t });
    }
    await t.commit();
    const result = await db.Repair.findByPk(repair.id, {
      include: [{ model: db.Account }, { model: db.RepairQuote, as: 'quote' }],
    });
    res.status(201).json(result);
  } catch (err) { await t.rollback(); next(err); }
};

exports.update = async (req, res, next) => {
  const t = await db.sequelize.transaction();
  try {
    const repair = await db.Repair.findByPk(req.params.id);
    if (!repair) return res.status(404).json({ error: 'Repair not found' });
    const { quote, completion, ...raw } = req.body;
    const updateData = sanitize('Repair', raw);
    if (completion) Object.assign(updateData, sanitize('Repair', {
      completion_serial_nr: completion.serial_nr, completion_invoice_nr: completion.invoice_nr,
      completion_comment: completion.comment, completion_image_url: completion.image_url,
      completion_condition: completion.condition, completion_final_status: completion.final_status,
    }));
    await repair.update(updateData, { transaction: t });
    if (quote) {
      const existing = await db.RepairQuote.findOne({ where: { repair_id: repair.id } });
      if (existing) await existing.update(sanitize('RepairQuote', quote), { transaction: t });
      else await db.RepairQuote.create({ ...sanitize('RepairQuote', quote), repair_id: repair.id }, { transaction: t });
    }
    await t.commit();
    const result = await db.Repair.findByPk(repair.id, {
      include: [{ model: db.Account }, { model: db.RepairQuote, as: 'quote' }],
    });
    res.json(result);
  } catch (err) { await t.rollback(); next(err); }
};
