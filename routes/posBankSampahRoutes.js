const router = require('express').Router();
const ctrl = require('../controllers/posBankSampahController');
const verifyToken = require('../middlewares/verifyToken');
const hanyaRole = require('../middlewares/hanyaRole');

// publik
router.get('/', ctrl.list);

// menambah pos khusus admin
router.post('/', verifyToken, hanyaRole('admin'), ctrl.create);

module.exports = router;
