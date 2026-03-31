const { products } = require('../data/mockDB');

const getAllProducts = (req, res) => res.json(products);
const createProduct = (req, res) => res.json({ message: "Tạo sản phẩm thành công" });
const updateProduct = (req, res) => res.json({ message: "Sửa sản phẩm thành công" });
const deleteProduct = (req, res) => res.json({ message: "Xóa sản phẩm thành công" });

module.exports = { getAllProducts, createProduct, updateProduct, deleteProduct };