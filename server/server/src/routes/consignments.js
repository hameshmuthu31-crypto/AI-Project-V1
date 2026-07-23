const router = require('express').Router();
const c = require('../controllers/consignmentController');
const auth = require('../middleware/auth');

router.use(auth);
router.get('/', c.getAll);
router.get('/:id', c.getById);
router.post('/', c.create);
router.put('/:id', c.update);

module.exports = router;
