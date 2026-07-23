const db = require('../models');
const { Op, fn, col, literal } = db.Sequelize;

exports.getStats = async (req, res, next) => {
  try {
    const [
      totalConsignments, activeJobs, pendingPicks, stockItems, activeEngineers, openRepairs,
      requestsByStatus, recentRequests,
    ] = await Promise.all([
      db.Consignment.count(),
      db.Job.count({ where: { status: { [Op.notIn]: ['COMP', 'CANC'] } } }),
      db.Pick.count({ where: { status: { [Op.notIn]: ['COMP', 'CANC'] } } }),
      db.StockItem.count(),
      db.Engineer.count({ where: { active: 'Y' } }),
      db.Repair.count({ where: { completion_final_status: null } }),
      db.Request.findAll({
        attributes: ['status', [fn('COUNT', col('id')), 'count']],
        group: ['status'],
        raw: true,
      }),
      db.Request.findAll({
        limit: 10, order: [['id', 'DESC']],
        include: [{ model: db.Account, attributes: ['id', 'account_number', 'name'] }],
      }),
    ]);
    res.json({
      stats: { totalConsignments, activeJobs, pendingPicks, stockItems, activeEngineers, openRepairs },
      requestsByStatus,
      recentRequests,
    });
  } catch (err) { next(err); }
};
