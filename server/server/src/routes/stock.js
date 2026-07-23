const router = require('express').Router();
const c = require('../controllers/stockController');
const auth = require('../middleware/auth');

router.use(auth);
router.get('/', c.getAll);
router.get('/alternatives/:partNr', c.getAlternatives);
router.get('/:id', c.getById);
router.post('/', c.create);
router.put('/:id', c.update);
router.delete('/:id', c.remove);

module.exports = router;
