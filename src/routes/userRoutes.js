const express = require('express');
const router = express.Router();
const { getAllUsers, createUser, updateUser, deleteUser, getAllRoles, createRole } = require('../controllers/userController');
const { verifyToken, checkRole } = require('../middlewares/authMiddleware');

router.use(verifyToken); // Gắn bảo vệ cho tất cả route bên dưới

// Routes cho User
router.get('/', checkRole(['admin', 'mod']), getAllUsers);
router.post('/', checkRole(['admin']), createUser);
router.put('/:id', checkRole(['admin']), updateUser);
router.delete('/:id', checkRole(['admin']), deleteUser);

// Routes cho Role (Nên tách file riêng nếu nhiều, nhưng gom tạm vào đây cho gọn)
router.get('/roles/all', checkRole(['admin', 'mod']), getAllRoles);
router.post('/roles/add', checkRole(['admin']), createRole);

module.exports = router;