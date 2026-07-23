const router = require('express').Router();
const c = require('../controllers/fieldItemController');
const auth = require('../middleware/auth');

router.use(auth);
router.get('/', c.getAll);

module.exports = router;
