const router = require('express').Router();
const c = require('../controllers/requestController');
const auth = require('../middleware/auth');

router.use(auth);
router.get('/', c.getAll);
router.get('/:id', c.getById);

module.exports = router;
