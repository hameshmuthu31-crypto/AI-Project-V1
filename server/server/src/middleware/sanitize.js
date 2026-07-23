const db = require('../models');

const getModelFields = (modelName) => {
  const model = db[modelName];
  if (!model) return null;
  return Object.keys(model.rawAttributes);
};

const sanitize = (modelName, data) => {
  const fields = getModelFields(modelName);
  if (!fields) return data;
  const clean = {};
  for (const key of fields) {
    if (key in data && data[key] !== '' && data[key] !== undefined) {
      clean[key] = data[key];
    }
  }
  return clean;
};

module.exports = sanitize;
