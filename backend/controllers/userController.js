const User = require("../models/userModel");
const generateToken = require("../utils/generateToken");

// @desc    Auth user & get token
// @route   POST /api/users/login
// @access  Public
const authUser = async (req, res) => {
  const { email, password } = req.body;

  // 1. Tìm user theo email
  const user = await User.findOne({ email });

  // 2. Kiểm tra mật khẩu (dùng hàm matchPassword đã viết trong Model)
  if (user && (await user.matchPassword(password))) {
    // Đăng nhập thành công -> Trả về thông tin + Token
    res.json({
      _id: user._id,
      name: user.name,
      email: user.email,
      isAdmin: user.isAdmin,
      token: generateToken(user._id), // <--- Quan trọng nhất
    });
  } else {
    // Sai email hoặc password
    res.status(401).json({ message: "Invalid email or password" });
  }
};

const registerUser = async (req, res) => {
  const { name, email, password } = req.body;

  const userExists = await User.findOne({ email });

  if (userExists) {
    res.status(400);
    throw new Error("User already exists");
  }

  // Tạo user mới (Password sẽ tự động được mã hóa nhờ Model đã làm ở bài trước)
  const user = await User.create({
    name,
    email,
    password,
  });

  if (user) {
    // Đăng ký xong thì đăng nhập luôn (trả về Token)
    res.status(201).json({
      _id: user._id,
      name: user.name,
      email: user.email,
      isAdmin: user.isAdmin,
      token: generateToken(user._id),
    });
  } else {
    res.status(400);
    throw new Error("Invalid user data");
  }
};

const getUsers = async (req, res) => {
  const users = await User.find({});
  res.json(users);
};

const deleteUser = async (req, res) => {
  const user = await User.findById(req.params.id);

  if (user) {
    if (user.isAdmin) {
      res.status(400);
      throw new Error("Cannot delete admin user"); // Không cho xóa chính mình hoặc admin khác
    }
    await User.deleteOne({ _id: req.params.id });
    res.json({ message: "User removed" });
  } else {
    res.status(404);
    throw new Error("User not found");
  }
};

// Nhớ thêm registerUser vào danh sách xuất khẩu
module.exports = { authUser, registerUser, getUsers, deleteUser };
