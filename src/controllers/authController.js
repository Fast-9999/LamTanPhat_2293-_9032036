const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');
const { users, SECRET_KEY } = require('../data/mockDB');

const login = (req, res) => {
    const { username, password } = req.body;
    const user = users.find(u => u.username === username);
    if (user) {
        const token = jwt.sign({ id: user.id, role: user.role }, SECRET_KEY, { expiresIn: '1h' });
        res.json({ token });
    } else {
        res.status(401).json({ message: "Sai tài khoản" });
    }
};

const changePassword = async (req, res) => {
    const { oldpassword, newpassword } = req.body;
    const user = users.find(u => u.id === req.user.id);
    if (!user) return res.status(404).json({ message: "Không tìm thấy user" });

    // Cần có logic so sánh bcrypt thực tế ở đây: await bcrypt.compare(...)
    const salt = await bcrypt.genSalt(10);
    user.password = await bcrypt.hash(newpassword, salt);

    res.json({ message: "Đổi mật khẩu thành công!" });
};

module.exports = { login, changePassword };