const router = require('express').Router();
const c = require('../controllers/dashboardController');
const auth = require('../middleware/auth');

router.use(auth);
router.get('/stats', c.getStats);

module.exports = router;
