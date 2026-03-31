const users = [
    { id: 1, username: 'admin1', password: '$2a$10$X...', role: 'admin' },
    { id: 2, username: 'mod1', password: '$2a$10$X...', role: 'mod' },
    { id: 3, username: 'user1', password: '$2a$10$X...', role: 'user' }
];
const products = [{ id: 1, name: 'Sản phẩm A' }];
const roles = [{ id: 1, name: 'admin' }, { id: 2, name: 'mod' }, { id: 3, name: 'user' }];
const SECRET_KEY = 'chuoibimatcuani'; 

module.exports = { users, products, roles, SECRET_KEY };