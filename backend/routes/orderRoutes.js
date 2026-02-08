const express = require("express");
const router = express.Router();
const {
  addOrderItems,
  getMyOrders,
  getOrders,
  updateOrderToDelivered,
  updateOrderToPaid,
  getOrderById,
} = require("../controllers/orderController");
const { protect, admin } = require("../middleware/authMiddleware"); // Nhập thêm 'admin'

// 1. Route gốc: User thường được POST (tạo đơn), Admin được GET (xem tất cả)
router.route("/").post(protect, addOrderItems).get(protect, admin, getOrders); // <--- Admin mới xem được tất cả

// 2. Route cá nhân
router.route("/myorders").get(protect, getMyOrders);

// 3. Route cập nhật giao hàng (Chỉ Admin)
router.route("/:id/deliver").put(protect, admin, updateOrderToDelivered);

router.route("/:id/pay").put(protect, updateOrderToPaid);

router.route("/:id").get(protect, getOrderById);

module.exports = router;
