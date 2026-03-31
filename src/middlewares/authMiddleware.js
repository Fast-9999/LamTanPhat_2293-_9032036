const jwt = require('jsonwebtoken');
const { SECRET_KEY } = require('../data/mockDB');

const verifyToken = (req, res, next) => {
    const token = req.headers.authorization?.split(" ")[1];
    if (!token) return res.status(401).json({ message: "Chưa đăng nhập!" });

    try {
        const decoded = jwt.verify(token, SECRET_KEY);
        req.user = decoded; 
        next();
    } catch (error) {
        return res.status(403).json({ message: "Token không hợp lệ!" });
    }
};

const checkRole = (rolesAllowed) => {
    return (req, res, next) => {
        if (!req.user || !rolesAllowed.includes(req.user.role)) {
            return res.status(403).json({ message: "Không có quyền truy cập!" });
        }
        next();
    };
};

module.exports = { verifyToken, checkRole };