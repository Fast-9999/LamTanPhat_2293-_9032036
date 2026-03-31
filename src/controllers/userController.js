const { users, roles } = require('../data/mockDB');

const getAllUsers = (req, res) => res.json(users);
const createUser = (req, res) => res.json({ message: "Tạo user thành công" });
const updateUser = (req, res) => res.json({ message: "Sửa user thành công" });
const deleteUser = (req, res) => res.json({ message: "Xóa user thành công" });

const getAllRoles = (req, res) => res.json(roles);
const createRole = (req, res) => res.json({ message: "Tạo role thành công" });

module.exports = { getAllUsers, createUser, updateUser, deleteUser, getAllRoles, createRole };