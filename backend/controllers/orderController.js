const Order = require("../models/orderModel");
const Product = require("../models/productModel");

const addOrderItems = async (req, res) => {
  const {
    orderItems,
    shippingAddress,
    paymentMethod,
    itemsPrice,
    taxPrice,
    shippingPrice,
    totalPrice,
  } = req.body;

  if (orderItems && orderItems.length === 0) {
    res.status(400).json({ message: "No order items" });
    return;
  } else {
    const order = new Order({
      orderItems,
      user: req.user._id,
      shippingAddress,
      paymentMethod,
      itemsPrice,
      taxPrice,
      shippingPrice,
      totalPrice,
    });

    const createdOrder = await order.save();

    // --- 2. LOGIC TRỪ KHO ---
    // Duyệt qua từng sản phẩm trong đơn hàng để trừ tồn kho
    for (const item of orderItems) {
      const product = await Product.findById(item.product);
      if (product) {
        // Trừ số lượng tồn kho
        product.countInStock = product.countInStock - item.quantity;
        // Đảm bảo không bị âm (nếu cần)
        if (product.countInStock < 0) product.countInStock = 0;

        await product.save();
      }
    }
    // ----------------------------------------

    res.status(201).json(createdOrder);
  }
};

const getMyOrders = async (req, res) => {
  // Tìm đơn hàng mà trường 'user' trùng với ID người đang đăng nhập
  const orders = await Order.find({ user: req.user._id });
  res.json(orders);
};

const getOrders = async (req, res) => {
  // Lấy tất cả đơn hàng, nối thêm thông tin id và name của người mua
  const orders = await Order.find({}).populate("user", "id name");
  res.json(orders);
};

const updateOrderToDelivered = async (req, res) => {
  const order = await Order.findById(req.params.id);

  if (order) {
    order.isDelivered = true;
    order.deliveredAt = Date.now();

    const updatedOrder = await order.save();
    res.json(updatedOrder);
  } else {
    res.status(404).json({ message: "Order not found" });
  }
};

const updateOrderToPaid = async (req, res) => {
  const order = await Order.findById(req.params.id);

  if (order) {
    order.isPaid = true;
    order.paidAt = Date.now();
    // Lưu thông tin từ PayPal trả về
    order.paymentResult = {
      id: req.body.id,
      status: req.body.status,
      update_time: req.body.update_time,
      email_address: req.body.payer.email_address,
    };

    const updatedOrder = await order.save();
    res.json(updatedOrder);
  } else {
    res.status(404);
    throw new Error("Order not found");
  }
};

const getOrderById = async (req, res) => {
  const order = await Order.findById(req.params.id).populate(
    "user",
    "name email",
  );
  if (order) res.json(order);
  else {
    res.status(404);
    throw new Error("Order not found");
  }
};

module.exports = {
  addOrderItems,
  getMyOrders,
  getOrders,
  updateOrderToPaid,
  updateOrderToDelivered,
  getOrderById,
};
