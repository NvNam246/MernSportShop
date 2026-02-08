const express = require("express");
const router = express.Router();
const {
  getProducts,
  getProductById,
  deleteProduct,
  updateProduct,
  createProduct,
} = require("../controllers/productController");
const { protect, admin } = require("../middleware/authMiddleware");

// Đường dẫn gốc /api/products
router
  .route("/")
  .get(getProducts) // Ai cũng xem được
  .post(protect, admin, createProduct); // Chỉ Admin được tạo

// Đường dẫn theo ID /api/products/:id
router
  .route("/:id")
  .get(getProductById) // Ai cũng xem được chi tiết
  .delete(protect, admin, deleteProduct) // Chỉ Admin được xóa
  .put(protect, admin, updateProduct); // Chỉ Admin được sửa

module.exports = router;
