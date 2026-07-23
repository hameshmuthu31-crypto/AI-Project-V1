const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const db = require('../models');

exports.register = async (req, res, next) => {
  try {
    const { username, email, password, role, account_id } = req.body;
    const password_hash = await bcrypt.hash(password, 10);
    const user = await db.User.create({ username, email, password_hash, role, account_id });
    const token = jwt.sign({ id: user.id }, process.env.JWT_SECRET, { expiresIn: '24h' });
    res.status(201).json({ user: { id: user.id, username, email, role }, token });
  } catch (err) { next(err); }
};

exports.login = async (req, res, next) => {
  try {
    const { email, password } = req.body;
    const user = await db.User.findOne({ where: { email }, include: [{ model: db.Account }] });
    if (!user || !(await bcrypt.compare(password, user.password_hash))) {
      return res.status(401).json({ error: 'Invalid credentials' });
    }
    const token = jwt.sign({ id: user.id }, process.env.JWT_SECRET, { expiresIn: '24h' });
    res.json({ user: { id: user.id, username: user.username, email, role: user.role, account: user.Account }, token });
  } catch (err) { next(err); }
};

exports.getProfile = async (req, res, next) => {
  try {
    const user = await db.User.findByPk(req.user.id, {
      attributes: { exclude: ['password_hash'] },
      include: [{ model: db.Account }],
    });
    res.json(user);
  } catch (err) { next(err); }
};
