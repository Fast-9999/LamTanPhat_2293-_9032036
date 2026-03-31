const express = require('express');
const router = express.Router();
const { getAllProducts, createProduct, updateProduct, deleteProduct } = require('../controllers/productController');
const { verifyToken, checkRole } = require('../middlewares/authMiddleware');

router.get('/', getAllProducts); // Ai cũng xem được
router.post('/', verifyToken, checkRole(['admin', 'mod']), createProduct);
router.put('/:id', verifyToken, checkRole(['admin', 'mod']), updateProduct);
router.delete('/:id', verifyToken, checkRole(['admin']), deleteProduct);

module.exports = router;