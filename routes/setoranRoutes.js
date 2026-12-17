const router = require('express').Router();
const ctrl = require('../controllers/setoranController');
const verifyToken = require('../middlewares/verifyToken');
const hanyaRole = require('../middlewares/hanyaRole');

// publik
router.get('/', ctrl.list);
router.get('/saya', verifyToken, ctrl.listSaya);
router.get('/:id', ctrl.detail);

// wajib login (user atau admin)
router.post('/', verifyToken, ctrl.create);
router.put('/:id', verifyToken, ctrl.update);

// khusus admin
router.delete('/:id', verifyToken, hanyaRole('admin'), ctrl.remove);

module.exports = router;
