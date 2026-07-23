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
    const { rows, count } = await db.Job.findAndCountAll({
      where, limit, offset: (page - 1) * limit, order: [['id', 'DESC']],
      include: [
        { model: db.Account, attributes: ['id', 'account_number', 'name'] },
        { model: db.JobPickItem, as: 'pickItems' },
      ],
    });
    res.json({ data: rows, total: count, page: +page, totalPages: Math.ceil(count / limit) });
  } catch (err) { next(err); }
};

exports.getById = async (req, res, next) => {
  try {
    const job = await db.Job.findByPk(req.params.id, {
      include: [
        { model: db.Account },
        { model: db.Address, as: 'origin' },
        { model: db.Address, as: 'destination' },
        { model: db.JobPickItem, as: 'pickItems' },
        { model: db.JobClosure, as: 'closures', include: [
          { model: db.JobClosureReturnItem, as: 'returnItems' },
          { model: db.JobClosureUsedItem, as: 'usedItems' },
        ]},
      ],
    });
    if (!job) return res.status(404).json({ error: 'Job not found' });
    res.json(job);
  } catch (err) { next(err); }
};

exports.create = async (req, res, next) => {
  const t = await db.sequelize.transaction();
  try {
    const { pickItems, origin, destination, references, returns: returnData, ...raw } = req.body;
    const jobData = sanitize('Job', raw);
    if (origin) {
      const addr = await db.Address.create(sanitize('Address', origin), { transaction: t });
      jobData.origin_id = addr.id;
    }
    if (destination) {
      const addr = await db.Address.create(sanitize('Address', destination), { transaction: t });
      jobData.destination_id = addr.id;
    }
    const job = await db.Job.create(jobData, { transaction: t });
    if (pickItems?.length) {
      await db.JobPickItem.bulkCreate(pickItems.map((i) => ({ ...sanitize('JobPickItem', i), job_id: job.id })), { transaction: t });
    }
    if (references?.length) {
      await db.Reference.bulkCreate(references.map((r) => ({ ...sanitize('Reference', r), referenceable_type: 'Job', referenceable_id: job.id })), { transaction: t });
    }
    const request = await db.Request.create({
      account_id: jobData.account_id, service_name: jobData.service_name,
      service_type: 'JOB', status: 'REQ', message_id: jobData.message_id,
      parent_type: 'Job', parent_id: job.id,
    }, { transaction: t });
    await t.commit();
    const result = await db.Job.findByPk(job.id, {
      include: [{ model: db.Account }, { model: db.JobPickItem, as: 'pickItems' }],
    });
    res.status(201).json({ job: result, requests: [request] });
  } catch (err) { await t.rollback(); next(err); }
};

exports.update = async (req, res, next) => {
  try {
    const job = await db.Job.findByPk(req.params.id);
    if (!job) return res.status(404).json({ error: 'Job not found' });
    await job.update(sanitize('Job', req.body));
    res.json(job);
  } catch (err) { next(err); }
};

exports.createClosure = async (req, res, next) => {
  const t = await db.sequelize.transaction();
  try {
    const { returnList, usedList, references, ...raw } = req.body;
    const closureData = sanitize('JobClosure', raw);
    closureData.job_id = req.params.id;
    const closure = await db.JobClosure.create(closureData, { transaction: t });
    if (returnList?.length) {
      await db.JobClosureReturnItem.bulkCreate(returnList.map((i) => ({ ...sanitize('JobClosureReturnItem', i), job_closure_id: closure.id })), { transaction: t });
    }
    if (usedList?.length) {
      await db.JobClosureUsedItem.bulkCreate(usedList.map((i) => ({ ...sanitize('JobClosureUsedItem', i), job_closure_id: closure.id })), { transaction: t });
    }
    await t.commit();
    const result = await db.JobClosure.findByPk(closure.id, {
      include: [
        { model: db.JobClosureReturnItem, as: 'returnItems' },
        { model: db.JobClosureUsedItem, as: 'usedItems' },
      ],
    });
    res.status(201).json(result);
  } catch (err) { await t.rollback(); next(err); }
};
