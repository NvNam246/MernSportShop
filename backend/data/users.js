const users = [
  {
    name: "Admin User",
    email: "admin@example.com",
    password: "123456", // Sẽ tự động được mã hóa nhờ code ở bước 2
    isAdmin: true,
  },
  {
    name: "John Doe",
    email: "john@example.com",
    password: "123456",
    isAdmin: false,
  },
];

module.exports = users;
