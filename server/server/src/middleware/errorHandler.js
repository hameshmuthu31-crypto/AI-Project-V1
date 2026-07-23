const errorHandler = (err, req, res, _next) => {
  console.error('ERROR:', err.name, '-', err.message);
  if (err.original) console.error('SQL:', err.original.message);
  if (err.sql) console.error('Query:', err.sql);

  if (err.name === 'SequelizeValidationError') {
    return res.status(400).json({
      error: 'Validation Error',
      details: err.errors.map((e) => ({ field: e.path, message: e.message })),
    });
  }
  if (err.name === 'SequelizeUniqueConstraintError') {
    return res.status(409).json({
      error: 'Duplicate Entry',
      details: err.errors.map((e) => ({ field: e.path, message: e.message })),
    });
  }
  if (err.name === 'SequelizeDatabaseError') {
    return res.status(400).json({
      error: 'Database Error',
      message: err.original?.message || err.message,
    });
  }
  if (err.name === 'SequelizeForeignKeyConstraintError') {
    return res.status(400).json({
      error: 'Foreign Key Error',
      message: err.original?.message || err.message,
    });
  }
  res.status(err.status || 500).json({
    error: err.message || 'Internal Server Error',
  });
};

module.exports = errorHandler;
