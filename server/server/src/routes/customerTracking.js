const router = require('express').Router();
const c = require('../controllers/customerTrackingController');
const auth = require('../middleware/auth');

router.use(auth);
router.get('/', c.getAll);
router.post('/', c.create);

module.exports = router;
