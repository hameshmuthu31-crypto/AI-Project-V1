const router = require('express').Router();
const c = require('../controllers/sitesController');
const auth = require('../middleware/auth');

router.use(auth);
router.get('/list', c.list);
router.get('/', c.getAll);
router.get('/:id', c.getById);
router.post('/', c.create);
router.put('/:id', c.update);
router.delete('/:id', c.remove);

module.exports = router;
