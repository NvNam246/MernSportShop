const jwt = require("jsonwebtoken");
const User = require("../models/userModel");

// Hàm bảo vệ: Chỉ cho phép User đã đăng nhập đi qua
const protect = async (req, res, next) => {
  let token;

  // Token thường được gửi dạng: "Bearer eyJhbGciOiJIUz..."
  if (
    req.headers.authorization &&
    req.headers.authorization.startsWith("Bearer")
  ) {
    try {
      // 1. Lấy token từ chuỗi "Bearer <token>"
      token = req.headers.authorization.split(" ")[1];

      // 2. Giải mã token để lấy ID
      const decoded = jwt.verify(token, process.env.JWT_SECRET);

      // 3. Tìm user trong DB và gán vào req.user (để các hàm sau dùng)
      // .select('-password') nghĩa là lấy user nhưng trừ mật khẩu ra
      req.user = await User.findById(decoded.id).select("-password");

      next(); // Cho phép đi tiếp
    } catch (error) {
      console.error(error);
      res.status(401).json({ message: "Not authorized, token failed" });
    }
  }

  if (!token) {
    res.status(401).json({ message: "Not authorized, no token" });
  }
};

const admin = (req, res, next) => {
  if (req.user && req.user.isAdmin) {
    next(); // Là Admin -> Mời qua
  } else {
    res.status(401).json({ message: "Not authorized as an admin" }); // Chặn lại
  }
};

module.exports = { protect, admin };
