const router = require('express').Router();
const c = require('../controllers/jobController');
const auth = require('../middleware/auth');

router.use(auth);
router.get('/', c.getAll);
router.get('/:id', c.getById);
router.post('/', c.create);
router.put('/:id', c.update);
router.post('/:id/closure', c.createClosure);

module.exports = router;
